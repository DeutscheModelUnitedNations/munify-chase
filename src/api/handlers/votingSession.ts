import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub, type Guarded } from '#api/rumble';
import {
	isTeamInConference,
	isParticipantInConference,
	linkedDelegator,
	sessionUserId,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { assertFindFirstExists, assertFirstEntryExists } from '#api/services/rows';
import { eq } from 'drizzle-orm';
import { RumbleError } from '@m1212e/rumble/error';
import { chosenId } from '#lib/helpers/nanoid';
import { findUpdatableCommittee, type Transaction } from './helpers/scopedLookups';
import { sessionStartColumns, setActiveSession } from './helpers/committeeSessions';
import { givenFields, hasFields } from './helpers/givenFields';
import {
	votingSessionStart,
	assertActiveSession,
	assertDeviceWindowOpen,
	deviceVoterSeat
} from './helpers/votingRules';

r.abilities.votingSession.allow('read').when(({ context: ctx }) => ({
	where: { committee: isParticipantInConference(ctx) }
}));

// The outcome of the vote that concluded a paper, for the linked DELEGATOR (`docs/plans/delegator-link.md`).
r.abilities.votingSession.allow('read').when(
	linkedDelegator({
		where: { committee: { conference: SYNCED_CONFERENCE } },
		columns: { id: true, committeeId: true, outcome: true, completedAt: true }
	})
);

r.abilities.votingSession.allow('update').when(({ context: ctx }) => ({
	where: { committee: isTeamInConference(ctx) }
}));

r.abilities.votingVote.allow('read').when(({ context: ctx }) => ({
	where: { votingSession: { committee: isTeamInConference(ctx) } }
}));

// The delegates vote on their devices at the same time, so nobody sees the others' votes before the
// evaluation. A roll call is called out aloud.
r.abilities.votingVote.allow('read').when(({ context: ctx }) => ({
	where: {
		votingSession: {
			committee: isParticipantInConference(ctx),
			OR: [
				{ mode: { ne: 'DEVICE_BASED' as const } },
				{ currentStage: 'EVALUATION' as const },
				{ completedAt: { isNotNull: true as const } }
			]
		}
	}
}));

// One's own vote, shown on the device right after casting it
r.abilities.votingVote.allow('read').when(({ context: ctx }) => {
	const userId = sessionUserId(ctx);
	return userId ? { where: { committeeMember: { users: { user: { id: userId } } } } } : undefined;
});

r.abilities.votingVote.allow('update').when(({ context: ctx }) => ({
	where: { votingSession: { committee: isTeamInConference(ctx) } }
}));

const sessionRef = r.implementObject({ table: 'votingSession' });
const voteRef = r.implementObject({ table: 'votingVote' });

const sessionPubsub = rumblePubsub({ table: 'votingSession' });
const votePubsub = rumblePubsub({ table: 'votingVote' });
// committee.activeVotingSessionId is now the source of truth for "is a vote running?"
// so start/complete must republish the committee record too.
const committeePubsub = rumblePubsub({ table: 'committee' });

r.implementQuery({ table: 'votingSession' });
r.implementQuery({ table: 'votingVote' });

const modeEnum = enumOf(schema.votingMode);
const majorityEnum = enumOf(schema.votingMajorityType);
const stageEnum = enumOf(schema.votingStage);
const outcomeEnum = enumOf(schema.votingOutcome);
const voteChoiceEnum = enumOf(schema.voteChoice);

/** Tells subscribers about a cast vote. */
function announceVote({ sessionId, voteId }: { sessionId: string; voteId: string }) {
	sessionPubsub.updated(sessionId);
	votePubsub.updated(voteId);
}

/** A session still open and the one its committee is running; anything else takes no votes. */
async function findActiveSession(tx: Transaction, sessionId: string) {
	const session = await tx.query.votingSession.findFirst({
		where: { id: sessionId, completedAt: { isNull: true } }
	});
	if (!session) throw new RumbleError('Voting session not found or already completed');
	const committee = await tx.query.committee.findFirst({ where: { id: session.committeeId } });
	assertActiveSession({ activeVotingSessionId: committee?.activeVotingSessionId, sessionId });
	return session;
}

/** Recording somebody else's vote takes the right to run the session, and a seat in its committee. */
async function assertMayVoteFor({
	guarded,
	sessionId,
	committeeMemberId
}: {
	guarded: Guarded;
	sessionId: string;
	committeeMemberId: string;
}) {
	const session = await guarded.votingSession.findFirstOrThrow({
		where: { id: sessionId },
		action: 'update'
	});
	await db.query.committeeMember
		.findFirst({
			where: { id: committeeMemberId, committeeId: session.committeeId },
			columns: { id: true }
		})
		.then(assertFindFirstExists);
}

/** Records a seat's vote, replacing the one it cast before. Returns the vote's id. */
async function upsertVote({
	tx,
	id,
	sessionId,
	committeeMemberId,
	vote
}: {
	tx: Transaction;
	id: string;
	sessionId: string;
	committeeMemberId: string;
	vote: typeof schema.votingVote.$inferInsert.vote;
}) {
	const existing = await tx.query.votingVote.findFirst({
		where: { votingSessionId: sessionId, committeeMemberId }
	});
	if (existing) {
		await tx.update(schema.votingVote).set({ vote }).where(eq(schema.votingVote.id, existing.id));
		return existing.id;
	}
	const inserted = await tx
		.insert(schema.votingVote)
		.values({ id, votingSessionId: sessionId, committeeMemberId, vote })
		.returning({ id: schema.votingVote.id })
		.then(assertFirstEntryExists);
	return inserted.id;
}

/** The caller's own seat, the only one a device vote may be cast for. */
async function ownDeviceSeat({
	tx,
	email,
	committeeId
}: {
	tx: Transaction;
	email: string;
	committeeId: string;
}) {
	// Never trust a client-supplied committeeMemberId here: resolve the caller's own seat
	// server-side so a delegate can only vote for themselves. Mirrors selfAddToSpeakersList's
	// conferenceUser lookup.
	const conferenceUser = await tx.query.conferenceUser
		.findFirst({
			where: { userEmail: email, conference: { committees: { id: committeeId } } },
			with: { committeeMember: true }
		})
		.then(assertFindFirstExists);
	return deviceVoterSeat({ conferenceUser, committeeId });
}

r.mutationField('startVotingSession', {
	type: sessionRef,
	args: {
		id: { type: 'ID', nullable: true },
		committeeId: 'ID',
		mode: modeEnum,
		majority: majorityEnum,
		majorityAmount: 'Int',
		withAbstentions: 'Boolean',
		voteName: { type: 'String', nullable: true },
		currentStage: { type: stageEnum, nullable: true },
		deviceVotingWindowSeconds: { type: 'Int', nullable: true }
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const committee = await findUpdatableCommittee(guarded, args.committeeId);

		// Resume the session the committee is already running (its `activeVotingSessionId` is
		// the single source of truth).
		if (committee.activeVotingSessionId) {
			return committee.activeVotingSessionId;
		}

		const start = await sessionStartColumns({ ctx, id: chosenId(args.id), committee });

		const result = await db.transaction(async (tx) => {
			const inserted = await tx
				.insert(schema.votingSession)
				.values({
					...start,
					mode: args.mode,
					majority: args.majority,
					majorityAmount: args.majorityAmount,
					withAbstentions: args.withAbstentions,
					voteName: args.voteName ?? null,
					...votingSessionStart({ ...args, now: new Date() })
				})
				.returning()
				.then(assertFirstEntryExists);
			await setActiveSession({
				tx,
				committeeId: args.committeeId,
				active: { activeVotingSessionId: inserted.id }
			});
			return inserted;
		});

		sessionPubsub.created();
		sessionPubsub.updated(result.id);
		committeePubsub.updated(args.committeeId);

		return result.id;
	}
});

r.mutationField('updateVotingSession', {
	type: sessionRef,
	args: {
		id: 'ID',
		currentStage: { type: stageEnum, nullable: true },
		votesPro: { type: 'Int', nullable: true },
		votesCon: { type: 'Int', nullable: true },
		votesAbstain: { type: 'Int', nullable: true },
		currentMemberIndex: { type: 'Int', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		const updateSet = givenFields({
			args,
			keys: ['currentStage', 'votesPro', 'votesCon', 'votesAbstain', 'currentMemberIndex']
		});

		if (hasFields(updateSet)) {
			await guarded.votingSession.update({
				where: { id: args.id },
				set: updateSet,
				returning: false
			});
		}

		sessionPubsub.updated(args.id);

		return args.id;
	}
});

r.mutationField('setVoteForMember', {
	type: voteRef,
	args: {
		id: { type: 'ID', nullable: true },
		sessionId: 'ID',
		committeeMemberId: 'ID',
		vote: voteChoiceEnum
	},
	resolve: async ({ args, guarded }) => {
		await assertMayVoteFor({ guarded, ...args });
		const resultId = await db.transaction(async (tx) => {
			// Defense in depth: only accept votes for the session the committee is currently
			// running, so stale clients cannot write votes into a superseded session.
			await findActiveSession(tx, args.sessionId);
			return upsertVote({ tx, ...args, id: chosenId(args.id) });
		});

		announceVote({ sessionId: args.sessionId, voteId: resultId });
		return resultId;
	}
});

r.mutationField('castDeviceVote', {
	type: voteRef,
	args: {
		id: { type: 'ID', nullable: true },
		sessionId: 'ID',
		vote: voteChoiceEnum,
		// Cache hint only — the caller's committeeMemberId is always resolved
		// server-side below and this value is never read here. It exists so the
		// offline-first client can key its optimistic cache entity/list updates
		// without waiting for a round trip; a spoofed value has no effect since
		// it's ignored for authorization and never written to the database.
		committeeMemberId: { type: 'ID', nullable: true }
	},
	resolve: async ({ args, context: ctx }) => {
		const user = ctx.mustBeLoggedIn();
		if (!user.email) {
			throw new RumbleError('User email is required');
		}
		const email = user.email;

		const resultId = await db.transaction(async (tx) => {
			const session = await findActiveSession(tx, args.sessionId);
			assertDeviceWindowOpen({ session, now: Date.now() });
			const committeeMemberId = await ownDeviceSeat({
				tx,
				email,
				committeeId: session.committeeId
			});
			return upsertVote({
				tx,
				id: chosenId(args.id),
				sessionId: args.sessionId,
				committeeMemberId,
				vote: args.vote
			});
		});

		announceVote({ sessionId: args.sessionId, voteId: resultId });
		return resultId;
	}
});

r.mutationField('completeVotingSession', {
	type: 'Boolean',
	args: {
		id: 'ID',
		outcome: { type: outcomeEnum, nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		// Locate the committee so we can clear its `activeVotingSessionId` in
		// the same transaction. Reading through the session row preserves the
		// ability scope check.
		const session = await guarded.votingSession.findFirstOrThrow({
			where: { id: args.id },
			action: 'update'
		});

		await db.transaction(async (tx) => {
			await tx
				.update(schema.votingSession)
				.set({ completedAt: new Date(), outcome: args.outcome ?? null })
				.where(eq(schema.votingSession.id, session.id));
			await setActiveSession({
				tx,
				committeeId: session.committeeId,
				active: { activeVotingSessionId: null }
			});
		});

		sessionPubsub.updated(args.id);
		sessionPubsub.removed();
		committeePubsub.updated(session.committeeId);

		return true;
	}
});
