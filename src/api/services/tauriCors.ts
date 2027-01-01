import { isHttpError } from '@sveltejs/kit';
import type { Handle } from '@sveltejs/kit/hooks';
import { withHeaders } from './responseHeaders';

export const TAURI_ORIGIN = 'tauri://localhost';
/** Where the desktop shell opens its WebSockets from: on Windows its origin is an http one. */
export const TAURI_ORIGINS = [TAURI_ORIGIN, 'http://tauri.localhost'];

function corsHeaders(headers: Headers) {
	headers.set('Access-Control-Allow-Origin', TAURI_ORIGIN);
	headers.set('Access-Control-Allow-Credentials', 'true');
	headers.append('Vary', 'Origin');
}

/**
 * Allow the Tauri desktop shell (origin tauri://localhost) to reach the API.
 *
 * The later handles can throw instead of returning a response: the OIDC handle throws a 401 for
 * a bearer token it cannot validate (expired, revoked, wrong audience). SvelteKit renders that
 * error itself, past this handle, so its response used to go out without CORS headers. The
 * webview then reported a CORS failure and the app saw a bare network error instead of the 401
 * it could act on. Thrown HTTP errors are turned into responses here, with the headers.
 *
 * Thrown redirects are left to SvelteKit: it adds the cookies a handle set before throwing (the
 * locale redirect does) and answers data and remote requests in their own format, neither of
 * which a handle can reproduce. The API itself never redirects.
 */
export const tauriCors: Handle = async ({ event, resolve }) => {
	if (event.request.headers.get('origin') !== TAURI_ORIGIN) return resolve(event);

	if (event.request.method === 'OPTIONS') {
		const headers = new Headers({
			'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
			'Access-Control-Allow-Headers':
				event.request.headers.get('access-control-request-headers') ??
				'Content-Type, Authorization',
			'Access-Control-Max-Age': '86400'
		});
		corsHeaders(headers);
		return new Response(null, { status: 204, headers });
	}

	let response: Response;
	try {
		response = await resolve(event);
	} catch (e) {
		if (!isHttpError(e)) throw e;
		response = Response.json(e.body, { status: e.status });
	}

	return withHeaders(response, corsHeaders);
};
