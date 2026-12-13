/**
 * OIDC session of the native (Tauri) client.
 *
 * Sign in is the PKCE authorization code flow in the system browser, with the
 * munify-chase:// deep link as redirect URI. tauri-plugin-single-instance (deep-link
 * feature) makes the OS hand that callback to the running instance via onOpenUrl
 * instead of starting a second process.
 *
 * The session is kept alive with the refresh token: shortly before the access token
 * expires, and whenever the app comes back (focus, network), it is refreshed. A failed
 * refresh is sorted into "offline" (try again later, keep the session) and "expired" (the
 * provider said no, the user has to sign in again, see `session.svelte.ts`).
 */

import { UserManager, OidcClient, WebStorageStateStore, User, ErrorResponse } from 'oidc-client-ts';
import { PUBLIC_OIDC_AUTHORITY, PUBLIC_OIDC_CLIENT_ID } from '$app/env/public';
import { setClearOfflineCacheMarker } from '#lib/helpers/clearOfflineCacheMarker';

const REDIRECT_URI = 'munify-chase://oidc-callback';
const AUTHORITY = PUBLIC_OIDC_AUTHORITY.replace(/\/\.well-known\/openid-configuration$/, '');
const USER_STORAGE_KEY = `oidc.user:${AUTHORITY}:${PUBLIC_OIDC_CLIENT_ID}`;

/** Refresh this long before the access token expires */
const REFRESH_LEAD_MS = 60_000;
/** A token this close to expiry is treated as expired, so it doesn't run out on the way */
const EXPIRY_SKEW_MS = 10_000;
/** After a refresh failed for lack of network, don't hammer the provider */
const OFFLINE_RETRY_MIN_MS = 15_000;
const OFFLINE_RETRY_MAX_MS = 5 * 60_000;

let _manager: UserManager | null = null;

// Synchronous in-memory copy of the stored user, so getCachedAccessToken() works from
// urql's and graphql-ws's synchronous callbacks.
let _currentUser: User | null = null;
/** When the current access token was obtained (sign in or refresh), for `tokenAgeMs` */
let _tokenObtainedAt = 0;

function readStoredUser(): User | null {
	const raw = localStorage.getItem(USER_STORAGE_KEY);
	if (!raw) return null;
	try {
		return User.fromStorageString(raw);
	} catch {
		return null;
	}
}

function adopt(user: User | null) {
	if (user?.access_token !== _currentUser?.access_token) _tokenObtainedAt = Date.now();
	_currentUser = user;
	scheduleRefresh();
}

// Pre-populate the cache synchronously before any component code runs, so the first
// getCachedAccessToken() on page load already has the stored session.
if (typeof window !== 'undefined') {
	_currentUser = readStoredUser();
	// Not "now": a token restored at start may be old, and must not count as a fresh one
	// the server rejected (see tokenAgeMs).
	_tokenObtainedAt = 0;

	// Another window of the app (the presentation window) refreshed or signed out: follow
	// it instead of refreshing with a refresh token the provider has already rotated.
	window.addEventListener('storage', (event) => {
		if (event.key !== USER_STORAGE_KEY) return;
		adopt(readStoredUser());
	});
}

function getUserManager(): UserManager {
	if (!_manager) {
		_manager = new UserManager({
			authority: AUTHORITY,
			client_id: PUBLIC_OIDC_CLIENT_ID,
			redirect_uri: REDIRECT_URI,
			scope: 'openid email profile offline_access',
			// Refreshing is scheduled here (scheduleRefresh), which also knows about
			// being offline and about other windows.
			automaticSilentRenew: false,
			userStore: new WebStorageStateStore({ store: window.localStorage }),
			stateStore: new WebStorageStateStore({ store: window.localStorage })
		});

		_manager.events.addUserLoaded((u) => adopt(u));
		_manager.events.addUserUnloaded(() => adopt(null));
	}
	return _manager;
}

function isExpiring(user: User, withinMs: number): boolean {
	if (!user.expires_at) return false;
	return user.expires_at * 1000 - Date.now() <= withinMs;
}

/** Returns a valid (non-expired) access token if one is cached, else null. */
export function getCachedAccessToken(): string | null {
	if (!_currentUser || _currentUser.expired) return null;
	return _currentUser.access_token;
}

