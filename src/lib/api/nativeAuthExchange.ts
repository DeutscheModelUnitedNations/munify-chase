import { authExchange } from '@urql/exchange-auth';
import type { CombinedError } from '@urql/core';
import {
	accessTokenNeedsRefresh,
	getCachedAccessToken,
	hasStoredSession
} from '#lib/platform/oidc';
import { recoverSession } from '#lib/platform/session.svelte';

/**
 * Whether the server turned the request down for its credentials: the hook answers an
 * invalid or expired bearer token with a 401, a request without one gets "Must be logged in".
 */
export function isAuthError(error: CombinedError): boolean {
	if (error.response?.status === 401) return true;
	return error.graphQLErrors.some(
		(e) => e.message === 'Must be logged in' || e.extensions?.code === 'UNAUTHENTICATED'
	);
}

/** What the server said about the rejected token, shown in the dialog's details */
function describe(error: CombinedError): string {
	const response = error.response as Response | undefined;
	const challenge = response?.headers?.get?.('www-authenticate');
	if (response?.status) return [`HTTP ${response.status}`, challenge].filter(Boolean).join(': ');
	return error.message;
}

/**
 * Bearer auth for the native client. Adds the access token to every request, refreshes it
 * before it runs out, and on a 401 refreshes and retries once. When refreshing can't help
 * the user is asked to sign in again; requests wait for that instead of failing.
 */
export const nativeAuthExchange = authExchange((utils) => {
	let detail: string | undefined;
	return Promise.resolve({
		addAuthToOperation(operation) {
			const token = getCachedAccessToken();
			if (!token) return operation;
			return utils.appendHeaders(operation, { Authorization: `Bearer ${token}` });
		},
		willAuthError() {
			return accessTokenNeedsRefresh();
		},
		didAuthError(error) {
			if (!hasStoredSession() || !isAuthError(error)) return false;
			detail = describe(error);
			console.warn('[auth] the server rejected the access token:', detail);
			return true;
		},
		async refreshAuth() {
			await recoverSession(detail);
			detail = undefined;
		}
	});
});
