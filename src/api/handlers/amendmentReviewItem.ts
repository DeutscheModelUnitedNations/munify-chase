import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub } from '#api/rumble';
import { isParticipantInConference, isTeamInConference } from '#api/services/authHelper';
import { assertFindFirstExists } from '#api/services/rows';
import { eq } from 'drizzle-orm';
import { takeOffProjector } from './helpers/projector';
import { reviewItemChanges } from './helpers/amendmentReviewRules';

r.abilities.amendmentReviewItem.allow('read').when(({ context: ctx }) => {
	return { where: { paper: { committee: isParticipantInConference(ctx) } } };
});

r.abilities.amendmentReviewItem.allow('update').when(({ context: ctx }) => {
	return { where: { paper: { committee: isTeamInConference(ctx) } } };
});

r.implementObject({ table: 'amendmentReviewItem' });
r.implementQuery({ table: 'amendmentReviewItem' });
const pubsub = rumblePubsub({ table: 'amendmentReviewItem' });
const amendmentPubsub = rumblePubsub({ table: 'amendment' });
const phaseEnum = enumOf(schema.amendmentReviewPhase);

r.mutationField('updateAmendmentReviewItem', {
	type: 'Boolean',
	args: {
		reviewItemId: 'ID',
		phase: { type: phaseEnum, nullable: true },
		verdictObsolete: { type: 'Boolean', nullable: true },
		verdictRewrite: { type: 'String', nullable: true },
		aiObsolete: { type: 'Boolean', nullable: true },
		aiObsoleteReason: { type: 'String', nullable: true },
		aiRewriteSuggestion: { type: 'String', nullable: true },
		aiRewriteReason: { type: 'String', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		// the ability to update an item is the team's, as it is for the paper
		const item = await guarded.amendmentReviewItem.findFirstOrThrow({
			where: { id: args.reviewItemId },
			action: 'update'
		});
		const subject = await db.query.amendment
			.findFirst({ where: { id: item.subjectAmendmentId }, columns: { newContent: true } })
			.then(assertFindFirstExists);

		const { update, withdrawSubject, rewriteTo } = reviewItemChanges({
			item: { phase: item.phase, subjectNewContent: subject.newContent },
			args
		});

		await db.transaction(async (tx) => {
			// Withdraw the subject amendment when the chair marks it obsolete.
			if (withdrawSubject) {
				await tx
					.update(schema.amendment)
					.set({ status: 'WITHDRAWN', obsoletedByAmendmentId: item.triggerAmendmentId })
					.where(eq(schema.amendment.id, item.subjectAmendmentId));
			}

			// Apply content rewrite only if the text actually changed.
			if (rewriteTo != null) {
				await tx
					.update(schema.amendment)
					.set({ newContent: rewriteTo })
					.where(eq(schema.amendment.id, item.subjectAmendmentId));
			}

			await tx
				.update(schema.amendmentReviewItem)
				.set(update)
				.where(eq(schema.amendmentReviewItem.id, item.id));
		});

		if (withdrawSubject) await takeOffProjector(item.subjectAmendmentId);
		if (withdrawSubject || rewriteTo != null) amendmentPubsub.updated(item.subjectAmendmentId);
		pubsub.updated(item.id);
		return true;
	}
});
