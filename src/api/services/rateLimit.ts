import { RumbleError } from '@m1212e/rumble/error';
import { logger } from '#lib/logger';
import { redis } from './redis';

type Hit = { key: string; windowMs: number };

const counters = new Map<string, { count: number; resetAt: number }>();

/** Counts in this process, dropping the counters whose window has passed. */
function countLocally({ key, windowMs }: Hit) {
	const now = Date.now();
	for (const [other, { resetAt }] of counters) {
		if (resetAt <= now) counters.delete(other);
	}
	const counter = counters.get(key) ?? { count: 0, resetAt: now + windowMs };
	counter.count++;
	counters.set(key, counter);
	return counter.count;
}

/** Counts for all instances together; undefined when Redis cannot be asked. */
async function countShared({ key, windowMs }: Hit) {
	if (redis?.status !== 'ready') return undefined;
	try {
		const replies = await redis
			.multi()
			.set(`chase-rate:${key}`, 0, 'PX', windowMs, 'NX')
			.incr(`chase-rate:${key}`)
			.exec();
		const count = replies?.[1]?.[1];
		return typeof count === 'number' ? count : undefined;
	} catch (err) {
		logger.warn('Counting a rate limit in Redis failed, counting locally', err);
		return undefined;
	}
}

/** Refuses the call once `key` was used more than `max` times within the window. */
export async function limitRate({ max, message, ...hit }: Hit & { max: number; message: string }) {
	const count = (await countShared(hit)) ?? countLocally(hit);
	if (count > max) throw new RumbleError(message);
}
