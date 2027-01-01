import type { Handle } from '@sveltejs/kit/hooks';
import { withHeaders } from './responseHeaders';

const ONE_YEAR_S = 365 * 24 * 60 * 60;

/**
 * What every answer tells the browser besides the Content-Security-Policy, which SvelteKit adds to
 * pages (`csp` in vite.config.ts). The manual embeds our own pages, so framing is refused to other
 * sites only.
 */
export const securityHeaders: Handle = async ({ event, resolve }) => {
	const response = await resolve(event);
	return withHeaders(response, (headers) => {
		headers.set('X-Content-Type-Options', 'nosniff');
		headers.set('X-Frame-Options', 'SAMEORIGIN');
		headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
		if (event.url.protocol === 'https:') {
			headers.set('Strict-Transport-Security', `max-age=${ONE_YEAR_S}`);
		}
	});
};
