import { describe, expect, it, vi } from 'vitest';
import { CombinedError } from '@urql/core';
import { GraphQLError } from 'graphql';

vi.mock('$app/env/public', () => ({
	PUBLIC_OIDC_AUTHORITY: 'https://auth.example.org/oidc/.well-known/openid-configuration',
	PUBLIC_OIDC_CLIENT_ID: 'chase'
}));

const { isAuthError } = await import('./nativeAuthExchange');

describe('isAuthError', () => {
	it('is true for a 401 from the server', () => {
		const error = new CombinedError({
			networkError: new Error('Unauthorized'),
			response: new Response(null, { status: 401 })
		});
		expect(isAuthError(error)).toBe(true);
	});

	it('is true for a request without a session', () => {
		const error = new CombinedError({ graphQLErrors: [new GraphQLError('Must be logged in')] });
		expect(isAuthError(error)).toBe(true);
	});

	it('is false for a network failure', () => {
		const error = new CombinedError({ networkError: new TypeError('Failed to fetch') });
		expect(isAuthError(error)).toBe(false);
	});

	it('is false for other errors', () => {
		const error = new CombinedError({ graphQLErrors: [new GraphQLError('Not found')] });
		expect(isAuthError(error)).toBe(false);
		const forbidden = new CombinedError({
			networkError: new Error('Forbidden'),
			response: new Response(null, { status: 403 })
		});
		expect(isAuthError(forbidden)).toBe(false);
	});
});
