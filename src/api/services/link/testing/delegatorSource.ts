import type { MirrorSource } from '../mirror';

/** A small DELEGATOR conference for the sync's tests: two committees, two countries, an NSA. */

export const CONFERENCE_ID = 'conference';

export function person(name: string) {
	return { id: `account-${name}`, email: `${name}@example.org`, givenName: name, familyName: 'X' };
}

export function delegatorSource(overrides: Partial<MirrorSource> = {}): MirrorSource {
	return {
		conference: {
			id: CONFERENCE_ID,
			title: 'MUN',
			location: 'Bonn',
			startConference: new Date('2027-03-01T08:30:00Z'),
			endConference: new Date('2027-03-04T16:00:00Z')
		},
		committees: [
			{
				id: 'ga',
				name: 'General Assembly',
				abbreviation: 'GA',
				agendaItems: [
					{ id: 'climate', title: 'Climate' },
					{ id: 'water', title: 'Water' }
				],
				roles: [{ id: 'peru' }, { id: 'chad' }]
			},
			{
				id: 'sc',
				name: 'Security Council',
				abbreviation: 'SC',
				agendaItems: [{ id: 'peace', title: 'Peace' }],
				roles: [{ id: 'peru' }]
			}
		],
		roles: [
			{ id: 'peru', kind: 'NATION', nation: { alpha2Code: 'PE' } },
			{ id: 'chad', kind: 'NATION', nation: { alpha2Code: 'TD' } },
			{ id: 'redcross', kind: 'NON_STATE_ACTOR', name: 'Red Cross', icon: 'cross' }
		],
		teamMembers: [{ id: 'lead', role: 'PROJECT_MANAGEMENT', user: person('lead') }],
		supervisors: [{ id: 'teacher', user: person('teacher') }],
		delegationMembers: [
			{
				id: 'delegate',
				assignedCommittee: { id: 'ga' },
				delegation: { id: 'delegation-peru', assignedRole: { id: 'peru' } },
				user: person('delegate')
			},
			{
				id: 'nsa',
				assignedCommittee: null,
				delegation: { id: 'delegation-redcross', assignedRole: { id: 'redcross' } },
				participant: { nsaCardNumber: 2 },
				user: person('nsa')
			}
		],
		singleParticipants: [],
		...overrides
	};
}
