import { beforeEach, describe, expect, test, vi } from 'vitest';
import { logger } from '#lib/logger';

const env = vi.hoisted(() => ({}) as Record<string, string | undefined>);

vi.mock('$app/env/private', () => ({
	OIDC_ROLE_CLAIM: 'roles',
	get LINK_REMOTE_URL() {
		return env.LINK_REMOTE_URL;
	},
	get LINK_REMOTE_RESOURCE() {
		return env.LINK_REMOTE_RESOURCE;
	},
	get LINK_RESOURCE() {
		return env.LINK_RESOURCE;
	},
	get OIDC_M2M_CLIENT_ID() {
		return env.OIDC_M2M_CLIENT_ID;
	},
	get OIDC_M2M_CLIENT_SECRET() {
		return env.OIDC_M2M_CLIENT_SECRET;
	}
}));
vi.mock('$app/env/public', () => ({ PUBLIC_OIDC_AUTHORITY: 'https://idp.example' }));

const {
	isMachineToken,
	isSafeRemoteUrl,
	linkAccessToken,
	linkConfig,
	linkTokenVerdict,
	rolesOfToken
} = await import('./linkAuth');

describe('rolesOfToken', () => {
	test('grants the link role through the role claim, in either shape', () => {
		expect(rolesOfToken({ roles: ['delegator'] })).toEqual(['delegator']);
		expect(rolesOfToken({ roles: [{ name: 'delegator' }] })).toEqual(['delegator']);
		expect(rolesOfToken({ roles: { delegator: {} } })).toEqual(['delegator']);
	});

	test('grants it as a scope, which is how Logto hands an M2M app its permissions', () => {
		expect(rolesOfToken({ scope: 'read delegator' })).toEqual(['delegator']);
	});

	test('grants nothing it does not know', () => {
		expect(rolesOfToken({ roles: ['chase'], scope: 'chase other' })).toEqual([]);
		expect(rolesOfToken({})).toEqual([]);
	});
});

describe('linkConfig', () => {
	const complete = {
		LINK_REMOTE_URL: 'https://delegator.example/some/path',
		LINK_REMOTE_RESOURCE: 'https://delegator.example/api',
		LINK_RESOURCE: 'https://chase.example/api',
		OIDC_M2M_CLIENT_ID: 'client',
		OIDC_M2M_CLIENT_SECRET: 'secret'
	};

	beforeEach(() => {
		for (const key of Object.keys(env)) delete env[key];
	});

	test('is off while the remote instance is not configured', () => {
		expect(linkConfig()).toBeUndefined();
	});

	test("answers the configuration, the remote's origin only", () => {
		Object.assign(env, complete);
		expect(linkConfig()).toEqual({
			remoteUrl: 'https://delegator.example',
			remoteResource: 'https://delegator.example/api',
			resource: 'https://chase.example/api',
			clientId: 'client',
			clientSecret: 'secret'
		});
	});

	test('is off and warns while only partly configured', () => {
		const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {});
		Object.assign(env, complete, { OIDC_M2M_CLIENT_SECRET: undefined, LINK_RESOURCE: '' });
		expect(linkConfig()).toBeUndefined();
		expect(warn).toHaveBeenCalledWith(expect.any(String), {
			missing: ['LINK_RESOURCE', 'OIDC_M2M_CLIENT_SECRET']
		});
		warn.mockRestore();
	});
});

describe('isMachineToken', () => {
	test('takes a client credentials token, whose subject is the client', () => {
		expect(isMachineToken({ sub: 'm2m-app', client_id: 'm2m-app', scope: 'delegator' })).toBe(true);
	});

	test("never takes a person's token, whatever it grants", () => {
		expect(isMachineToken({ sub: 'user-1', client_id: 'web-app', scope: 'delegator' })).toBe(false);
		expect(isMachineToken({ sub: 'user-1', scope: 'delegator' })).toBe(false);
	});
});

describe('linkTokenVerdict', () => {
	const machine = { sub: 'm2m-app', client_id: 'm2m-app' };

	test('accepts a machine token granting the link role', () => {
		expect(linkTokenVerdict({ ...machine, scope: 'read delegator' })).toEqual({ accepted: true });
	});

	test('says a machine token lacks the link role, naming the scopes it has', () => {
		expect(linkTokenVerdict({ ...machine, scope: 'read other' })).toMatchObject({
			accepted: false,
			reason: 'it grants no link role',
			scope: 'read other',
			roles: [],
			subjectIsClient: true
		});
	});

	test("says a person's token is no machine token, whatever it grants", () => {
		expect(
			linkTokenVerdict({ sub: 'user-1', client_id: 'web-app', scope: 'delegator' })
		).toMatchObject({
			accepted: false,
			reason: 'it is not a machine token',
			hasClientId: true,
			subjectIsClient: false
		});
		expect(linkTokenVerdict({ sub: 'user-1', scope: 'delegator' })).toMatchObject({
			accepted: false,
			hasClientId: false,
			scope: 'delegator'
		});
	});
});

describe('isSafeRemoteUrl', () => {
	test('takes https, and http only on this machine', () => {
		expect(isSafeRemoteUrl('https://chase.example.org')).toBe(true);
		expect(isSafeRemoteUrl('http://localhost:5173')).toBe(true);
		expect(isSafeRemoteUrl('http://127.0.0.1:5174')).toBe(true);
		expect(isSafeRemoteUrl('http://chase.example.org')).toBe(false);
		expect(isSafeRemoteUrl('not a url')).toBe(false);
	});
});

describe('linkAccessToken', () => {
	const config = {
		remoteUrl: 'https://delegator.example',
		remoteResource: 'https://delegator.example/api',
		resource: 'https://chase.example/api',
		clientId: 'chase',
		clientSecret: 'secret'
	};

	test('asks once for all who ask at the same time, again after a failure, and keeps it', async () => {
		let tokenRequests = 0;
		vi.stubGlobal('fetch', (url: URL | string) => Promise.resolve(answer(String(url))));
		const answer = (url: string) => {
			if (url.includes('.well-known')) {
				return Response.json({
					issuer: 'https://idp.example',
					jwks_uri: 'https://idp.example/jwks',
					token_endpoint: 'https://idp.example/token'
				});
			}
			tokenRequests++;
			if (tokenRequests === 1) return new Response('busy', { status: 503 });
			return Response.json({ access_token: `token-${tokenRequests}`, expires_in: 3600 });
		};
		const ask = () => Promise.allSettled(Array.from({ length: 20 }, () => linkAccessToken(config)));

		expect((await ask()).every((result) => result.status === 'rejected')).toBe(true);
		expect(tokenRequests).toBe(1);

		const tokens = await ask();
		expect(new Set(tokens.map((result) => result.status === 'fulfilled' && result.value))).toEqual(
			new Set(['token-2'])
		);
		expect(await linkAccessToken(config)).toBe('token-2');
		expect(tokenRequests).toBe(2);
		vi.unstubAllGlobals();
	});
});
