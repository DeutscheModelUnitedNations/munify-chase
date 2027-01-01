import { building } from '$app/env';
import { OIDC_KIOSK_CLIENT_IDS } from '$app/env/private';
import { PUBLIC_OIDC_AUTHORITY } from '$app/env/public';
import type { Handle } from '@sveltejs/kit/hooks';
import { createRemoteJWKSet, errors, jwtVerify, type JWTPayload } from 'jose';
import { upsertUserFromClaims } from './OIDC';
import { logger } from '#lib/logger';
import { DISPLAY_COOKIE, displayClaimOf } from './displaySecret';
import { normalizeOIDCClaims } from './oidcClaims';

/**
 * Independently re-verifies every request's tokens against
 * OIDC_KIOSK_CLIENT_IDS (the Pi display kiosk's own separate Logto
 * Application — see pi-display/README.md — which any staff member can sign
 * into via the Device Authorization Grant with their own credentials, no
 * shared "display" account). On success, `locals.isKioskSession` is set —
 * see authHelper.ts's `isDisplayKiosk()`, the sole consumer of that flag: it
 * forces every ability check for a device-flow session down the same
 * kiosk-scoped, read-only path the underlying person's real role would
 * otherwise unlock, so a Pi stolen from a venue (see the physical-access
 * note in pi-display/README.md) can never be used for more than a kiosk
 * could already do, no matter how privileged whoever provisioned it is.
 *
 * This MUST run unconditionally, never only as a fallback for when the
 * primary `OIDC.handle` fails to recognize a token. Older versions of its
 * token validation fell back to RFC 7662 introspection, which only confirms
 * a token is *active*, and so accepted a kiosk token as the person's normal,
 * writable session. @m1212e/oidc 0.4 binds the audience and authorized party
 * after introspection too and refuses a kiosk token outright, cookie or
 * bearer (e2e/kiosk/kiosk.spec.ts checks both). Kiosk detection is treated
 * as a security boundary CHASE owns, not something to leave resting on an
 * unstated, third-party-controlled invariant ("the primary handler always
 * fails for kiosk tokens") that a future dependency update could silently
 * break again: running unconditionally and treating a successful
 * kiosk-audience verification as authoritative regardless of what
 * `OIDC.handle` already decided means this holds even if that upstream
 * fallback's behavior changes. Only ever narrows access relative to a
 * normal session (can't grant anything a plain login wouldn't), so it stays
 * safe even where it turns out to be redundant.
 *
 * A token is a display's when the display app is its *authorized party*, the
 * client it was issued to, never by its audience alone: an access token's
 * `aud` is the API resource it is for, which the normal web app's tokens can
 * share, and trusting it would make every normal session read-only.
 *
 * Cookie names ('auth_oidc_*') mirror @m1212e/sveltekit-oidc's default
 * prefix — see the same duplication note in api/kiosk/session/+server.ts.
 * They aren't part of that package's public exports, so we can't import them.
 */
const COOKIE_PREFIX = 'auth_oidc_';

const displayClientIds = OIDC_KIOSK_CLIENT_IDS.split(',')
	.map((id) => id.trim())
	.filter(Boolean);

/** Claims that name the client a token was issued to, as @m1212e/oidc reads them */
const AUTHORIZED_PARTY_CLAIMS = ['azp', 'client_id', 'cid', 'appid'] as const;

/**
 * The client a token was issued to. An ID token's audience is always the client itself, so a
 * single `aud` names it too. An access token's audience is the resource, so it never does.
 */
export function authorizedParty(claims: JWTPayload, kind: 'access' | 'id'): string | undefined {
	for (const claim of AUTHORIZED_PARTY_CLAIMS) {
		const value = claims[claim];
		if (value !== undefined && value !== null) return typeof value === 'string' ? value : undefined;
	}
	if (kind === 'access') return undefined;
	const aud = Array.isArray(claims.aud) && claims.aud.length === 1 ? claims.aud[0] : claims.aud;
	return typeof aud === 'string' ? aud : undefined;
}

