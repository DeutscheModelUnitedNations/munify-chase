import { describe, expect, test } from 'vitest';
import { isKnownTimezone, knownTimezone } from './timezone';

describe('knownTimezone', () => {
	test('keeps a zone the runtime knows, UTC included', () => {
		expect(knownTimezone('Europe/Berlin')).toBe('Europe/Berlin');
		expect(knownTimezone('UTC')).toBe('UTC');
		expect(isKnownTimezone('Etc/UTC')).toBe(true);
	});

	test("falls back to the runtime's own for an unknown, empty or missing zone", () => {
		expect(knownTimezone('Europe/Berln')).toBeUndefined();
		expect(knownTimezone('')).toBeUndefined();
		expect(knownTimezone(null)).toBeUndefined();
		expect(knownTimezone(undefined)).toBeUndefined();
	});
});
