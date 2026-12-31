import { describe, expect, test } from 'vitest';
import { isOwnOrigin, requestOrigin, toHeaders } from './nodeHeaders';

describe('toHeaders', () => {
	test('copies single headers and joins repeated ones', () => {
		const headers = toHeaders({
			host: 'a.example',
			'set-cookie': ['a=1', 'b=2'],
			empty: undefined
		});
		expect(headers.get('host')).toBe('a.example');
		expect(headers.get('set-cookie')).toBe('a=1, b=2');
		expect(headers.has('empty')).toBe(false);
	});
});

describe('requestOrigin', () => {
	test('prefers the configured origin', () => {
		expect(requestOrigin({ headers: { host: 'a.example' }, origin: 'https://b.example' })).toBe(
			'https://b.example'
		);
	});

	test('reads the proxy headers, the first of repeated ones', () => {
		expect(
			requestOrigin({
				headers: {
					'x-forwarded-proto': 'http',
					'x-forwarded-host': ['c.example', 'd'],
					'x-port': '8080'
				},
				protocolHeader: 'X-Forwarded-Proto',
				hostHeader: 'X-Forwarded-Host',
				portHeader: 'X-Port'
			})
		).toBe('http://c.example:8080');
	});

	test('falls back to the host header, https and no port', () => {
		expect(requestOrigin({ headers: { host: 'a.example' }, hostHeader: 'x-forwarded-host' })).toBe(
			'https://a.example'
		);
		expect(requestOrigin({ headers: {} })).toBe('https://localhost');
	});
});

describe('isOwnOrigin', () => {
	const from = (origin: string | undefined, own = 'https://chase.example') =>
		isOwnOrigin({ origin, own, trusted: ['tauri://localhost'] });

	test('accepts our own pages, the trusted shell and what is no browser', () => {
		expect(from('https://chase.example')).toBe(true);
		expect(from('http://localhost:5173', 'https://localhost:5173')).toBe(true);
		expect(from('tauri://localhost')).toBe(true);
		expect(from(undefined)).toBe(true);
	});

	test.each([
		'https://other.example',
		'https://sub.chase.example',
		'https://chase.example:8443',
		'https://chase.example.evil.example',
		'null'
	])('refuses %s', (origin) => {
		expect(from(origin)).toBe(false);
	});

	test('refuses a request whose own host cannot be read', () => {
		expect(from('https://chase.example', 'https://[')).toBe(false);
	});
});
