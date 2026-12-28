import { describe, expect, it } from 'vitest';
import { takenIdMessage } from './importConflicts';

describe('takenIdMessage', () => {
	it('lets a new conference through', () => {
		expect(takenIdMessage({ conference: undefined, committee: undefined })).toBeUndefined();
	});

	it('tells a synced conference from one of this instance', () => {
		const committee = { id: 'ga' };
		expect(takenIdMessage({ conference: { managedByDelegator: true }, committee })).toMatch(
			/synced from the linked MUNify DELEGATOR/
		);
		expect(takenIdMessage({ conference: { managedByDelegator: false }, committee })).toMatch(
			/ID exists already/
		);
	});

	it('refuses committees of another conference', () => {
		expect(takenIdMessage({ conference: undefined, committee: { id: 'ga' } })).toMatch(
			/belong to another conference/
		);
	});
});
