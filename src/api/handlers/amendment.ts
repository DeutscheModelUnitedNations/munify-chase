import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub, type Guarded } from '#api/rumble';
import {
	isAmendmentProposer,
	isParticipantInConference,
	isTeamInConference,
	committeeMemberForPaper
} from '#api/services/authHelper';
import { assertFindFirstExists } from '#api/services/rows';
import { nanoid, chosenId } from '#lib/helpers/nanoid';
import { RumbleError } from '@m1212e/rumble/error';
import { and, eq } from 'drizzle-orm';
import { applyServerMutation, readPaperJson } from '#api/yjs/server';
import {
	yDocToJson,
	replaceResolution
} from '@deutschemodelunitednations/munify-resolution-editor/yjs';
import { chairedPaper, paperWithAbility } from './helpers/paperAccess';
import {
	acceptedStatus,
	amendmentTargets,
	applyAmendment,
	isUndecided
} from './helpers/amendmentRules';
import { takeOffProjector } from './helpers/projector';
import { requiredSponsors } from './helpers/paperRules';
import { assertSeatIn, countPresentDelegations } from './helpers/scopedLookups';
import type { Context } from '#api/context';

r.abilities.amendment.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			paper: { committee: isParticipantInConference(ctx) }
		}
	};
});

// Editing an amendment is allowed for chairs at any time, and for the
// proposer while the amendment is still PENDING (i.e. not yet submitted to
// the chair). Once SUBMITTED or further, only chairs can edit/delete.
r.abilities.amendment.allow(['update', 'delete']).when(({ context: ctx }) => {
	return {
		where: {
			OR: [
				{ paper: { committee: isTeamInConference(ctx) } },
				{ status: 'PENDING' as const, ...isAmendmentProposer(ctx) }
			]
		}
	};
});

const ref = r.implementObject({ table: 'amendment' });
r.implementQuery({ table: 'amendment' });
const pubsub = rumblePubsub({ table: 'amendment' });
const snapshotPubsub = rumblePubsub({ table: 'paperContentSnapshot' });
const reviewItemPubsub = rumblePubsub({ table: 'amendmentReviewItem' });

const typeEnum = enumOf(schema.amendmentType);
const statusEnum = enumOf(schema.amendmentStatus);

type AmendmentRow = typeof schema.amendment.$inferSelect;

/** Sets the status as far as the caller may update the amendment; false when they may not. */
async function setStatus({
	guarded,
	id,
	status
}: {
	guarded: Guarded;
	id: string;
	status: AmendmentRow['status'];
}) {
	const updated = await db
		.update(schema.amendment)
		.set({ status })
		.where(and(eq(schema.amendment.id, id), (await guarded.amendment.sql('update'))()))
		.returning({ id: schema.amendment.id });
	pubsub.updated(id);
	return updated.length > 0;
}

/** The proposer and status of a new amendment: the chair names them, a member is the proposer. */
async function newAmendmentProposal({
	ctx,
	guarded,
	args
}: {
	ctx: Context;
	guarded: Guarded;
	args: {
		paperId: string;
		proposerCommitteeMemberId?: string | null;
		status?: AmendmentRow['status'] | null;
	};
}): Promise<{ proposerCommitteeMemberId: string; status: AmendmentRow['status'] }> {
	const chaired = await chairedPaper({ ctx, paperId: args.paperId });
	if (chaired) {
		if (!args.proposerCommitteeMemberId) {
			throw new RumbleError('proposerCommitteeMemberId is required when creating as chair');
		}
		await assertSeatIn({
			committeeMemberId: args.proposerCommitteeMemberId,
			committeeId: chaired.committeeId
		});
		return {
			proposerCommitteeMemberId: args.proposerCommitteeMemberId,
			status: args.status ?? 'SUBMITTED'
		};
	}
	const paper = await paperWithAbility({ guarded, paperId: args.paperId, action: 'read' });
	if (paper.status === 'WORKING_PAPER' || paper.status === 'FINAL') {
		throw new RumbleError('This paper takes no amendments');
	}
	const cu = await db.query.conferenceUser
		.findFirst({
			where: committeeMemberForPaper(ctx, args.paperId, { amendmentSubmissionOpen: true }),
			with: { committeeMember: true }
		})
		.then(assertFindFirstExists);
	return { proposerCommitteeMemberId: cu.committeeMember!.id, status: 'PENDING' };
}

