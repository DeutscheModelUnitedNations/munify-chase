import { db, schema } from '#api/db/db';
import { pubsub } from '#api/rumble';
import { speakersListsOf } from '#api/handlers/helpers/importRows';
import type { Transaction } from '#api/handlers/helpers/scopedLookups';
import { and, eq, inArray, notInArray, sql } from 'drizzle-orm';
import type { Mirror } from './mirror';
import { assertNoCollisions, assertPlausible } from './mirrorChecks';
import { applyObserverConversions } from './observerConversions';
import { rowChanges, stillSeated } from './rowChanges';
import { parkUniqueValues, takeOverDoubles } from './takeOver';

/**
 * Writes one DELEGATOR conference into CHASE (`docs/plans/delegator-link.md`): compares the mirror
 * with the rows CHASE holds and writes only the rows that are new or differ, deletes the managed
 * rows DELEGATOR no longer has (with what hangs on them), and announces only those. Local extras
 * stay, but one DELEGATOR has as well becomes its row (`takeOver.ts`), and a person assigned to a seat DELEGATOR removes loses that
 * assignment. One transaction, so a conference never shows half a
 * sync.
 */

const pubsubs = {
	conference: pubsub({ table: 'conference' }),
	committee: pubsub({ table: 'committee' }),
	agendaItem: pubsub({ table: 'agendaItem' }),
	speakersList: pubsub({ table: 'speakersList' }),
	representation: pubsub({ table: 'representation' }),
	committeeMember: pubsub({ table: 'committeeMember' }),
	conferenceMember: pubsub({ table: 'conferenceMember' }),
	conferenceUser: pubsub({ table: 'conferenceUser' }),
	observerSeat: pubsub({ table: 'observerSeat' })
};

/** Rows written per statement, well below Postgres' limit of parameters. */
const CHUNK = 1000;

function chunks<T>(rows: readonly T[]) {
	const result: T[][] = [];
	for (let start = 0; start < rows.length; start += CHUNK) {
		result.push(rows.slice(start, start + CHUNK));
	}
	return result;
}

/** Writes rows a chunk at a time. */
async function inChunks<T>(rows: readonly T[], write: (chunk: T[]) => Promise<unknown>) {
	for (const chunk of chunks(rows)) await write(chunk);
}

/** `excluded.<column>` for an upsert's `set`, which takes the inserted value. */
function excluded(column: { name: string }) {
	return sql.raw(`excluded."${column.name}"`);
}

const MANAGED = { managedByDelegator: true } as const;

