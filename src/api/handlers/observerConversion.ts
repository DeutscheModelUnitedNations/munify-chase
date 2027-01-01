import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { isTeamInConference } from '#api/services/authHelper';
import { observerConversionChanged } from '#api/services/link/linkSync';
import { committeeMemberId } from '#api/services/link/mirror';
import { assertFindFirstExists } from '#api/services/rows';
import { RumbleError } from '@m1212e/rumble/error';
import { and, eq, inArray, isNotNull, notInArray } from 'drizzle-orm';
import { findUpdatableConference } from './helpers/scopedLookups';
import { deleteSpeakerAndCloseGap } from './helpers/speakerQueue';

/**
 * Observer states made of a linked DELEGATOR's non-state actors (`applyObserverConversions`): the
 * team sees which NSAs were converted and where their people sit; admins seat them and may turn a
 * conversion back. Converting is `convertNsaToObserver`.
 */

r.abilities.observerConversion.allow('read').when(({ context: ctx }) => ({
	where: isTeamInConference(ctx)
}));

r.abilities.observerSeat.allow('read').when(({ context: ctx }) => ({
	where: { conversion: isTeamInConference(ctx) }
}));

r.implementObject({ table: 'observerConversion' });
r.implementObject({ table: 'observerSeat' });
r.implementQuery({ table: 'observerConversion' });
r.implementQuery({ table: 'observerSeat' });

const seatPubsub = rumblePubsub({ table: 'observerSeat' });
const conversionPubsub = rumblePubsub({ table: 'observerConversion' });
const committeeMemberPubsub = rumblePubsub({ table: 'committeeMember' });
const conferenceUserPubsub = rumblePubsub({ table: 'conferenceUser' });
const speakerOnListPubsub = rumblePubsub({ table: 'speakerOnList' });
const requestPubsub = rumblePubsub({ table: 'request' });

/**
 * Seats a person of an observer state made of a DELEGATOR NSA in a committee, or takes their
 * seat away (no committee): they sit there as a delegate of the observer state, a spectator
 * without one. Kept across syncs; the rows change right away.
 */
r.mutationField('setObserverSeat', {
	type: 'Boolean',
	args: {
		conferenceUserId: 'ID',
		committeeId: { type: 'ID', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		const seat = await db.query.observerSeat
			.findFirst({ where: { id: args.conferenceUserId }, with: { conversion: true } })
			.then(assertFindFirstExists);
		const { conferenceId, id: representationId } = seat.conversion;
		await findUpdatableConference(guarded, conferenceId);
		const committeeId = args.committeeId ?? null;
		if (committeeId) {
			const committee = await db.query.committee.findFirst({
				where: { id: committeeId, conferenceId }
			});
			if (!committee) throw new RumbleError('The committee must belong to the conference');
		}
		const representation = await db.query.representation
			.findFirst({
				where: { id: representationId },
				columns: { managedByDelegator: true, type: true }
			})
			.then(assertFindFirstExists);
		// a conversion the sync skips (its country takes part as a delegation) leaves an NSA:
		// moving someone would only last until the next sync
		if (representation.type !== 'OBSERVER') {
			throw new RumbleError('This observer state is not in effect, see the link warning');
		}

		const removed = await db.transaction(async (tx) => {
			await tx
				.update(schema.observerSeat)
				.set({ committeeId })
				.where(eq(schema.observerSeat.id, seat.id));
			const seatId = committeeId
				? committeeMemberId({ roleId: representationId, committeeId })
				: null;
			if (committeeId && seatId) {
				await tx
					.insert(schema.committeeMember)
					.values({
						id: seatId,
						committeeId,
						representationId,
						managedByDelegator: representation.managedByDelegator
					})
					.onConflictDoNothing();
			}
			await tx
				.update(schema.conferenceUser)
				.set({
					conferenceUserType: seatId ? 'DELEGATE' : 'SPECTATOR',
					conferenceMemberId: null,
					committeeMemberId: seatId
				})
				.where(eq(schema.conferenceUser.id, seat.id));
			// a committee nobody of the observer state sits in any more loses its seat
			const stillSeated = tx
				.select({ id: schema.conferenceUser.committeeMemberId })
				.from(schema.conferenceUser)
				.where(
					and(
						eq(schema.conferenceUser.conferenceId, conferenceId),
						isNotNull(schema.conferenceUser.committeeMemberId)
					)
				);
			const unused = await tx
				.select({ id: schema.committeeMember.id })
				.from(schema.committeeMember)
				.where(
					and(
						eq(schema.committeeMember.representationId, representationId),
						notInArray(schema.committeeMember.id, stillSeated)
					)
				);
			if (unused.length > 0) {
				const unusedIds = unused.map((member) => member.id);
				// its places on speakers lists go with it: close the gaps they leave first
				const queued = await tx
					.select({ id: schema.speakerOnList.id })
					.from(schema.speakerOnList)
					.where(inArray(schema.speakerOnList.committeeMemberId, unusedIds));
				for (const entry of queued) {
					await deleteSpeakerAndCloseGap(tx, eq(schema.speakerOnList.id, entry.id));
				}
				await tx
					.delete(schema.committeeMember)
					.where(inArray(schema.committeeMember.id, unusedIds));
				return { speakers: queued.length > 0, seats: true };
			}
			return { speakers: false, seats: false };
		});

		seatPubsub.updated(seat.id);
		// open speakers lists and request queues drop what went with a removed seat
		if (removed.speakers) speakerOnListPubsub.removed();
		if (removed.seats) requestPubsub.removed();
		committeeMemberPubsub.created();
		committeeMemberPubsub.removed();
		conferenceUserPubsub.updated(seat.id);
		observerConversionChanged(conferenceId);
		return true;
	}
});

/**
 * Turns an observer state made of a DELEGATOR NSA back into that NSA: the conversion goes, and
 * the next sync brings the NSA, its conference seat and its people back as DELEGATOR has them.
 */
r.mutationField('revertObserverConversion', {
	type: 'Boolean',
	args: {
		representationId: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const conversion = await db.query.observerConversion
			.findFirst({ where: { id: args.representationId }, with: { representation: true } })
			.then(assertFindFirstExists);
		await findUpdatableConference(guarded, conversion.conferenceId);
		// only DELEGATOR still knows what the NSA was
		if (!conversion.representation.managedByDelegator) {
			throw new RumbleError('Only an observer state synced from DELEGATOR can be turned back');
		}

		await db
			.delete(schema.observerConversion)
			.where(eq(schema.observerConversion.id, conversion.id));

		conversionPubsub.removed();
		seatPubsub.removed();
		observerConversionChanged(conversion.conferenceId);
		return true;
	}
});
