import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import {
	isAdminInConference,
	isParticipantInConference,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { assertFirstEntryExists } from '#api/services/rows';
import { chosenId } from '#lib/helpers/nanoid';
import {
	NOT_MANAGED_BY_DELEGATOR,
	assertNotManagedByDelegator
} from '#api/services/link/managedRows';
import { assertRepresentationOf, findUpdatableConference } from './helpers/scopedLookups';

// The linked DELEGATOR reads back the presence of its conferences (`docs/plans/delegator-link.md`).
r.abilities.conferenceMember.allow('read').when(
	linkedDelegator({
		where: { conference: SYNCED_CONFERENCE },
		columns: { id: true, conferenceId: true, representationId: true }
	})
);

r.abilities.conferenceMember.allow('read').when(({ context: ctx }) => {
	return {
		where: isParticipantInConference(ctx)
	};
});

r.abilities.conferenceMember.allow('delete').when(({ context: ctx }) => {
	// a member synced from a linked DELEGATOR is removed there
	return { where: { ...isAdminInConference(ctx), ...NOT_MANAGED_BY_DELEGATOR } };
});

export const ConferenceMemberRef = r.implementObject({ table: 'conferenceMember' });

const pubsub = rumblePubsub({ table: 'conferenceMember' });
r.implementQuery({ table: 'conferenceMember' });
r.implementCount({ table: 'conferenceMember' });

r.mutationField('createConferenceMember', {
	type: ConferenceMemberRef,
	args: {
		id: { type: 'ID', nullable: true },
		conferenceId: 'ID',
		representationId: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await findUpdatableConference(guarded, args.conferenceId);
		await assertRepresentationOf(args);

		const result = await db
			.insert(schema.conferenceMember)
			.values({
				id: chosenId(args.id),
				conferenceId: args.conferenceId,
				representationId: args.representationId
			})
			.returning()
			.then(assertFirstEntryExists);

		pubsub.updated(result.id);

		return result.id;
	}
});

r.mutationField('deleteConferenceMember', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const deleted = await guarded.conferenceMember.delete({ where: { id: args.id } });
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
});
