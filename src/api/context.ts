import { OIDC_ROLE_CLAIM } from '$app/env/private';
import type { RequestEvent } from '@sveltejs/kit';
import { GraphQLError } from 'graphql';
import {
	hasSyntheticSvelteRequestEvent,
	SYNTHETIC_EVENT_FIELD
} from './services/syntheticRequestEvent';
import { OidcProviderUnavailableError } from '@m1212e/oidc';
import { OIDC } from './services/OIDC';
import { isDisplaySessionLive } from './services/kioskOIDC';
import { LINK_TOKEN_HEADER } from './services/link/linkAuth';
import { LINK_ROLE, rolesOfClaim, type OidcRole } from './services/oidcRoles';

/** The SvelteKit event a request stands for: a WebSocket connection carries a synthetic one. */
function requestEventOf(req: RequestEvent): RequestEvent {
	const source: unknown =
		(req as RequestEvent & { extra?: { request?: unknown } }).extra?.request ?? req;
	if (!hasSyntheticSvelteRequestEvent(source as { extra?: unknown })) return req;
	return (source as Record<string, unknown>)[SYNTHETIC_EVENT_FIELD] as RequestEvent;
}

/** The roles the session's tokens claim. */
function claimedRoles(oidc: RequestEvent['locals']['oidc']): OidcRole[] {
	if (!OIDC_ROLE_CLAIM) return [];
	const claims = (oidc?.accessTokenClaims ?? {}) as Record<string, unknown>;
	const idClaims = (oidc?.idTokenClaims ?? {}) as Record<string, unknown>;
	return rolesOfClaim(claims[OIDC_ROLE_CLAIM] ?? idClaims[OIDC_ROLE_CLAIM]);
}

export function context(event: RequestEvent) {
	const req = requestEventOf(event);

	// the link role comes from the linked DELEGATOR's token (`linkHandle`, `websocket.ts`), never
	// from a session
	const OIDCRoleNames: OidcRole[] = [
		...claimedRoles(req.locals.oidc).filter((role) => role !== LINK_ROLE),
		...(req.locals.linkCaller ? [LINK_ROLE] : [])
	];

	// A synthetic WebSocket event carries the token as a header too (`websocket.ts`).
	const linkToken = req.request?.headers.get(LINK_TOKEN_HEADER);

	return {
		...req.locals,
		/**
		 * Whether the request carries a link token. Such a request has no session, and the rules that
		 * need one grant it nothing instead of failing the whole query (`sessionUserId`).
		 */
		linkRequest: !!linkToken,
		// True only when this request authenticated through the kiosk's device
		// flow (kioskOIDC.ts) — see isDisplayKiosk() in authHelper.ts.
		isKioskSession: req.locals.isKioskSession === true,
		mustBeLoggedIn: () => {
			if (!req.locals.oidc?.user) {
				throw new GraphQLError('Must be logged in');
			}

			return req.locals.oidc.user;
		},
		hasRole(role: OidcRole) {
			return OIDCRoleNames.includes(role);
		},
		isSessionLive: () =>
			req.locals.isKioskSession === true && req.locals.oidc
				? isDisplaySessionLive(req.locals.oidc.tokens)
				: isSessionLive(req.locals.oidc)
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
