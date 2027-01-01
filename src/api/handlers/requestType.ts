import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { isAdminInConference, readableInConference } from '#api/services/authHelper';
import { assertFirstEntryExists } from '#api/services/rows';
import { count, eq } from 'drizzle-orm';
import { RumbleError } from '@m1212e/rumble/error';
import { chosenId } from '#lib/helpers/nanoid';
import { findUpdatableConference } from './helpers/scopedLookups';
import { givenFields, hasFields } from './helpers/givenFields';

// Participants, and a display, which shows its committees' requests
r.abilities.requestType.allow('read').when(({ context: ctx }) => ({
	where: readableInConference(ctx)
}));

r.abilities.requestType.allow(['update', 'delete']).when(({ context: ctx }) => ({
	where: isAdminInConference(ctx)
}));

const RequestTypeRef = r.implementObject({ table: 'requestType' });

const pubsub = rumblePubsub({ table: 'requestType' });
r.implementQuery({ table: 'requestType' });

r.mutationField('createRequestType', {
	type: RequestTypeRef,
	args: {
		id: { type: 'ID', nullable: true },
		conferenceId: 'ID',
		name: 'String',
		icon: { type: 'String', nullable: true },
		delegatesOnly: { type: 'Boolean', nullable: true },
		showOnPresentation: { type: 'Boolean', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		await findUpdatableConference(guarded, args.conferenceId);

		const result = await db.transaction(async (tx) => {
			const priority = (
				await tx
					.select({ count: count() })
					.from(schema.requestType)
					.where(eq(schema.requestType.conferenceId, args.conferenceId))
					.then(assertFirstEntryExists)
			).count;

			return tx
				.insert(schema.requestType)
				.values({
					id: chosenId(args.id),
					conferenceId: args.conferenceId,
					name: args.name,
					icon: args.icon ?? undefined,
					priority,
					delegatesOnly: args.delegatesOnly ?? undefined,
					showOnPresentation: args.showOnPresentation ?? undefined
				})
				.returning()
				.then(assertFirstEntryExists);
		});

		pubsub.created();

		return result.id;
	}
});

r.mutationField('updateRequestType', {
	type: RequestTypeRef,
	args: {
		id: 'ID',
		name: { type: 'String', nullable: true },
		icon: { type: 'String', nullable: true },
		priority: { type: 'Int', nullable: true },
		enabled: { type: 'Boolean', nullable: true },
		delegatesOnly: { type: 'Boolean', nullable: true },
		showOnPresentation: { type: 'Boolean', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		await guarded.requestType.findFirstOrThrow({ where: { id: args.id }, action: 'update' });

		const updateSet = givenFields({
			args,
			keys: ['name', 'priority', 'enabled', 'delegatesOnly', 'showOnPresentation'],
			clearable: ['icon']
		});

		if (hasFields(updateSet)) {
			await db.update(schema.requestType).set(updateSet).where(eq(schema.requestType.id, args.id));
		}

		pubsub.updated(args.id);

		return args.id;
	}
});

r.mutationField('deleteRequestType', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const requestType = await guarded.requestType.findFirstOrThrow({
			where: { id: args.id },
			action: 'delete'
		});

		const referencing = await db
			.select({ count: count() })
			.from(schema.request)
			.where(eq(schema.request.requestTypeId, requestType.id))
			.then(assertFirstEntryExists);

		if (referencing.count > 0) {
			throw new RumbleError(
				'Cannot delete a request type that already has requests. Disable it instead.'
			);
		}

		await db.delete(schema.requestType).where(eq(schema.requestType.id, args.id));

		pubsub.removed();

		return true;
	}
});
