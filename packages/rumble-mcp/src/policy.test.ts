import { describe, expect, it } from 'vitest';
import { classificationTable, dataPolicy } from './policy';

describe('dataPolicy', () => {
	it('shows everything and allows no free arguments by default', () => {
		const policy = dataPolicy();
		expect(policy.classify({ typeName: 'User', fieldName: 'email' })).toBe('visible');
		expect(
			policy.freeArgumentAllowed({ typeName: 'Query', fieldName: 'x', argumentName: 'q' })
		).toBe(false);
		expect(policy.smallGroup).toBe('<5');
	});
});

describe('classificationTable', () => {
	it('falls back for unlisted fields', () => {
		const closed = classificationTable({
			types: { User: { visible: ['id'] } },
			fallback: 'redacted'
		});
		expect(closed.classify({ typeName: 'User', fieldName: 'id' })).toBe('visible');
		expect(closed.classify({ typeName: 'User', fieldName: 'phone' })).toBe('redacted');
		expect(closed.listed()).toEqual(['User.id']);
	});
});
