import { db, schema } from '#api/db/db';
import { abilityBuilder, schemaBuilder, object, pubsub as rumblePubsub, query } from '#api/rumble';
import { isTeamInConference } from '#api/services/authHelper';
import { observerConversionChanged } from '#api/services/link/linkSync';
import { committeeMemberId } from '#api/services/link/mirror';
import { assertFindFirstExists } from '@m1212e/rumble';
import { and, eq, inArray, isNotNull, notInArray } from 'drizzle-orm';
import { GraphQLError } from 'graphql';
import { findUpdatableConference } from './helpers/scopedLookups';
import { deleteSpeakerAndCloseGap } from './helpers/speakerQueue';

/**
 * Observer states made of a linked DELEGATOR's non-state actors (`applyObserverConversions`): the
 * team sees which NSAs were converted and where their people sit; admins seat them and may turn a
 * conversion back. Converting is `convertNsaToObserver`.
 */

abilityBuilder.observerConversion.allow('read').when((ctx) => ({
	where: isTeamInConference(ctx)
}));

abilityBuilder.observerSeat.allow('read').when((ctx) => ({
	where: { conversion: isTeamInConference(ctx) }
}));

object({ table: 'observerConversion' });
object({ table: 'observerSeat' });
query({ table: 'observerConversion' });
query({ table: 'observerSeat' });

const seatPubsub = rumblePubsub({ table: 'observerSeat' });
const conversionPubsub = rumblePubsub({ table: 'observerConversion' });
const committeeMemberPubsub = rumblePubsub({ table: 'committeeMember' });
const conferenceUserPubsub = rumblePubsub({ table: 'conferenceUser' });
const speakerOnListPubsub = rumblePubsub({ table: 'speakerOnList' });
const requestPubsub = rumblePubsub({ table: 'request' });

schemaBuilder.mutationFields((t) => ({
	/**
	 * Seats a person of an observer state made of a DELEGATOR NSA in a committee, or takes their
	 * seat away (no committee): they sit there as a delegate of the observer state, a spectator
	 * without one. Kept across syncs; the rows change right away.
	 */
	setObserverSeat: t.field({
		type: 'Boolean',
		args: {
			conferenceUserId: t.arg.id({ required: true }),
			committeeId: t.arg.id()
		},
		resolve: async (_root, args, ctx) => {
			const seat = await db.query.observerSeat
				.findFirst({ where: { id: args.conferenceUserId }, with: { conversion: true } })
				.then(assertFindFirstExists);
			const { conferenceId, id: representationId } = seat.conversion;
			await findUpdatableConference(ctx, conferenceId);
			const committeeId = args.committeeId ?? null;
			if (committeeId) {
				const committee = await db.query.committee.findFirst({
					where: { id: committeeId, conferenceId }
				});
				if (!committee) throw new GraphQLError('The committee must belong to the conference');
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
				throw new GraphQLError('This observer state is not in effect, see the link warning');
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
	}),
	/**
	 * Turns an observer state made of a DELEGATOR NSA back into that NSA: the conversion goes, and
	 * the next sync brings the NSA, its conference seat and its people back as DELEGATOR has them.
	 */
	revertObserverConversion: t.field({
		type: 'Boolean',
		args: {
			representationId: t.arg.id({ required: true })
		},
		resolve: async (_root, args, ctx) => {
			const conversion = await db.query.observerConversion
				.findFirst({ where: { id: args.representationId }, with: { representation: true } })
				.then(assertFindFirstExists);
			await findUpdatableConference(ctx, conversion.conferenceId);
			// only DELEGATOR still knows what the NSA was
			if (!conversion.representation.managedByDelegator) {
				throw new GraphQLError('Only an observer state synced from DELEGATOR can be turned back');
			}

			await db
				.delete(schema.observerConversion)
				.where(eq(schema.observerConversion.id, conversion.id));

			conversionPubsub.removed();
			seatPubsub.removed();
			observerConversionChanged(conversion.conferenceId);
			return true;
		}
	})
}));
