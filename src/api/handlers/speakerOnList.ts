import type { Context } from '#api/context';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { RumbleError } from '@m1212e/rumble/error';
import { db, schema } from '#api/db/db';
import { eq, and } from 'drizzle-orm';
import { assertFindFirstExists } from '#api/services/rows';
import { SpeakersListRef } from './speakersList';
import { isTeamInConference, isParticipantInConference } from '#api/services/authHelper';
import { chosenId } from '#lib/helpers/nanoid';
import {
	assertConferenceMemberOf,
	assertSeatIn,
	SERIALIZABLE,
	serializable,
	type Transaction
} from './helpers/scopedLookups';
import {
	assertMayQueueThemselves,
	assertOneSpeakerSeat,
	clampPosition,
	moveShift,
	seatEntryFilter,
	selfAddSeat,
	selfServiceCommittee
} from './helpers/speakerQueueRules';
import {
	deleteSpeakerAndCloseGap,
	findListWithCommittee,
	findOwnEntry,
	insertSpeaker,
	makeRoomAt,
	nextPosition,
	shiftEntries
} from './helpers/speakerQueue';

r.abilities.speakerOnList.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			speakersList: {
				agendaItem: {
					committee: isParticipantInConference(ctx)
				}
			}
		}
	};
});

r.abilities.speakerOnList.allow(['update', 'delete']).when(({ context: ctx }) => {
	return {
		where: {
			speakersList: {
				agendaItem: {
					committee: isTeamInConference(ctx)
				}
			}
		}
	};
});

const ref = r.implementObject({ table: 'speakerOnList' });

const pubsub = rumblePubsub({ table: 'speakerOnList' });
const listPubsub = rumblePubsub({ table: 'speakersList' });
r.implementQuery({ table: 'speakerOnList' });

/** The caller's conference user with their seat, in the conference a list belongs to. */
function findSelfAddingUser(tx: Transaction, email: string, speakersListId: string) {
	return tx.query.conferenceUser
		.findFirst({
			where: {
				userEmail: email,
				conference: { committees: { agendaItems: { speakersList: { id: speakersListId } } } }
			},
			with: { committeeMember: { with: { committee: true } }, conferenceMember: true }
		})
		.then(assertFindFirstExists);
}

/** The seat a chair puts on a list is one of its committee, or an NSA of its conference. */
async function assertSpeakerBelongs({
	speakersListId,
	committeeMemberId,
	conferenceMemberId
}: {
	speakersListId: string;
	committeeMemberId?: string | null;
	conferenceMemberId?: string | null;
}) {
	const committee = await db.query.committee
		.findFirst({
			where: { agendaItems: { speakersList: { id: speakersListId } } },
			columns: { id: true, conferenceId: true }
		})
		.then(assertFindFirstExists);
	if (committeeMemberId) await assertSeatIn({ committeeMemberId, committeeId: committee.id });
	if (conferenceMemberId) {
		await assertConferenceMemberOf({ conferenceMemberId, conferenceId: committee.conferenceId });
	}
}

function requireEmail(ctx: Context) {
	const user = ctx.mustBeLoggedIn();
	if (!user.email) throw new RumbleError('User email is required');
	return user.email;
}

// TODO: These could use some validation for the position values. E.g. only allow positions
// which are in bounds and so on

r.mutationField('updateSpeakerOnList', {
	type: ref,
	args: {
		id: 'ID',
		overwriteName: { type: 'String', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		const updated = await guarded.speakerOnList.updateOne({
			where: { id: args.id },
			set: {
				overwriteName: args.overwriteName ? args.overwriteName : null
			}
		});

		pubsub.updated(args.id);

		return updated.id;
	}
});

r.mutationField('addSpeakerOnList', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		//TOOD do we need the userId here?
		//TOOD do we need the reference by nation here?
		committeeMemberId: { type: 'ID', nullable: true },
		conferenceMemberId: { type: 'ID', nullable: true },
		speakersListId: 'ID',
		position: { type: 'Int', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		assertOneSpeakerSeat(args);

		await guarded.speakersList.findFirstOrThrow({
			where: { id: args.speakersListId },
			action: 'update'
		});
		await assertSpeakerBelongs(args);

		const createdId = await db.transaction(async (tx) => {
			// without a position the entry is appended, otherwise the entries from there on
			// move one back
			const position = args.position ? args.position : await nextPosition(tx, args.speakersListId);
			if (args.position) {
				await makeRoomAt({ tx, speakersListId: args.speakersListId, position });
			}

			return insertSpeaker(tx, {
				id: chosenId(args.id),
				committeeMemberId: args.committeeMemberId,
				conferenceMemberId: args.conferenceMemberId,
				speakersListId: args.speakersListId,
				position
			});
		}, SERIALIZABLE);

		pubsub.created();

		return createdId;
	}
});

