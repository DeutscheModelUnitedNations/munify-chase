import { error, redirect, type RequestEvent } from '@sveltejs/kit';
import { describe, expect, test } from 'vitest';
import { TAURI_ORIGIN, tauriCors } from './tauriCors';

function run(
	resolve: () => Response | Promise<Response>,
	init: ConstructorParameters<typeof Request>[1] & { origin?: string } = {}
) {
	const { origin = TAURI_ORIGIN, ...rest } = init;
	const request = new Request('https://chase.example/api/graphql', {
		...rest,
		headers: { origin, ...(rest.headers as Record<string, string>) }
	});
	return tauriCors({
		event: { request } as RequestEvent,
		resolve: () => Promise.resolve().then(resolve)
	} as unknown as Parameters<typeof tauriCors>[0]);
}

describe('tauriCors', () => {
	test('leaves other origins alone', async () => {
		const response = await run(() => new Response('ok'), { origin: 'https://evil.example' });
		expect(response.headers.get('access-control-allow-origin')).toBeNull();
	});

	test('answers the preflight with the requested headers', async () => {
		const response = await run(() => new Response('unreachable'), {
			method: 'OPTIONS',
			headers: { 'access-control-request-headers': 'authorization, content-type' }
		});
		expect(response.status).toBe(204);
		expect(response.headers.get('access-control-allow-origin')).toBe(TAURI_ORIGIN);
		expect(response.headers.get('access-control-allow-headers')).toBe(
			'authorization, content-type'
		);
	});

	test('adds the headers to a normal response', async () => {
		const response = await run(() => new Response('ok'));
		expect(response.headers.get('access-control-allow-origin')).toBe(TAURI_ORIGIN);
		expect(response.headers.get('access-control-allow-credentials')).toBe('true');
	});

	test('keeps the headers on a 401 thrown by a later handle', async () => {
		const response = await run(() => error(401, 'Invalid bearer token'));
		expect(response.status).toBe(401);
		expect(response.headers.get('access-control-allow-origin')).toBe(TAURI_ORIGIN);
		expect(await response.json()).toMatchObject({ message: 'Invalid bearer token' });
	});

	test('keeps the headers on a thrown redirect', async () => {
		const response = await run(() => redirect(302, '/login'));
		expect(response.status).toBe(302);
		expect(response.headers.get('location')).toBe('/login');
		expect(response.headers.get('access-control-allow-origin')).toBe(TAURI_ORIGIN);
	});

	test('copies a response whose headers are immutable', async () => {
		const immutable = Response.redirect('https://chase.example/elsewhere', 302);
		const response = await run(() => immutable);
		expect(response.headers.get('access-control-allow-origin')).toBe(TAURI_ORIGIN);
	});

	test('rethrows anything else', async () => {
		await expect(
			run(() => {
				throw new Error('boom');
			})
		).rejects.toThrow('boom');
	});
});
