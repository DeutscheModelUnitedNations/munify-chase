import { db, schema } from '#api/db/db';
import {
	abilityBuilder,
	schemaBuilder,
	object,
	pubsub as rumblePubsub,
	query,
	whereArg
} from '#api/rumble';
import {
	isAdminInConference,
	isParticipantInConference,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { assertFindFirstExists, assertFirstEntryExists } from '@m1212e/rumble';
import { nanoidValidation } from '#lib/helpers/nanoid';
import {
	assertNotManagedByDelegator,
	NOT_MANAGED_BY_DELEGATOR
} from '#api/services/link/managedRows';
import { assertRepresentationOf, findUpdatableConference } from './helpers/scopedLookups';

// The linked DELEGATOR reads back the presence of its conferences (`docs/plans/delegator-link.md`).
abilityBuilder.conferenceMember.allow('read').when(
	linkedDelegator({
		where: { conference: SYNCED_CONFERENCE },
		columns: { id: true, conferenceId: true, representationId: true }
	})
);

abilityBuilder.conferenceMember.allow('read').when((ctx) => {
	return {
		where: isParticipantInConference(ctx)
	};
});

abilityBuilder.conferenceMember.allow('delete').when((ctx) => {
	// a member synced from a linked DELEGATOR is removed there
	return { where: { ...isAdminInConference(ctx), ...NOT_MANAGED_BY_DELEGATOR } };
});

export const ConferenceMemberRef = object({ table: 'conferenceMember' });
export const ConferenceMemberWhereInput = whereArg({ table: 'conferenceMember' });

const pubsub = rumblePubsub({ table: 'conferenceMember' });
query({ table: 'conferenceMember' });

schemaBuilder.mutationFields((t) => ({
	createConferenceMember: t.drizzleField({
		type: ConferenceMemberRef,
		args: {
			id: t.arg.id().validate(nanoidValidation),
			conferenceId: t.arg.id({ required: true }),
			representationId: t.arg.id({ required: true })
		},
		resolve: async (query, root, args, ctx) => {
			await findUpdatableConference(ctx, args.conferenceId);
			await assertRepresentationOf(args);

			const result = await db
				.insert(schema.conferenceMember)
				.values({
					id: args.id,
					conferenceId: args.conferenceId,
					representationId: args.representationId
				})
				.returning()
				.then(assertFirstEntryExists);

			pubsub.updated(result.id);

			return db.query.conferenceMember
				.findFirst(
					query(
						(await ctx.abilities.conferenceMember.filter('read')).merge({
							where: { id: result.id }
						}).query.single
					)
				)
				.then(assertFindFirstExists);
		}
	}),
	deleteConferenceMember: t.field({
		type: 'Boolean',
		args: {
			id: t.arg.id({ required: true })
		},
		resolve: async (root, args, ctx) => {
			const deleted = await db
				.delete(schema.conferenceMember)
				.where(
					(await ctx.abilities.conferenceMember.filter('delete')).merge({ where: { id: args.id } })
						.sql.where
				)
				.returning({ id: schema.conferenceMember.id });
			if (deleted.length === 0) {
				const row = await db.query.conferenceMember.findFirst({
					where: { id: args.id },
					columns: { managedByDelegator: true }
				});
				assertNotManagedByDelegator({ managed: row?.managedByDelegator });
			}

			pubsub.removed();

			return true;
		}
	})
}));
