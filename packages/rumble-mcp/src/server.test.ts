import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { exportJWK, generateKeyPair, SignJWT, type CryptoKey } from 'jose';
import { execute, validate } from 'graphql';
import { z } from 'zod';
import { createRumbleMcp, McpRefusal, toolsFor, type McpCallRecord } from './server';
import type { YogaLike } from './execute';
import { manualTools, buildManualIndex, manualPages, simpleManualFormat } from './manual';
import { fixturePolicy, fixtureSchemaWith } from './testing/fixture';

const ISSUER = 'https://auth.example.org/oidc';
const DISCOVERY = `${ISSUER}/.well-known/openid-configuration`;
const JWKS = `${ISSUER}/jwks`;
const RESOURCE = 'https://app.example.org/mcp';

interface Principal {
	userId: string;
}

interface InitialContext {
	userId: string;
	conferenceId: string | undefined;
}

const COMMITTEES = [
	{ id: 'c1', name: 'GA', conferenceId: 'conf', members: [] },
	{ id: 'c2', name: 'SC', conferenceId: 'elsewhere', members: [] }
];

const schema = fixtureSchemaWith<InitialContext>({
	query: {
		// The scope confines what the caller reads, as the app's abilities would
		committees: (_parent, _args, context) =>
			COMMITTEES.filter((committee) => committee.conferenceId === context.conferenceId),
		users: () => [{ id: 'u1', name: 'Ada', email: 'ada@example.org', createdAt: '2026-01-01' }],
		stats: () => {
			throw new Error('the database is gone');
		}
	},
	mutation: {
		renameCommittee: (_parent, args: { id: string; name: string }) => ({
			id: args.id,
			name: args.name,
			conferenceId: 'conf'
		})
	}
});

/** What yoga's envelop does here, without its plugins: the context is the initial one. */
const yoga: YogaLike<InitialContext> = {
	getEnveloped: (initialContext) => ({
		schema,
		validate: (candidate, document) => validate(candidate, document),
		execute: (args) => execute(args),
		contextFactory: () => initialContext
	})
};

const { defineTool } = toolsFor<Principal>();

const records: McpCallRecord<Principal>[] = [];
const reportError = vi.fn();

const mcp = createRumbleMcp<Principal, InitialContext>({
	name: 'test-app',
	version: '1.0.0',
	instructions: 'A test.',
	yoga,
	graphqlContext: ({ principal, scopeId }) => ({ userId: principal.userId, conferenceId: scopeId }),
	auth: {
		discoveryUrl: DISCOVERY,
		resource: RESOURCE,
		resourceName: 'Test App',
		scopes: ['mcp'],
		principalOf: (payload) => ({ userId: payload.sub })
	},
	whoami: (principal) => Promise.resolve({ userId: principal.userId, conferences: ['conf'] }),
	scope: {
		argument: 'conferenceId',
		description: 'The conference (see whoami).',
		assertAllowed: ({ scopeId }) =>
			scopeId === 'conf'
				? Promise.resolve()
				: Promise.reject(new McpRefusal('This conference is not available.'))
	},
	policy: fixturePolicy,
	tools: [
		defineTool({
			name: 'committee_names',
			description: 'The conference’s committee names.',
			input: { upper: z.boolean().default(false) },
			run: async ({ upper }, { query }) => {
				const data = z
					.object({ committees: z.array(z.object({ name: z.string() })) })
					.parse(await query('{ committees { name } }'));
				return data.committees.map(({ name }) => (upper ? name.toUpperCase() : name));
			}
		}),
		...manualTools<Principal>({
			appName: 'Test App',
			locales: ['de', 'en'],
			defaultLocale: 'de',
			indexOf: ({ locale, origin }) =>
				buildManualIndex(
					manualPages({
						format: simpleManualFormat,
						sources: {
							'/docs/de/intro.md':
								'---\ntitle: Einstieg\n---\n\n## Gremien\n\nSo legst du Gremien an.'
						},
						slugs: ['intro'],
						locale,
						baseLocale: 'de',
						location: { origin, docsPath: '/docs' }
					})
				)
		})
	],
	onCall: (record) => {
		records.push(record);
		return Promise.resolve();
	},
	reportError
});

let privateKey: CryptoKey;

