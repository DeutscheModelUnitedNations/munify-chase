import { schema } from '#api/db/db';
import { assertFirstEntryExists } from '#api/services/rows';
import { eq, max, sql, type SQL } from 'drizzle-orm';
import type { Transaction } from './scopedLookups';

/**
 * The position after the last entry of a list (positions are 0 based). Not the number of entries: a
 * delegation deleted from the committee leaves a gap behind.
 */
export async function nextPosition(tx: Transaction, speakersListId: string) {
	const { last } = await tx
		.select({ last: max(schema.speakerOnList.position) })
		.from(schema.speakerOnList)
		.where(eq(schema.speakerOnList.speakersListId, speakersListId))
		.then(assertFirstEntryExists);
	return last === null ? 0 : last + 1;
}

type Speaker = Pick<
	typeof schema.speakerOnList.$inferSelect,
	'committeeMemberId' | 'conferenceMemberId' | 'createdAt'
>;

/** The list, locked until the transaction ends, so its timer is stopped and recorded once. */
export function lockList(tx: Transaction, id: string) {
	return tx
		.select()
		.from(schema.speakersList)
		.where(eq(schema.speakersList.id, id))
		.for('update')
		.then(assertFirstEntryExists);
}

/** Records what the speaker spoke since the timer started, if it runs. */
export async function recordSpokenTime({
	tx,
	list,
	speaker,
	now
}: {
	tx: Transaction;
	list: typeof schema.speakersList.$inferSelect;
	speaker: Speaker | undefined;
	now: Date;
}) {
	if (!list.startTimestamp || !speaker) return;
	await tx.insert(schema.spokenTimePeriod).values({
		endTimestamp: now,
		startTimestamp: list.startTimestamp,
		speakersListId: list.id,
		committeeMemberId: speaker.committeeMemberId,
		conferenceMemberId: speaker.conferenceMemberId,
		queuedAt: speaker.createdAt,
		phase: list.phase
	});
}

/** Ends the turn of whoever is speaking: records it, and gives the next one the full time. */
export async function endTurn({
	tx,
	speakersListId,
	speaker
}: {
	tx: Transaction;
	speakersListId: string;
	speaker: Speaker | undefined;
}) {
	const list = await lockList(tx, speakersListId);
	await recordSpokenTime({ tx, list, speaker, now: new Date() });
	await tx
		.update(schema.speakersList)
		.set({ startTimestamp: null, timeLeft: list.speakingTime, phase: 'SPEECH' })
		.where(eq(schema.speakersList.id, speakersListId));
}

/** Moves every entry at or after `position` one back, freeing that position. */
export async function makeRoomAt({
	tx,
	speakersListId,
	position
}: {
	tx: Transaction;
	speakersListId: string;
	position: number;
}) {
	const behind = await tx.query.speakerOnList.findMany({
		where: { speakersListId, position: { gte: position } },
		orderBy: { position: 'desc' }
	});
	await shiftEntries({ tx, entries: behind, step: 1 });
}

export async function insertSpeaker(
	tx: Transaction,
	values: typeof schema.speakerOnList.$inferInsert
) {
	const created = await tx
		.insert(schema.speakerOnList)
		.values(values)
		.returning({ id: schema.speakerOnList.id })
		.then(assertFirstEntryExists);
	return created.id;
}

/**
 * Moves entries by `step` positions, one at a time in the given order, so the unique position
 * never collides midway. Returns their ids.
 */
export async function shiftEntries({
	tx,
	entries,
	step
}: {
	tx: Transaction;
	entries: { id: string }[];
	step: 1 | -1;
}) {
	for (const entry of entries) {
		await tx
			.update(schema.speakerOnList)
			.set({ position: sql`${schema.speakerOnList.position} + ${step}` })
			.where(eq(schema.speakerOnList.id, entry.id));
	}
	return entries.map((entry) => entry.id);
}

/**
 * Deletes one entry and closes the gap it leaves behind; the first one's turn ends with it. Returns
 * the deleted row.
 */
export async function deleteSpeakerAndCloseGap(tx: Transaction, where: SQL | undefined) {
	const deleted = await tx
		.delete(schema.speakerOnList)
		.where(where)
		.returning()
		.then(assertFirstEntryExists);

	const behind = await tx.query.speakerOnList.findMany({
		where: { speakersListId: deleted.speakersListId, position: { gt: deleted.position } },
		orderBy: { position: 'asc' }
	});
	await shiftEntries({ tx, entries: behind, step: -1 });

	const before = await tx.query.speakerOnList.findFirst({
		where: { speakersListId: deleted.speakersListId, position: { lt: deleted.position } },
		columns: { id: true }
	});
	if (!before) await endTurn({ tx, speakersListId: deleted.speakersListId, speaker: deleted });
	return deleted;
}

/** A list with the committee it belongs to, for the self service checks. */
export function findListWithCommittee(tx: Transaction, speakersListId: string) {
	return tx.query.speakersList.findFirst({
		where: { id: speakersListId },
		with: { agendaItem: { with: { committee: true } } }
	});
}

/** The caller's own entry on a list, through their seat or their conference membership. */
export async function findOwnEntry({
	tx,
	speakersListId,
	conferenceUser
}: {
	tx: Transaction;
	speakersListId: string;
	conferenceUser: { committeeMemberId: string | null; conferenceMemberId: string | null };
}) {
	const bySeat = conferenceUser.committeeMemberId
		? await tx.query.speakerOnList.findFirst({
				where: { speakersListId, committeeMemberId: conferenceUser.committeeMemberId }
			})
		: undefined;
	if (bySeat || !conferenceUser.conferenceMemberId) return bySeat;
	return tx.query.speakerOnList.findFirst({
		where: { speakersListId, conferenceMemberId: conferenceUser.conferenceMemberId }
	});
}
