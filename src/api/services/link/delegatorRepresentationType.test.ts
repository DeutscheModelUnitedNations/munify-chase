import { describe, expect, it } from 'vitest';
import { representationTypeForDelegator } from './delegatorRepresentationType';

describe('representationTypeForDelegator', () => {
	it('sends an observer state as a delegation', () => {
		expect(representationTypeForDelegator('OBSERVER')).toBe('DELEGATION');
	});

	it('keeps the types DELEGATOR knows', () => {
		for (const type of ['DELEGATION', 'NSA', 'UN']) {
			expect(representationTypeForDelegator(type)).toBe(type);
		}
	});
});
