import { db, schema } from '#api/db/db';
import { and, count, eq, inArray } from 'drizzle-orm';
import type { schemaBuilder } from '#api/rumble';
import { assertFindFirstExists } from '@m1212e/rumble';
import { assertAuthorsPapers } from './paperRules';

export type RepresentationType = typeof schema.representation.$inferSelect.type;

/** The context every resolver gets, abilities included. */
export type HandlerContext = typeof schemaBuilder.$inferSchemaTypes.Context;

export type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** For writes that do arithmetic on positions or counts: no concurrent write may interleave. */
export const SERIALIZABLE = { isolationLevel: 'serializable', deferrable: true } as const;

/** The conference, if the caller may change it; NOT_FOUND otherwise. */
export async function findUpdatableConference(ctx: HandlerContext, conferenceId: string) {
	return db.query.conference
		.findFirst(
			(await ctx.abilities.conference.filter('update')).merge({ where: { id: conferenceId } }).query
				.single
		)
		.then(assertFindFirstExists);
}

/** The committee, if the caller may change it; NOT_FOUND otherwise. */
export async function findUpdatableCommittee(ctx: HandlerContext, committeeId: string) {
	return db.query.committee
		.findFirst(
			(await ctx.abilities.committee.filter('update')).merge({ where: { id: committeeId } }).query
				.single
		)
		.then(assertFindFirstExists);
}

/** The committee, regardless of the caller; NOT_FOUND when there is none. */
export function findCommittee(committeeId: string) {
	return db.query.committee.findFirst({ where: { id: committeeId } }).then(assertFindFirstExists);
}

/** The caller's own seat in a conference, if they have one there. */
export function findOwnConferenceUser(ctx: HandlerContext, conferenceId: string) {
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
