import { client } from '#lib/api/rumbleClient/client';
import { nanoid } from '#lib/helpers/nanoid';

/**
 * Start (or resume) a committee voting session and link it to an operative
 * clause. `startVotingSession` is idempotent per committee — if a session is
 * already active it is returned instead of creating a new one.
 */
export async function launchClauseVote(opts: {
	committeeId: string;
	paperId: string;
	clauseId: string;
	majorityAmount: number;
	voteName: string;
}): Promise<string | null> {
	const session = await client.mutate.startVotingSession({
		__args: {
			id: nanoid(),
			committeeId: opts.committeeId,
			mode: 'SHOW_OF_HANDS',
			majority: 'SIMPLE',
			majorityAmount: opts.majorityAmount,
			withAbstentions: true,
			substantive: true,
			voteName: opts.voteName
		},
		id: true
	});
	if (!session) return null;
	await client.mutate.linkOperativeClauseVote({
		__args: {
			id: nanoid(),
			paperId: opts.paperId,
			clauseId: opts.clauseId,
			votingSessionId: session.id
		},
		id: true
	});
	return session.id;
}
