import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const connection = vi.hoisted(() => ({ redis: undefined as unknown }));
vi.mock('./redis', () => ({
	get redis() {
		return connection.redis;
	}
}));
vi.mock('#lib/logger', () => ({ logger: { warn: vi.fn() } }));

const { limitRate } = await import('./rateLimit');

const hit = (key: string) => limitRate({ key, max: 2, windowMs: 1000, message: 'Too many' });

function fakeRedis(exec: () => Promise<unknown>) {
	const chain = { set: () => chain, incr: () => chain, exec };
	return { status: 'ready', multi: () => chain };
}

beforeEach(() => {
	vi.useFakeTimers();
	connection.redis = undefined;
});
afterEach(() => vi.useRealTimers());

describe('limitRate', () => {
	it('refuses a key past its limit until the window has passed', async () => {
		await hit('a');
		await hit('a');
		await expect(hit('a')).rejects.toThrow('Too many');
		await expect(hit('b')).resolves.toBeUndefined();
		vi.advanceTimersByTime(1001);
		await expect(hit('a')).resolves.toBeUndefined();
	});

	it('goes by the count all instances share', async () => {
		connection.redis = fakeRedis(() =>
			Promise.resolve([
				[null, null],
				[null, 3]
			])
		);
		await expect(hit('shared')).rejects.toThrow('Too many');
	});

	it('counts in the process while Redis fails', async () => {
		connection.redis = fakeRedis(() => Promise.reject(new Error('down')));
		await hit('fallback');
		await hit('fallback');
		await expect(hit('fallback')).rejects.toThrow('Too many');
	});

	it('counts in the process while Redis does not answer', async () => {
		connection.redis = fakeRedis(() => new Promise(() => undefined));
		const answered = expect(hit('silent')).resolves.toBeUndefined();
		await vi.advanceTimersByTimeAsync(1001);
		await answered;
	});
});
