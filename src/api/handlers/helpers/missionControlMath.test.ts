import { describe, expect, test } from 'vitest';
import {
	busiestOf,
	closestVoteOf,
	heartbeatOf,
	longestSpeechOf,
	startOfDayIn,
	voteOutcomes
} from './missionControlMath';

const committee = {
	committeeId: 'c',
	committeeName: 'Security Council',
	committeeAbbreviation: 'SC'
};

describe('mission control pulse', () => {
	test('a missing heartbeat is all zero', () => {
		expect(heartbeatOf(undefined)).toEqual({
			speechesToday: 0,
			votesHeldToday: 0,
			resolutionsAdoptedToday: 0,
			debateSecondsToday: 0
		});
		expect(heartbeatOf({ speechesToday: 3, votesHeldToday: 1 }).speechesToday).toBe(3);
	});

	test('the highlights are null without a row and keep only their fields', () => {
		expect(busiestOf(undefined)).toBeNull();
		expect(closestVoteOf(undefined)).toBeNull();
		expect(longestSpeechOf(undefined)).toBeNull();

		expect(busiestOf({ ...committee, interventionCount: 7 })).toEqual({
			...committee,
			interventionCount: 7
		});
		expect(
			closestVoteOf({ ...committee, voteName: null, votesPro: 5, votesCon: 4, margin: 1 })
		).toEqual({ ...committee, voteName: null, votesPro: 5, votesCon: 4, margin: 1 });
		expect(longestSpeechOf({ ...committee, duration: 61.6 })).toEqual({
			...committee,
			durationSeconds: 62
		});
	});

	test('vote outcomes leave out votes without one', () => {
		expect(
			voteOutcomes([
				{ outcome: 'ADOPTED', cnt: 2 },
				{ outcome: null, cnt: 9 }
			])
		).toEqual([{ outcome: 'ADOPTED', count: 2 }]);
	});
});

describe('startOfDayIn', () => {
	test('is local midnight of the day it is there, in UTC', () => {
		// 23:30 UTC on 11 December is already 12 December in Berlin
		const now = new Date('2026-12-11T23:30:00Z');
		expect(startOfDayIn('Europe/Berlin', now).toISOString()).toBe('2026-12-11T23:00:00.000Z');
		expect(startOfDayIn('UTC', now).toISOString()).toBe('2026-12-11T00:00:00.000Z');
		expect(startOfDayIn('America/Sao_Paulo', now).toISOString()).toBe('2026-12-11T03:00:00.000Z');
	});

	test('takes the offset of midnight on a day the clocks change', () => {
		// Berlin moves to summer time at 02:00 on 29 March 2026: midnight was still UTC+1
		const now = new Date('2026-03-29T20:00:00Z');
		expect(startOfDayIn('Europe/Berlin', now).toISOString()).toBe('2026-03-28T23:00:00.000Z');
	});

	test('starts at the first moment of the day where the clocks skip midnight', () => {
		// Santiago skips from 00:00 to 01:00 on 6 September 2026: the day starts at 01:00 (UTC-3)
		const now = new Date('2026-09-06T16:00:00Z');
		expect(startOfDayIn('America/Santiago', now).toISOString()).toBe('2026-09-06T04:00:00.000Z');
	});

	test('starts at midnight where the clocks go back at midnight', () => {
		// Santiago goes back from 00:00 to 23:00 on 5 April 2026: the 4th gets a second 23:00, and
		// the 5th starts at its only midnight, already UTC-4
		const now = new Date('2026-04-05T16:00:00Z');
		expect(startOfDayIn('America/Santiago', now).toISOString()).toBe('2026-04-05T04:00:00.000Z');
	});

	test("falls back to the server's midnight for an unknown timezone", () => {
		const now = new Date('2026-12-11T12:00:00Z');
		const server = new Date(now);
		server.setHours(0, 0, 0, 0);
		expect(startOfDayIn('Mars/Olympus', now)).toEqual(server);
		expect(startOfDayIn(undefined, now)).toEqual(server);
	});
});
