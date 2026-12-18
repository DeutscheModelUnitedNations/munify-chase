import {
	bearerAuthChallengeResponse,
	createMcpHandler,
	fromJsonSchema,
	getOAuthProtectedResourceMetadataUrl,
	McpServer,
	verifyBearerToken,
	type CallToolResult,
	type ToolAnnotations
} from '@modelcontextprotocol/server';
import { z } from 'zod';
import { createOAuth, type OAuthOptions } from './auth';
import { createExecutor, type ResultObject, type YogaLike } from './execute';
import {
	mutationInput,
	mutationOperation,
	mutationToolsOf,
	needsConfirmation,
	previewOf,
	toolAnnotations,
	type MutationTool,
	type ToolBuild
} from './mutationTools';
import { dataPolicy, type DataPolicy, type DataPolicyOptions } from './policy';
import { describeSchema } from './schemaDescription';
import {
	answerOf,
	checkedQuery,
	failureOf,
	McpRefusal,
	refusal,
	type ReportError
} from './toolResults';

/**
 * An MCP server over a rumble API, for AI assistants acting with the account of whoever connects
 * them: `whoami`, `graphql_schema`, `graphql_query` (read-only, checked and redacted by the data
 * policy), a tool per mutation that opted in (`mcpTool`), and the app's own tools. Stateless
 * Streamable HTTP: one server per request, the bearer token checked on each.
 *
 * With a `scope` (a conference, a tenant), every tool but `whoami` and the unscoped ones names
 * the scope it is about, the app decides up front whether the caller may work there, the
 * GraphQL context is built for that scope, and every call is reported to `onCall` for the
 * scope's log.
 */

export const READ_ONLY: ToolAnnotations = { readOnlyHint: true, openWorldHint: false };

/** How a tool call about a scope ended, for the scope's log. */
export interface McpCallRecord<Principal> {
	principal: Principal;
	clientId: string | undefined;
	scopeId: string;
	tool: string;
	arguments: Record<string, unknown>;
	outcome: 'OK' | 'REFUSED' | 'ERROR';
	message: string | undefined;
	durationMs: number;
}

export interface McpScope<Principal> {
	/** The argument naming it, e.g. `conferenceId`. Mutations taking it get the call's scope. */
	argument: string;
	/** What it is, for the assistant: "The conference (see whoami)." */
	description: string;
	/** Throws `McpRefusal` unless the caller may work in the scope through MCP. */
	assertAllowed: (args: { principal: Principal; scopeId: string }) => Promise<void>;
}

/** What an app's own tool gets besides its arguments. */
export interface ToolContext<Principal> {
	principal: Principal;
	/** The scope of the call; undefined for an unscoped tool. */
	scopeId: string | undefined;
	/** The app's origin, which links into it point at. */
	origin: string;
	/** Runs a read-only query with the caller's rights, checked and redacted like `graphql_query`. */
	query: (source: string, variables?: Record<string, unknown>) => Promise<ResultObject>;
	/**
	 * Runs a query unchecked and unredacted, with the caller's rights. Only for code that redacts,
	 * aggregates or reads ids before anything reaches the assistant.
	 */
	queryUnredacted: (source: string, variables?: Record<string, unknown>) => Promise<ResultObject>;
}

/** One of the app's own tools (`defineTool`). */
export interface McpAppTool<Principal> {
	name: string;
	register: (registrar: ToolRegistrar<Principal>) => void;
}

interface ToolRegistrar<Principal> {
	add: (tool: {
		name: string;
		description: string;
		/** The input, without the scope argument. */
		input: z.ZodObject;
		scoped: boolean;
		annotations: ToolAnnotations;
		run: (input: Record<string, unknown>, context: ToolContext<Principal>) => Promise<unknown>;
	}) => void;
}

/**
 * The tool builder for an app whose principals are `Principal`:
 * `const { defineTool } = toolsFor<Principal>()`.
 */
export function toolsFor<Principal>() {
	/**
	 * An app's own tool. Scoped by default: it takes the scope argument besides `input`, is refused
	 * outside the scopes the caller may use, and is logged there. Its answer goes back as JSON;
	 * throw `McpRefusal` to refuse with a message.
	 */
	function defineTool<Shape extends z.ZodRawShape>(tool: {
		name: string;
		description: string;
		/** The arguments besides the scope, as a zod shape (`{}` for none). */
		input: Shape;
		scoped?: boolean;
		annotations?: ToolAnnotations;
		run: (
			args: z.output<z.ZodObject<Shape>>,
			context: ToolContext<Principal>
		) => Promise<unknown> | unknown;
	}): McpAppTool<Principal> {
		const input = z.object(tool.input);
		return {
			name: tool.name,
			register: (registrar) =>
				registrar.add({
					name: tool.name,
					description: tool.description,
					input,
					scoped: tool.scoped ?? true,
					annotations: tool.annotations ?? READ_ONLY,
					run: (raw, context) => Promise.resolve(tool.run(input.parse(raw), context))
				})
		};
	}
	return { defineTool };
}

