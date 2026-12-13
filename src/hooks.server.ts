import { redirect } from '@sveltejs/kit';

// import sockets here to ensure they are bundles with the rest of the application
import '#api/websocket';

import { paraglideMiddleware } from '#lib/paraglide/server';
import { sequence, type Handle, type ServerInit } from '@sveltejs/kit/hooks';
import { OIDC } from '#api/services/OIDC';
import { kioskOIDCHandle } from '#api/services/kioskOIDC';
import { locales, baseLocale, cookieName, cookieMaxAge } from '#lib/paraglide/runtime';
import { isLocalConferencePath } from '#lib/state/localDemo.svelte';
import { building } from '$app/env';
import { resumeLinkWorker } from '#api/services/link/linkWorker';
import { LINK_TOKEN_HEADER } from '#api/services/link/linkAuth';
import { isLinkCall } from '#api/services/link/linkCaller';
import { localePrefix } from '#api/services/localePrefix';

/** Picks the DELEGATOR link up again (`docs/plans/delegator-link.md`). */
export const init: ServerInit = async () => {
	if (building) return;
	await resumeLinkWorker().catch((error) =>
		console.error('[link] could not resume the link worker', error)
	);
};

const TAURI_ORIGIN = 'tauri://localhost';
const KIOSK_BOOTSTRAP_ORIGIN = 'http://127.0.0.1:8081';

/**
 * `csrf.trustedOrigins` (vite.config.ts) exempts KIOSK_BOOTSTRAP_ORIGIN
 * from SvelteKit's CSRF check so the Pi kiosk's cross-origin form POST to
 * /api/kiosk/session can go through. That exemption is unavoidably global —
 * `trustedOrigins` is a flat origin allowlist with no path/method scoping,
 * and SvelteKit's own check runs inside `respond()` before any `handle` hook
 * is invoked, so a hook can't intercept or narrow it from the inside. What a
 * hook *can* do is run after the fact and reject anything that used the
 * exemption for something other than the one request it exists for — closing
 * the gap where any other local dev server someone happens to run on
 * 127.0.0.1:8081 could otherwise forge cross-origin form POSTs to any other
 * mutating route on this deployment while claiming the same origin.
 */
const kioskOriginScope: Handle = ({ event, resolve }) => {
	const origin = event.request.headers.get('origin');
	if (origin !== KIOSK_BOOTSTRAP_ORIGIN) return resolve(event);

	const isKioskSessionPost =
		event.request.method === 'POST' && event.url.pathname === '/api/kiosk/session';
	if (!isKioskSessionPost) {
		return new Response('Cross-site request forbidden', { status: 403 });
	}

	return resolve(event);
};

/** Allow the Tauri desktop shell (origin tauri://localhost) to reach the API. */
const tauriCors: Handle = async ({ event, resolve }) => {
	const origin = event.request.headers.get('origin');
	if (origin !== TAURI_ORIGIN) return resolve(event);

	if (event.request.method === 'OPTIONS') {
		return new Response(null, {
			status: 204,
			headers: {
				'Access-Control-Allow-Origin': TAURI_ORIGIN,
				'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
				'Access-Control-Allow-Headers': 'Content-Type, Authorization',
				'Access-Control-Allow-Credentials': 'true',
				'Access-Control-Max-Age': '86400'
			}
		});
	}

	const response = await resolve(event);
	response.headers.set('Access-Control-Allow-Origin', TAURI_ORIGIN);
	response.headers.set('Access-Control-Allow-Credentials', 'true');
	return response;
};

// The offline demo conference never has a real OIDC session (it's reachable without
// logging in at all)
const oidcOrLocalDemoBypass: Handle = ({ event, resolve }) => {
	if (isLocalConferencePath(event.url.pathname)) {
		return resolve(event);
	}
	return OIDC.handle({ event, resolve });
};

const nonBaseLocales = locales.filter((l) => l !== baseLocale);

/** Redirect locale-prefixed URLs to bare paths, setting the cookie instead. */
const localeRedirect: Handle = ({ event, resolve }) => {
	const prefixed = localePrefix({ pathname: event.url.pathname, locales: nonBaseLocales });
	if (prefixed) {
		event.cookies.set(cookieName, prefixed.locale, {
			path: '/',
			maxAge: cookieMaxAge,
			domain: event.url.hostname,
			httpOnly: false,
			sameSite: 'lax'
		});
		redirect(302, prefixed.bare + event.url.search);
	}
	return resolve(event);
};

// The linked DELEGATOR calls with a token of its own instead of a session; whether it grants the
// `delegator` role is checked once here, and the context hands it on as that role.
const linkHandle: Handle = async ({ event, resolve }) => {
	const token = event.request.headers.get(LINK_TOKEN_HEADER);
	if (token) event.locals.linkCaller = await isLinkCall(token);
	return resolve(event);
};

export const handle: Handle = sequence(
	kioskOriginScope,
	tauriCors,
	linkHandle,
	oidcOrLocalDemoBypass,
	// Runs unconditionally after oidcOrLocalDemoBypass, not only as a fallback — see
	// the doc comment on kioskOIDCHandle in kioskOIDC.ts for why it can't be
	// gated on whether OIDC.handle already set a session.
	kioskOIDCHandle,
	localeRedirect,
	({ event, resolve }) =>
		// Without a url locale strategy the middleware's request equals event.request, so
		// the event is passed on unchanged (its request is read-only since SvelteKit 3)
		paraglideMiddleware(event.request, ({ locale }) => {
			return resolve(event, {
				transformPageChunk: ({ html }) => {
					return html.replace('%lang%', locale);
				}
			});
		})
);
