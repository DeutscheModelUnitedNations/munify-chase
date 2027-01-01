import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { isParticipantInConference, isTeamInConference } from '#api/services/authHelper';
import { chosenId } from '#lib/helpers/nanoid';
import { assertChairsPaper } from './helpers/paperAccess';
import { assertVotingSessionOf } from './helpers/scopedLookups';

r.abilities.operativeClauseVote.allow('read').when(({ context: ctx }) => {
	return { where: { paper: { committee: isParticipantInConference(ctx) } } };
});

r.abilities.operativeClauseVote.allow(['update', 'delete']).when(({ context: ctx }) => {
	return { where: { paper: { committee: isTeamInConference(ctx) } } };
});

const ref = r.implementObject({ table: 'operativeClauseVote' });
r.implementQuery({ table: 'operativeClauseVote' });
const pubsub = rumblePubsub({ table: 'operativeClauseVote' });

r.mutationField('linkOperativeClauseVote', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		paperId: 'ID',
		clauseId: 'String',
		votingSessionId: 'ID'
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const { committeeId } = await assertChairsPaper({ ctx, paperId: args.paperId });
		await assertVotingSessionOf({ votingSessionId: args.votingSessionId, committeeId });

		await db
			.insert(schema.operativeClauseVote)
			.values({
				id: chosenId(args.id),
				paperId: args.paperId,
				clauseId: args.clauseId,
				votingSessionId: args.votingSessionId
			})
			.onConflictDoUpdate({
				target: [schema.operativeClauseVote.paperId, schema.operativeClauseVote.clauseId],
				set: { votingSessionId: args.votingSessionId, updatedAt: new Date() }
			});
		pubsub.created();

		return guarded.operativeClauseVote.findFirstOrThrow({
			where: { paperId: args.paperId, clauseId: args.clauseId }
		});
	}
});

r.mutationField('unlinkOperativeClauseVote', {
	type: 'Boolean',
	args: {
		paperId: 'ID',
		clauseId: 'String'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.operativeClauseVote.delete({
			where: { paperId: args.paperId, clauseId: args.clauseId },
			returning: false
		});
		return true;
	}
});
