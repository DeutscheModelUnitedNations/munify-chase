import { RumbleError } from '@m1212e/rumble/error';
import type { z } from 'zod';

/** The parsed value of an argument, or BAD_REQUEST naming the argument and what is wrong with it. */
export function valid<T extends z.ZodType>({
	schema,
	value,
	name
}: {
	schema: T;
	value: unknown;
	name: string;
}): z.output<T> {
	const parsed = schema.safeParse(value);
	if (parsed.success) return parsed.data;
	const issues = parsed.error.issues.map((issue) => issue.message).join(', ');
	throw new RumbleError(`Invalid ${name}: ${issues}`, { code: 'BAD_REQUEST' });
}
