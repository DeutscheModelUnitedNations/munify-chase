import { exportJWK, generateKeyPair, SignJWT, type JWK, type JWTPayload } from 'jose';
import type { RequestEvent } from '@sveltejs/kit';
import { beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';

const ISSUER = 'https://idp.example/oidc';
const DISPLAY_APP = 'chase-kiosk';
const WEB_APP = 'chase';
/** An API resource both apps' access tokens can name as their audience */
const SHARED_RESOURCE = 'https://api.example';

const { upsertUserFromClaims } = vi.hoisted(() => ({ upsertUserFromClaims: vi.fn() }));

vi.mock('$app/env', () => ({ building: false }));
vi.mock('$app/env/private', () => ({ OIDC_KIOSK_CLIENT_IDS: 'chase-kiosk' }));
vi.mock('$app/env/public', () => ({
	PUBLIC_OIDC_AUTHORITY: 'https://idp.example/oidc/.well-known/openid-configuration'
}));
vi.mock('#lib/logger', () => ({ logger: { error: vi.fn() } }));
vi.mock('./OIDC', () => ({ upsertUserFromClaims }));

const { kioskOIDCHandle, authorizedParty } = await import('./kioskOIDC');
const { hashDisplaySecret } = await import('./displaySecret');

let privateKey: CryptoKey;
let jwk: JWK;

beforeAll(async () => {
	const pair = await generateKeyPair('RS256');
	privateKey = pair.privateKey;
	jwk = { ...(await exportJWK(pair.publicKey)), kid: 'test', alg: 'RS256' };
	vi.stubGlobal('fetch', (input: string | URL | Request) => {
		const url = String(input instanceof Request ? input.url : input);
		if (url.endsWith('/.well-known/openid-configuration')) {
			return Promise.resolve(Response.json({ issuer: ISSUER, jwks_uri: `${ISSUER}/jwks` }));
		}
		if (url === `${ISSUER}/jwks`) return Promise.resolve(Response.json({ keys: [jwk] }));
		return Promise.resolve(new Response(null, { status: 404 }));
	});
});

beforeEach(() => upsertUserFromClaims.mockReset());

let issuedAt = Math.floor(Date.now() / 1000) - 60;

/** A token signed by the provider, each one issued a second after the last */
const signed = (claims: JWTPayload, audience: string, subject = 'user') =>
	new SignJWT({ email: 'user@dmun.de', ...claims })
		.setProtectedHeader({ alg: 'RS256', kid: 'test' })
		.setIssuer(ISSUER)
		.setAudience(audience)
		.setSubject(subject)
		.setIssuedAt(++issuedAt)
		.setExpirationTime('1h')
		.sign(privateKey);

/** An access token `client` got for `resource`, as Logto issues them */
const accessToken = (client: string, resource = SHARED_RESOURCE) =>
	signed({ client_id: client }, resource);

/** Runs the handle over a request with these cookies and headers, and its locals after */
async function handled({
	cookies = {},
	headers = {}
}: {
	cookies?: Record<string, string>;
	headers?: Record<string, string>;
}) {
	const event = {
		cookies: { get: (name: string) => cookies[name] },
		request: new Request('http://localhost/api/graphql', { headers }),
		locals: {}
	} as unknown as RequestEvent;
	await kioskOIDCHandle({ event, resolve: () => Promise.resolve(new Response()) });
	return event.locals as {
		isKioskSession?: boolean;
		kioskDisplay?: { id: string; secretHash: string };
		oidc?: { user: { sub?: string } };
	};
}

const cookie = (token: string) => ({ cookies: { auth_oidc_access_token: token } });
const bearer = (token: string) => ({ headers: { authorization: `Bearer ${token}` } });

describe('authorizedParty', () => {
	test('reads azp, then client_id', () => {
		expect(authorizedParty({ azp: 'a', client_id: 'b' }, 'access')).toBe('a');
		expect(authorizedParty({ client_id: 'b', aud: 'c' }, 'access')).toBe('b');
	});

	test("takes a single aud for an ID token's client, never for an access token's", () => {
		expect(authorizedParty({ aud: DISPLAY_APP }, 'id')).toBe(DISPLAY_APP);
		expect(authorizedParty({ aud: [DISPLAY_APP] }, 'id')).toBe(DISPLAY_APP);
		expect(authorizedParty({ aud: [DISPLAY_APP, WEB_APP] }, 'id')).toBeUndefined();
		expect(authorizedParty({ aud: DISPLAY_APP }, 'access')).toBeUndefined();
	});
});

describe('kioskOIDCHandle', () => {
	test("takes the display app's token from the cookie for a display's", async () => {
		const locals = await handled(cookie(await accessToken(DISPLAY_APP)));
		expect(locals.isKioskSession).toBe(true);
	});

	test("never takes another person's ID token claims into a display session", async () => {
		const bob = await signed({ client_id: DISPLAY_APP }, SHARED_RESOURCE, 'bob');
		const aliceId = await signed({ azp: DISPLAY_APP }, DISPLAY_APP, 'alice');
		const locals = await handled({
			cookies: { auth_oidc_id_token: aliceId },
			headers: { authorization: `Bearer ${bob}` }
		});
		expect(locals.isKioskSession).toBe(true);
		expect(locals.oidc?.user.sub).toBe('bob');
	});

	test('knows which display it is by the display cookie, and only a display', async () => {
		const id = 'bcdfghjkmnpqrtwz6789BCDFGHJKLM';
		const secret = 'x'.repeat(43);
		const display = { chase_display: `${id}.${secret}` };
		const locals = await handled({
			cookies: { auth_oidc_access_token: await accessToken(DISPLAY_APP), ...display }
		});
		expect(locals.kioskDisplay).toEqual({ id, secretHash: hashDisplaySecret(secret) });

		const web = await handled({
			cookies: { auth_oidc_access_token: await accessToken(WEB_APP), ...display }
		});
		expect(web.kioskDisplay).toBeUndefined();
		// A display without the cookie is a display session that is no display in particular
		expect((await handled(cookie(await accessToken(DISPLAY_APP)))).kioskDisplay).toBeUndefined();
	});

	test("takes the display app's token from an Authorization header for a display's", async () => {
		const locals = await handled(bearer(await accessToken(DISPLAY_APP)));
		expect(locals.isKioskSession).toBe(true);
		expect(locals.oidc?.user.sub).toBe('user');
	});

	test("takes the display app's ID token for a display's by its audience", async () => {
		const idToken = await signed({}, DISPLAY_APP);
		const locals = await handled({
			cookies: { auth_oidc_access_token: 'opaque', auth_oidc_id_token: idToken }
		});
		expect(locals.isKioskSession).toBe(true);
	});

	test('narrows a normal session that also carries a display token to a display', async () => {
		const locals = await handled({
			...cookie(await accessToken(WEB_APP)),
			...bearer(await accessToken(DISPLAY_APP))
		});
		expect(locals.isKioskSession).toBe(true);
	});

	test("leaves the web app's tokens alone, in either place", async () => {
		const own = await accessToken(WEB_APP);
		expect((await handled(cookie(own))).isKioskSession).toBeUndefined();
		expect((await handled(bearer(own))).isKioskSession).toBeUndefined();
	});

	test("does not take a token for a display's by its audience naming the display app", async () => {
		// Issued to the web app, whatever resource it names
		const locals = await handled(cookie(await accessToken(WEB_APP, DISPLAY_APP)));
		expect(locals.isKioskSession).toBeUndefined();
	});

	test('upserts the user once per token, not on every request', async () => {
		const first = await accessToken(DISPLAY_APP);
		await handled(cookie(first));
		await handled(cookie(first));
		expect(upsertUserFromClaims).toHaveBeenCalledTimes(1);

		await handled(cookie(await accessToken(DISPLAY_APP)));
		expect(upsertUserFromClaims).toHaveBeenCalledTimes(2);
	});

	test('tries the upsert again after it failed', async () => {
		const token = await accessToken(DISPLAY_APP);
		upsertUserFromClaims.mockRejectedValueOnce(new Error('database down'));
		await handled(cookie(token));
		await handled(cookie(token));
		expect(upsertUserFromClaims).toHaveBeenCalledTimes(2);
	});

	test.each([
		['an error page', () => new Response('Bad gateway', { status: 502 })],
		['something that is no JSON', () => new Response('<html></html>')],
		['JSON that is no key set', () => Response.json({ error: 'unavailable' })]
	])('cannot tell whether a display is live while its keys are %s', async (_, answer) => {
		const token = await accessToken(DISPLAY_APP);
		vi.resetModules();
		vi.stubGlobal('fetch', (input: string | URL | Request) =>
			Promise.resolve(
				String(input instanceof Request ? input.url : input).endsWith('/openid-configuration')
					? Response.json({ issuer: ISSUER, jwks_uri: `${ISSUER}/jwks` })
					: answer()
			)
		);
		try {
			const { isDisplaySessionLive } = await import('./kioskOIDC');
			await expect(isDisplaySessionLive({ accessToken: token })).rejects.toThrow();
		} finally {
			vi.unstubAllGlobals();
		}
	});

	test('signs a request out when it cannot check its token, instead of keeping its session', async () => {
		const token = await accessToken(WEB_APP);
		vi.resetModules();
		vi.stubGlobal('fetch', () => Promise.reject(new TypeError('fetch failed')));
		try {
			const { kioskOIDCHandle: fresh } = await import('./kioskOIDC');
			const event = {
				cookies: { get: (name: string) => (name === 'auth_oidc_access_token' ? token : undefined) },
				request: new Request('http://localhost/api/graphql'),
				locals: { oidc: { user: { sub: 'user' } } }
			} as unknown as RequestEvent;
			await fresh({ event, resolve: () => Promise.resolve(new Response()) });
			expect(event.locals.oidc).toBeUndefined();
			expect(event.locals.isKioskSession).toBeUndefined();
		} finally {
			vi.unstubAllGlobals();
		}
	});
});
