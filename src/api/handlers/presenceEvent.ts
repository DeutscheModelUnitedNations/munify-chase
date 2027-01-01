import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub, type Guarded } from '#api/rumble';
import {
	isAdminInConference,
	isTeamInConference,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { resolveNsaTarget } from '#api/services/nsaCards';
import { assertFindFirstExists, assertFirstEntryExists } from '#api/services/rows';
import { eq } from 'drizzle-orm';
import { RumbleError } from '@m1212e/rumble/error';
import { chosenId } from '#lib/helpers/nanoid';
import {
	findCommittee,
	findUpdatableCommittee,
	findUpdatableConference
} from './helpers/scopedLookups';
import { givenFields, hasFields } from './helpers/givenFields';
import type { Context } from '#api/context';

// The linked DELEGATOR reads back the presence of its conferences (`docs/plans/delegator-link.md`).
r.abilities.presenceEvent.allow('read').when(
	linkedDelegator({
		where: { committee: { conference: SYNCED_CONFERENCE } },
		columns: {
			id: true,
			conferenceUserId: true,
			committeeId: true,
			present: true,
			type: true,
			timestamp: true
		}
	})
);

r.abilities.presenceEvent.allow('read').when(({ context: ctx }) => ({
	where: { committee: isTeamInConference(ctx) }
}));

r.abilities.presenceEvent.allow(['update', 'delete']).when(({ context: ctx }) => ({
	where: { committee: isAdminInConference(ctx) }
}));

const PresenceEventRef = r.implementObject({ table: 'presenceEvent' });

const pubsub = rumblePubsub({ table: 'presenceEvent' });
r.implementQuery({ table: 'presenceEvent' });

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

/** An event stays in its conference: it may only move to another committee of it. */
async function assertSameConference({ from, to }: { from: string; to: string }) {
	const target = await findCommittee(to);
	const current = await findCommittee(from);
	if (target.conferenceId !== current.conferenceId) {
		throw new RumbleError('Cannot move an event to a committee in a different conference');
	}
}

interface NsaScanRecord {
	tx: Tx;
	id: string;
	targetId: string;
	committeeId: string;
	triggeredById: string | null;
}

/** The NSA's latest event, when it says they are in a committee. */
async function currentPresence({ tx, targetId }: { tx: Tx; targetId: string }) {
	const latest = await tx.query.presenceEvent.findFirst({
		where: { conferenceUserId: targetId },
		orderBy: { timestamp: 'desc' }
	});
	return { latest, present: latest?.present ? latest : undefined };
}

async function insertScan({
	tx,
	values
}: {
	tx: Tx;
	values: typeof schema.presenceEvent.$inferInsert;
}) {
	const inserted = await tx
		.insert(schema.presenceEvent)
		.values(values)
		.returning({ id: schema.presenceEvent.id })
		.then(assertFirstEntryExists);
	return inserted.id;
}

async function checkIn({ tx, id, targetId, committeeId, triggeredById }: NsaScanRecord) {
	const { present } = await currentPresence({ tx, targetId });
	if (present?.committeeId === committeeId) return present.id;

	const now = new Date();
	if (present) {
		await tx.insert(schema.presenceEvent).values({
			conferenceUserId: targetId,
			committeeId: present.committeeId,
			present: false,
			timestamp: new Date(now.getTime() - 1),
			triggeredByConferenceUserId: triggeredById,
			type: 'AUTO_SWITCH'
		});
	}
	return insertScan({
		tx,
		values: {
			id,
			conferenceUserId: targetId,
			committeeId,
			present: true,
			type: 'NSA_SCAN',
			timestamp: now,
			triggeredByConferenceUserId: triggeredById
		}
	});
}

async function checkOut({ tx, id, targetId, triggeredById }: NsaScanRecord) {
	const { latest, present } = await currentPresence({ tx, targetId });
	if (!latest) throw new RumbleError('NSA has no recorded check-in to check out from');
	if (!present) return latest.id;
	return insertScan({
		tx,
		values: {
			id,
			conferenceUserId: targetId,
			committeeId: present.committeeId,
			present: false,
			type: 'NSA_SCAN',
			timestamp: new Date(),
			triggeredByConferenceUserId: triggeredById
		}
	});
}

/** Who a chair's scan (or pick by name) is about, and which team member recorded it. */
async function nsaScan({
	ctx,
	guarded,
	committeeId,
	code,
	conferenceUserId
}: {
	ctx: Context;
	guarded: Guarded;
	committeeId: string;
	code?: string | null;
	conferenceUserId?: string | null;
}) {
	const committee = await findUpdatableCommittee(guarded, committeeId);
	const target = await resolveNsaTarget({
		conferenceId: committee.conferenceId,
		code,
		conferenceUserId
	});
	const recorder = await db.query.conferenceUser.findFirst({
		where: { userEmail: ctx.mustBeLoggedIn().email!, conferenceId: committee.conferenceId }
	});
	return { target, triggeredById: recorder?.id ?? null };
}

/** Records what a chair's scan names: the scanned code, or the NSA picked by name. */
function nsaScanField({
	name,
	record
}: {
	name: string;
	/** Writes the event, in one serializable transaction. */
	record: (scan: NsaScanRecord) => Promise<string>;
}) {
	r.mutationField(name, {
		type: PresenceEventRef,
		args: {
			id: { type: 'ID', nullable: true },
			committeeId: 'ID',
			code: {
				type: 'String',
				nullable: true,
				description: 'A scanned nametag or NSA card; verified here again.'
			},
			conferenceUserId: {
				type: 'ID',
				nullable: true,
				description: 'The NSA picked by name, when the code does not scan.'
			}
		},
		resolve: async ({ args, context: ctx, guarded }) => {
			const { committeeId, code, conferenceUserId } = args;
			const { target, triggeredById } = await nsaScan({
				ctx,
				guarded,
				committeeId,
				code,
				conferenceUserId
			});
			const eventId = await db.transaction(
				(tx) =>
					record({ tx, id: chosenId(args.id), targetId: target.id, committeeId, triggeredById }),
				{ isolationLevel: 'serializable' }
			);

			pubsub.created();
			return eventId;
		}
	});
}

/**
 * Chair-facing: scan or manual-code → check the NSA into the given committee.
 * If the NSA is currently checked into a different committee, automatically
 * inserts a CHECK_OUT for that committee 1ms before the new CHECK_IN so the
 * timeline stays strictly ordered. Idempotent if already in the same committee.
 */
nsaScanField({ name: 'recordNsaCheckIn', record: checkIn });

/**
 * Chair-facing: scan or manual-code → check the NSA out of whichever committee
 * they are currently in. Idempotent: if the NSA is already checked out, returns
 * the latest event without inserting a new one.
 */
nsaScanField({ name: 'recordNsaCheckOut', record: checkOut });

/** Admin-only correction: insert an arbitrary historical event. */
r.mutationField('insertPresenceEvent', {
	type: PresenceEventRef,
	args: {
		id: { type: 'ID', nullable: true },
		conferenceUserId: 'ID',
		committeeId: 'ID',
		present: 'Boolean',
		markerType: { type: enumOf(schema.presenceEventMarker), nullable: true },
		timestamp: { type: 'DateTime', nullable: true },
		note: { type: 'String', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		const committee = await findCommittee(args.committeeId);
		// its admins may change the conference, the rest of the team may not
		await findUpdatableConference(guarded, committee.conferenceId);

		const target = await db.query.conferenceUser
			.findFirst({
				where: { id: args.conferenceUserId, conferenceId: committee.conferenceId }
			})
			.then(assertFindFirstExists);

		const inserted = await db
			.insert(schema.presenceEvent)
			.values({
				id: chosenId(args.id),
				conferenceUserId: target.id,
				committeeId: committee.id,
				present: args.present,
				type: args.markerType ?? 'MANUAL',
				timestamp: args.timestamp ? new Date(args.timestamp) : new Date(),
				note: args.note ?? null
			})
			.returning({ id: schema.presenceEvent.id })
			.then(assertFirstEntryExists);

		pubsub.created();
		return inserted.id;
	}
});

/** Admin-only correction: edit timestamp / eventType / committee / note of an event. */
r.mutationField('updatePresenceEvent', {
	type: PresenceEventRef,
	args: {
		id: 'ID',
		timestamp: { type: 'DateTime', nullable: true },
		present: { type: 'Boolean', nullable: true },
		committeeId: { type: 'ID', nullable: true },
		note: { type: 'String', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		const event = await guarded.presenceEvent.findFirstOrThrow({
			where: { id: args.id },
			action: 'update'
		});

		if (args.committeeId && args.committeeId !== event.committeeId) {
			await assertSameConference({ from: event.committeeId, to: args.committeeId });
		}

		const updateSet = givenFields({
			args: { ...args, timestamp: args.timestamp ? new Date(args.timestamp) : undefined },
			keys: ['timestamp', 'present', 'committeeId'],
			clearable: ['note']
		});
		if (hasFields(updateSet)) {
			await db
				.update(schema.presenceEvent)
				.set(updateSet)
				.where(eq(schema.presenceEvent.id, args.id));
		}

		pubsub.updated(args.id);
		return args.id;
	}
});

/**
 * Admin-only correction: delete an event. Returns the deleted row so the
 * rumble client (which auto-selects `{ id }` on every mutation) has a valid
 * subfield to read.
 */
r.mutationField('deletePresenceEvent', {
	type: PresenceEventRef,
	args: {
		id: 'ID'
	},
	resolve: ({ args, guarded }) => guarded.presenceEvent.deleteOne({ where: { id: args.id } })
});