/** Refuses to submit an amendment without enough sponsors for its committee. */
async function assertEnoughSponsors({ id, committeeId }: { id: string; committeeId: string }) {
	const sponsors = await db.query.amendmentSponsor.findMany({ where: { amendmentId: id } });
	const committee = await db.query.committee
		.findFirst({ where: { id: committeeId } })
		.then(assertFindFirstExists);
	const presentDelegations = await countPresentDelegations(committeeId);
	const required = requiredSponsors({
		presentDelegations,
		thresholdPercent: committee.paperSupportThreshold
	});
	if (sponsors.length < required) {
		throw new RumbleError(
			`Amendment needs at least ${required} sponsor(s) to be submitted (has ${sponsors.length})`
		);
	}
}

/**
 * Takes an amendment out of its undecided status, before the paper changes: accepted by two chairs
 * at once, or twice over a slow connection, it would otherwise be applied twice.
 */
async function claimForAcceptance({
	amendment,
	status
}: {
	amendment: AmendmentRow;
	status: AmendmentRow['status'];
}) {
	const claimed = isUndecided(amendment.status)
		? await db
				.update(schema.amendment)
				.set({ status })
				.where(
					and(eq(schema.amendment.id, amendment.id), eq(schema.amendment.status, amendment.status))
				)
				.returning({ id: schema.amendment.id })
		: [];
	if (claimed.length === 0) throw new RumbleError('This amendment is already decided');
}

/**
 * Applies the amendment to the paper's Y.Doc and answers the replaced clause's old content. The
 * yjs layer has its own persistence, so this cannot share the DB transaction.
 */
async function applyToPaper(amendment: AmendmentRow) {
	let oldContent: string | null = null;
	await applyServerMutation(amendment.paperId, (doc) => {
		const applied = applyAmendment(yDocToJson(doc), amendment);
		oldContent = applied.oldContent;
		if (applied.next) replaceResolution(doc, applied.next);
	});
	return oldContent;
}

/**
 * For ALTER_TEXT: the remaining SUBMITTED ALTER_TEXT amendments on the same clause get
 * OBSOLESCENCE-phase review items, so the chair can assess which are now obsolete or need
 * rewording.
 * TODO: also check amendments targeting later clauses — disabled for now.
 */
async function reviewSiblingsOf(amendment: AmendmentRow) {
	if (amendment.type !== 'ALTER_TEXT' || !amendment.targetClauseId) return;
	const siblings = await db
		.select({ id: schema.amendment.id })
		.from(schema.amendment)
		.where(
			and(
				eq(schema.amendment.paperId, amendment.paperId),
				eq(schema.amendment.status, 'SUBMITTED'),
				eq(schema.amendment.type, 'ALTER_TEXT'),
				eq(schema.amendment.targetClauseId, amendment.targetClauseId)
			)
		);
	if (siblings.length === 0) return;
	await db.insert(schema.amendmentReviewItem).values(
		siblings.map((s) => ({
			id: nanoid(),
			paperId: amendment.paperId,
			triggerAmendmentId: amendment.id,
			subjectAmendmentId: s.id,
			phase: 'OBSOLESCENCE' as const
		}))
	);
	reviewItemPubsub.created();
}

