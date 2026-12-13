/**
 * What the native client does when the server turns its token down (HTTP 401, or a
 * WebSocket closed with 4403): refresh the token, and only if that can't help, ask the
 * user to sign in again, in a dialog over the page they are on. Requests wait meanwhile
 * (the auth exchange holds them), so nothing typed or queued offline is lost.
 */

import {
	accessTokenNeedsRefresh,
	currentSubject,
	refreshTokens,
	signOut,
	tauriLogin,
	tokenAgeMs
} from '#lib/platform/oidc';
import { setClearOfflineCacheMarker } from '#lib/helpers/clearOfflineCacheMarker';

/**
 * A token younger than this that the server still rejects was not rejected for being
 * old, so refreshing it again would only loop. The user is asked instead.
 */
const FRESH_TOKEN_MS = 30_000;

export type ReauthReason =
	/** The session ran out and couldn't be refreshed (refresh token expired or revoked) */
	| 'expired'
	/** The server rejected a token that had just been issued */
	| 'rejected';

type Prompt = {
	reason: ReauthReason;
	/** What the server said, e.g. its WWW-Authenticate header, for the details section */
	detail?: string;
};

let prompt = $state<Prompt | null>(null);
let waiting: { resolve: () => void } | null = null;
let recovering: Promise<void> | null = null;

/** The sign in again dialog's state, null while it is closed */
export function getReauthPrompt(): Prompt | null {
	return prompt;
}

function askToSignInAgain(reason: ReauthReason, detail?: string): Promise<void> {
	prompt = { reason, detail };
	return new Promise<void>((resolve) => {
		waiting = { resolve };
	});
}

/**
 * Runs the interactive sign in for the dialog. Resolves once signed in; if it was another
 * account, restarts the app with an empty cache instead, as for a sign out.
 */
export async function signInAgain(signal?: AbortSignal): Promise<void> {
	const previous = currentSubject();
	await tauriLogin(signal);
	if (previous && currentSubject() !== previous) {
		setClearOfflineCacheMarker();
		window.location.replace('/');
		return;
	}
	prompt = null;
	waiting?.resolve();
	waiting = null;
}

/** The dialog's sign out: the waiting requests are dropped with the page */
export async function signOutFromPrompt(): Promise<void> {
	await signOut();
}

/**
 * Called after the server rejected the token. Resolves when it is worth retrying (a new
 * token, or the provider is unreachable and the request will fail as offline anyway).
 * Concurrent callers share one recovery, so a burst of 401s opens one dialog.
 */
export function recoverSession(detail?: string): Promise<void> {
	recovering ??= (async () => {
		try {
			if (tokenAgeMs() < FRESH_TOKEN_MS && !accessTokenNeedsRefresh()) {
				await askToSignInAgain('rejected', detail);
				return;
			}
			const outcome = await refreshTokens();
			if (outcome === 'refreshed' || outcome === 'offline') return;
			await askToSignInAgain('expired', detail);
		} finally {
			recovering = null;
		}
	})();
	return recovering;
}

/** Resolves once no recovery is running, e.g. before a WebSocket reconnect */
export function sessionRecovered(): Promise<void> {
	return recovering ?? Promise.resolve();
}
