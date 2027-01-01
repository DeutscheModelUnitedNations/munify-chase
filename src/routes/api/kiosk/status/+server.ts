import { db } from '#api/db/db';
import { isValidNanoid } from '#lib/helpers/nanoid';
import type { RequestHandler } from './$types';

// Unauthenticated + hits the DB on every call, so it's rate-limited. Real
// traffic is one paired Pi polling every PROVISION_PROBE_INTERVAL (30s
// default). Valid probes are counted per deviceId, so a guest on the same
// venue NAT can't starve the displays; the per-IP cap only bounds DB load
// from random ids and sits far above what a venue's displays together send.
const RATE_LIMIT_WINDOW_MS = 1000 * 60;
const DEVICE_LIMIT = 60;
const IP_LIMIT = 600;
// In-memory only (matches the pattern in api/handlers/ai.ts). Keys are
// attacker-controlled, so the map is capped and pruned once per window
// rather than on every request.
// ponytail: a full map refuses new keys until the next prune; a TTL store if that ever bites.
const MAX_KEYS = 10_000;
const requestCounts = new Map<string, { count: number; resetAt: number }>();
let nextPruneAt = 0;

function rateLimited(key: string, max: number): boolean {
	const now = Date.now();
	if (now > nextPruneAt) {
		for (const [k, entry] of requestCounts) {
			if (now > entry.resetAt) requestCounts.delete(k);
		}
		nextPruneAt = now + RATE_LIMIT_WINDOW_MS;
	}

	const entry = requestCounts.get(key);
	if (!entry || now > entry.resetAt) {
		if (!entry && requestCounts.size >= MAX_KEYS) return true;
		requestCounts.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
		return false;
	}
	if (entry.count >= max) return true;
	entry.count++;
	return false;
}

/**
 * Unauthenticated existence check for a single displayDevice row, polled
 * directly by the Pi's Python helper (chase-kiosk-helper.py) — not the
 * browser, which already gets this live over GraphQL. The helper needs it
 * outside any session: it has to know whether to give up on its *own*
 * refresh token before it necessarily has one worth authenticating with.
 *
 * No auth, deliberately: this only ever answers "does this specific id
 * exist", nothing else. Ids are not secret: the helper derives them from the
 * Pi's board serial (hardware_device_id), and serials come from a small,
 * structured space, so someone hashing candidates can learn which displays
 * exist, no more. What proves a display is its secret (displaySecret.ts),
 * never its id. The rate limits bound such probing. Bypasses the
 * GraphQL/ability layer entirely on purpose —
 * same reasoning as /api/kiosk/session, which also does its own thing
 * outside a normal session.
 *
 * Deliberately does NOT report `revoked` — only existence. Revocation and
 * deletion are meant to behave differently for the Pi: a revoked-but-still-
 * present device keeps its refresh token (so restoring it in /app/displays
 * needs no re-pairing) and the browser's own live query already shows the
 * "revoked" screen for that case. Only an actually-deleted row (id not
 * found at all) means the helper should drop its refresh token and fall
 * back to a fresh device-authorization grant — see main()'s status-check in
 * chase-kiosk-helper.py.
 */
const NO_STORE = { 'Cache-Control': 'no-store' };

/**
 * Marks this endpoint's own 404. A proxy without a route for a moment, or a CHASE release without
 * this endpoint, answers 404 as well, and the Pi must not take that for a deleted display.
 */
const ABSENT = { ...NO_STORE, 'X-Chase-Display': 'absent' };

export const GET: RequestHandler = async ({ url, getClientAddress }) => {
	const deviceId = url.searchParams.get('deviceId');
	if (!deviceId || !isValidNanoid(deviceId)) {
		return new Response('Missing or invalid deviceId', { status: 400, headers: NO_STORE });
	}

	if (
		rateLimited(`device:${deviceId}`, DEVICE_LIMIT) ||
		rateLimited(`ip:${getClientAddress()}`, IP_LIMIT)
	) {
		return new Response('Too many requests', { status: 429, headers: NO_STORE });
	}

	const device = await db.query.displayDevice.findFirst({
		where: { id: deviceId },
		columns: { id: true }
	});

	if (!device) {
		return new Response('Not found', { status: 404, headers: ABSENT });
	}

	return new Response(null, { status: 204, headers: NO_STORE });
};
