import { db, schema } from '#api/db/db';
import { and, count, eq, inArray } from 'drizzle-orm';
import type { Context } from '#api/context';
import type { Guarded } from '#api/rumble';
import { assertFindFirstExists } from '#api/services/rows';
import { assertAuthorsPapers } from './paperRules';

export type RepresentationType = typeof schema.representation.$inferSelect.type;

export type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** For writes that do arithmetic on positions or counts: no concurrent write may interleave. */
export const SERIALIZABLE = { isolationLevel: 'serializable', deferrable: true } as const;

/** The conference, if the caller may change it; NOT_FOUND otherwise. */
export function findUpdatableConference(guarded: Guarded, conferenceId: string) {
	return guarded.conference.findFirstOrThrow({ where: { id: conferenceId }, action: 'update' });
}

/** The committee, if the caller may change it; NOT_FOUND otherwise. */
export function findUpdatableCommittee(guarded: Guarded, committeeId: string) {
	return guarded.committee.findFirstOrThrow({ where: { id: committeeId }, action: 'update' });
}

/** The committee, regardless of the caller; NOT_FOUND when there is none. */
export function findCommittee(committeeId: string) {
	return db.query.committee.findFirst({ where: { id: committeeId } }).then(assertFindFirstExists);
}

/**
 * Refuses to seat another conference's representation: it would count here, and its own conference
 * could no longer remove it.
 */
export async function assertRepresentationOf({
	representationId,
	conferenceId
}: {
	representationId: string;
	conferenceId: string;
}) {
	await db.query.representation
		.findFirst({ where: { id: representationId, conferenceId }, columns: { id: true } })
		.then(assertFindFirstExists);
}

/** Refuses an agenda item of another committee. */
export async function assertAgendaItemOf({
	agendaItemId,
	committeeId
}: {
	agendaItemId: string;
	committeeId: string;
}) {
	await db.query.agendaItem
		.findFirst({ where: { id: agendaItemId, committeeId }, columns: { id: true } })
		.then(assertFindFirstExists);
}

/** Refuses a seat in another committee. */
export async function assertSeatIn({
	committeeMemberId,
	committeeId
}: {
	committeeMemberId: string;
	committeeId: string;
}) {
	await db.query.committeeMember
		.findFirst({ where: { id: committeeMemberId, committeeId }, columns: { id: true } })
		.then(assertFindFirstExists);
}

/** Refuses a member (NSA) of another conference. */
export async function assertConferenceMemberOf({
	conferenceMemberId,
	conferenceId
}: {
	conferenceMemberId: string;
	conferenceId: string;
}) {
	await db.query.conferenceMember
		.findFirst({ where: { id: conferenceMemberId, conferenceId }, columns: { id: true } })
		.then(assertFindFirstExists);
}

/** Refuses a vote of another committee. */
export async function assertVotingSessionOf({
	votingSessionId,
	committeeId
}: {
	votingSessionId: string;
	committeeId: string;
}) {
	await db.query.votingSession
		.findFirst({ where: { id: votingSessionId, committeeId }, columns: { id: true } })
		.then(assertFindFirstExists);
}

/** The caller's own seat in a conference, if they have one there. */
export function findOwnConferenceUser(ctx: Context, conferenceId: string) {
	return db.query.conferenceUser.findFirst({
		where: { userEmail: ctx.mustBeLoggedIn().email!, conferenceId }
	});
}

/**
 * How many present seats vote in a committee: the delegations, plus in a procedural vote of the
 * General Assembly (`observersVoteOnProcedure`) the observer states.
 */
export function countPresentVoters(committeeId: string, { observers = false } = {}) {
	return countPresentSeats(committeeId, observers ? ['DELEGATION', 'OBSERVER'] : ['DELEGATION']);
}

/** How many seats of these representation types are present in a committee, in one query. */
export function countPresentSeats(committeeId: string, types: RepresentationType[]) {
	return db
		.select({ count: count() })
		.from(schema.committeeMember)
		.innerJoin(
			schema.representation,
			eq(schema.committeeMember.representationId, schema.representation.id)
		)
		.where(
			and(
				eq(schema.committeeMember.committeeId, committeeId),
				eq(schema.committeeMember.present, true),
				inArray(schema.representation.type, types)
			)
		)
		.then(([r]) => r?.count ?? 0);
}

/** Refuses a seat that may not author or sponsor papers and amendments: observer states. */
export async function assertSeatAuthorsPapers(committeeMemberId: string) {
	const member = await db.query.committeeMember
		.findFirst({ where: { id: committeeMemberId }, with: { representation: true } })
		.then(assertFindFirstExists);
	assertAuthorsPapers(member.representation.type);
}
