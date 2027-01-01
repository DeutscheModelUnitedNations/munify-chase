import { db } from '#api/db/db';
import type { Context } from '#api/context';
import type { Guarded } from '#api/rumble';
import {
	isPaperAuthor,
	isParticipantInConference,
	isTeamInConference,
	sessionUserId
} from '#api/services/authHelper';
import { assertFindFirstExists } from '#api/services/rows';

/** The paper as the caller's ability to `action` it reaches it; not found otherwise. */
export function paperWithAbility({
	guarded,
	paperId,
	action
}: {
	guarded: Guarded;
	paperId: string;
	action: 'read' | 'update';
}) {
	return guarded.resolutionPaper.findFirstOrThrow({ where: { id: paperId }, action });
}

/** Whether the caller is on the team of the committee. */
export async function chairsCommittee({ ctx, committeeId }: { ctx: Context; committeeId: string }) {
	return !!(await db.query.committee.findFirst({
		where: { ...isTeamInConference(ctx), id: committeeId },
		columns: { id: true }
	}));
}

/** Whether the caller is on the team of the paper's committee. */
export async function chairsPaper({ ctx, paperId }: { ctx: Context; paperId: string }) {
	return !!(await chairedPaper({ ctx, paperId }));
}

/** The paper, refused (not found) unless the caller is on the team of its committee. */
export function assertChairsPaper({ ctx, paperId }: { ctx: Context; paperId: string }) {
	return chairedPaper({ ctx, paperId }).then(assertFindFirstExists);
}

/** The paper, if the caller is on the team of its committee. */
export function chairedPaper({ ctx, paperId }: { ctx: Context; paperId: string }) {
	return db.query.resolutionPaper.findFirst({
		where: { id: paperId, committee: isTeamInConference(ctx) },
		columns: { id: true, committeeId: true }
	});
}

/** A filter on papers, with Drizzle's own type: rumble refuses one that may hold undefined. */
type PaperFilter = NonNullable<
	NonNullable<Parameters<typeof db.query.resolutionPaper.findFirst>[0]>['where']
>;

/**
 * The papers the caller may read, as a filter: a working paper is its editors', its sponsors' and
 * the team's, any other the whole conference's. For the document and all that hangs on a paper.
 */
export function paperVisibleTo(ctx: Context): PaperFilter {
	const userId = sessionUserId(ctx);
	return {
		OR: [
			{ committee: isTeamInConference(ctx) },
			isPaperAuthor(ctx),
			...(userId ? [{ sponsors: { committeeMember: { users: { user: { id: userId } } } } }] : []),
			{ status: { ne: 'WORKING_PAPER' as const }, committee: isParticipantInConference(ctx) }
		]
	};
}

/** For `.when()` on a table of a paper: the team of the paper's committee. */
export function paperTeam({ context }: { context: Context }) {
	return { where: { paper: { committee: isTeamInConference(context) } } };
}

/** For `.when()` on a table of a paper: whoever created the paper. */
export function paperCreator({ context }: { context: Context }) {
	const userId = context.mustBeLoggedIn().sub;
	return { where: { paper: { creatorCommitteeMember: { users: { user: { id: userId } } } } } };
}
