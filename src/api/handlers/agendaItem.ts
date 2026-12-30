import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { chosenId } from '#lib/helpers/nanoid';
import { assertFirstEntryExists } from '#api/services/rows';
import { isParticipantInConference } from '#api/services/authHelper';

r.abilities.agendaItem.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			committee: isParticipantInConference(ctx)
		}
	};
});

const ref = r.implementObject({
	table: 'agendaItem',
	fields: (t) => ({
		isActive: t.field({
			type: 'Boolean',
			resolve: async ({ parent }) => {
				const res = await db.query.committee
					.findFirst({
						where: { activeAgendaItemId: parent.id }
					})
					.then((r) => {
						return !!r;
					});
				return res;
			}
		})
	})
});
const pubsub = rumblePubsub({ table: 'agendaItem' });
r.implementQuery({
	table: 'agendaItem'
});
r.implementCount({ table: 'agendaItem' });

r.mutationField('createAgendaItem', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		speakersListId: { type: 'ID', nullable: true },
		commentListId: { type: 'ID', nullable: true },
		title: 'String',
		committeeId: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.committee.findFirstOrThrow({
			where: { id: args.committeeId },
			action: 'update'
		});

		const agendaItemId = await db.transaction(async (tx) => {
			const res = await tx
				.insert(schema.agendaItem)
				.values({
					title: args.title,
					committeeId: args.committeeId,
					id: chosenId(args.id)
				})
				.returning()
				.then(assertFirstEntryExists);

			await tx.insert(schema.speakersList).values({
				agendaItemId: res.id,
				id: chosenId(args.speakersListId),
				type: 'SPEAKERS_LIST',
				speakingTime: 180
			});

			await tx.insert(schema.speakersList).values({
				agendaItemId: res.id,
				id: chosenId(args.commentListId),
				type: 'COMMENT_LIST',
				speakingTime: 30
			});

			return res.id;
		});

		pubsub.updated(agendaItemId);
		return agendaItemId;
	}
});
