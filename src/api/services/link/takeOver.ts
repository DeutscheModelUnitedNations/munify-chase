import { schema } from '#api/db/db';
import type { Transaction } from '#api/handlers/helpers/scopedLookups';
import { and, eq, getColumns, inArray, is, sql } from 'drizzle-orm';
import { getTableConfig, PgTable } from 'drizzle-orm/pg-core';
import type { Mirror } from './mirror';

/**
 * Rows added in CHASE that DELEGATOR sends itself later (the same committee, country, seat or person, under
 * its own id): DELEGATOR's takes the local one over, with everything that was run on it. Side by
 * side they would collide, or a seat would count twice. Afterwards the row carries DELEGATOR's id,
 * and the sync writes it like any other (`reconcile.ts`).
 */

type Row = { id: string };
type Pair = { from: string; to: string };

/**
 * Pairs the rows in `wanted` with the ones here that stand for the same thing under an id
 * DELEGATOR does not name. `keyOf` says what a row stands for, null for nothing that could be
 * compared.
 */
function takeOvers<C extends Row, W extends Row>({
	current,
	wanted,
	keyOf
}: {
	current: readonly C[];
	wanted: readonly W[];
	keyOf: (row: C | W) => string | null;
}): Pair[] {
	const wantedIds = new Set(wanted.map((row) => row.id));
	const idByKey = new Map<string, string>();
	for (const row of wanted) {
		const key = keyOf(row);
		if (key !== null && !idByKey.has(key)) idByKey.set(key, row.id);
	}
	return current.flatMap((row) => {
		const key = keyOf(row);
		const to = key === null ? undefined : idByKey.get(key);
		return to === undefined || wantedIds.has(row.id) ? [] : [{ from: row.id, to }];
	});
}

/** Countries go by their code, other actors by their name. */
export function representationKey(row: {
	type: string;
	name: string | null;
	alpha2Code: string | null;
	alpha3Code: string | null;
}) {
	if (row.alpha2Code && row.alpha3Code) return `${row.alpha2Code}/${row.alpha3Code}`;
	return row.name ? `${row.type}:${row.name}` : null;
}

/** A country has one seat in a committee: a second would count twice in roll calls and majorities. */
function seatPlace(seat: { committeeId: string; representationId: string }) {
	return `${seat.committeeId}/${seat.representationId}`;
}

type Seat = { id: string; committeeId: string; representationId: string };

/** The first of the seats in each place that none of `taken` is in. */
function firstElsewhere({ seats, taken }: { seats: readonly Seat[]; taken: readonly Seat[] }) {
	const places = new Set(taken.map(seatPlace));
	return seats.filter((seat) => {
		const place = seatPlace(seat);
		if (places.has(place)) return false;
		places.add(place);
		return true;
	});
}

type TakenOverTable =
	| typeof schema.committee
	| typeof schema.representation
	| typeof schema.committeeMember
	| typeof schema.conferenceMember
	| typeof schema.conferenceUser;

/** Every column that points at the table's id, with its property on its own table. */
function referencesTo(target: TakenOverTable) {
	const tables = Object.values(schema).filter((entry) => is(entry, PgTable));
	return tables.flatMap((table) => {
		const { foreignKeys, uniqueConstraints, indexes } = getTableConfig(table);
		const uniques = [
			...uniqueConstraints.map(({ columns }) => ({ columns, where: undefined })),
			// one that counts for some rows only: a requester has one pending request of a type
			...indexes
				.filter((index) => index.config.unique)
				.map(({ config }) => ({
					columns: config.columns.flatMap((column) =>
						'name' in column && column.name ? [{ name: column.name }] : []
					),
					where: config.where
				}))
		];
		return foreignKeys.flatMap((foreignKey) => {
			const { columns, foreignTable } = foreignKey.reference();
			const [column] = columns;
			if (foreignTable !== target || !column) return [];
			const property = Object.entries(getColumns(table)).find(([, own]) => own === column)?.[0];
			if (!property) return [];
			/** What is unique together with the column: one voter has one vote per session. */
			const uniqueWith = uniques
				.filter(({ columns }) => columns.some((other) => other.name === column.name))
				.map(({ columns, where }) => ({
					others: columns.filter((other) => other.name !== column.name),
					where
				}));
			return [{ table, column, property, uniqueWith }];
		});
	});
}

/**
 * Points everything at `to` that pointed at `from`, and deletes `from`. Where both have what only
 * one may (a vote in the same session, a pending request), the one of `to` stays and the other goes
 * with `from`.
 */
async function moveInto({
	tx,
	table,
	from,
	to
}: { tx: Transaction; table: TakenOverTable } & Pair) {
	for (const { table: referring, column, property, uniqueWith } of referencesTo(table)) {
		const free = uniqueWith.map(({ others, where = sql`true` }) => {
			const names = others.map((other) => sql`${referring}.${sql.identifier(other.name)}`);
			const key = sql.join([sql`true`, ...names], sql`, `);
			// inside the subquery the table's names stand for its own rows, outside for the one moved;
			// "is not true", as an empty column collides with nothing
			return sql`(${where} and (${key}) in (select ${key} from ${referring} where ${column} = ${to} and ${where})) is not true`;
		});
		await tx
			.update(referring)
			.set({ [property]: to })
			.where(and(eq(column, from), ...free));
	}
	if (table === schema.committeeMember) await stayPresent({ tx, from, to });
	await tx.delete(table).where(eq(table.id, from));
}

