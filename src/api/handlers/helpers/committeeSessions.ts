import { schema } from '#api/db/db';
import { and, eq } from 'drizzle-orm';
import type { Context } from '#api/context';
import { findOwnConferenceUser, type Transaction } from './scopedLookups';

type ActiveSession = Partial<
	Pick<typeof schema.committee.$inferInsert, 'activeVotingSessionId' | 'activeRollCallSessionId'>
>;

/**
 * Points a committee at the session it is running, or at none. The committee's reference is the
 * single source of truth for "is a vote / roll call running?".
 */
export async function setActiveSession({
	tx,
	committeeId,
	active
}: {
	tx: Transaction;
	committeeId: string;
	active: ActiveSession;
}) {
	await tx.update(schema.committee).set(active).where(eq(schema.committee.id, committeeId));
}

/** Takes a session that ended off its committee, unless the committee is already running another. */
export async function clearActiveSession({
	tx,
	committeeId,
	kind,
	sessionId
}: {
	tx: Transaction;
	committeeId: string;
	kind: keyof ActiveSession;
	sessionId: string;
}) {
	await tx
		.update(schema.committee)
		.set({ [kind]: null })
		.where(and(eq(schema.committee.id, committeeId), eq(schema.committee[kind], sessionId)));
}

/** The columns every new vote or roll call starts with: its id, committee and who started it. */
export async function sessionStartColumns<Id>({
	ctx,
	id,
	committee
}: {
	ctx: Context;
	id: Id;
	committee: { id: string; conferenceId: string };
}) {
	const startedBy = await findOwnConferenceUser(ctx, committee.conferenceId);
	return { id, committeeId: committee.id, startedByConferenceUserId: startedBy?.id ?? null };
}
