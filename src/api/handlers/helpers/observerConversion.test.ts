import { describe, expect, test } from 'vitest';
import { observerSeatPlan } from './observerConversion';

describe('observerSeatPlan', () => {
	const users = [
		{ id: 'a', committeeMemberId: null },
		{ id: 'b', committeeMemberId: null }
	];

	test('seats every person in the committee picked for them', () => {
		expect(
			observerSeatPlan({
				users,
				seats: [
					{ conferenceUserId: 'a', committeeId: 'ga' },
					{ conferenceUserId: 'b', committeeId: 'hrc' }
				]
			})
		).toEqual([
			{ conferenceUserId: 'a', committeeId: 'ga' },
			{ conferenceUserId: 'b', committeeId: 'hrc' }
		]);
	});

	test('refuses a person left out, a stranger, or someone already seated', () => {
		const seats = [{ conferenceUserId: 'a', committeeId: 'ga' }];
		expect(() => observerSeatPlan({ users, seats })).toThrow('every person');
		expect(() =>
			observerSeatPlan({
				users: [users[0]],
				seats: [...seats, { conferenceUserId: 'x', committeeId: 'ga' }]
			})
		).toThrow('not with this NSA');
		expect(() =>
			observerSeatPlan({ users: [{ id: 'a', committeeMemberId: 'cm' }], seats })
		).toThrow('already has a committee seat');
	});
});