r.mutationField('removeSpeakerOnList', {
	type: SpeakersListRef,
	args: {
		//TOOD do we need the userId here?
		//TOOD do we need the reference by nation here?
		speakerOnListId: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const mayDelete = await guarded.speakerOnList.sql('delete');
		const removed = await serializable((tx) =>
			deleteSpeakerAndCloseGap(
				tx,
				and(eq(schema.speakerOnList.id, args.speakerOnListId), mayDelete())
			)
		);
		pubsub.removed();
		listPubsub.updated(removed.speakersListId);

		return removed.speakersListId;
	}
});

r.mutationField('selfAddToSpeakersList', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		speakersListId: 'ID'
	},
	resolve: async ({ args, context: ctx }) => {
		const email = requireEmail(ctx);

		const createdId = await db.transaction(async (tx) => {
			const conferenceUser = await findSelfAddingUser(tx, email, args.speakersListId);
			assertMayQueueThemselves(conferenceUser);

			const committee = selfServiceCommittee({
				speakersList: await findListWithCommittee(tx, args.speakersListId),
				action: 'add'
			});
			const seat = selfAddSeat({ conferenceUser, committeeId: committee.id });

			const existing = await tx.query.speakerOnList.findFirst({
				where: seatEntryFilter({ speakersListId: args.speakersListId, seat })
			});
			if (existing) throw new RumbleError('Already on speakers list');

			return insertSpeaker(tx, {
				id: chosenId(args.id),
				...seat,
				speakersListId: args.speakersListId,
				position: await nextPosition(tx, args.speakersListId)
			});
		}, SERIALIZABLE);

		pubsub.created();

		return createdId;
	}
});

r.mutationField('selfRemoveFromSpeakersList', {
	type: SpeakersListRef,
	args: {
		speakersListId: 'ID'
	},
	resolve: async ({ args, context: ctx }) => {
		const email = requireEmail(ctx);

		const removed = await serializable(async (tx) => {
			// The list first, so the conferenceUser lookup is scoped to the right conference
			// (fixes multi-conference users).
			const committee = selfServiceCommittee({
				speakersList: await findListWithCommittee(tx, args.speakersListId),
				action: 'remove'
			});

			const conferenceUser = await tx.query.conferenceUser.findFirst({
				where: { userEmail: email, conferenceId: committee.conferenceId }
			});
			if (!conferenceUser) throw new RumbleError('Conference user not found');

			const entry = await findOwnEntry({
				tx,
				speakersListId: args.speakersListId,
				conferenceUser
			});
			if (!entry) throw new RumbleError('You are not on this speakers list');

			return deleteSpeakerAndCloseGap(tx, eq(schema.speakerOnList.id, entry.id));
		});

		pubsub.removed();
		listPubsub.updated(removed.speakersListId);

		return removed.speakersListId;
	}
});

r.mutationField('moveSpeakerToPosition', {
	type: ref,
	args: {
		id: 'ID',
		position: 'Int'
	},
	resolve: async ({ args, guarded }) => {
		if (args.position < 0) {
			throw new RumbleError('Position must be a non-negative integer');
		}

		await guarded.speakerOnList.findFirstOrThrow({
			where: { id: args.id },
			action: 'update'
		});

		const updatedEntityIds = await db.transaction(async (tx) => {
			const moving = await tx.query.speakerOnList
				.findFirst({ where: { id: args.id } })
				.then(assertFindFirstExists);
			return moveSpeaker({ tx, moving, target: args.position });
		}, SERIALIZABLE);
		pubsub.updated(updatedEntityIds);

		return args.id;
	}
});

/** Moves an entry to a position, shifting the ones in between. Returns every moved entry's id. */
async function moveSpeaker({
	tx,
	moving,
	target
}: {
	tx: Transaction;
	moving: { id: string; position: number; speakersListId: string };
	target: number;
}) {
	// Clamp the target to the occupied range so moving a speaker beyond the last position never
	// creates sparse gaps in the list.
	const last = await tx.query.speakerOnList.findFirst({
		where: { speakersListId: moving.speakersListId },
		orderBy: (t, { desc }) => desc(t.position),
		columns: { position: true }
	});
	const to = clampPosition({ target, max: last?.position ?? moving.position });
	const shift = moveShift({ from: moving.position, to });
	// Already there: nothing moves, but pubsub still gets a valid id list
	if (!shift) return [moving.id];

	await tx
		.update(schema.speakerOnList)
		.set({ position: -1 })
		.where(eq(schema.speakerOnList.id, moving.id));

	const between = await tx.query.speakerOnList.findMany({
		where: { speakersListId: moving.speakersListId, position: shift.range },
		orderBy: { position: shift.order }
	});
	const shifted = await shiftEntries({ tx, entries: between, step: shift.step });

	await tx
		.update(schema.speakerOnList)
		.set({ position: to })
		.where(eq(schema.speakerOnList.id, moving.id));

	return [moving.id, ...shifted];
}