export async function reconcileConference(delegatorMirror: Mirror) {
	const conferenceId = delegatorMirror.conference.id;
	const ofConference = { conferenceId };
	const ofCommittees = { committee: { conferenceId } };

	const written = await db.transaction(async (tx) => {
		// the NSAs CHASE turned into observer states, read with the rows they are applied to
		const conversions = await tx.query.observerConversion.findMany({
			where: ofConference,
			columns: { id: true, alpha2Code: true, alpha3Code: true },
			with: { seats: { columns: { id: true, committeeId: true } } }
		});
		const { mirror, people, skipped } = applyObserverConversions({
			mirror: delegatorMirror,
			conversions
		});

		// An NSA DELEGATOR dropped takes its conversion along, before a nation it added for the same
		// country takes the row over (`takeOverDoubles`): the conversion's seats would hold the old id
		const gone = conversions
			.map((conversion) => conversion.id)
			.filter((id) => !mirror.representations.some((row) => row.id === id));
		await inChunks(gone, (ids) =>
			tx.delete(schema.observerConversion).where(inArray(schema.observerConversion.id, ids))
		);

		await assertRowsOfConference({ tx, mirror });
		const tookOver = await takeOverDoubles({ tx, mirror });
		const [
			conference,
			committees,
			agendaItems,
			representations,
			committeeMembers,
			conferenceMembers,
			users
		] = await Promise.all([
			tx.query.conference.findMany({
				where: { id: conferenceId },
				columns: {
					id: true,
					title: true,
					location: true,
					startDate: true,
					endDate: true,
					managedByDelegator: true
				}
			}),
			tx.query.committee.findMany({
				where: ofConference,
				columns: { id: true, name: true, abbreviation: true, managedByDelegator: true }
			}),
			tx.query.agendaItem.findMany({
				where: ofCommittees,
				columns: { id: true, title: true, committeeId: true, managedByDelegator: true }
			}),
			tx.query.representation.findMany({
				where: ofConference,
				columns: {
					id: true,
					type: true,
					alpha2Code: true,
					alpha3Code: true,
					regionalGroup: true,
					name: true,
					icon: true,
					managedByDelegator: true
				}
			}),
			tx.query.committeeMember.findMany({
				where: ofCommittees,
				columns: { id: true, committeeId: true, representationId: true, managedByDelegator: true }
			}),
			tx.query.conferenceMember.findMany({
				where: ofConference,
				columns: { id: true, representationId: true, managedByDelegator: true }
			}),
			tx.query.conferenceUser.findMany({
				where: ofConference,
				columns: {
					id: true,
					conferenceUserType: true,
					userEmail: true,
					name: true,
					cardNumber: true,
					conferenceMemberId: true,
					committeeMemberId: true,
					managedByDelegator: true
				}
			})
		]);

		const c = {
			conference: rowChanges({
				current: conference,
				wanted: [mirror.conference],
				fields: ['title', 'location', 'startDate', 'endDate']
			}),
			committees: rowChanges({
				current: committees,
				wanted: mirror.committees,
				fields: ['name', 'abbreviation']
			}),
			agendaItems: rowChanges({
				current: agendaItems,
				wanted: mirror.agendaItems,
				fields: ['title', 'committeeId']
			}),
			representations: rowChanges({
				current: representations,
				wanted: mirror.representations,
				fields: ['type', 'alpha2Code', 'alpha3Code', 'regionalGroup', 'name', 'icon']
			}),
			committeeMembers: rowChanges({
				current: committeeMembers,
				wanted: mirror.committeeMembers,
				fields: ['committeeId', 'representationId']
			}),
			conferenceMembers: rowChanges({
				current: conferenceMembers,
				wanted: mirror.conferenceMembers,
				fields: ['representationId']
			}),
			users: rowChanges({
				current: users,
				wanted: mirror.conferenceUsers,
				fields: [
					'conferenceUserType',
					'userEmail',
					'name',
					'cardNumber',
					'conferenceMemberId',
					'committeeMemberId'
				]
			})
		};
		assertPlausible({ mirror, committees, users });
		// a country with a seat added here stays for it, as CHASE's own
		const kept = stillSeated({
			representationIds: c.representations.remove,
			seats: [
				...committeeMembers.filter((seat) => !c.committees.remove.includes(seat.committeeId)),
				...conferenceMembers
			]
		});
		assertNoCollisions({ mirror, committees, representations, kept });
		const removedRepresentations = c.representations.remove.filter((id) => !kept.has(id));

		// --- removals first, children before parents, so renames and moves do not collide
		const remove = (table: RemovableTable, ids: readonly string[]) =>
			inChunks(ids, (chunk) => tx.delete(table).where(inArray(table.id, chunk)));
		await remove(schema.conferenceUser, c.users.remove);
		const unseated = await unseatUsers({
			tx,
			committeeMemberIds: committeeMembers
				.filter(
					(seat) =>
						c.committeeMembers.remove.includes(seat.id) ||
						c.committees.remove.includes(seat.committeeId)
				)
				.map((seat) => seat.id),
			conferenceMemberIds: c.conferenceMembers.remove
		});
		await remove(schema.conferenceMember, c.conferenceMembers.remove);
		await remove(schema.committeeMember, c.committeeMembers.remove);
		const withoutActiveItem = await clearActiveAgendaItems({
			tx,
			// one moved to another committee is not on the agenda of the old one any more
			gone: [...c.agendaItems.remove, ...movedItems({ current: agendaItems, mirror })]
		});
		await remove(schema.agendaItem, c.agendaItems.remove);
		// before the countries: a seat added here may hold one
		await remove(schema.committee, c.committees.remove);
		await remove(schema.representation, removedRepresentations);
		await inChunks([...kept], (ids) =>
			tx
				.update(schema.representation)
				.set({ managedByDelegator: false })
				.where(inArray(schema.representation.id, ids))
		);

		// --- writes, parents before children
		await inChunks(c.committees.write, (rows) =>
			parkUniqueValues({ tx, table: schema.committee, ids: rows.map((row) => row.id) })
		);
		await inChunks(c.representations.write, (rows) =>
			parkUniqueValues({ tx, table: schema.representation, ids: rows.map((row) => row.id) })
		);
		if (c.conference.write.length) {
			const t = schema.conference;
			await tx
				.insert(t)
				.values({ ...mirror.conference, ...MANAGED })
				.onConflictDoUpdate({
					target: t.id,
					set: {
						title: excluded(t.title),
						location: excluded(t.location),
						startDate: excluded(t.startDate),
						endDate: excluded(t.endDate),
						...MANAGED
					}
				});
		}
		await inChunks(c.committees.write, (rows) => {
			const t = schema.committee;
			return tx
				.insert(t)
				.values(rows.map((row) => ({ ...row, conferenceId, ...MANAGED })))
				.onConflictDoUpdate({
					target: t.id,
					set: { name: excluded(t.name), abbreviation: excluded(t.abbreviation), ...MANAGED }
				});
		});
		await inChunks(c.agendaItems.write, (rows) => {
			const t = schema.agendaItem;
			return tx
				.insert(t)
				.values(rows.map((row) => ({ ...row, ...MANAGED })))
				.onConflictDoUpdate({
					target: t.id,
					set: { title: excluded(t.title), committeeId: excluded(t.committeeId), ...MANAGED }
				});
		});
		const addedLists = await addMissingLists({ tx, conferenceId });
		await inChunks(c.representations.write, (rows) => {
			const t = schema.representation;
			return tx
				.insert(t)
				.values(rows.map((row) => ({ ...row, conferenceId, ...MANAGED })))
				.onConflictDoUpdate({
					target: t.id,
					set: {
						type: excluded(t.type),
						alpha2Code: excluded(t.alpha2Code),
						alpha3Code: excluded(t.alpha3Code),
						regionalGroup: excluded(t.regionalGroup),
						name: excluded(t.name),
						icon: excluded(t.icon),
						...MANAGED
					}
				});
		});
		await inChunks(c.committeeMembers.write, (rows) => {
			const t = schema.committeeMember;
			return tx
				.insert(t)
				.values(rows.map((row) => ({ ...row, ...MANAGED })))
				.onConflictDoUpdate({
					target: t.id,
					set: {
						committeeId: excluded(t.committeeId),
						representationId: excluded(t.representationId),
						...MANAGED
					}
				});
		});
		await inChunks(c.conferenceMembers.write, (rows) => {
			const t = schema.conferenceMember;
			return tx
				.insert(t)
				.values(rows.map((row) => ({ ...row, conferenceId, ...MANAGED })))
				.onConflictDoUpdate({
					target: t.id,
					set: { representationId: excluded(t.representationId), ...MANAGED }
				});
		});
		// the accounts first, so a person's conference user reaches theirs (`user`, by address); one
		// that signed in already, or was written by another conference, stays as it is
		await renewAccountAddresses({ tx, accounts: mirror.accounts });
		await inChunks(mirror.accounts, (rows) =>
			tx.insert(schema.user).values(rows).onConflictDoNothing()
		);
		await inChunks(c.users.write, (rows) =>
			parkUniqueValues({ tx, table: schema.conferenceUser, ids: rows.map((row) => row.id) })
		);
		await inChunks(c.users.write, (rows) => {
			const t = schema.conferenceUser;
			return tx
				.insert(t)
				.values(rows.map((row) => ({ ...row, conferenceId, ...MANAGED })))
				.onConflictDoUpdate({
					target: t.id,
					set: {
						conferenceUserType: excluded(t.conferenceUserType),
						userEmail: excluded(t.userEmail),
						name: excluded(t.name),
						cardNumber: excluded(t.cardNumber),
						conferenceMemberId: excluded(t.conferenceMemberId),
						committeeMemberId: excluded(t.committeeMemberId),
						...MANAGED
					}
				});
		});

		// the people of each observer state: a seat for every one of them (none picked for someone
		// new), none for anybody who left it
		// every outdated seat goes before any is created: someone moving from one converted NSA to
		// another keeps their id, and the new seat would otherwise meet the old one
		const seats = { created: false, removed: gone.length > 0 };
		for (const [conversionId, ids] of people) {
			const t = schema.observerSeat;
			const removed = await tx
				.delete(t)
				.where(
					ids.length > 0
						? and(eq(t.conversionId, conversionId), notInArray(t.id, ids))
						: eq(t.conversionId, conversionId)
				)
				.returning({ id: t.id });
			if (removed.length > 0) seats.removed = true;
		}
		for (const [conversionId, ids] of people) {
			const t = schema.observerSeat;
			await inChunks(ids, async (chunk) => {
				const created = await tx
					.insert(t)
					.values(chunk.map((id) => ({ id, conversionId, committeeId: null })))
					.onConflictDoNothing()
					.returning({ id: t.id });
				if (created.length > 0) seats.created = true;
			});
		}

		return {
			...c,
			tookOver,
			addedLists,
			skippedConversions: skipped,
			seats,
			committees: { ...c.committees, write: [...c.committees.write, ...withoutActiveItem] },
			representations: {
				...c.representations,
				write: [...c.representations.write, ...[...kept].map((id) => ({ id }))],
				remove: removedRepresentations
			},
			users: { ...c.users, write: [...c.users.write, ...unseated] }
		};
	});

	const { tookOver, addedLists, skippedConversions, seats, ...changes } = written;
	if (changes.conference.write.length) pubsubs.conference.updated(conferenceId);
	announce({ pubsub: pubsubs.committee, changes: changes.committees });
	announce({ pubsub: pubsubs.agendaItem, changes: changes.agendaItems });
	announce({ pubsub: pubsubs.representation, changes: changes.representations });
	announce({ pubsub: pubsubs.committeeMember, changes: changes.committeeMembers });
	announce({ pubsub: pubsubs.conferenceMember, changes: changes.conferenceMembers });
	announce({ pubsub: pubsubs.conferenceUser, changes: changes.users });
	if (seats.created) pubsubs.observerSeat.created();
	if (seats.removed) pubsubs.observerSeat.removed();
	if (addedLists) pubsubs.speakersList.created();
	// ids changed, also in what points at them
	if (tookOver) {
		for (const table of Object.values(pubsubs)) {
			table.created();
			table.updated();
			table.removed();
		}
	}
	return {
		/** Something was written or removed; a sync that found everything as it was is false. */
		changed:
			tookOver ||
			addedLists ||
			Object.values(changes).some((table) => table.write.length > 0 || table.remove.length > 0),
		/** Observer states that could not be applied: their NSA stays as DELEGATOR has it. */
		skippedConversions
	};
}