let jwksAndIssuer: Promise<{
	jwks: ReturnType<typeof createRemoteJWKSet>;
	issuer: string;
}> | null = null;

function getJwksAndIssuer() {
	if (!jwksAndIssuer) {
		jwksAndIssuer = (async () => {
			const res = await fetch(PUBLIC_OIDC_AUTHORITY, {
				signal: AbortSignal.timeout(5000)
			});
			const meta = (await res.json()) as { jwks_uri: string; issuer: string };
			return {
				jwks: createRemoteJWKSet(new URL(meta.jwks_uri)),
				issuer: meta.issuer
			};
		})().catch((e) => {
			// Don't let a single slow/unreachable discovery call permanently wedge
			// every future request behind a cached rejected promise — let the next
			// request try again.
			jwksAndIssuer = null;
			throw e;
		});
	}
	return jwksAndIssuer;
}

/**
 * Whether jose failed to get the provider's keys, rather than judging a token: a timeout, an
 * answer that is no key set, or (as its plain JOSEError) one that is no 200 or no JSON.
 */
function keysUnavailable(e: errors.JOSEError): boolean {
	return (
		e instanceof errors.JWKSTimeout ||
		e instanceof errors.JWKSInvalid ||
		e.code === errors.JOSEError.code
	);
}

/**
 * The token's claims while it is signed by the provider and issued to a display, else none.
 * Throws when it can't tell, as the provider's keys can't be fetched: that must not read as "not
 * a display".
 */
async function verify(
	token: string,
	kind: 'access' | 'id',
	{ issuer, jwks }: { issuer: string; jwks: ReturnType<typeof createRemoteJWKSet> }
): Promise<JWTPayload | undefined> {
	try {
		const { payload } = await jwtVerify(token, jwks, { issuer });
		const party = authorizedParty(payload, kind);
		return party && displayClientIds.includes(party) ? payload : undefined;
	} catch (e) {
		// A token jose judged (bad signature, other issuer, expired, unknown key) is no display's
		if (e instanceof errors.JOSEError && !keysUnavailable(e)) return undefined;
		throw e;
	}
}

/** When each display identity's user row was last brought up to date, by subject and token */
const upserted = new Map<string, number>();

/**
 * Whether these claims are new since the last upsert: once per token, not once per request. A
 * display's token lives for hours and every request of a kiosk carries it, so upserting each time
 * wrote the user and conference user rows on every poll.
 */
function claimsFirstSeen(claims: JWTPayload): string | undefined {
	const now = Date.now();
	for (const [key, expires] of upserted) if (expires <= now) upserted.delete(key);
	const key = `${claims.sub}:${claims.iat}`;
	if (upserted.has(key)) return undefined;
	upserted.set(key, claims.exp ? claims.exp * 1000 : now + 60 * 60 * 1000);
	return key;
}

/** The token of a `Bearer …` Authorization header */
function bearerToken(header: string | null): string | undefined {
	if (!header?.toLowerCase().startsWith('bearer ')) return undefined;
	return header.slice(7).trim() || undefined;
}

/** A display's verified tokens: the access token and its claims, and the ID token's when they agree */
interface DisplayIdentity {
	accessToken: string;
	accessPayload: JWTPayload | undefined;
	idToken: string | undefined;
	idPayload: JWTPayload | undefined;
}

/**
 * The display identity these tokens prove, or none when none of them was issued to a display.
 * Throws when the provider's discovery or keys can't be fetched (see `verify`).
 */
async function displayIdentity(
	candidates: string[],
	idToken: string | undefined
): Promise<DisplayIdentity | undefined> {
	const provider = await getJwksAndIssuer();
	const [idTokenPayload, ...accessPayloads] = await Promise.all([
		idToken ? verify(idToken, 'id', provider) : Promise.resolve(undefined),
		...candidates.map((token) => verify(token, 'access', provider))
	]);
	const verified = accessPayloads.findIndex(Boolean);
	const accessPayload = accessPayloads[verified];
	// The ID token cookie only adds to the access token's claims while it names the same person:
	// next to someone else's bearer token, merging would take its `sub`
	const sameSubject = !accessPayload || idTokenPayload?.sub === accessPayload.sub;
	const idPayload = sameSubject ? idTokenPayload : undefined;
	if (!accessPayload && !idPayload) return undefined;
	return {
		accessToken: candidates[verified] ?? candidates[0],
		accessPayload,
		idToken: idPayload ? idToken : undefined,
		idPayload
	};
}

