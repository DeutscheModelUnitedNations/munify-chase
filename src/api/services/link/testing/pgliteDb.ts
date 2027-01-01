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

/** How rumble asks node-postgres for rows. */
type PgQuery = {
	text: string;
	values: unknown[];
	types: { getTypeParser: (oid: number) => (text: string) => unknown };
};

/**
 * The same for a test running the real `#api/rumble`, which brings its own SQL and knows
 * node-postgres only: the client looks like a pool to it, whose connections are all the one PGlite.
 */
export async function pgliteDbForRumble() {
	const { client, db, schema } = await pgliteDb();
	const connection = {
		on: () => connection,
		off: () => connection,
		release: () => undefined,
		query: async ({ text, values, types }: PgQuery) => {
			const parsers = new Proxy({}, { get: (_, oid) => types.getTypeParser(Number(oid)) });
			const result = await client.query(text, values, { rowMode: 'array', parsers });
			return { ...result, rowCount: result.affectedRows || result.rows.length };
		}
	};
	const pool = {
		...connection,
		totalCount: 1,
		options: { max: 1 },
		connect: () => Promise.resolve(connection)
	};
	return { db: Object.assign(db, { $client: pool }), schema };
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
