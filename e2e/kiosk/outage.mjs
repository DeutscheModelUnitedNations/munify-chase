// Loaded into the kiosk suite's server (`--import`, playwright.kiosk.config.ts) so a test can put
// the sign-in provider's key endpoint out of order, by creating the file OUTAGE_FILE names. The
// app only notices once its cached keys are over 10 minutes old and only checks an open
// WebSocket every 5 minutes, so the clock jumps ahead meanwhile and that check runs every second.
import { existsSync } from 'node:fs';

const file = process.env.OUTAGE_FILE;
const out = () => !!file && existsSync(file);

const { now } = Date;
Date.now = () => now() + (out() ? 11 * 60_000 : 0);

const realFetch = globalThis.fetch;
globalThis.fetch = (input, init) => {
	const url = String(input instanceof Request ? input.url : input);
	return out() && url.endsWith('/oidc/jwks')
		? Promise.resolve(new Response('Bad gateway', { status: 502 }))
		: realFetch(input, init);
};

const realSetInterval = globalThis.setInterval;
globalThis.setInterval = (callback, ms, ...args) =>
	realSetInterval(callback, ms === 5 * 60_000 ? 1_000 : ms, ...args);
