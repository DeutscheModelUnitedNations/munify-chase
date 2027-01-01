import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { isParticipantInConference, isTeamInConference } from '#api/services/authHelper';
import { assertFindFirstExists, assertFirstEntryExists } from '#api/services/rows';
import { chosenId } from '#lib/helpers/nanoid';
import { RumbleError } from '@m1212e/rumble/error';
import { chairsCommittee, paperWithAbility } from './helpers/paperAccess';
import { assertSponsoringOpen, chairNamedMember } from './helpers/paperRules';
import { assertSeatAuthorsPapers, assertSeatIn } from './helpers/scopedLookups';
import type { Context } from '#api/context';

r.abilities.paperSponsor.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			paper: { committee: isParticipantInConference(ctx) }
		}
	};
});

r.abilities.paperSponsor.allow('delete').when(({ context: ctx }) => {
	const user = ctx.mustBeLoggedIn();
	return {
		where: {
			OR: [
				{ paper: { committee: isTeamInConference(ctx) } },
				{ committeeMember: { users: { user: { id: user.sub } } } }
			]
		}
	};
});

const ref = r.implementObject({ table: 'paperSponsor' });
r.implementQuery({ table: 'paperSponsor' });
const pubsub = rumblePubsub({ table: 'paperSponsor' });

/** The caller's own seat in the paper's committee, while the paper takes sponsors. */
async function ownSponsoringMember({
	ctx,
	paper
}: {
	ctx: Context;
	paper: { id: string; status: Parameters<typeof assertSponsoringOpen>[0] };
}) {
	const user = ctx.mustBeLoggedIn();
	if (!user.email) throw new RumbleError('User email required');
	const committeeMember = await db.query.committeeMember
		.findFirst({
			where: {
				users: { userEmail: user.email },
				committee: { resolutionPapers: { id: paper.id } }
			}
		})
		.then(assertFindFirstExists);
	assertSponsoringOpen(paper.status);
	return committeeMember.id;
}

r.mutationField('addPaperSponsor', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		paperId: 'ID',
		committeeMemberId: { type: 'ID', nullable: true }
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const paper = await paperWithAbility({ guarded, paperId: args.paperId, action: 'read' });

		const committeeMemberId = (await chairsCommittee({ ctx, committeeId: paper.committeeId }))
			? chairNamedMember({
					committeeMemberId: args.committeeMemberId,
					missing: 'Committee member ID required for chair sponsorship'
				})
			: await ownSponsoringMember({ ctx, paper });
		await assertSeatIn({ committeeMemberId, committeeId: paper.committeeId });
		await assertSeatAuthorsPapers(committeeMemberId);

		const createdId = await db
			.insert(schema.paperSponsor)
			.values({ id: chosenId(args.id), paperId: args.paperId, committeeMemberId })
			.returning({ id: schema.paperSponsor.id })
			.onConflictDoNothing()
			.then(assertFirstEntryExists)
			.then((p) => p.id);
		pubsub.created();

		return createdId;
	}
});

r.mutationField('removePaperSponsor', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const { paperId } = await guarded.paperSponsor.findFirstOrThrow({
			where: { id: args.id },
			action: 'delete'
		});
		const paper = await db.query.resolutionPaper
			.findFirst({ where: { id: paperId }, columns: { committeeId: true, status: true } })
			.then(assertFindFirstExists);

		if (!(await chairsCommittee({ ctx, committeeId: paper.committeeId }))) {
			assertSponsoringOpen(paper.status);
		}

		await guarded.paperSponsor.delete({ where: { id: args.id }, returning: false });
		pubsub.removed();
		return true;
	}
});