function movedItems({
	current,
	mirror
}: {
	current: readonly { id: string; committeeId: string }[];
	mirror: Mirror;
}) {
	const before = new Map(current.map((item) => [item.id, item.committeeId]));
	return mirror.agendaItems
		.filter((item) => (before.get(item.id) ?? item.committeeId) !== item.committeeId)
		.map((item) => item.id);
}

/** An active agenda item that goes would hold its committee's row, and with it the whole sync. */
async function clearActiveAgendaItems({ tx, gone }: { tx: Transaction; gone: readonly string[] }) {
	const t = schema.committee;
	const cleared: { id: string }[] = [];
	await inChunks(gone, async (ids) => {
		cleared.push(
			...(await tx
				.update(t)
				.set({ activeAgendaItemId: null })
				.where(inArray(t.activeAgendaItemId, ids))
				.returning({ id: t.id }))
		);
	});
	return cleared;
}

/**
 * Somebody whose address changed is found by the new one: their account goes by their id, their
 * conference user by the address. In two steps, as one may have the address another had.
 */
async function renewAccountAddresses({
	tx,
	accounts
}: {
	tx: Transaction;
	accounts: Mirror['accounts'];
}) {
	const t = schema.user;
	const addresses = new Map(accounts.map(({ id, email }) => [id, email]));
	const changed: { id: string; email: string }[] = [];
	await inChunks([...addresses.keys()], async (ids) => {
		const known = await tx.query.user.findMany({
			where: { id: { in: ids } },
			columns: { id: true, email: true }
		});
		for (const { id, email } of known) {
			const wanted = addresses.get(id);
			if (wanted && wanted !== email.toLowerCase()) changed.push({ id, email: wanted });
		}
	});
	if (changed.length === 0) return;
	await inChunks(changed, (rows) =>
		tx
			.update(t)
			.set({ email: t.id })
			.where(
				inArray(
					t.id,
					rows.map((row) => row.id)
				)
			)
	);
	for (const { id, email } of changed) {
		// an account DELEGATOR does not name may hold it still: its owner signs in with a new one
		await tx.update(t).set({ email: t.id }).where(eq(t.email, email));
		await tx.update(t).set({ email }).where(eq(t.id, id));
	}
}

