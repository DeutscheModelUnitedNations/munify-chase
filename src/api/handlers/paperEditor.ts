import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { isParticipantInConference } from '#api/services/authHelper';
import { chosenId } from '#lib/helpers/nanoid';
import { paperCreator, paperTeam, paperWithAbility } from './helpers/paperAccess';

r.abilities.paperEditor.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			paper: { committee: isParticipantInConference(ctx) }
		}
	};
});

// the paper's team and creator, and editors themselves
r.abilities.paperEditor.allow('delete').when(paperTeam);
r.abilities.paperEditor.allow('delete').when(paperCreator);
r.abilities.paperEditor.allow('delete').when(({ context: ctx }) => ({
	where: { conferenceUser: { user: { id: ctx.mustBeLoggedIn().sub } } }
}));

const ref = r.implementObject({ table: 'paperEditor' });
r.implementQuery({ table: 'paperEditor' });
r.implementCount({ table: 'paperEditor' });
const pubsub = rumblePubsub({ table: 'paperEditor' });

r.mutationField('addPaperEditor', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		paperId: 'ID',
		conferenceUserId: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await paperWithAbility({ guarded, paperId: args.paperId, action: 'update' });

		await db
			.insert(schema.paperEditor)
			.values({
				id: chosenId(args.id),
				paperId: args.paperId,
				conferenceUserId: args.conferenceUserId
			})
			.onConflictDoNothing();

		pubsub.created();

		return guarded.paperEditor.findFirstOrThrow({
			where: { paperId: args.paperId, conferenceUserId: args.conferenceUserId }
		});
	}
});

r.mutationField('removePaperEditor', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.paperEditor.delete({ where: { id: args.id }, returning: false });
		pubsub.removed();
		return true;
	}
});
