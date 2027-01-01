import { NOT_MANAGED_BY_DELEGATOR } from '#api/services/link/managedRows';
import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub } from '#api/rumble';
import {
	isAdminInConference,
	isParticipantInConference,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { assertFirstEntryExists, mapNullFieldsToUndefined } from '#api/services/rows';
import { eq } from 'drizzle-orm';
import { chosenId } from '#lib/helpers/nanoid';
import { findUpdatableConference, type Transaction } from './helpers/scopedLookups';

// The linked DELEGATOR reads back the presence of its conferences (`docs/plans/delegator-link.md`).
r.abilities.representation.allow('read').when(
	linkedDelegator({
		where: { conference: SYNCED_CONFERENCE },
		columns: {
			id: true,
			conferenceId: true,
			type: true,
			alpha2Code: true,
			alpha3Code: true,
			name: true,
			icon: true
		}
	})
);

r.abilities.representation.allow('read').when(({ context: ctx }) => {
	return {
		where: isParticipantInConference(ctx)
	};
});

r.abilities.representation.allow(['update', 'delete']).when(({ context: ctx }) => {
	// a representation synced from a linked DELEGATOR is changed there
	return { where: { ...isAdminInConference(ctx), ...NOT_MANAGED_BY_DELEGATOR } };
});

const ref = r.implementObject({ table: 'representation' });

const representationTypeEnum = enumOf(schema.representationType);

const pubsub = rumblePubsub({ table: 'representation' });
r.implementQuery({ table: 'representation' });

/** A delegation gets a seat in every committee of its conference. */
async function seatInEveryCommittee({
	tx,
	conferenceId,
	representationId
}: {
	tx: Transaction;
	conferenceId: string;
	representationId: string;
}) {
	const committees = await tx.query.committee.findMany({ where: { conferenceId } });
	if (committees.length === 0) return;
	await tx
		.insert(schema.committeeMember)
		.values(committees.map((c) => ({ committeeId: c.id, representationId })));
}

r.mutationField('createRepresentation', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		conferenceId: 'ID',
		type: representationTypeEnum,
		name: { type: 'String', nullable: true },
		alpha2Code: { type: 'String', nullable: true },
		alpha3Code: { type: 'String', nullable: true },
		icon: { type: 'String', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		await findUpdatableConference(guarded, args.conferenceId);

		const { conferenceId, type, name, alpha2Code, alpha3Code, icon } =
			mapNullFieldsToUndefined(args);
		const result = await db.transaction(async (tx) => {
			const rep = await tx
				.insert(schema.representation)
				.values({ id: chosenId(args.id), conferenceId, type, name, alpha2Code, alpha3Code, icon })
				.returning()
				.then(assertFirstEntryExists);

			if (args.type === 'DELEGATION') {
				await seatInEveryCommittee({ tx, conferenceId, representationId: rep.id });
			}

			return rep;
		});

		pubsub.created();
		if (args.type === 'DELEGATION') rumblePubsub({ table: 'committeeMember' }).created();

		return result.id;
	}
});

r.mutationField('deleteRepresentation', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.representation.findFirstOrThrow({ where: { id: args.id }, action: 'delete' });

		await db.transaction(async (tx) => {
			// Delete associated committee members first (FK may not cascade)
			await tx
				.delete(schema.committeeMember)
				.where(eq(schema.committeeMember.representationId, args.id));

			// Delete associated conference members
			await tx
				.delete(schema.conferenceMember)
				.where(eq(schema.conferenceMember.representationId, args.id));

			await tx.delete(schema.representation).where(eq(schema.representation.id, args.id));
		});

		pubsub.removed();

		return true;
	}
});
