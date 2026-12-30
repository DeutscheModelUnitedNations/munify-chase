import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub } from '#api/rumble';
import { isParticipantInConference, isTeamInConference } from '#api/services/authHelper';
import { assertFindFirstExists } from '#api/services/rows';
import { eq } from 'drizzle-orm';
import { paperWithAbility } from './helpers/paperAccess';
import { reviewItemChanges } from './helpers/amendmentReviewRules';

r.abilities.amendmentReviewItem.allow('read').when(({ context: ctx }) => {
	return { where: { paper: { committee: isParticipantInConference(ctx) } } };
});

r.abilities.amendmentReviewItem.allow('update').when(({ context: ctx }) => {
	return { where: { paper: { committee: isTeamInConference(ctx) } } };
});

r.implementObject({ table: 'amendmentReviewItem' });
r.implementQuery({ table: 'amendmentReviewItem' });
r.implementCount({ table: 'amendmentReviewItem' });
const pubsub = rumblePubsub({ table: 'amendmentReviewItem' });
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
		const item = await db.query.amendmentReviewItem
			.findFirst({
				where: { id: args.reviewItemId },
				columns: {
					id: true,
					paperId: true,
					phase: true,
					triggerAmendmentId: true,
					subjectAmendmentId: true
				},
				with: { subjectAmendment: { columns: { newContent: true } } }
			})
			.then(assertFindFirstExists);

		await paperWithAbility({ guarded, paperId: item.paperId, action: 'update' });

		const { update, withdrawSubject, rewriteTo } = reviewItemChanges({
			item: { phase: item.phase, subjectNewContent: item.subjectAmendment.newContent },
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

		pubsub.updated(item.id);
		return true;
	}
});
