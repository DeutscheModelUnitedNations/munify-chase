import { describe, expect, test } from 'vitest';
import { randomBytes } from 'node:crypto';
import {
	displayClaimOf,
	displayCookieValue,
	hashDisplaySecret,
	isDisplaySecret
} from './displaySecret';

const ID = 'bcdfghjkmnpqrtwz6789BCDFGHJKLM';
/** As chase-kiosk-helper.py makes it: `secrets.token_urlsafe(32)` */
const secret = () => randomBytes(32).toString('base64url');

describe('the display cookie', () => {
	test('names the display and the hash of its secret, never the secret', () => {
		const value = secret();
		const claim = displayClaimOf(displayCookieValue(ID, value));
		expect(claim).toEqual({ id: ID, secretHash: hashDisplaySecret(value) });
		expect(claim?.secretHash).not.toContain(value);
	});

	test('different secrets, different hashes', () => {
		expect(hashDisplaySecret(secret())).not.toBe(hashDisplaySecret(secret()));
	});

	test.each([
		['nothing', undefined],
		['an empty cookie', ''],
		['an id alone', ID],
		['a short secret', `${ID}.short`],
		['an id that is no nanoid', `not-an-id.${secret()}`],
		['an extra part', `${ID}.${secret()}.more`]
	])('names no display with %s', (_, cookie) => {
		expect(displayClaimOf(cookie)).toBeUndefined();
	});

	test('takes secrets of 256 bits and more only', () => {
		expect(isDisplaySecret(secret())).toBe(true);
		expect(isDisplaySecret(randomBytes(16).toString('base64url'))).toBe(false);
		expect(isDisplaySecret(`${secret()}.`)).toBe(false);
	});
});
