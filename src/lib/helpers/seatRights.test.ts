import { describe, expect, test } from 'vitest';
import { seatRights, votesIn } from './seatRights';

const rights = (representationType: string, observersVoteOnProcedure: boolean) =>
	seatRights({ representationType, observersVoteOnProcedure });

describe('seatRights', () => {
	test('a delegation may do everything, in every committee', () => {
		for (const ga of [true, false]) {
			expect(Object.values(rights('DELEGATION', ga)).every(Boolean)).toBe(true);
		}
	});

	test('an observer in the General Assembly votes on procedure and files every motion', () => {
		expect(rights('OBSERVER', true)).toEqual({
			votesProcedural: true,
			votesSubstantive: false,
			filesDelegateMotions: true,
			authorsPapers: false,
			sponsors: false
		});
	});

	test('an observer elsewhere neither votes nor files the delegates-only motions', () => {
		expect(Object.values(rights('OBSERVER', false)).some(Boolean)).toBe(false);
	});

	test('NSA and UN seats never vote, but author, sponsor and file every request type', () => {
		for (const type of ['NSA', 'UN']) {
			for (const ga of [true, false]) {
				expect(rights(type, ga)).toEqual({
					votesProcedural: false,
					votesSubstantive: false,
					filesDelegateMotions: true,
					authorsPapers: true,
					sponsors: true
				});
			}
		}
	});
});

describe('votesIn', () => {
	const ga = { observersVoteOnProcedure: true };
	const observer = { representationType: 'OBSERVER' };

	test('an observer votes in a procedural vote of the GA, not in a substantive one', () => {
		expect(votesIn(observer, ga, false)).toBe(true);
		expect(votesIn(observer, ga, true)).toBe(false);
	});

	test('a delegation votes in both kinds', () => {
		expect(votesIn({ representationType: 'DELEGATION' }, ga, true)).toBe(true);
		expect(votesIn({ representationType: 'DELEGATION' }, ga, false)).toBe(true);
	});
});
