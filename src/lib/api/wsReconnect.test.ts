import { describe, expect, it } from 'vitest';
import { reconnectDelay } from './wsReconnect';

describe('reconnectDelay', () => {
	it('grows exponentially from one second', () => {
		expect(reconnectDelay(0, () => 1)).toBe(1_000);
		expect(reconnectDelay(1, () => 1)).toBe(2_000);
		expect(reconnectDelay(3, () => 1)).toBe(8_000);
	});

	it('is capped at 30 seconds, also after many attempts', () => {
		expect(reconnectDelay(5, () => 1)).toBe(30_000);
		expect(reconnectDelay(1_000, () => 1)).toBe(30_000);
	});

	it('waits at least half of the ceiling', () => {
		expect(reconnectDelay(0, () => 0)).toBe(500);
		expect(reconnectDelay(10, () => 0)).toBe(15_000);
	});
});
