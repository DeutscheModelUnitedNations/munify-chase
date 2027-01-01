import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { isTeamInConference, isParticipantInConference } from '#api/services/authHelper';
import { assertFirstEntryExists } from '#api/services/rows';
import { chosenId } from '#lib/helpers/nanoid';
import { findUpdatableCommittee } from './helpers/scopedLookups';
import {
	clearActiveSession,
	sessionStartColumns,
	setActiveSession
} from './helpers/committeeSessions';
import { and, eq, isNull } from 'drizzle-orm';

r.abilities.rollCallSession.allow('read').when(({ context: ctx }) => ({
	where: { committee: isParticipantInConference(ctx) }
}));

r.abilities.rollCallSession.allow('update').when(({ context: ctx }) => ({
	where: { committee: isTeamInConference(ctx) }
}));

const ref = r.implementObject({ table: 'rollCallSession' });
const pubsub = rumblePubsub({ table: 'rollCallSession' });
// committee.activeRollCallSessionId is now the source of truth for "is a roll call
// happening?", so every start/complete must republish the committee record too.
const committeePubsub = rumblePubsub({ table: 'committee' });
r.implementQuery({ table: 'rollCallSession' });

r.mutationField('startRollCallSession', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		committeeId: 'ID'
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const committee = await findUpdatableCommittee(guarded, args.committeeId);

		// Resume an already-active session if one is referenced: the committee's reference is
		// the single source of truth, no need to scan for sessions without completedAt.
		if (committee.activeRollCallSessionId) {
			return committee.activeRollCallSessionId;
		}

		const values = {
			...(await sessionStartColumns({ ctx, id: chosenId(args.id), committee })),
			currentMemberIndex: 0
		};

		const result = await db.transaction(async (tx) => {
			const inserted = await tx
				.insert(schema.rollCallSession)
				.values(values)
				.returning()
				.then(assertFirstEntryExists);
			await setActiveSession({
				tx,
				committeeId: args.committeeId,
				active: { activeRollCallSessionId: inserted.id }
			});
			return inserted;
		});

		pubsub.created();
		pubsub.updated(result.id);
		committeePubsub.updated(args.committeeId);

		return result.id;
	}
});

r.mutationField('setRollCallSessionIndex', {
	type: ref,
	args: {
		id: 'ID',
		currentMemberIndex: 'Int'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.rollCallSession.update({
			where: { id: args.id },
			set: { currentMemberIndex: args.currentMemberIndex },
			returning: false
		});

		pubsub.updated(args.id);

		return args.id;
	}
});

r.mutationField('completeRollCallSession', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		// Look up the committee whose `activeRollCallSessionId` points at us so
		// we can clear it in the same transaction. Reading via the session row
		// keeps the ability scope check intact.
		const session = await guarded.rollCallSession.findFirstOrThrow({
			where: { id: args.id },
			action: 'update'
		});

		await db.transaction(async (tx) => {
			await tx
				.update(schema.rollCallSession)
				.set({ completedAt: new Date() })
				.where(
					and(eq(schema.rollCallSession.id, session.id), isNull(schema.rollCallSession.completedAt))
				);
			await clearActiveSession({
				tx,
				committeeId: session.committeeId,
				kind: 'activeRollCallSessionId',
				sessionId: session.id
			});
		});

		pubsub.updated(args.id);
		pubsub.removed();
		committeePubsub.updated(session.committeeId);

		return true;
	}
});
