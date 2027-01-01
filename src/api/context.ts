import { OIDC_ROLE_CLAIM } from '$app/env/private';
import type { RequestEvent } from '@sveltejs/kit';
import { RumbleError } from '@m1212e/rumble/error';
import { OidcProviderUnavailableError } from '@m1212e/oidc';
import { OIDC } from './services/OIDC';
import { isDisplaySessionLive } from './services/kioskOIDC';
import { LINK_TOKEN_HEADER } from './services/link/linkAuth';
import { emailUnverified } from './services/oidcClaims';
import { LINK_ROLE, rolesOfClaim, type OidcRole } from './services/oidcRoles';

/** The roles the session's tokens claim. */
function claimedRoles(oidc: RequestEvent['locals']['oidc']): OidcRole[] {
	if (!OIDC_ROLE_CLAIM) return [];
	const claims = (oidc?.accessTokenClaims ?? {}) as Record<string, unknown>;
	const idClaims = (oidc?.idTokenClaims ?? {}) as Record<string, unknown>;
	return rolesOfClaim(claims[OIDC_ROLE_CLAIM] ?? idClaims[OIDC_ROLE_CLAIM]);
}

/**
 * The request's session. Roles, seats and global admins go by the email address, so a session whose
 * provider says the address is not confirmed counts as none.
 */
function verifiedSession(oidc: RequestEvent['locals']['oidc']) {
	if (!oidc?.user) return oidc;
	const { user, accessTokenClaims, idTokenClaims } = oidc;
	return emailUnverified({ user, tokens: [accessTokenClaims, idTokenClaims] }) ? undefined : oidc;
}

export function context(event: RequestEvent) {
	const oidc = verifiedSession(event.locals.oidc);
	// the link role comes from the linked DELEGATOR's token (`linkHandle`, `websocket.ts`), never
	// from a session
	const OIDCRoleNames: OidcRole[] = [
		...claimedRoles(oidc).filter((role) => role !== LINK_ROLE),
		...(event.locals.linkCaller ? [LINK_ROLE] : [])
	];

	// A synthetic WebSocket event carries the token as a header too (`websocket.ts`).
	const linkToken = event.request?.headers.get(LINK_TOKEN_HEADER);

	return {
		...event.locals,
		oidc,
		/**
		 * Whether the request carries a link token. Such a request has no session, and the rules that
		 * need one grant it nothing instead of failing the whole query (`sessionUserId`).
		 */
		linkRequest: !!linkToken,
		// True only when this request authenticated through the kiosk's device
		// flow (kioskOIDC.ts) — see isDisplayKiosk() in authHelper.ts.
		isKioskSession: event.locals.isKioskSession === true,
		mustBeLoggedIn: () => {
			if (!oidc?.user) {
				throw new RumbleError('Must be logged in');
			}

			return oidc.user;
		},
		hasRole(role: OidcRole) {
			return OIDCRoleNames.includes(role);
		},
		isSessionLive: () =>
			event.locals.isKioskSession === true && oidc
				? isDisplaySessionLive(oidc.tokens)
				: isSessionLive(oidc)
	};
}

/** Whether the provider still accepts the session's access token. */
async function isSessionLive(oidc: RequestEvent['locals']['oidc']): Promise<boolean> {
	const accessToken = oidc?.tokens.accessToken;
	if (!oidc || !accessToken) return false;

	try {
		await OIDC.core.processTokens({ access_token: accessToken, subject: oidc.user.sub });
		return true;
	} catch (error) {
		// An unreachable provider says nothing about the session, callers fail open on throws
		if (error instanceof OidcProviderUnavailableError) throw error;
		return false;
	}
}

export type Context = ReturnType<typeof context>;
