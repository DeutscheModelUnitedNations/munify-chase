import { describe, expect, test, vi } from 'vitest';
import { isHttpError, isRedirect } from '@sveltejs/kit';

vi.mock('$app/env', () => ({ dev: false }));

const { POST } = await import('./+server');

type Event = Parameters<typeof POST>[0];

const ID = 'bcdfghjkmnpqrtwz6789BCDFGHJKLM';
const SECRET = 'x'.repeat(43);

function call(body: string | URLSearchParams, contentType: string) {
	const cookies = new Map<string, { value: string; options: Record<string, unknown> }>();
	const event = {
		request: new Request('http://localhost/api/kiosk/session', {
			method: 'POST',
			headers: { 'content-type': contentType },
			body
		}),
		cookies: {
			set: (name: string, value: string, options: Record<string, unknown>) =>
				cookies.set(name, { value, options })
		}
	} as unknown as Event;
	return { cookies, result: Promise.resolve(POST(event)).catch((thrown: unknown) => thrown) };
}

describe('POST /api/kiosk/session', () => {
	test('JSON sets the session cookies, never a refresh token, and answers 204', async () => {
		const { cookies, result } = call(
			JSON.stringify({ accessToken: 'at', idToken: 'it', expiresIn: 300 }),
			'application/json'
		);
		expect(((await result) as Response).status).toBe(204);
		expect([...cookies.keys()].sort()).toEqual([
			'auth_oidc_access_token',
			'auth_oidc_expires_in',
			'auth_oidc_id_token'
		]);
		expect(cookies.get('auth_oidc_access_token')).toEqual({
			value: 'at',
			options: { path: '/', httpOnly: true, sameSite: 'lax', secure: true, maxAge: 300 }
		});
	});

	test('a form post sets the display cookie and redirects to the kiosk page of its device', async () => {
		const form = new URLSearchParams({ accessToken: 'at', deviceId: ID, deviceSecret: SECRET });
		const { cookies, result } = call(form, 'application/x-www-form-urlencoded');
		const thrown = await result;
		expect(isRedirect(thrown) && thrown.status === 303 && thrown.location).toBe(
			`/kiosk?deviceId=${ID}`
		);
		expect([...cookies.keys()].sort()).toEqual(['auth_oidc_access_token', 'chase_display']);
		expect(cookies.get('chase_display')?.value).toBe(`${ID}.${SECRET}`);
		expect(cookies.get('chase_display')?.options).toMatchObject({ httpOnly: true, secure: true });
	});

	test('a device id needs its secret, and both their shape', async () => {
		for (const fields of [
			{ deviceId: ID },
			{ deviceSecret: SECRET },
			{ deviceId: 'a b', deviceSecret: SECRET },
			{ deviceId: ID, deviceSecret: 'short' }
		]) {
			const { cookies, result } = call(
				JSON.stringify({ accessToken: 'at', ...fields }),
				'application/json'
			);
			const thrown = await result;
			expect(isHttpError(thrown) && thrown.status).toBe(400);
			expect(cookies.size).toBe(0);
		}
	});

	test('a missing access token or a broken body is a 400', async () => {
		for (const { result } of [
			call(JSON.stringify({ idToken: 'it' }), 'application/json'),
			call('{not json', 'application/json')
		]) {
			const thrown = await result;
			expect(isHttpError(thrown) && thrown.status).toBe(400);
		}
	});
});
