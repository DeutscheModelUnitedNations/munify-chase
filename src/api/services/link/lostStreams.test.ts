import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { lostStreams } from './lostStreams';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const sink = () => ({ next: vi.fn(), error: vi.fn(), complete: vi.fn() });

describe('lostStreams', () => {
	it('reports streams that ended together once, and passes the end on', () => {
		const reconnected = vi.fn();
		const streams = lostStreams(reconnected);
		const [first, second] = [sink(), sink()];
		streams.watch(first).sink.complete();
		streams.watch(second).sink.error(new Error('refused'));
		expect(first.complete).toHaveBeenCalledOnce();
		expect(second.error).toHaveBeenCalledOnce();
		expect(reconnected).not.toHaveBeenCalled();
		vi.advanceTimersByTime(1_000);
		expect(reconnected).toHaveBeenCalledExactlyOnceWith(true);
	});

	it('reports a stream whose reader unsubscribes on hearing the end', () => {
		const reconnected = vi.fn();
		const target = sink();
		const watched = lostStreams(reconnected).watch(target);
		target.complete.mockImplementation(() => watched.stop());
		watched.sink.complete();
		vi.advanceTimersByTime(1_000);
		expect(reconnected).toHaveBeenCalledOnce();
	});

	it('says nothing of a stream stopped here, or after it was disposed', () => {
		const reconnected = vi.fn();
		const streams = lostStreams(reconnected);
		const stopped = streams.watch(sink());
		stopped.stop();
		stopped.sink.complete();
		vi.advanceTimersByTime(60_000);

		const [before, after] = [streams.watch(sink()), streams.watch(sink())];
		before.sink.complete();
		streams.dispose();
		after.sink.complete();
		vi.advanceTimersByTime(600_000);
		expect(reconnected).not.toHaveBeenCalled();
	});

	it('asks a DELEGATOR that keeps refusing less and less often, up to every minute', () => {
		const reconnected = vi.fn();
		const streams = lostStreams(reconnected);
		for (const seconds of [1, 2, 4, 8, 16, 32, 60, 60]) {
			streams.watch(sink()).sink.complete();
			vi.advanceTimersByTime(seconds * 1000 - 1);
			expect(reconnected).not.toHaveBeenCalled();
			vi.advanceTimersByTime(1);
			expect(reconnected).toHaveBeenCalledOnce();
			reconnected.mockClear();
		}
		vi.advanceTimersByTime(130_000);
		streams.watch(sink()).sink.complete();
		vi.advanceTimersByTime(1_000);
		expect(reconnected).toHaveBeenCalledOnce();
	});
});
