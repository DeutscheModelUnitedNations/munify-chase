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
	test('trims the name and clears empty fields', () => {
		expect(assignArgs(team, mine, 'd1', draft)).toEqual({
			id: 'd1',
			name: 'Room 1',
			conferenceId: 'a',
			committeeId: null,
			locale: 'de',
			timezone: null
		});
	});

	test('leaves the conference out for someone who may not change it', () => {
		expect(assignArgs(team, assigned, 'd1', draft)).not.toHaveProperty('conferenceId');
	});

	test('a global admin can unassign', () => {
		expect(assignArgs(admin, assigned, 'd1', { ...draft, conferenceId: '' }).conferenceId).toBe(
			null
		);
	});
});