/** A delegation counted as present on either seat is on the one that stays. */
async function stayPresent({ tx, from, to }: { tx: Transaction } & Pair) {
	const { id, present } = schema.committeeMember;
	const wasPresent = await tx.query.committeeMember.findFirst({
		where: { id: from, present: true }
	});
	if (wasPresent) {
		await tx
			.update(schema.committeeMember)
			.set({ present: true })
			.where(and(eq(id, to), eq(present, false)));
	}
}

/** Gives a row another id: a copy under the new one, which everything then points at. */
async function changeId({
	tx,
	table,
	from,
	to
}: { tx: Transaction; table: TakenOverTable } & Pair) {
	const [row] = await tx
		.select()
		.from(table as PgTable)
		.where(eq(table.id, from));
	await parkUniqueValues({ tx, table, ids: [from] });
	await tx.insert(table as PgTable).values({ ...row, id: to });
	await moveInto({ tx, table, from, to });
}

/**
 * Clears what must be unique in a conference from rows about to be written anew, so two of them may
 * swap their names, or one take the name another gives up in the same sync.
 */
export async function parkUniqueValues({
	tx,
	table,
	ids
}: {
	tx: Transaction;
	table: TakenOverTable;
	ids: string[];
}) {
	if (ids.length === 0) return;
	if (table === schema.committee) {
		const { id } = schema.committee;
		await tx.update(schema.committee).set({ name: id, abbreviation: id }).where(inArray(id, ids));
	} else if (table === schema.representation) {
		await tx
			.update(schema.representation)
			.set({ name: null, alpha2Code: null, alpha3Code: null })
			.where(inArray(schema.representation.id, ids));
	} else if (table === schema.conferenceUser) {
		const { id } = schema.conferenceUser;
		await tx.update(schema.conferenceUser).set({ userEmail: id }).where(inArray(id, ids));
	}
}

/**
 * Takes over all of a conference's doubles, those added here as well as rows DELEGATOR replaced by
 * new ones. True when there were any.
 */
export async function takeOverDoubles({ tx, mirror }: { tx: Transaction; mirror: Mirror }) {
	const ofConference = { conferenceId: mirror.conference.id };
	let tookOver = false;
	const take = async <C extends Row, W extends Row>({
		table,
		current,
		wanted,
		keyOf,
		merge = true
	}: {
		table: TakenOverTable;
		current: readonly C[];
		wanted: readonly W[];
		keyOf: (row: C | W) => string | null;
		/** Whether a double also goes into a row that is here already, rather than only become a new one. */
		merge?: boolean;
	}) => {
		const here = new Set(current.map((row) => row.id));
		for (const pair of takeOvers({ current, wanted, keyOf })) {
			if (here.has(pair.to) && !merge) continue;
			await (here.has(pair.to) ? moveInto : changeId)({ tx, table, ...pair });
			here.add(pair.to);
			tookOver = true;
		}
	};

	await take({
		table: schema.committee,
		current: await tx.query.committee.findMany({
			where: ofConference,
			columns: { id: true, name: true }
		}),
		wanted: mirror.committees,
		keyOf: (row) => row.name,
		// two committees with a session each are not thrown together because one was renamed
		merge: false
	});
	await take({
		table: schema.representation,
		current: await tx.query.representation.findMany({
			where: ofConference,
			columns: { id: true, type: true, name: true, alpha2Code: true, alpha3Code: true }
		}),
		wanted: mirror.representations,
		keyOf: representationKey
	});
	// the seats last: they are compared by the ids the committees and countries have now
	const seats = await tx.query.committeeMember.findMany({
		where: { committee: ofConference },
		columns: { id: true, committeeId: true, representationId: true },
		// one added here before one DELEGATOR is about to take away
		orderBy: { managedByDelegator: 'asc', id: 'asc' }
	});
	await take({
		table: schema.committeeMember,
		current: seats,
		// where DELEGATOR seats nobody, a country keeps the first of the seats it has here
		wanted: [
			...mirror.committeeMembers,
			...firstElsewhere({ seats, taken: mirror.committeeMembers })
		],
		keyOf: seatPlace
	});
	await take({
		table: schema.conferenceMember,
		current: await tx.query.conferenceMember.findMany({
			where: ofConference,
			columns: { id: true, representationId: true }
		}),
		wanted: mirror.conferenceMembers,
		keyOf: (row) => row.representationId
	});
	await take({
		table: schema.conferenceUser,
		current: await tx.query.conferenceUser.findMany({
			where: ofConference,
			columns: { id: true, userEmail: true }
		}),
		wanted: mirror.conferenceUsers,
		keyOf: (row) => row.userEmail.toLowerCase()
	});
	return tookOver;
}
