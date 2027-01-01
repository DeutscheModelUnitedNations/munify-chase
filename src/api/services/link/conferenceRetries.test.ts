import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createRetries } from './conferenceRetries';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('createRetries', () => {
	it('waits longer after every failure, up to five minutes', () => {
		const run = vi.fn();
		const retries = createRetries(run);
		for (const seconds of [5, 10, 20, 40, 80, 160, 300, 300]) {
			retries.failed('mun');
			vi.advanceTimersByTime(seconds * 1000 - 1);
			expect(run).not.toHaveBeenCalled();
			vi.advanceTimersByTime(1);
			expect(run).toHaveBeenCalledExactlyOnceWith('mun');
			run.mockClear();
		}
	});

	it('starts over once it worked, and tries nothing after it stopped', () => {
		const run = vi.fn();
		const retries = createRetries(run);
		retries.failed('mun');
		retries.failed('mun');
		retries.done('mun');
		vi.advanceTimersByTime(600_000);
		expect(run).not.toHaveBeenCalled();

		retries.failed('mun');
		vi.advanceTimersByTime(5_000);
		expect(run).toHaveBeenCalledTimes(1);

		retries.failed('mun');
		retries.failed('other');
		retries.stop();
		vi.advanceTimersByTime(600_000);
		expect(run).toHaveBeenCalledTimes(1);
	});
});
