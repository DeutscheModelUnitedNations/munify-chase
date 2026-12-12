import { describe, expect, test } from 'vitest';
import {
	MISSION_CONTROL,
	assignArgs,
	canClaim,
	conferenceOptionsFor,
	followLive,
	setShows,
	showsOf,
	type Draft,
	type Viewer
} from './displays';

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
	timezone: '',
	view: 'COMMITTEE_GRID',
	missionControlTiles: null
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
	const empty: Draft = {
		name: '',
		conferenceId: '',
		committeeId: '',
		locale: '',
		timezone: '',
		view: 'COMMITTEE_GRID',
		missionControlTiles: null
	};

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

	test('sends the view and a changed tile choice, comparing the tiles by content', () => {
		const tiles = { tiles: ['heartbeat'] as const, chartTypes: {} };
		const seeded = { ...draft, missionControlTiles: { ...tiles, tiles: [...tiles.tiles] } };
		expect(assignArgs(admin, assigned, 'd1', { ...seeded }, seeded)).toEqual({ id: 'd1' });
		expect(
			assignArgs(
				admin,
				assigned,
				'd1',
				{ ...draft, view: 'MISSION_CONTROL', missionControlTiles: tiles },
				draft
			)
		).toEqual({ id: 'd1', view: 'MISSION_CONTROL', missionControlTiles: tiles });
		expect(assignArgs(admin, assigned, 'd1', draft, seeded)).toEqual({
			id: 'd1',
			missionControlTiles: null
		});
	});
});

describe('showsOf and setShows', () => {
	test('one select covers a committee, mission control and the overview', () => {
		const shows = { committeeId: '', view: 'COMMITTEE_GRID' as Draft['view'] };
		expect(showsOf(shows)).toBe('');

		setShows(shows, MISSION_CONTROL);
		expect(shows).toEqual({ committeeId: '', view: 'MISSION_CONTROL' });
		expect(showsOf(shows)).toBe(MISSION_CONTROL);

		setShows(shows, 'c1');
		expect(shows).toEqual({ committeeId: 'c1', view: 'MISSION_CONTROL' });
		expect(showsOf(shows)).toBe('c1');

		setShows(shows, '');
		expect(shows).toEqual({ committeeId: '', view: 'COMMITTEE_GRID' });
	});
});

describe('followLive', () => {
	test('untouched fields follow what someone else saved, edited ones stay', () => {
		const seeded = { ...draft };
		const form = { ...draft, name: 'Hall' };
		followLive(form, seeded, { ...draft, name: 'Lobby', timezone: 'Europe/Berlin' });
		expect(form).toEqual({ ...draft, name: 'Hall', timezone: 'Europe/Berlin' });
		expect(seeded).toEqual({ ...draft, name: ' Room 1 ', timezone: 'Europe/Berlin' });
	});

	test('the followed setting can then be cleared', () => {
		const seeded = { ...draft };
		const form = { ...draft };
		followLive(form, seeded, { ...draft, timezone: 'Europe/Berlin' });
		form.timezone = '';
		expect(assignArgs(admin, assigned, 'd', form, seeded)).toEqual({ id: 'd', timezone: null });
	});
});
