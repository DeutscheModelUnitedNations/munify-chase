import type { RequestEvent } from '@sveltejs/kit';
import { describe, expect, test } from 'vitest';
import { securityHeaders } from './securityHeaders';

const run = (url: string, response: Response) =>
	securityHeaders({
		event: { url: new URL(url) } as RequestEvent,
		resolve: () => Promise.resolve(response)
	} as unknown as Parameters<typeof securityHeaders>[0]);

describe('securityHeaders', () => {
	test('go out with every answer', async () => {
		const { headers } = await run('https://chase.example/', new Response('ok'));
		expect(headers.get('x-content-type-options')).toBe('nosniff');
		expect(headers.get('x-frame-options')).toBe('SAMEORIGIN');
		expect(headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
		expect(headers.get('strict-transport-security')).toBe('max-age=31536000');
	});

	test('pin no plain http server to https', async () => {
		const { headers } = await run('http://localhost:5173/', new Response('ok'));
		expect(headers.has('strict-transport-security')).toBe(false);
	});

	test('reach a response whose headers are immutable', async () => {
		const response = await run('https://chase.example/', Response.redirect('https://x.example/'));
		expect(response.headers.get('x-frame-options')).toBe('SAMEORIGIN');
		expect(response.headers.get('location')).toBe('https://x.example/');
	});
});
