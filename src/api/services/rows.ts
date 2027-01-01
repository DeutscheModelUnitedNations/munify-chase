import { RumbleError } from '@m1212e/rumble/error';

/** For `.then()` after a `findFirst`: NOT_FOUND when there is no such row. */
export function assertFindFirstExists<T>(row: T | undefined): T {
	if (row === undefined) {
		throw new RumbleError('Value not found but required (findFirst)', { code: 'NOT_FOUND' });
	}
	return row;
}

/** For `.then()` after a select or a write with `returning()`: NOT_FOUND when it hit no row. */
export function assertFirstEntryExists<T>(rows: T[]): T {
	const [row] = rows;
	if (row === undefined) {
		throw new RumbleError('Value not found but required (firstEntry)', { code: 'NOT_FOUND' });
	}
	return row;
}

type NullToUndefined<T> = { [K in keyof T]: Exclude<T[K], null> };

/** Drizzle leaves out `undefined` but writes `null`, which clients send for "not given". */
export function mapNullFieldsToUndefined<T extends object>(fields: T): NullToUndefined<T> {
	return Object.fromEntries(
		Object.entries(fields).map(([key, value]) => [key, value ?? undefined])
	) as NullToUndefined<T>;
}