r.mutationField('createAmendment', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		paperId: 'ID',
		type: typeEnum,
		// Chairs must specify the proposer; for committee-member callers this
		// arg is ignored and the caller's own committeeMember is used.
		proposerCommitteeMemberId: { type: 'ID', nullable: true },
		// Only honored on the chair path. Committee members always create
		// amendments in PENDING.
		status: { type: statusEnum, nullable: true },
		targetClauseId: { type: 'String', nullable: true },
		targetOperativeIndex: { type: 'Int', nullable: true },
		newContent: { type: 'String', nullable: true },
		targetPosition: { type: 'Int', nullable: true }
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const id = chosenId(args.id);
		const { proposerCommitteeMemberId, status } = await newAmendmentProposal({
			ctx,
			guarded,
			args
		});

		await db.transaction(async (tx) => {
			await tx.insert(schema.amendment).values({
				id,
				paperId: args.paperId,
				proposerCommitteeMemberId,
				type: args.type,
				status,
				...amendmentTargets(args)
			});
			await tx.insert(schema.amendmentSponsor).values({
				id: nanoid(),
				amendmentId: id,
				committeeMemberId: proposerCommitteeMemberId
			});
		});

		pubsub.created();

		return id;
	}
});

r.mutationField('submitAmendment', {
	type: ref,
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const amendment = await guarded.amendment.findFirstOrThrow({
			where: { id: args.id },
			action: 'update'
		});

		if (amendment.status !== 'PENDING') {
			throw new RumbleError('Only pending amendments can be submitted');
		}
		const { committeeId } = await db.query.resolutionPaper
			.findFirst({ where: { id: amendment.paperId }, columns: { committeeId: true } })
			.then(assertFindFirstExists);
		await assertEnoughSponsors({ id: args.id, committeeId });

		await setStatus({ guarded, id: args.id, status: 'SUBMITTED' });
		return args.id;
	}
});

r.mutationField('acceptAmendment', {
	type: ref,
	args: {
		id: 'ID',
		consensus: { type: 'Boolean', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		const amendment = await guarded.amendment.findFirstOrThrow({ where: { id: args.id } });

		// Accepting an amendment modifies the paper, not the amendment as such.
		// Gate accordingly on the caller's ability to update the paper.
		await paperWithAbility({ guarded, paperId: amendment.paperId, action: 'update' });

		const status = acceptedStatus(args.consensus);
		await claimForAcceptance({ amendment, status });
		let oldContent: string | null;
		try {
			oldContent = await applyToPaper(amendment);
		} catch (error) {
			// not accepted unless the paper changed; a decision made in the meantime stays
			await db
				.update(schema.amendment)
				.set({ status: amendment.status })
				.where(and(eq(schema.amendment.id, args.id), eq(schema.amendment.status, status)));
			throw error;
		}
		const content = await readPaperJson(amendment.paperId);

		await db.transaction(async (tx) => {
			if (oldContent) {
				await tx
					.update(schema.amendment)
					.set({ oldContent })
					.where(eq(schema.amendment.id, args.id));
			}
			await tx.insert(schema.paperContentSnapshot).values({
				paperId: amendment.paperId,
				content,
				trigger: 'AMENDMENT_APPLIED'
			});
		});

		await reviewSiblingsOf(amendment);
		await takeOffProjector(args.id);

		snapshotPubsub.created();
		pubsub.updated(args.id);

		return args.id;
	}
});

r.mutationField('rejectAmendment', {
	type: ref,
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const rejected = await setStatus({ guarded, id: args.id, status: 'REJECTED' });
		if (rejected) await takeOffProjector(args.id);
		return args.id;
	}
});

r.mutationField('deleteAmendment', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const [existing] = await db
			.select({ id: schema.amendment.id, status: schema.amendment.status })
			.from(schema.amendment)
			.where(and(eq(schema.amendment.id, args.id), (await guarded.amendment.sql('delete'))()));
		if (!existing) throw new RumbleError('Amendment not found or not authorized');

		await takeOffProjector(existing.id);
		if (existing.status === 'PENDING') {
			// Hard delete is safe for drafts — they have never been formally submitted
			// and carry no training-data value yet.
			await db.delete(schema.amendment).where(eq(schema.amendment.id, existing.id));
			pubsub.removed();
		} else {
			// SUBMITTED and beyond: soft-delete to preserve training data and avoid
			// orphaning any in-progress amendmentReviewItem rows.
			await db
				.update(schema.amendment)
				.set({ status: 'WITHDRAWN' })
				.where(eq(schema.amendment.id, existing.id));
			pubsub.updated(existing.id);
		}
		return true;
	}
});
