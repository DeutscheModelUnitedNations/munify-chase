import { describe, expect, test, vi } from 'vitest';
import { guardedMutation } from './kioskWriteGuard';

const call = (mutation: string, isKioskSession?: boolean) => {
	const resolve = vi.fn(() => 'written');
	const run = () => guardedMutation(mutation, resolve)({ context: { isKioskSession } });
	return { resolve, run };
};

describe('guardedMutation', () => {
	test('refuses a display a mutation outside the allowlist, before its resolver runs', () => {
		const { resolve, run } = call('createAgendaItem', true);
		expect(run).toThrow("read-only: 'createAgendaItem'");
		expect(resolve).not.toHaveBeenCalled();
	});

	test('lets a display register itself', () => {
		expect(call('registerDisplayDevice', true).run()).toBe('written');
	});

	test('lets everyone else mutate', () => {
		expect(call('createAgendaItem', false).run()).toBe('written');
		expect(call('createAgendaItem').run()).toBe('written');
	});
});