/** The lists every agenda item has here and DELEGATOR knows nothing of. True when some were missing. */
async function addMissingLists({ tx, conferenceId }: { tx: Transaction; conferenceId: string }) {
	const items = await tx.query.agendaItem.findMany({
		where: { committee: { conferenceId } },
		columns: { id: true },
		with: { speakersList: { columns: { type: true } } }
	});
	const missing = items.flatMap(({ id, speakersList }) =>
		speakersListsOf(id).filter(({ type }) => !speakersList.some((list) => list.type === type))
	);
	await inChunks(missing, (rows) =>
		tx.insert(schema.speakersList).values(rows).onConflictDoNothing()
	);
	return missing.length > 0;
}

/**
 * The upserts go by id alone, so a row another conference holds under the same id (an import of a
 * copied file) would be overwritten there. The sync of this conference fails instead, which the
 * link's `lastError` shows.
 */
async function assertRowsOfConference({ tx, mirror }: { tx: Transaction; mirror: Mirror }) {
	const conferenceId = mirror.conference.id;
	const elsewhere = { conferenceId: { ne: conferenceId } };
	const idsOf = (rows: readonly { id: string }[]) => ({ id: { in: rows.map((row) => row.id) } });
	const columns = { id: true } as const;
	const foreign = await Promise.all([
		tx.query.committee.findFirst({
			where: { ...idsOf(mirror.committees), ...elsewhere },
			columns
		}),
		tx.query.agendaItem.findFirst({
			where: { ...idsOf(mirror.agendaItems), committee: elsewhere },
			columns
		}),
		tx.query.representation.findFirst({
			where: { ...idsOf(mirror.representations), ...elsewhere },
			columns
		}),
		tx.query.committeeMember.findFirst({
			where: { ...idsOf(mirror.committeeMembers), committee: elsewhere },
			columns
		}),
		tx.query.conferenceMember.findFirst({
			where: { ...idsOf(mirror.conferenceMembers), ...elsewhere },
			columns
		}),
		tx.query.conferenceUser.findFirst({
			where: { ...idsOf(mirror.conferenceUsers), ...elsewhere },
			columns
		})
	]);
	const taken = foreign.find((row) => row !== undefined);
	if (taken) {
		throw new Error(
			`Conference ${conferenceId} is not synced: another conference here already holds its row ${taken.id}. Delete the copy created in CHASE.`
		);
	}
}

