import { exportJWK, generateKeyPair, SignJWT, type JWK } from 'jose';
import type { RequestEvent } from '@sveltejs/kit';
import { beforeAll, describe, expect, test, vi } from 'vitest';

const ISSUER = 'https://idp.example/oidc';
const DISPLAY_APP = 'chase-kiosk';

vi.mock('$app/env', () => ({ building: false }));
vi.mock('$app/env/private', () => ({ OIDC_KIOSK_TRUSTED_AUDIENCES: DISPLAY_APP }));
vi.mock('$app/env/public', () => ({
	PUBLIC_OIDC_AUTHORITY: `${ISSUER}/.well-known/openid-configuration`
}));
vi.mock('./OIDC', () => ({ upsertUserFromClaims: vi.fn() }));

const { kioskOIDCHandle } = await import('./kioskOIDC');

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

/** An access token for `audience`, signed by the provider */
const token = (audience: string) =>
	new SignJWT({ email: 'user@dmun.de' })
		.setProtectedHeader({ alg: 'RS256', kid: 'test' })
		.setIssuer(ISSUER)
		.setAudience(audience)
		.setSubject('user')
		.setIssuedAt()
		.setExpirationTime('1h')
		.sign(privateKey);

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
	return event.locals as { isKioskSession?: boolean; oidc?: { user: { sub?: string } } };
}

describe('kioskOIDCHandle', () => {
	test("takes the display app's token from the cookie for a display's", async () => {
		const locals = await handled({ cookies: { auth_oidc_access_token: await token(DISPLAY_APP) } });
		expect(locals.isKioskSession).toBe(true);
	});

	test("takes the display app's token from an Authorization header for a display's", async () => {
		const locals = await handled({
			headers: { authorization: `Bearer ${await token(DISPLAY_APP)}` }
		});
		expect(locals.isKioskSession).toBe(true);
		expect(locals.oidc?.user.sub).toBe('user');
	});

	test('narrows a normal session that also carries a display token to a display', async () => {
		const locals = await handled({
			cookies: { auth_oidc_access_token: await token('chase') },
			headers: { authorization: `Bearer ${await token(DISPLAY_APP)}` }
		});
		expect(locals.isKioskSession).toBe(true);
	});

	test("leaves CHASE's own tokens alone, in either place", async () => {
		const own = await token('chase');
		expect((await handled({ cookies: { auth_oidc_access_token: own } })).isKioskSession).toBe(
			undefined
		);
		expect((await handled({ headers: { authorization: `Bearer ${own}` } })).isKioskSession).toBe(
			undefined
		);
	});
});
