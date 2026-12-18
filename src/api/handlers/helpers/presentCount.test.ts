import { describe, expect, test } from 'vitest';
import { presentDelegationsOfLoaded } from './presentCount';

describe('presentDelegationsOfLoaded', () => {
	test('counts present delegations when the seats came with their representation', () => {
		expect(
			presentDelegationsOfLoaded([
				{ present: true, representation: { type: 'DELEGATION' } },
				{ present: false, representation: { type: 'DELEGATION' } },
				{ present: true, representation: { type: 'NSA' } }
			])
		).toBe(1);
	});

	test('leaves the count to the database when the representation was not selected', () => {
		// `members { present }` alone used to throw reading the missing representation
		expect(presentDelegationsOfLoaded([{ present: true }])).toBeUndefined();
		expect(presentDelegationsOfLoaded(undefined)).toBeUndefined();
		expect(presentDelegationsOfLoaded([])).toBeUndefined();
	});
});