/**
 * Takes the people who stay off the seats that go, which would take them along (`cascade`), with
 * their presence and all else that hangs on them. Returns the local ones: DELEGATOR's own are
 * written anyway, with their new seat.
 */
async function unseatUsers({
	tx,
	committeeMemberIds,
	conferenceMemberIds
}: {
	tx: Transaction;
	committeeMemberIds: readonly string[];
	conferenceMemberIds: readonly string[];
}) {
	const t = schema.conferenceUser;
	const returning = { id: t.id, managed: t.managedByDelegator };
	const unseated: { id: string; managed: boolean }[] = [];
	await inChunks(committeeMemberIds, async (ids) => {
		const where = inArray(t.committeeMemberId, ids);
		unseated.push(
			...(await tx.update(t).set({ committeeMemberId: null }).where(where).returning(returning))
		);
	});
	await inChunks(conferenceMemberIds, async (ids) => {
		const where = inArray(t.conferenceMemberId, ids);
		unseated.push(
			...(await tx.update(t).set({ conferenceMemberId: null }).where(where).returning(returning))
		);
	});
	return unseated.filter((user) => !user.managed);
}

type RemovableTable =
	| typeof schema.conferenceUser
	| typeof schema.conferenceMember
	| typeof schema.committeeMember
	| typeof schema.representation
	| typeof schema.agendaItem
	| typeof schema.committee;

