import { db, schema } from '#api/db/db';
import { and, count, eq, type SQL } from 'drizzle-orm';
import type { Context } from '#api/context';
import type { Guarded } from '#api/rumble';
import { assertFindFirstExists } from '#api/services/rows';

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

/** The caller's own seat in a conference, if they have one there. */
export function findOwnConferenceUser(ctx: Context, conferenceId: string) {
	return db.query.conferenceUser.findFirst({
		where: { userEmail: ctx.mustBeLoggedIn().email!, conferenceId }
	});
}

/** How many delegations (not NSAs or observers) are present in a committee. */
export function countPresentDelegations(committeeId: string) {
	return countDelegations(committeeId, eq(schema.committeeMember.present, true));
}

/** How many delegations (not NSAs or observers) have a seat in a committee. */
export function countDelegations(committeeId: string, seats?: SQL) {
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
				seats,
				eq(schema.representation.type, 'DELEGATION')
			)
		)
		.then(([r]) => r?.count ?? 0);
}