export interface RumbleMcpOptions<Principal, InitialContext> {
	/** The server's name and version, as clients show them. */
	name: string;
	version: string;
	/** What the assistant is told about the app and how to work with it. */
	instructions: string;
	/** The app's yoga instance (rumble's `createYoga(...)`). */
	yoga: YogaLike<InitialContext>;
	/**
	 * The initial context yoga builds the GraphQL context from for one call: the caller, confined
	 * to the call's scope. The app's context function must give it the principal's rights there.
	 */
	graphqlContext: (args: {
		request: Request;
		principal: Principal;
		scopeId: string | undefined;
	}) => InitialContext;
	auth: Omit<OAuthOptions<Principal>, 'resource'> & {
		/** The MCP endpoint's public URL; the server is off (404) while it is undefined. */
		resource: string | URL | undefined;
	};
	/** Who the caller is and where they can work, for `whoami`. */
	whoami: (principal: Principal) => Promise<unknown>;
	scope?: McpScope<Principal>;
	policy?: DataPolicy | DataPolicyOptions;
	tools?: McpAppTool<Principal>[];
	/** For a scope's log; a failure is reported, the call's answer stands. */
	onCall?: (record: McpCallRecord<Principal>) => Promise<void>;
	/** Failures someone must look at (unexpected errors are never told to the assistant). */
	reportError: ReportError;
	/** Wraps the handling of each request, e.g. to answer errors in English. */
	aroundRequest?: (handle: () => Promise<Response>) => Promise<Response>;
}

const CORS_HEADERS = {
	'Access-Control-Allow-Origin': '*',
	'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
	'Access-Control-Allow-Headers':
		'Authorization, Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id, Last-Event-ID',
	'Access-Control-Expose-Headers': 'WWW-Authenticate, Mcp-Session-Id'
};

/**
 * The endpoint answers any origin: it reads no cookies, only the bearer token, so a browser-based
 * client (the MCP Inspector) gets nothing a page could not get without it.
 */
function withCors(response: Response) {
	const headers = new Headers(response.headers);
	for (const [name, value] of Object.entries(CORS_HEADERS)) headers.set(name, value);
	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers
	});
}

const METADATA_HEADERS = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'max-age=3600' };
const NOT_FOUND = () => new Response('Not found', { status: 404 });

function isPolicy(policy: DataPolicy | DataPolicyOptions | undefined): policy is DataPolicy {
	return !!policy && 'smallGroup' in policy;
}