/**
 * Whether this device holds a session: a token that is still valid, or a refresh token
 * that can get one. Also true while offline with an expired access token, so the app
 * opens with its cached data instead of sending the user to the sign in page.
 */
export function hasStoredSession(): boolean {
	if (!_currentUser) return false;
	return !_currentUser.expired || !!_currentUser.refresh_token;
}

/** Whether the access token has run out or is about to, so it needs a refresh first */
export function accessTokenNeedsRefresh(): boolean {
	return !!_currentUser?.refresh_token && isExpiring(_currentUser, EXPIRY_SKEW_MS);
}

/** How long ago the current access token was obtained. Infinity for one restored at start. */
export function tokenAgeMs(): number {
	return _tokenObtainedAt ? Date.now() - _tokenObtainedAt : Infinity;
}

/** The signed in account's subject, to notice a re-sign-in as somebody else */
export function currentSubject(): string | undefined {
	return _currentUser?.profile.sub;
}

export type RefreshOutcome = 'refreshed' | 'offline' | 'expired';

let _refreshing: Promise<RefreshOutcome> | null = null;
let _offlineUntil = 0;
let _offlineBackoffMs = OFFLINE_RETRY_MIN_MS;

/**
 * Whether a failed token request means the provider is out of reach, as opposed to it
 * answering with an OAuth error (invalid_grant: the refresh token was revoked or expired).
 */
function isNetworkFailure(error: unknown): boolean {
	if (error instanceof ErrorResponse) return false;
	if (!navigator.onLine) return true;
	// fetch rejects with a TypeError when it gets no response; oidc-client-ts wraps
	// timeouts in ErrorTimeout. A 5xx from the provider is no verdict on the session either.
	if (error instanceof TypeError) return true;
	const name = (error as { name?: string } | null)?.name;
	if (name === 'ErrorTimeout' || name === 'AbortError') return true;
	const message = error instanceof Error ? error.message : String(error);
	return /network|fetch|timed? ?out|5\d\d/i.test(message);
}

async function doRefresh(): Promise<RefreshOutcome> {
	const user = _currentUser;
	if (!user) return 'expired';
	if (!user.refresh_token) return user.expired ? 'expired' : 'refreshed';
	if (Date.now() < _offlineUntil) return 'offline';

	try {
		// With a refresh token, signinSilent uses the refresh_token grant (no iframe).
		await getUserManager().signinSilent();
		_offlineBackoffMs = OFFLINE_RETRY_MIN_MS;
		_offlineUntil = 0;
		return 'refreshed';
	} catch (error) {
		// Another window may have rotated the refresh token meanwhile.
		const stored = readStoredUser();
		if (stored && stored.refresh_token !== user.refresh_token && !stored.expired) {
			adopt(stored);
			return 'refreshed';
		}
		if (isNetworkFailure(error)) {
			_offlineUntil = Date.now() + _offlineBackoffMs;
			_offlineBackoffMs = Math.min(_offlineBackoffMs * 2, OFFLINE_RETRY_MAX_MS);
			scheduleRefresh();
			console.warn('[oidc] token refresh failed, provider unreachable:', error);
			return 'offline';
		}
		console.warn('[oidc] token refresh rejected:', error);
		return 'expired';
	}
}

/**
 * Gets a new access token with the refresh token. Concurrent callers share one request,
 * so a burst of 401s causes a single refresh (and a rotated refresh token is used once).
 */
export function refreshTokens(): Promise<RefreshOutcome> {
	_refreshing ??= doRefresh().finally(() => {
		_refreshing = null;
	});
	return _refreshing;
}

let _refreshTimer: ReturnType<typeof setTimeout> | null = null;

function scheduleRefresh() {
	if (typeof window === 'undefined') return;
	if (_refreshTimer) clearTimeout(_refreshTimer);
	_refreshTimer = null;
	const user = _currentUser;
	if (!user?.refresh_token || !user.expires_at) return;
	const dueIn = Math.max(user.expires_at * 1000 - Date.now() - REFRESH_LEAD_MS, 0);
	const retryIn = Math.max(_offlineUntil - Date.now(), 0);
	// setTimeout overflows past ~24.8 days; it is rescheduled after every refresh anyway.
	const delay = Math.min(Math.max(dueIn, retryIn), 2 ** 31 - 1);
	_refreshTimer = setTimeout(() => void refreshTokens(), delay);
}

