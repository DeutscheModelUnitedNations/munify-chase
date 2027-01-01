import { describe, expect, it } from 'vitest';
import { refersOnlyToItself, takenIdMessage } from './importConflicts';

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

describe('refersOnlyToItself', () => {
	const data = {
		committees: [{ id: 'ga' }],
		representations: [{ id: 'peru' }],
		conferenceMembers: [{ id: 'nsa', representationId: 'peru' }],
		committeeMembers: [{ id: 'seat', committeeId: 'ga', representationId: 'peru' }],
		agendaItems: [{ committeeId: 'ga' }],
		conferenceUsers: [{ committeeMemberId: 'seat' }, { conferenceMemberId: 'nsa' }, {}]
	};

	it('accepts a complete file', () => {
		expect(refersOnlyToItself(data)).toBe(true);
		expect(refersOnlyToItself({ ...data, agendaItems: undefined, conferenceUsers: null })).toBe(
			true
		);
	});

	it('refuses rows pointing outside the file', () => {
		const seat = data.committeeMembers[0];
		for (const outside of [
			{ agendaItems: [{ committeeId: 'other' }] },
			{ agendaItems: [{ committeeId: '' }] },
			{ committeeMembers: [{ ...seat, committeeId: 'other' }] },
			{ conferenceMembers: [{ id: 'nsa', representationId: 'other' }] },
			{ conferenceUsers: [{ committeeMemberId: 'other' }] },
			{ conferenceUsers: [{ conferenceMemberId: 'other' }] }
		]) {
			expect(refersOnlyToItself({ ...data, ...outside })).toBe(false);
		}
	});
});
