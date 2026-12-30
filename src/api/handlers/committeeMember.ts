import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import {
	isAdminInConference,
	isParticipantInConference,
	isTeamInConference,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { assertFirstEntryExists } from '#api/services/rows';
import { RumbleError } from '@m1212e/rumble/error';
import { chosenId } from '#lib/helpers/nanoid';
import {
	NOT_MANAGED_BY_DELEGATOR,
	assertNotManagedByDelegator
} from '#api/services/link/managedRows';
import {
	assertRepresentationOf,
	findUpdatableConference,
	type Transaction
} from './helpers/scopedLookups';
import { presenceEventsFor } from './helpers/rollCallPresence';
import { and, inArray } from 'drizzle-orm';

// The linked DELEGATOR reads back the presence of its conferences (`docs/plans/delegator-link.md`).
r.abilities.committeeMember.allow('read').when(
	linkedDelegator({
		where: { committee: { conference: SYNCED_CONFERENCE } },
		columns: { id: true, committeeId: true, representationId: true }
	})
);

r.abilities.committeeMember.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			committee: isParticipantInConference(ctx)
		}
	};
});

r.abilities.committeeMember.allow('update').when(({ context: ctx }) => {
	return {
		where: {
			committee: isTeamInConference(ctx)
		}
	};
});

r.abilities.committeeMember.allow('delete').when(({ context: ctx }) => {
	// a seat synced from a linked DELEGATOR is removed there
	return { where: { committee: isAdminInConference(ctx), ...NOT_MANAGED_BY_DELEGATOR } };
});

const ref = r.implementObject({ table: 'committeeMember' });
const pubsub = rumblePubsub({ table: 'committeeMember' });
// A committee counts its seats (totalDelegations, totalPresent and the majorities)
const committeePubsub = rumblePubsub({ table: 'committee' });
r.implementQuery({ table: 'committeeMember' });
r.implementCount({ table: 'committeeMember' });

/** Presence is only taken in a roll call that is still running. */
async function assertOpenRollCall(tx: Transaction, rollCallSessionId: string | null | undefined) {
	if (!rollCallSessionId) return;
	const session = await tx.query.rollCallSession.findFirst({
		where: { id: rollCallSessionId, completedAt: { isNull: true } }
	});
	if (!session) throw new RumbleError('Roll call session not found or already completed');
}

/** Records the presence change of the seats people hold. */
async function recordPresenceEvents({
	tx,
	updated,
	rollCallSessionId,
	present
}: {
	tx: Transaction;
	updated: { id: string; committeeId: string }[];
	rollCallSessionId: string | null | undefined;
	present: boolean;
}) {
	if (updated.length === 0) return;
	const conferenceUsers = await tx.query.conferenceUser.findMany({
		where: { committeeMemberId: { in: updated.map((cm) => cm.id) } }
	});
	const events = presenceEventsFor({
		updated,
		conferenceUsers,
		rollCallSessionId,
		present,
		now: new Date()
	});
	if (events.length > 0) await tx.insert(schema.presenceEvent).values(events);
}

r.mutationField('createCommitteeMember', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		committeeId: 'ID',
		representationId: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const committee = await db.query.committee.findFirst({
			where: { id: args.committeeId }
		});
		if (!committee) throw new RumbleError('Committee not found');

		await findUpdatableConference(guarded, committee.conferenceId);
		await assertRepresentationOf({
			representationId: args.representationId,
			conferenceId: committee.conferenceId
		});
		// two seats would count twice in roll calls and majorities
		const seat = await db.query.committeeMember.findFirst({
			where: { committeeId: args.committeeId, representationId: args.representationId },
			columns: { id: true }
		});
		if (seat) throw new RumbleError('This representation already has a seat in the committee');

		const result = await db
			.insert(schema.committeeMember)
			.values({
				id: chosenId(args.id),
				committeeId: args.committeeId,
				representationId: args.representationId
			})
			.returning()
			.then(assertFirstEntryExists);

		pubsub.updated(result.id);
		committeePubsub.updated(args.committeeId);

		return result.id;
	}
});

r.mutationField('deleteCommitteeMember', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const deleted = await guarded.committeeMember.delete({ where: { id: args.id } });
		if (deleted.length === 0) {
			const row = await db.query.committeeMember.findFirst({
				where: { id: args.id },
				columns: { managedByDelegator: true }
			});
			assertNotManagedByDelegator({ managed: row?.managedByDelegator });
		}

		pubsub.removed();
		committeePubsub.updated(deleted.map(({ committeeId }) => committeeId));

		return true;
	}
});

r.mutationField('setPresenceForCommitteeMembers', {
	type: [ref],
	args: {
		ids: ['ID'],
		present: 'Boolean',
		rollCallSessionId: { type: 'ID', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		const mayUpdate = await guarded.committeeMember.sql('update');
		const updated = await db.transaction(async (tx) => {
			await assertOpenRollCall(tx, args.rollCallSessionId);

			const updated = await tx
				.update(schema.committeeMember)
				.set({ present: args.present })
				.where(and(inArray(schema.committeeMember.id, args.ids), mayUpdate()))
				.returning({
					id: schema.committeeMember.id,
					committeeId: schema.committeeMember.committeeId
				});

			await recordPresenceEvents({
				tx,
				updated,
				rollCallSessionId: args.rollCallSessionId,
				present: args.present
			});
			return updated;
		});

		pubsub.updated(args.ids);
		committeePubsub.updated([...new Set(updated.map(({ committeeId }) => committeeId))]);

		return guarded.committeeMember.findMany({
			where: {
				id: {
					in: args.ids
				}
			},
			limit: args.ids.length
		});
	}
});
