import { db, schema } from '#api/db/db';
import { abilityBuilder, object, query, pubsub as rumblePubsub, schemaBuilder } from '#api/rumble';
import { nanoid, nanoidValidation } from '#lib/helpers/nanoid';
import { assertFindFirstExists, assertFirstEntryExists } from '@m1212e/rumble';
import { isParticipantInConference, isDisplayKiosk } from '#api/services/authHelper';

abilityBuilder.agendaItem.allow('read').when((ctx) => {
	if (isDisplayKiosk(ctx)) {
		return {
			where: { committee: { conference: { displayDevices: { revoked: false } } } }
		};
	}
	return {
		where: {
			committee: isParticipantInConference(ctx)
		}
	};
});

const ref = object({
	table: 'agendaItem',
	adjust: (t) => ({
		isActive: t.field({
			type: 'Boolean',
			resolve: async (parent) => {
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
query({
	table: 'agendaItem'
});

schemaBuilder.mutationFields((t) => {
	return {
		createAgendaItem: t.drizzleField({
			type: ref,
			args: {
				id: t.arg.id().validate(nanoidValidation),
				speakersListId: t.arg.id().validate(nanoidValidation),
				commentListId: t.arg.id().validate(nanoidValidation),
				title: t.arg({ type: 'String', required: true }),
				committeeId: t.arg({ type: 'ID', required: true })
			},
			resolve: async (query, root, args, ctx) => {
				await db.query.committee
					.findFirst(
						(await ctx.abilities.committee.filter('update')).merge({
							where: { id: args.committeeId }
						}).query.single
					)
					.then(assertFindFirstExists);

				return await db.transaction(async (tx) => {
					const res = await tx
						.insert(schema.agendaItem)
						.values({
							title: args.title,
							committeeId: args.committeeId,
							id: args.id
						})
						.returning()
						.then(assertFirstEntryExists);

					pubsub.updated(res.id);

					await tx.insert(schema.speakersList).values({
						agendaItemId: res.id,
						id: args.speakersListId ?? nanoid(),
						type: 'SPEAKERS_LIST',
						speakingTime: 180
					});

					await tx.insert(schema.speakersList).values({
						agendaItemId: res.id,
						id: args.commentListId ?? nanoid(),
						type: 'COMMENT_LIST',
						speakingTime: 30
					});

					return await tx.query.agendaItem
						.findFirst(
							query(
								(await ctx.abilities.agendaItem.filter('read')).merge({
									where: { id: res.id }
								}).query.single
							)
						)
						.then(assertFindFirstExists);
				});
			}
		})
	};
});