/** Refresh right away if the token ran out while the app slept or was offline */
function refreshIfDue() {
	if (!_currentUser?.refresh_token) return;
	if (!isExpiring(_currentUser, REFRESH_LEAD_MS)) return;
	_offlineUntil = 0;
	void refreshTokens();
}

let _maintaining = false;

/**
 * Keeps the session fresh: schedules refreshes and catches up after sleep or an outage
 * (timers don't run while the machine sleeps). Call once at start, native client only.
 */
export function startSessionMaintenance() {
	if (_maintaining || typeof window === 'undefined') return;
	_maintaining = true;
	getUserManager();
	scheduleRefresh();
	refreshIfDue();
	window.addEventListener('online', refreshIfDue);
	window.addEventListener('focus', refreshIfDue);
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible') refreshIfDue();
	});
}

/** Forgets the stored session on this device, without leaving the page. */
export function clearTokens(): void {
	adopt(null);
	void getUserManager().removeUser();
}

/**
 * Signs out: revokes the refresh token at the provider (best effort, offline too),
 * forgets the session, and restarts the app on the sign in page with an empty offline
 * cache, so the next person on this device sees none of this account's data.
 */
export async function signOut(): Promise<void> {
	const manager = getUserManager();
	if (_currentUser?.refresh_token) {
		await Promise.race([
			manager.revokeTokens(['refresh_token']).catch(() => {}),
			new Promise((resolve) => setTimeout(resolve, 3000))
		]);
	}
	clearTokens();
	setClearOfflineCacheMarker();
	// A full load drops every module's in-memory state (current user, graphcache).
	window.location.replace('/');
}

async function bringWindowToFront() {
	const { getCurrentWebviewWindow } = await import('@tauri-apps/api/webviewWindow');
	const win = getCurrentWebviewWindow();
	await win.unminimize().catch(() => {});
	await win.show();
	await win.setFocus();
}

/**
 * Starts the PKCE login flow in Tauri:
 * 1. Use OidcClient.createSigninRequest() to build the authorization URL and
 *    store PKCE state in localStorage (window.location.assign is readonly in
 *    WebKit so UserManager.signinRedirect() cannot be used here).
 * 2. Open the authorization URL in the system browser.
 * 3. Wait for the deep-link callback via onOpenUrl.
 * 4. Call UserManager.signinRedirectCallback(url) — finds the PKCE state from
 *    the shared localStorage, exchanges the code for tokens, and stores the
 *    User object.
 */
export async function tauriLogin(signal?: AbortSignal): Promise<void> {
	const { openUrl } = await import('@tauri-apps/plugin-opener');
	const { onOpenUrl } = await import('@tauri-apps/plugin-deep-link');

	const manager = getUserManager();

	// Both OidcClient and UserManager use the same stateStore key format, so
	// signinRedirectCallback() below finds the state createSigninRequest stored.
	const client = new OidcClient(manager.settings);
	const req = await client.createSigninRequest({});
	const authUrl = req.url;

	return new Promise<void>((resolve, reject) => {
		let done = false;
		let unlistener: (() => void) | undefined;

		const onAbort = () => {
			if (done) return;
			done = true;
			unlistener?.();
			reject(new DOMException('Login cancelled', 'AbortError'));
		};
		signal?.addEventListener('abort', onAbort, { once: true });

		async function handleCallbackUrl(url: string) {
			if (done) return;
			done = true;
			unlistener?.();
			signal?.removeEventListener('abort', onAbort);
			try {
				await manager.signinRedirectCallback(url);
				// Bring the app window back to front after the browser redirect.
				await bringWindowToFront().catch(() => {});
				resolve();
			} catch (e) {
				reject(e);
			}
		}

		onOpenUrl((urls) => {
			const url = urls.find((u) => u.startsWith(REDIRECT_URI));
			if (url) void handleCallbackUrl(url);
		})
			.then((fn) => {
				unlistener = fn;
				// If the signal was aborted while onOpenUrl was in-flight, clean up and stop.
				if (done) {
					unlistener();
					return;
				}
				return openUrl(authUrl);
			})
			.catch((e) => {
				if (done) return;
				done = true;
				reject(e);
			});
	});
}