/** Tells open lists and rows what the sync changed, and nothing more. */
function announce({
	pubsub,
	changes
}: {
	pubsub: { created(): void; removed(): void; updated(ids?: string[]): void };
	changes: { write: readonly { id: string }[]; created: boolean; remove: readonly string[] };
}) {
	if (changes.created) pubsub.created();
	if (changes.write.length) pubsub.updated(changes.write.map((row) => row.id));
	if (changes.remove.length) pubsub.removed();
}

/**
 * Takes the conferences DELEGATOR does not offer (any more: over, or deleted there) out of the sync,
 * so they are changed here from then on. Goes by the rows rather than by what the worker watched, so
 * a conference that ended while this instance was down does not stay locked, nor do rows left
 * marked in one that is CHASE's own already.
 * One failing does not keep the others locked. `offered` is asked right before each release.
 */
export async function releaseConferencesExcept(offered: { has(id: string): boolean }) {
	const managed = await db.query.conference.findMany({
		where: {
			OR: [
				MANAGED,
				{ committees: MANAGED },
				{ committees: { agendaItems: MANAGED } },
				{ committees: { members: MANAGED } },
				{ representations: MANAGED },
				{ members: MANAGED },
				{ users: MANAGED }
			]
		},
		columns: { id: true }
	});
	const failures: string[] = [];
	for (const { id } of managed) {
		if (offered.has(id)) continue;
		await releaseConference(id).catch((error) => failures.push(`${id}: ${String(error)}`));
	}
	if (failures.length > 0) {
		throw new Error(`Conferences could not be released: ${failures.join('; ')}`);
	}
}

async function releaseConference(conferenceId: string) {
	await db.transaction(async (tx) => {
		const committees = tx
			.select({ id: schema.committee.id })
			.from(schema.committee)
			.where(eq(schema.committee.conferenceId, conferenceId));
		await tx
			.update(schema.conference)
			.set({ managedByDelegator: false })
			.where(eq(schema.conference.id, conferenceId));
		for (const table of [schema.representation, schema.conferenceMember, schema.conferenceUser]) {
			await tx
				.update(table)
				.set({ managedByDelegator: false })
				.where(eq(table.conferenceId, conferenceId));
		}
		await tx
			.update(schema.committee)
			.set({ managedByDelegator: false })
			.where(eq(schema.committee.conferenceId, conferenceId));
		for (const table of [schema.agendaItem, schema.committeeMember]) {
			await tx
				.update(table)
				.set({ managedByDelegator: false })
				.where(inArray(table.committeeId, committees));
		}
	});
	pubsubs.conference.updated(conferenceId);
}
