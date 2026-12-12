import { building } from '$app/env';
import { OIDC_KIOSK_TRUSTED_AUDIENCES } from '$app/env/private';
import { PUBLIC_OIDC_AUTHORITY } from '$app/env/public';
import type { Handle } from '@sveltejs/kit/hooks';
import { createRemoteJWKSet, jwtVerify, type JWTPayload } from 'jose';
import { upsertUserFromClaims } from './OIDC';
import { normalizeOIDCClaims } from './oidcClaims';

/**
 * Independently re-verifies every request's tokens against
 * OIDC_KIOSK_TRUSTED_AUDIENCES (the Pi display kiosk's own separate Logto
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
 * Cookie names ('auth_oidc_*') mirror @m1212e/sveltekit-oidc's default
 * prefix — see the same duplication note in api/kiosk/session/+server.ts.
 * They aren't part of that package's public exports, so we can't import them.
 */
const COOKIE_PREFIX = 'auth_oidc_';

const trustedAudiences = OIDC_KIOSK_TRUSTED_AUDIENCES.split(',')
	.map((a) => a.trim())
	.filter(Boolean);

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

async function verify(
	token: string,
	issuer: string,
	jwks: ReturnType<typeof createRemoteJWKSet>
): Promise<JWTPayload | undefined> {
	try {
		const { payload } = await jwtVerify(token, jwks, { issuer, audience: trustedAudiences });
		return payload;
	} catch {
		return undefined;
	}
}

/** The token of a `Bearer …` Authorization header */
function bearerToken(header: string | null): string | undefined {
	if (!header?.toLowerCase().startsWith('bearer ')) return undefined;
	return header.slice(7).trim() || undefined;
}

export const kioskOIDCHandle: Handle = async ({ event, resolve }) => {
	// Deliberately NOT gated on `event.locals.oidc` already being set — see
	// the doc comment above. This has to run regardless of what OIDC.handle
	// decided, and a successful kiosk-audience verification here overrides
	// whatever it set, since that's the more precise, freshly-verified claim
	// set for exactly this token.
	if (building || trustedAudiences.length === 0) {
		return resolve(event);
	}

	// The Pi's cookie, and an Authorization header: OIDC.handle accepts bearer tokens too
	// (allowBearerToken), so a display's token sent that way has to be known for one as well
	const idToken = event.cookies.get(`${COOKIE_PREFIX}id_token`);
	const candidates = [
		event.cookies.get(`${COOKIE_PREFIX}access_token`),
		bearerToken(event.request.headers.get('authorization'))
	].filter((token): token is string => !!token);
	if (candidates.length === 0) {
		return resolve(event);
	}

	try {
		const { jwks, issuer } = await getJwksAndIssuer();
		const [idPayload, ...accessPayloads] = await Promise.all([
			idToken ? verify(idToken, issuer, jwks) : Promise.resolve(undefined),
			...candidates.map((token) => verify(token, issuer, jwks))
		]);
		const verified = accessPayloads.findIndex(Boolean);
		const accessToken = candidates[verified] ?? candidates[0];
		const accessPayload = accessPayloads[verified];

		if (accessPayload || idPayload) {
			const normalized = normalizeOIDCClaims({ ...accessPayload, ...idPayload });
			event.locals.oidc = {
				user: normalized,
				accessTokenClaims: accessPayload,
				idTokenClaims: idPayload,
				actors: [],
				// The kiosk bridge (/api/kiosk/session) never sets a refresh-token
				// cookie — the Pi helper stays the sole owner of it.
				tokens: { accessToken, idToken }
			};
			event.locals.isKioskSession = true;

			// Mirrors the primary login path's userLoggedInSuccessfully — a
			// device-flow identity needs the same `user` row (conferenceUser/
			// ability lookups key off it) even if this staff member has never
			// opened the normal browser app before. Best-effort: a transient
			// DB hiccup here shouldn't take down kiosk auth, it would just mean
			// this identity's own conference memberships aren't resolvable
			// until the next successful refresh.
			try {
				await upsertUserFromClaims({ ...accessPayload, ...idPayload });
			} catch (e) {
				console.error('kioskOIDC: failed to upsert user for device-flow identity', e);
			}
		}
	} catch {
		// Not a kiosk-audience token (or discovery/verification genuinely
		// failed) — leave whatever OIDC.handle already decided (if anything)
		// untouched and fall through.
	}

	return resolve(event);
};