/**
 * Brings the display identity's `user` row up to date, once per token. Mirrors the primary login
 * path's userLoggedInSuccessfully: a device-flow identity needs the same row (conferenceUser and
 * ability lookups key off it) even if this staff member never opened the browser app. Best-effort:
 * a transient DB hiccup shouldn't take down kiosk auth, the next request tries again.
 */
async function upsertOnce(claims: JWTPayload) {
	const firstSeen = claimsFirstSeen(claims);
	if (!firstSeen) return;
	try {
		await upsertUserFromClaims(claims);
	} catch (e) {
		upserted.delete(firstSeen);
		logger.error("Upserting a display's user failed", e);
	}
}

/**
 * Whether a display's tokens still prove it, by the same check kioskOIDCHandle lets them in with.
 * The web client's liveness check (context.ts) refuses them, as they were issued to the display
 * client. Throws when the provider can't be reached.
 */
export async function isDisplaySessionLive(tokens: {
	accessToken?: string;
	idToken?: string;
}): Promise<boolean> {
	if (!tokens.accessToken) return false;
	return !!(await displayIdentity([tokens.accessToken], tokens.idToken));
}

export const kioskOIDCHandle: Handle = async ({ event, resolve }) => {
	// Deliberately NOT gated on `event.locals.oidc` already being set — see
	// the doc comment above. This has to run regardless of what OIDC.handle
	// decided, and a successful kiosk-audience verification here overrides
	// whatever it set, since that's the more precise, freshly-verified claim
	// set for exactly this token.
	if (building || displayClientIds.length === 0) {
		return resolve(event);
	}

	// The Pi's cookie, and an Authorization header: OIDC.handle accepts bearer tokens too
	// (allowBearerToken), so a display's token sent that way has to be known for one as well
	const candidates = [
		event.cookies.get(`${COOKIE_PREFIX}access_token`),
		bearerToken(event.request.headers.get('authorization'))
	].filter((token): token is string => !!token);
	if (candidates.length === 0) {
		return resolve(event);
	}

	let identity: DisplayIdentity | undefined;
	try {
		identity = await displayIdentity(candidates, event.cookies.get(`${COOKIE_PREFIX}id_token`));
	} catch (e) {
		// The provider's discovery or keys could not be fetched, so nobody can
		// tell whether these tokens are a display's. Fail closed: what
		// OIDC.handle decided must not stand for a token that may be one (the
		// point of this handle is not to rest on OIDC.handle refusing them),
		// so the request goes on signed out. Only while the provider is
		// unreachable: discovery is cached once it worked.
		logger.error('Checking for a display token failed, going on signed out', e);
		event.locals.oidc = undefined;
		return resolve(event);
	}
	if (!identity) return resolve(event);

	const { accessToken, accessPayload, idToken, idPayload } = identity;
	const claims = { ...accessPayload, ...idPayload };
	event.locals.oidc = {
		user: normalizeOIDCClaims(claims),
		accessTokenClaims: accessPayload,
		idTokenClaims: idPayload,
		actors: [],
		// The kiosk bridge (/api/kiosk/session) never sets a refresh-token
		// cookie — the Pi helper stays the sole owner of it.
		tokens: { accessToken, idToken }
	};
	event.locals.isKioskSession = true;
	// Which display this is: what it reads is bound to that one display (authHelper.ts)
	event.locals.kioskDisplay = displayClaimOf(event.cookies.get(DISPLAY_COOKIE));
	await upsertOnce(claims);

	return resolve(event);
};
