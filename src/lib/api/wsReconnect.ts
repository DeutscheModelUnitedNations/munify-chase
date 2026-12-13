/**
 * Reconnect policy for the GraphQL WebSocket. The defaults of graphql-ws give up after
 * five attempts, which leaves a desktop app offline for good after a longer outage (a
 * venue's Wi-Fi, a laptop asleep over lunch). This keeps trying with capped exponential
 * backoff, and skips the wait as soon as the network or the window comes back.
 */

const BASE_DELAY_MS = 1_000;
const MAX_DELAY_MS = 30_000;

/** Delay before reconnect attempt `retries` (0-based): exponential, capped, with jitter */
export function reconnectDelay(retries: number, random = Math.random): number {
	const ceiling = Math.min(BASE_DELAY_MS * 2 ** retries, MAX_DELAY_MS);
	// "Equal jitter": at least half the ceiling, so clients that dropped together
	// (a server restart) don't all come back in the same instant.
	return ceiling / 2 + random() * (ceiling / 2);
}

let wake: (() => void) | null = null;

/** Ends a pending reconnect wait now, e.g. on the `online` event */
export function reconnectNow() {
	wake?.();
}

/** Waits for the next attempt, or until reconnectNow() */
export function waitForReconnect(retries: number): Promise<void> {
	return new Promise<void>((resolve) => {
		const done = () => {
			clearTimeout(timer);
			if (wake === done) wake = null;
			resolve();
		};
		const timer = setTimeout(done, reconnectDelay(retries));
		wake = done;
	});
}

let listening = false;

/** Reconnects right away when the network or the window returns. Browser only. */
export function reconnectOnResume() {
	if (listening) return;
	listening = true;
	window.addEventListener('online', reconnectNow);
	window.addEventListener('focus', reconnectNow);
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible') reconnectNow();
	});
}
