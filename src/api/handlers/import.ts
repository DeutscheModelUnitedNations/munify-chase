import { db, schema } from '#api/db/db';
import { r, enumOf } from '#api/rumble';
import { importDataSchema } from '#lib/utils/import';
import { ConferenceRef } from './conference';
import { RumbleError } from '@m1212e/rumble/error';
import { isGlobalAdmin } from '#api/services/authHelper';
import { refersOnlyToItself, takenIdMessage } from './helpers/importConflicts';
import type { PgInsertValue, PgTable } from 'drizzle-orm/pg-core';
import type { Transaction } from './helpers/scopedLookups';
import { importRows, speakersListsOf } from './helpers/importRows';

async function insertRows<T extends PgTable>(tx: Transaction, table: T, rows: PgInsertValue<T>[]) {
	if (rows.length > 0) await tx.insert(table).values(rows);
}

/** A file of a conference that is here already (imported before, or synced) is refused. */
async function assertIdsFree(data: { id: string; committees: { id: string }[] }) {
	const [conference, committee] = await Promise.all([
		db.query.conference.findFirst({
			where: { id: data.id },
			columns: { managedByDelegator: true }
		}),
		db.query.committee.findFirst({
			where: { id: { in: data.committees.map(({ id }) => id) } },
			columns: { id: true }
		})
	]);
	const message = takenIdMessage({ conference, committee });
	if (message) throw new RumbleError(message);
}

const DataCommittee = r.inputType('ImportDataCommittee', {
	fields: {
		id: 'ID',
		name: 'String',
		abbreviation: 'String',
		observersVoteOnProcedure: { type: 'Boolean', nullable: true }
	}
});

const DataRepresentation = r.inputType('ImportDataRepresentation', {
	fields: {
		id: 'ID',
		name: { type: 'String', nullable: true },
		alpha2Code: { type: 'String', nullable: true },
		alpha3Code: { type: 'String', nullable: true },
		representationType: enumOf(schema.representationType),
		icon: { type: 'String', nullable: true },
		regionalGroup: { type: enumOf(schema.regionalGroup), nullable: true }
	}
});

const DataConferenceMember = r.inputType('ImportDataConferenceMember', {
	fields: {
		id: 'ID',
		representationId: 'ID'
	}
});

const DataCommitteeMember = r.inputType('ImportDataCommitteeMember', {
	fields: {
		id: 'ID',
		committeeId: 'ID',
		representationId: 'ID'
	}
});

const DataConferenceUser = r.inputType('ImportDataConferenceUser', {
	fields: {
		id: { type: 'ID', nullable: true },
		conferenceUserType: enumOf(schema.conferenceUserType),
		userEmail: 'String',
		name: { type: 'String', nullable: true },
		conferenceMemberId: { type: 'ID', nullable: true },
		committeeMemberId: { type: 'ID', nullable: true }
	}
});

const DataAgendaItem = r.inputType('ImportDataAgendaItem', {
	fields: {
		id: { type: 'ID', nullable: true },
		committeeId: 'ID',
		title: 'String'
	}
});

const DataRequestType = r.inputType('ImportDataRequestType', {
	fields: {
		id: { type: 'ID', nullable: true },
		name: 'String',
		icon: { type: 'String', nullable: true },
		enabled: { type: 'Boolean', nullable: true },
		delegatesOnly: { type: 'Boolean', nullable: true }
	}
});

const Input = r.inputType('ImportData', {
	description: 'Import data. You can find the JSON schema here: /api/schema/import',
	fields: {
		id: 'ID',
		title: 'String',
		location: { type: 'String', nullable: true },
		startDate: { type: 'Date', nullable: true },
		endDate: { type: 'Date', nullable: true },
		committees: [DataCommittee],
		representations: [DataRepresentation],
		conferenceMembers: [DataConferenceMember],
		committeeMembers: [DataCommitteeMember],
		conferenceUsers: { type: [DataConferenceUser], nullable: true },
		agendaItems: [DataAgendaItem],
		requestTypes: { type: [DataRequestType], nullable: true }
	}
});

r.mutationField('importDelegatorConference', {
	type: ConferenceRef,
	args: {
		data: Input
	},
	resolve: async ({ args, context: ctx }) => {
		if (!isGlobalAdmin(ctx)) {
			throw new RumbleError('You must be a global admin to create conferences!');
		}

		// we want to ensure consistency between frontend and backend
		// therfore the explicit extra parsing
		const data = importDataSchema.parse(args.data);

		// also while a DELEGATOR is linked: what is created here is this instance's own, next to the
		// conferences the link brings (`docs/plans/delegator-link.md`)
		if (!refersOnlyToItself(data)) {
			throw new RumbleError('Rows of this file refer to rows that are not in it');
		}
		await assertIdsFree(data);

		const rows = importRows({ data, creatorEmail: ctx.oidc!.user.email! });

		//TODO maybe use upserts instead?
		await db.transaction(async (tx) => {
			await tx.insert(schema.conference).values(rows.conference);
			await insertRows(tx, schema.committee, rows.committees);
			await insertRows(tx, schema.representation, rows.representations);
			await insertRows(tx, schema.conferenceMember, rows.conferenceMembers);
			await insertRows(tx, schema.committeeMember, rows.committeeMembers);
			await insertRows(tx, schema.conferenceUser, rows.conferenceUsers);
			await insertRows(tx, schema.conferenceUser, rows.creatorAdmin);

			if (rows.agendaItems.length > 0) {
				const agendaItems = await tx.insert(schema.agendaItem).values(rows.agendaItems).returning();
				await tx
					.insert(schema.speakersList)
					.values(agendaItems.flatMap((agendaItem) => speakersListsOf(agendaItem.id)));
			}

			await insertRows(tx, schema.requestType, rows.requestTypes);
		});

		return data.id;
	}
});
