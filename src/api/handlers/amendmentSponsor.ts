import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { isParticipantInConference, isTeamInConference } from '#api/services/authHelper';
import { assertFindFirstExists, assertFirstEntryExists } from '#api/services/rows';
import { chosenId } from '#lib/helpers/nanoid';
import { RumbleError } from '@m1212e/rumble/error';
import { chairsCommittee } from './helpers/paperAccess';
import { chairNamedMember } from './helpers/paperRules';
import { assertSeatAuthorsPapers, assertSeatIn } from './helpers/scopedLookups';
import type { Context } from '#api/context';

r.abilities.amendmentSponsor.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			amendment: { paper: { committee: isParticipantInConference(ctx) } }
		}
	};
});

r.abilities.amendmentSponsor.allow(['delete']).when(({ context: ctx }) => {
	return {
		where: {
			amendment: { paper: { committee: isTeamInConference(ctx) } }
		}
	};
});

r.abilities.amendmentSponsor.allow(['delete']).when(({ context: ctx }) => {
	const user = ctx.mustBeLoggedIn();
	if (!user.email) return undefined;
	return {
		where: {
			committeeMember: { users: { userEmail: user.email } }
		}
	};
});

const ref = r.implementObject({ table: 'amendmentSponsor' });
r.implementQuery({ table: 'amendmentSponsor' });
const pubsub = rumblePubsub({ table: 'amendmentSponsor' });

/** The caller's own seat in the paper's committee, while it takes amendment sponsors. */
async function ownSponsoringMember({ ctx, paperId }: { ctx: Context; paperId: string }) {
	const user = ctx.mustBeLoggedIn();
	if (!user.email) throw new RumbleError('User email required');
	const member = await db.query.committeeMember.findFirst({
		where: {
			users: { userEmail: user.email },
			committee: { resolutionPapers: { id: paperId } }
		},
		columns: { id: true },
		with: { committee: true }
	});
	if (!member) throw new RumbleError('Not a committee member');
	if (!member.committee.amendmentSponsoringOpen) {
		throw new RumbleError('Amendment sponsoring is closed');
	}
	return member.id;
}

r.mutationField('addAmendmentSponsor', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		amendmentId: 'ID',
		committeeMemberId: { type: 'ID', nullable: true }
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		ctx.mustBeLoggedIn();
		const { paperId } = await guarded.amendment.findFirstOrThrow({
			where: { id: args.amendmentId }
		});
		const { committeeId } = await db.query.resolutionPaper
			.findFirst({ where: { id: paperId }, columns: { committeeId: true } })
			.then(assertFindFirstExists);

		const committeeMemberId = (await chairsCommittee({ ctx, committeeId }))
			? chairNamedMember({
					committeeMemberId: args.committeeMemberId,
					missing: 'Committee member ID required when chair is creating sponsor'
				})
			: await ownSponsoringMember({ ctx, paperId });
		await assertSeatIn({ committeeMemberId, committeeId });
		await assertSeatAuthorsPapers(committeeMemberId);

		const createdId = await db
			.insert(schema.amendmentSponsor)
			.values({ id: chosenId(args.id), amendmentId: args.amendmentId, committeeMemberId })
			.returning({ id: schema.amendmentSponsor.id })
			.onConflictDoNothing()
			.then(assertFirstEntryExists)
			.then((r) => r.id);
		pubsub.created();

		return createdId;
	}
});

r.mutationField('removeAmendmentSponsor', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.amendmentSponsor.delete({ where: { id: args.id }, returning: false });
		pubsub.removed();
		return true;
	}
});