export function createRumbleMcp<Principal, InitialContext>(
	options: RumbleMcpOptions<Principal, InitialContext>
) {
	const policy = isPolicy(options.policy) ? options.policy : dataPolicy(options.policy);
	const report = options.reportError;
	const executor = createExecutor({ yoga: options.yoga, policy, report });
	const build: ToolBuild = { policy, scopeArgument: options.scope?.argument };
	const resource = options.auth.resource ? new URL(options.auth.resource) : undefined;
	const oauth = resource ? createOAuth({ ...options.auth, resource }) : undefined;

	/** One request's tool calls. */
	interface Call {
		request: Request;
		principal: Principal;
		clientId: string | undefined;
		origin: string;
	}

	function contextOf({ call, scopeId }: { call: Call; scopeId: string | undefined }) {
		return options.graphqlContext({ request: call.request, principal: call.principal, scopeId });
	}

	/** Runs an operation's source, checked (and its validation the app's) and redacted. */
	function runQuery({
		call,
		scopeId,
		source,
		variables
	}: {
		call: Call;
		scopeId: string | undefined;
		source: string;
		variables: Record<string, unknown>;
	}) {
		const initialContext = contextOf({ call, scopeId });
		const { document, operation } = checkedQuery({
			policy,
			schema: executor.schema(initialContext),
			query: source,
			variables,
			validateDocument: (candidate) =>
				executor.validationProblems({ initialContext, document: candidate })
		});
		return executor.runRedacted({ initialContext, document, operation, variables });
	}

	/** Runs an app tool's own query as it is, unredacted. */
	function runUnredactedQuery({
		call,
		scopeId,
		source,
		variables
	}: {
		call: Call;
		scopeId: string | undefined;
		source: string;
		variables: Record<string, unknown>;
	}) {
		const initialContext = contextOf({ call, scopeId });
		const { document } = checkedQuery({
			policy: dataPolicy(),
			schema: executor.schema(initialContext),
			query: source,
			variables
		});
		return executor.runUnredacted({ initialContext, document, variables });
	}

	function toolContext({ call, scopeId }: { call: Call; scopeId: string | undefined }) {
		return {
			principal: call.principal,
			scopeId,
			origin: call.origin,
			query: (source: string, variables: Record<string, unknown> = {}) =>
				runQuery({ call, scopeId, source, variables }),
			queryUnredacted: (source: string, variables: Record<string, unknown> = {}) =>
				runUnredactedQuery({ call, scopeId, source, variables })
		} satisfies ToolContext<Principal>;
	}

	/** Runs `fn`, answering its result or the refusal it threw. */
	async function settled(fn: () => Promise<unknown>) {
		try {
			return { result: answerOf(await fn()), outcome: 'OK' as const, message: undefined };
		} catch (error) {
			const failure = failureOf({ error, report });
			return { result: refusal(failure.message), ...failure };
		}
	}

	/**
	 * Runs one tool call about a scope: checks the caller may work there, runs `fn`, and records
	 * the call with how it ended. A call about a scope the caller may not use is not recorded: the
	 * log is that scope's.
	 */
	async function inScope({
		call,
		tool,
		args,
		scopeId,
		fn
	}: {
		call: Call;
		tool: string;
		args: Record<string, unknown>;
		scopeId: string | undefined;
		fn: () => Promise<unknown>;
	}): Promise<CallToolResult> {
		const scope = options.scope;
		if (!scope || scopeId === undefined) return (await settled(fn)).result;
		try {
			await scope.assertAllowed({ principal: call.principal, scopeId });
		} catch (error) {
			return refusal(failureOf({ error, report }).message);
		}
		const started = Date.now();
		const { result, outcome, message } = await settled(fn);
		await options
			.onCall?.({
				principal: call.principal,
				clientId: call.clientId,
				scopeId,
				tool,
				arguments: args,
				outcome,
				message,
				durationMs: Date.now() - started
			})
			.catch((error) => report('Recording an MCP call failed', error));
		return result;
	}

	/** The scope argument's schema, for tools taking it. */
	function scopeShape(): Record<string, z.ZodString> {
		const scope = options.scope;
		return scope ? { [scope.argument]: z.string().min(1).describe(scope.description) } : {};
	}

	/** Splits a tool's input into its scope and its own arguments. */
	function splitScope(input: Record<string, unknown>) {
		const argument = options.scope?.argument;
		if (!argument) return { scopeId: undefined, args: input };
		const { [argument]: scopeId, ...args } = input;
		return { scopeId: z.string().min(1).parse(scopeId), args };
	}

	function registerCoreTools({ server, call }: { server: McpServer; call: Call }) {
		server.registerTool(
			'whoami',
			{
				description: 'Who you act as and where you can work. Call this first.',
				annotations: READ_ONLY
			},
			async () => (await settled(() => options.whoami(call.principal))).result
		);

		server.registerTool(
			'graphql_schema',
			{
				description:
					'Describes the GraphQL API for graphql_query. Without a type: the root queries and their arguments. With a type name: its fields, each marked when it reads [redacted] or is a count shown only for groups large enough, or the fields of an input type or the values of an enum.',
				inputSchema: z.object({
					type: z.string().optional().describe('A type name, or none for the root queries.')
				}),
				annotations: READ_ONLY
			},
			({ type }) =>
				answerOf(
					describeSchema({
						policy,
						schema: executor.schema(contextOf({ call, scopeId: undefined })),
						typeName: type
					})
				)
		);

		server.registerTool(
			'graphql_query',
			{
				description:
					'Runs one read-only GraphQL query with your rights, for anything the other tools do not cover. Personal data in the answer reads [redacted]. Lists take where, orderBy (asc/desc), limit and offset, but not on redacted fields; see graphql_schema.',
				inputSchema: z.object({
					...scopeShape(),
					query: z.string().min(1).describe('A GraphQL document with exactly one query operation.'),
					variables: z.record(z.string(), z.unknown()).optional()
				}),
				annotations: READ_ONLY
			},
			(input) => {
				const { scopeId, args } = splitScope(input);
				const { query, variables } = z
					.object({ query: z.string(), variables: z.record(z.string(), z.unknown()).optional() })
					.parse(args);
				return inScope({
					call,
					tool: 'graphql_query',
					args,
					scopeId,
					fn: () => runQuery({ call, scopeId, source: query, variables: variables ?? {} })
				});
			}
		);
	}

	/** Runs a call of a mutation tool: a preview while it needs confirming, else the mutation. */
	function callMutationTool({
		call,
		tool,
		input
	}: {
		call: Call;
		tool: MutationTool;
		input: unknown;
	}) {
		const { scopeId, args, confirmed } = mutationInput({ build, input });
		return inScope({
			call,
			tool: tool.name,
			args,
			scopeId,
			fn: () => {
				if (needsConfirmation({ tool, args }) && !confirmed) {
					return Promise.resolve(previewOf({ tool, args }));
				}
				const { document, operation, variables } = mutationOperation({
					build,
					tool,
					args,
					scopeId
				});
				const initialContext = contextOf({ call, scopeId });
				return executor.runRedacted({ initialContext, document, operation, variables });
			}
		});
	}

	function registerMutationTools({ server, call }: { server: McpServer; call: Call }) {
		const schema = executor.schema(contextOf({ call, scopeId: undefined }));
		const { tools, problems } = mutationToolsOf({ build, schema });
		for (const problem of problems) {
			report('An MCP tool cannot be offered', new Error(problem));
		}
		for (const tool of tools) {
			server.registerTool(
				tool.name,
				{
					description: tool.description,
					inputSchema: fromJsonSchema(tool.inputSchema),
					annotations: toolAnnotations(tool)
				},
				(input) => callMutationTool({ call, tool, input })
			);
		}
	}

	function registerAppTools({ server, call }: { server: McpServer; call: Call }) {
		const registrar: ToolRegistrar<Principal> = {
			add: (tool) => {
				const scoped = tool.scoped && !!options.scope;
				server.registerTool(
					tool.name,
					{
						description: tool.description,
						inputSchema: scoped ? tool.input.extend(scopeShape()) : tool.input,
						annotations: tool.annotations
					},
					(input: Record<string, unknown>) => {
						const { scopeId, args } = scoped
							? splitScope(input)
							: { scopeId: undefined, args: input };
						return inScope({
							call,
							tool: tool.name,
							args,
							scopeId,
							fn: () => tool.run(args, toolContext({ call, scopeId }))
						});
					}
				);
			}
		};
		for (const tool of options.tools ?? []) tool.register(registrar);
	}

	function createServer(call: Call) {
		const server = new McpServer(
			{ name: options.name, version: options.version },
			{ instructions: options.instructions }
		);
		registerCoreTools({ server, call });
		registerAppTools({ server, call });
		registerMutationTools({ server, call });
		return server;
	}

	/** Serves one MCP request: 404 while off, a 401 challenge without a valid token. */
	async function handle(request: Request): Promise<Response> {
		if (!oauth || !resource) return NOT_FOUND();
		const resourceMetadataUrl = getOAuthProtectedResourceMetadataUrl(resource);
		let authInfo;
		let principal: Principal | undefined;
		try {
			authInfo = await verifyBearerToken(request.headers.get('authorization'), {
				verifier: {
					verifyAccessToken: async (token) => {
						const verified = await oauth.verify(token);
						principal = verified.extra.principal;
						return verified;
					}
				},
				expectedResource: resource,
				resourceMetadataUrl
			});
		} catch (failure) {
			return withCors(bearerAuthChallengeResponse(failure, { resourceMetadataUrl }));
		}
		if (principal === undefined) return NOT_FOUND();
		const call: Call = { request, principal, clientId: authInfo.clientId, origin: resource.origin };
		const handler = createMcpHandler(() => createServer(call), { responseMode: 'json' });
		const serve = () => handler.fetch(request, { authInfo });
		return withCors(await (options.aroundRequest ? options.aroundRequest(serve) : serve()));
	}

	return {
		/** Whether the MCP server is on (`auth.resource` is set). */
		enabled: !!resource,
		/** The endpoint's path, e.g. `/mcp`, for the app's router and session handling. */
		path: resource?.pathname,
		handle,
		/** The CORS preflight. */
		preflight: () =>
			resource ? new Response(null, { status: 204, headers: CORS_HEADERS }) : NOT_FOUND(),
		/**
		 * `/.well-known/oauth-protected-resource[/<path>]`: the RFC 9728 metadata naming the provider
		 * clients sign in with. `path` is what follows the well-known prefix.
		 */
		async protectedResourceMetadata(path: string | undefined) {
			if (!oauth?.resourceOfMetadataPath(path)) return NOT_FOUND();
			return Response.json(await oauth.protectedResourceMetadata(), {
				headers: METADATA_HEADERS
			});
		},
		/**
		 * `/.well-known/oauth-authorization-server`: the provider's metadata, for clients of the
		 * 2025-03 revision, which look for it on the MCP server's own origin.
		 */
		async authorizationServerMetadata() {
			if (!oauth) return NOT_FOUND();
			return Response.json(await oauth.authorizationServerMetadata(), {
				headers: METADATA_HEADERS
			});
		}
	};
}

export type RumbleMcp = ReturnType<typeof createRumbleMcp>;

export { McpRefusal };