beforeAll(async () => {
	const keys = await generateKeyPair('RS256');
	privateKey = keys.privateKey;
	const jwk = { ...(await exportJWK(keys.publicKey)), kid: 'k1', alg: 'RS256', use: 'sig' };
	vi.stubGlobal(
		'fetch',
		vi.fn((input: string | URL | Request) => {
			const url = input instanceof Request ? input.url : String(input);
			if (url === DISCOVERY)
				return Promise.resolve(Response.json({ issuer: ISSUER, jwks_uri: JWKS }));
			if (url === JWKS) return Promise.resolve(Response.json({ keys: [jwk] }));
			return Promise.resolve(new Response('not found', { status: 404 }));
		})
	);
});

afterAll(() => {
	vi.unstubAllGlobals();
});

function token({ audience = RESOURCE }: { audience?: string } = {}) {
	return new SignJWT({ client_id: 'claude', scope: 'mcp' })
		.setProtectedHeader({ alg: 'RS256', kid: 'k1' })
		.setIssuer(ISSUER)
		.setAudience(audience)
		.setSubject('user-1')
		.setIssuedAt()
		.setExpirationTime('5m')
		.sign(privateKey);
}

let nextId = 1;

/** A JSON-RPC answer, sent as JSON or as one server-sent event (the legacy protocol's way). */
async function bodyOf(response: Response): Promise<unknown> {
	const text = await response.text();
	if (!text.startsWith('event:')) return JSON.parse(text);
	const data = text
		.split('\n')
		.filter((line) => line.startsWith('data:'))
		.map((line) => line.slice('data:'.length).trim())
		.join('');
	return JSON.parse(data);
}

async function rpc({
	method,
	params,
	bearer
}: {
	method: string;
	params?: Record<string, unknown>;
	bearer?: string;
}) {
	const response = await mcp.handle(
		new Request(RESOURCE, {
			method: 'POST',
			headers: {
				'content-type': 'application/json',
				accept: 'application/json, text/event-stream',
				'mcp-protocol-version': '2025-06-18',
				...(bearer ? { authorization: `Bearer ${bearer}` } : {})
			},
			body: JSON.stringify({ jsonrpc: '2.0', id: nextId++, method, params })
		})
	);
	return response;
}

async function callTool({ name, args }: { name: string; args: Record<string, unknown> }) {
	const response = await rpc({
		method: 'tools/call',
		params: { name, arguments: args },
		bearer: await token()
	});
	const body = z
		.object({
			result: z.object({
				content: z.array(z.object({ text: z.string() })),
				isError: z.boolean().optional()
			})
		})
		.parse(await bodyOf(response));
	const text = body.result.content[0]?.text ?? '';
	return { isError: body.result.isError === true, text };
}

describe('the endpoint', () => {
	it('challenges a request without a valid token, naming the metadata', async () => {
		const missing = await rpc({ method: 'tools/list' });
		expect(missing.status).toBe(401);
		expect(missing.headers.get('www-authenticate')).toContain(
			'https://app.example.org/.well-known/oauth-protected-resource/mcp'
		);
		expect(missing.headers.get('access-control-allow-origin')).toBe('*');
		const wrongAudience = await rpc({
			method: 'tools/list',
			bearer: await token({ audience: 'https://other.example.org/api' })
		});
		expect(wrongAudience.status).toBe(401);
	});

	it('serves the metadata clients sign in with', async () => {
		const metadata = await mcp.protectedResourceMetadata('mcp');
		expect(await metadata.json()).toEqual({
			resource: RESOURCE,
			authorization_servers: [ISSUER],
			bearer_methods_supported: ['header'],
			resource_name: 'Test App',
			scopes_supported: ['mcp']
		});
		expect((await mcp.protectedResourceMetadata(undefined)).status).toBe(200);
		expect((await mcp.protectedResourceMetadata('other')).status).toBe(404);
		expect(await (await mcp.authorizationServerMetadata()).json()).toMatchObject({
			issuer: ISSUER
		});
	});

	it('is off without a resource', async () => {
		const off = createRumbleMcp<Principal, InitialContext>({
			name: 'off',
			version: '1',
			instructions: '',
			yoga,
			graphqlContext: () => ({ userId: '', conferenceId: undefined }),
			auth: {
				discoveryUrl: DISCOVERY,
				resource: undefined,
				resourceName: 'Off',
				principalOf: () => undefined
			},
			whoami: () => Promise.resolve({}),
			reportError
		});
		expect(off.enabled).toBe(false);
		expect((await off.handle(new Request(RESOURCE, { method: 'POST' }))).status).toBe(404);
		expect(off.preflight().status).toBe(404);
	});

	it('lists the core, app and mutation tools', async () => {
		const response = await rpc({ method: 'tools/list', bearer: await token() });
		const body = z
			.object({ result: z.object({ tools: z.array(z.object({ name: z.string() })) }) })
			.parse(await bodyOf(response));
		expect(body.result.tools.map((tool) => tool.name).sort()).toEqual(
			[
				'committee_names',
				'graphql_query',
				'graphql_schema',
				'publishCommittee',
				'read_manual',
				'renameCommittee',
				'search_manual',
				'whoami'
			].sort()
		);
	});
});

