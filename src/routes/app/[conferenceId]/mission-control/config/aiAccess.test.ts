import { describe, expect, test } from 'vitest';
import { outcomeBadge } from './aiAccess';

describe('outcomeBadge', () => {
	test('colours each outcome', () => {
		expect(outcomeBadge('OK').className).toBe('badge-success');
		expect(outcomeBadge('REFUSED').className).toBe('badge-warning');
		expect(outcomeBadge('ERROR').className).toBe('badge-error');
		expect(outcomeBadge('ERROR').label()).toBeTruthy();
	});
});
