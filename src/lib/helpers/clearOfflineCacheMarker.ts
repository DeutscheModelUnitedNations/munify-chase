/**
 * Cookie set by `/logout` that tells the next client start to wipe the persisted graphcache.
 *
 * The cache can't be cleared during logout itself: the browser leaves the app for the
 * OIDC provider before any client code runs, and the IndexedDB is held open by the
 * running client. Without this, the offline exchange would keep serving the previous
 * user's data (identity, conferences) to whoever opens `/app` next on this device.
 *
 * The native client signs out in the app itself and keeps the marker in localStorage as
 * well: WebKit doesn't store cookies for the app's custom `tauri://` scheme.
 */
export const CLEAR_OFFLINE_CACHE_COOKIE = 'chase_clear_offline_cache';

/** Whether a logout left the marker behind. Browser only. */
export function hasClearOfflineCacheMarker(): boolean {
	if (localStorage.getItem(CLEAR_OFFLINE_CACHE_COOKIE)) return true;
	return document.cookie
		.split(';')
		.some((c) => c.trim().startsWith(`${CLEAR_OFFLINE_CACHE_COOKIE}=`));
}

/** Removes the marker. Call only once the cache was cleared, so a failed clear is retried. */
export function removeClearOfflineCacheMarker(): void {
	localStorage.removeItem(CLEAR_OFFLINE_CACHE_COOKIE);
	document.cookie = `${CLEAR_OFFLINE_CACHE_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax`;
}

/** Leaves the marker for the next start, when signing out in the native client. */
export function setClearOfflineCacheMarker(): void {
	localStorage.setItem(CLEAR_OFFLINE_CACHE_COOKIE, '1');
}
