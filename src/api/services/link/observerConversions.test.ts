import { describe, expect, it } from 'vitest';
import { mirrorConference, type MirrorSource } from './mirror';
import {
	applyObserverConversions,
	skippedConversionsWarning,
	type ObserverConversion
} from './observerConversions';

const person = (id: string) => ({
	id,
	email: `${id}@example.org`,
	givenName: id,
	familyName: 'Doe'
});

const nsaMember = (id: string) => ({
	id,
	assignedCommittee: null,
	delegation: { id: 'del-vatican', assignedRole: { id: 'role-vatican' } },
	participant: { nsaCardNumber: 2 },
	user: person(id)
});

/** A conference where DELEGATOR has the Holy See as an NSA with two people. */
function source(overrides: Partial<MirrorSource> = {}): MirrorSource {
	return {
		conference: {
			id: 'conf',
			title: 'MUN-SH',
			startConference: new Date('2027-03-01'),
			endConference: new Date('2027-03-04')
		},
		committees: [
			{ id: 'ga', name: 'General Assembly', abbreviation: 'GA', agendaItems: [], roles: [] },
			{ id: 'hrc', name: 'Human Rights Council', abbreviation: 'HRC', agendaItems: [], roles: [] }
		],
		roles: [
			{ id: 'role-vatican', kind: 'NON_STATE_ACTOR', name: 'Holy See', icon: 'church' },
			{ id: 'role-amnesty', kind: 'NON_STATE_ACTOR', name: 'Amnesty', icon: 'bird' }
		],
		teamMembers: [],
		supervisors: [],
		delegationMembers: [
			nsaMember('dm-1'),
			nsaMember('dm-2'),
			{
				id: 'dm-amnesty',
				assignedCommittee: null,
				delegation: { id: 'del-amnesty', assignedRole: { id: 'role-amnesty' } },
				user: person('dm-amnesty')
			}
		],
		singleParticipants: [],
		...overrides
	};
}

const vatican = (seats: ObserverConversion['seats']): ObserverConversion => ({
	id: 'role-vatican',
	alpha2Code: 'va',
	alpha3Code: 'vat',
	seats
});

const apply = (conversions: ObserverConversion[], from = source()) =>
	applyObserverConversions({ mirror: mirrorConference(from), conversions });

describe('applyObserverConversions', () => {
	it('leaves the mirror as it is without conversions', () => {
		const mirror = mirrorConference(source());
		expect(applyObserverConversions({ mirror, conversions: [] }).mirror).toEqual(mirror);
	});

	it('turns the NSA into an observer state of the country', () => {
		const { mirror } = apply([vatican([])]);
		expect(mirror.representations.find((r) => r.id === 'role-vatican')).toEqual({
			id: 'role-vatican',
			type: 'OBSERVER',
			alpha2Code: 'va',
			alpha3Code: 'vat',
			// the Holy See is in no UN regional group
			regionalGroup: null,
			name: null,
			icon: null
		});
		// the other NSA stays one
		expect(mirror.representations.find((r) => r.id === 'role-amnesty')?.type).toBe('NSA');
	});

	it('drops the conference seat of the NSA, not of the others', () => {
		const { mirror } = apply([vatican([])]);
		expect(mirror.conferenceMembers.map((m) => m.id)).toEqual(['del-amnesty']);
	});

	it('seats each person as a delegate where CHASE picked, under the ids the sync keeps', () => {
		const { mirror } = apply([
			vatican([
				{ id: 'dm-1', committeeId: 'ga' },
				{ id: 'dm-2', committeeId: 'hrc' }
			])
		]);
		const users = new Map(mirror.conferenceUsers.map((u) => [u.id, u]));
		expect(users.get('dm-1')).toMatchObject({
			conferenceUserType: 'DELEGATE',
			conferenceMemberId: null,
			committeeMemberId: 'role-vatican_ga'
		});
		expect(users.get('dm-2')?.committeeMemberId).toBe('role-vatican_hrc');
		expect(mirror.committeeMembers).toEqual([
			{ id: 'role-vatican_ga', committeeId: 'ga', representationId: 'role-vatican' },
			{ id: 'role-vatican_hrc', committeeId: 'hrc', representationId: 'role-vatican' }
		]);
	});

	it('gives the observer state one seat per committee, however many sit there', () => {
		const { mirror } = apply([
			vatican([
				{ id: 'dm-1', committeeId: 'ga' },
				{ id: 'dm-2', committeeId: 'ga' }
			])
		]);
		expect(mirror.committeeMembers.map((m) => m.id)).toEqual(['role-vatican_ga']);
	});

	it('keeps someone without a committee (new from DELEGATOR, or whose committee went) as a spectator', () => {
		const { mirror, people } = apply([
			vatican([
				{ id: 'dm-1', committeeId: 'ga' },
				{ id: 'dm-2', committeeId: 'gone' }
			])
		]);
		expect(mirror.conferenceUsers.find((u) => u.id === 'dm-2')).toMatchObject({
			conferenceUserType: 'SPECTATOR',
			conferenceMemberId: null,
			committeeMemberId: null
		});
		// both still belong to it, so the seat rows of both are kept
		expect(people.get('role-vatican')).toEqual(['dm-1', 'dm-2']);
	});

	it('names only the people DELEGATOR still has with the NSA', () => {
		const { people } = apply(
			[
				vatican([
					{ id: 'dm-1', committeeId: 'ga' },
					{ id: 'dm-2', committeeId: 'ga' }
				])
			],
			source({ delegationMembers: [nsaMember('dm-1')] })
		);
		expect(people.get('role-vatican')).toEqual(['dm-1']);
	});

	it('leaves the NSA alone once DELEGATOR seats its country as a nation', () => {
		const from = source({
			committees: [
				{ id: 'ga', name: 'GA', abbreviation: 'GA', agendaItems: [], roles: [{ id: 'role-va' }] }
			],
			roles: [...source().roles, { id: 'role-va', kind: 'NATION', nation: { alpha2Code: 'VA' } }]
		});
		const { mirror, skipped, people } = apply([vatican([{ id: 'dm-1', committeeId: 'ga' }])], from);
		expect(skipped).toEqual([{ id: 'role-vatican', reason: 'countryTaken' }]);
		expect(mirror.representations.find((r) => r.id === 'role-vatican')?.type).toBe('NSA');
		expect(people.has('role-vatican')).toBe(false);
	});

	it('skips a conversion whose NSA DELEGATOR no longer has', () => {
		const { skipped } = apply([{ ...vatican([]), id: 'role-gone' }]);
		expect(skipped).toEqual([{ id: 'role-gone', reason: 'notAnNsa' }]);
	});

	it('converts a country only once', () => {
		const { skipped } = apply([vatican([]), { ...vatican([]), id: 'role-amnesty' }]);
		expect(skipped).toEqual([{ id: 'role-amnesty', reason: 'countryTaken' }]);
	});

	it('gives the same mirror on every sync', () => {
		const conversions = [vatican([{ id: 'dm-1', committeeId: 'ga' }])];
		expect(apply(conversions).mirror).toEqual(apply(conversions).mirror);
	});
});

describe('skippedConversionsWarning', () => {
	it('says nothing when every conversion applied', () => {
		expect(skippedConversionsWarning({ title: 'MUN-SH', skipped: [] })).toBeUndefined();
	});

	it('names the observer states left as NSAs and why', () => {
		expect(
			skippedConversionsWarning({
				title: 'MUN-SH',
				skipped: [{ id: 'role-vatican', reason: 'countryTaken' }]
			})
		).toContain('role-vatican (its country takes part as a delegation already)');
	});
});
