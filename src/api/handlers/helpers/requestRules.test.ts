import { describe, expect, it } from 'vitest';
import {
	assertPending,
	assertRequestTypeFor,
	isUniqueViolation,
	manualRequestSeat,
	requestSeats
} from './requestRules';
import { filesDelegateMotions } from '#lib/helpers/seatRights';

describe('assertRequestTypeFor', () => {
	it('keeps delegates-only types to seats that file them', () => {
		const requestType = { delegatesOnly: true };
		expect(() => assertRequestTypeFor({ requestType, filesDelegateMotions: true })).not.toThrow();
		expect(() => assertRequestTypeFor({ requestType, filesDelegateMotions: false })).toThrow(
			'only available to delegates'
		);
	});
	it('names who is refused', () => {
		const refuse = (refused: string) => () =>
			assertRequestTypeFor({
				requestType: { delegatesOnly: true },
				filesDelegateMotions: false,
				refused
			});
		expect(refuse('NSA')).toThrow('Non-state actors cannot file this request type');
		expect(refuse('OBSERVER')).toThrow('Observer states file this request type only');
		expect(refuse('SPECTATOR')).toThrow('only available to delegates');
	});
	it('lets anybody use other types', () => {
		expect(() =>
			assertRequestTypeFor({ requestType: { delegatesOnly: false }, filesDelegateMotions: false })
		).not.toThrow();
	});
});

describe('filesDelegateMotions', () => {
	const delegate = (representationType: string, observersVoteOnProcedure: boolean) =>
		filesDelegateMotions({
			conferenceUserType: 'DELEGATE',
			representationType,
			observersVoteOnProcedure
		});

	it('delegations file them everywhere, observer states only in the General Assembly', () => {
		expect(delegate('DELEGATION', false)).toBe(true);
		expect(delegate('OBSERVER', true)).toBe(true);
		expect(delegate('OBSERVER', false)).toBe(false);
	});

	it('an NSA in its conference seat never does, its committee seat does as always', () => {
		expect(delegate('NSA', false)).toBe(true);
		expect(delegate('UN', false)).toBe(true);
		expect(
			filesDelegateMotions({
				conferenceUserType: 'NON_STATE_ACTOR',
				representationType: 'NSA',
				observersVoteOnProcedure: true
			})
		).toBe(false);
	});
});

describe('requestSeats', () => {
	it('lists the seats that are set', () => {
		expect(requestSeats({ committeeMemberId: 'c', conferenceMemberId: null })).toEqual([
			{ committeeMemberId: 'c' }
		]);
		expect(requestSeats({ committeeMemberId: 'c', conferenceMemberId: 'm' })).toEqual([
			{ committeeMemberId: 'c' },
			{ conferenceMemberId: 'm' }
		]);
		expect(requestSeats({ committeeMemberId: null, conferenceMemberId: null })).toEqual([]);
	});
});

describe('manualRequestSeat', () => {
	it('answers the one seat given', () => {
		expect(manualRequestSeat({ committeeMemberId: 'c' })).toEqual({ committeeMemberId: 'c' });
		expect(manualRequestSeat({ conferenceMemberId: 'm', committeeMemberId: null })).toEqual({
			conferenceMemberId: 'm'
		});
	});
	it('refuses none or both', () => {
		expect(() => manualRequestSeat({})).toThrow('exactly one');
		expect(() => manualRequestSeat({ committeeMemberId: 'c', conferenceMemberId: 'm' })).toThrow(
			'exactly one'
		);
	});
});

describe('isUniqueViolation', () => {
	it('recognises the unique violation code only', () => {
		expect(isUniqueViolation({ code: '23505' })).toBe(true);
		expect(isUniqueViolation({ code: '23503' })).toBe(false);
		expect(isUniqueViolation(new Error('x'))).toBe(false);
		expect(isUniqueViolation(null)).toBe(false);
	});
});

describe('assertPending', () => {
	it('passes pending requests and refuses the rest with the message', () => {
		expect(() => assertPending({ request: { status: 'PENDING' }, message: 'm' })).not.toThrow();
		expect(() => assertPending({ request: { status: 'RESOLVED' }, message: 'nope' })).toThrow(
			'nope'
		);
	});
});
