import { describe, expect, test } from 'vitest';
import { assignArgs, canClaim, conferenceOptionsFor, type Draft, type Viewer } from './displays';

const admin: Viewer = { isGlobalAdmin: true, userId: 'admin', adminOrTeamConferenceIds: new Set() };
const team: Viewer = {
	isGlobalAdmin: false,
	userId: 'me',
	adminOrTeamConferenceIds: new Set(['a'])
};

const mine = { conferenceId: null, provisionedByUserId: 'me' };
const assigned = {
	conferenceId: 'b',
	provisionedByUserId: 'me',
	conference: { id: 'b', title: 'B' }
};

const conferences = [
	{ id: 'a', title: 'A' },
	{ id: 'b', title: 'B' }
];

const draft: Draft = {
	name: ' Room 1 ',
	conferenceId: 'a',
	committeeId: '',
	locale: 'de',
	timezone: ''
};

describe('canClaim', () => {
	test('the provisioner may claim an unassigned display', () => {
		expect(canClaim(team, mine)).toBe(true);
	});

	test('not once it is assigned, nor someone else', () => {
		expect(canClaim(team, assigned)).toBe(false);
		expect(canClaim({ ...team, userId: 'you' }, mine)).toBe(false);
	});
});

describe('conferenceOptionsFor', () => {
	test('a global admin gets every conference', () => {
		expect(conferenceOptionsFor(admin, assigned, conferences)).toEqual(conferences);
	});

	test('a claim offers only the viewer’s ADMIN/TEAM conferences', () => {
		expect(conferenceOptionsFor(team, mine, conferences)).toEqual([{ id: 'a', title: 'A' }]);
	});

	test('otherwise only the conference it is assigned to', () => {
		expect(conferenceOptionsFor(team, assigned, [])).toEqual([{ id: 'b', title: 'B' }]);
		expect(
			conferenceOptionsFor(team, { ...mine, provisionedByUserId: 'you' }, conferences)
		).toEqual([]);
	});
});

describe('assignArgs', () => {
	const empty: Draft = { name: '', conferenceId: '', committeeId: '', locale: '', timezone: '' };

	test('sends the edited fields, trimmed, an emptied one as null', () => {
		expect(
			assignArgs(team, mine, 'd1', draft, { ...empty, committeeId: 'c1', timezone: 'UTC' })
		).toEqual({
			id: 'd1',
			name: 'Room 1',
			conferenceId: 'a',
			committeeId: null,
			locale: 'de',
			timezone: null
		});
	});

	test('leaves out fields nobody touched, so a stale form keeps newer settings', () => {
		expect(assignArgs(admin, assigned, 'd1', { ...draft, name: 'Hall' }, draft)).toEqual({
			id: 'd1',
			name: 'Hall'
		});
	});

	test('a claimer renaming without picking a conference sends no conference', () => {
		expect(assignArgs(team, mine, 'd1', { ...empty, name: 'Hall' }, empty)).toEqual({
			id: 'd1',
			name: 'Hall'
		});
	});

	test('leaves the conference out for someone who may not change it', () => {
		expect(
			assignArgs(
				team,
				assigned,
				'd1',
				{ ...draft, conferenceId: 'a' },
				{ ...draft, conferenceId: 'b' }
			)
		).not.toHaveProperty('conferenceId');
	});

	test('a global admin can unassign', () => {
		expect(
			assignArgs(admin, assigned, 'd1', { ...draft, conferenceId: '' }, draft).conferenceId
		).toBe(null);
	});
});
