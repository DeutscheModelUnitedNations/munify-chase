import { createHash } from 'node:crypto';
import { isValidNanoid } from '#lib/helpers/nanoid';

/**
 * A Pi display proves which display it is with a secret it generates once and keeps next to its
 * tokens (chase-kiosk-helper.py). /api/kiosk/session puts its id and secret into this cookie,
 * kioskOIDC.ts reads them back on every request of the display, and the database keeps only the
 * secret's hash (`displayDevice.secretHash`). The id alone, shown on screen as the pairing QR, is
 * not enough to read or claim a display.
 */
export const DISPLAY_COOKIE = 'chase_display';

/** At least 256 bits, base64url: what the helper's `secrets.token_urlsafe(32)` gives */
const SECRET_RE = /^[\w-]{43,128}$/;

/** The display a request comes from: its id, and the hash of the secret it presented */
export interface DisplayClaim {
	id: string;
	secretHash: string;
}

export function hashDisplaySecret(secret: string) {
	return createHash('sha256').update(secret).digest('hex');
}

/** Whether `secret` has the shape of a display's secret */
export function isDisplaySecret(secret: string) {
	return SECRET_RE.test(secret);
}

/** The cookie's value for a display */
export function displayCookieValue(id: string, secret: string) {
	return `${id}.${secret}`;
}

/** The display a cookie names, while it is well formed */
export function displayClaimOf(cookie: string | undefined): DisplayClaim | undefined {
	if (!cookie) return undefined;
	const [id, secret, ...rest] = cookie.split('.');
	if (rest.length > 0 || !id || !secret) return undefined;
	if (!isValidNanoid(id) || !isDisplaySecret(secret)) return undefined;
	return { id, secretHash: hashDisplaySecret(secret) };
}