describe('tool calls', () => {
	it('answers whoami', async () => {
		const { text } = await callTool({ name: 'whoami', args: {} });
		expect(JSON.parse(text)).toEqual({ userId: 'user-1', conferences: ['conf'] });
	});

	it('runs a query in the call’s scope, redacted, and records it', async () => {
		records.length = 0;
		const { text, isError } = await callTool({
			name: 'graphql_query',
			args: { conferenceId: 'conf', query: '{ committees { id name } users { id email } }' }
		});
		expect(isError).toBe(false);
		expect(JSON.parse(text)).toEqual({
			committees: [{ id: 'c1', name: 'GA' }],
			users: [{ id: 'u1', email: '[redacted]' }]
		});
		expect(records).toEqual([
			expect.objectContaining({
				principal: { userId: 'user-1' },
				clientId: 'claude',
				scopeId: 'conf',
				tool: 'graphql_query',
				outcome: 'OK'
			})
		]);
	});

	it('refuses a scope the caller may not use, without recording it', async () => {
		records.length = 0;
		const refused = await callTool({
			name: 'graphql_query',
			args: { conferenceId: 'elsewhere', query: '{ committees { id } }' }
		});
		expect(refused).toEqual({ isError: true, text: 'This conference is not available.' });
		expect(records).toEqual([]);
	});

	it('refuses a query asking by personal data, and records the refusal', async () => {
		records.length = 0;
		const refused = await callTool({
			name: 'graphql_query',
			args: { conferenceId: 'conf', query: '{ users(where: { name: { eq: "Ada" } }) { id } }' }
		});
		expect(refused.isError).toBe(true);
		expect(refused.text).toContain('personal data');
		expect(records[0]).toMatchObject({ outcome: 'REFUSED' });
	});

	it('tells nothing of an unexpected failure but reports it', async () => {
		reportError.mockClear();
		const failed = await callTool({
			name: 'graphql_query',
			args: { conferenceId: 'conf', query: '{ stats(conferenceId: "conf") { total } }' }
		});
		expect(failed).toEqual({ isError: true, text: 'stats: Unexpected error.' });
		expect(reportError).toHaveBeenCalled();
	});

	it('runs an app tool with its own arguments and the scope', async () => {
		const { text } = await callTool({
			name: 'committee_names',
			args: { conferenceId: 'conf', upper: true }
		});
		expect(JSON.parse(text)).toEqual(['GA']);
	});

	it('runs an opted-in mutation with the call’s scope', async () => {
		const { text } = await callTool({
			name: 'renameCommittee',
			args: { conferenceId: 'conf', id: 'c1', name: 'General Assembly' }
		});
		expect(JSON.parse(text)).toEqual({
			renameCommittee: { conferenceId: 'conf', id: 'c1', name: 'General Assembly' }
		});
	});

	it('previews an outward mutation until confirmed', async () => {
		const { text } = await callTool({
			name: 'publishCommittee',
			args: { conferenceId: 'conf', id: 'c1' }
		});
		expect(JSON.parse(text)).toMatchObject({ preview: true, tool: 'publishCommittee' });
	});

	it('searches the manual without a scope', async () => {
		const { text } = await callTool({ name: 'search_manual', args: { query: 'Gremien' } });
		expect(JSON.parse(text)).toMatchObject({
			hits: [{ page: 'intro', url: 'https://app.example.org/docs/intro#gremien' }]
		});
	});
});
