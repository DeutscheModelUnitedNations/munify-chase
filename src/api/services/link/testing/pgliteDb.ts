import { readdir, readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import * as schema from '#api/db/schema';
import { relations } from '#api/db/relations';

/**
 * What a test mocks `#api/db/db` with to run against a real schema: an in-process Postgres with
 * every migration applied, so the database's own constraints and cascades take part.
 */
export async function pgliteDb() {
	const client = new PGlite();
	// not drizzle's migrator: it sends a file as one prepared statement, which takes no second one
	for (const name of (await readdir('drizzle')).sort()) {
		await client.exec(await readFile(`drizzle/${name}/migration.sql`, 'utf8'));
	}
	return { client, db: drizzle({ client, relations }), schema };
}

/** What a test mocks `#api/rumble` with: announcements, collected as `table.event`. */
export function rumbleStub() {
	const announced: string[] = [];
	const pubsub = ({ table }: { table: string }) => {
		const announce = (event: string) => () => void announced.push(`${table}.${event}`);
		return {
			created: announce('created'),
			updated: announce('updated'),
			removed: announce('removed')
		};
	};
	return { announced, pubsub };
}
