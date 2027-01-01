import { db, schema } from '#api/db/db';
import type { Context } from '#api/context';
import { r, pubsub as rumblePubsub, type Guarded } from '#api/rumble';
import { isTeamInConference } from '#api/services/authHelper';
import { assertFindFirstExists, assertFirstEntryExists } from '#api/services/rows';
import { eq } from 'drizzle-orm';
import { RumbleError } from '@m1212e/rumble/error';
import { chosenId } from '#lib/helpers/nanoid';
import { filesDelegateMotions } from '#lib/helpers/seatRights';
import {
	assertConferenceMemberOf,
	assertSeatIn,
	findCommittee,
	findOwnConferenceUser,
	findUpdatableCommittee
} from './helpers/scopedLookups';
import {
	assertPending,
	assertRequestTypeFor,
	isUniqueViolation,
	manualRequestSeat,
	requestSeats
} from './helpers/requestRules';

// The team of the committee and whoever filed the request read it, and may withdraw it.
r.abilities.request.allow(['read', 'delete']).when(({ context: ctx }) => ({
	where: { committee: isTeamInConference(ctx) }
}));
r.abilities.request.allow(['read', 'delete']).when(({ context: ctx }) => ({
	where: { conferenceUser: { user: { id: ctx.mustBeLoggedIn().sub } } }
}));

// Chairs mark a request as resolved.
r.abilities.request.allow('update').when(({ context: ctx }) => ({
	where: { committee: isTeamInConference(ctx) }
}));

const RequestRef = r.implementObject({ table: 'request' });

const pubsub = rumblePubsub({ table: 'request' });
r.implementQuery({ table: 'request' });

/** A request type of the conference that is switched on. */
function findEnabledRequestType({
	requestTypeId,
	conferenceId
}: {
	requestTypeId: string;
	conferenceId: string;
}) {
	return db.query.requestType
		.findFirst({ where: { id: requestTypeId, conferenceId, enabled: true } })
		.then(assertFindFirstExists);
}

/** A pending request of this type for any of the seats, in the committee. */
function findPendingFor({
	committeeId,
	requestTypeId,
	seats
}: {
	committeeId: string;
	requestTypeId: string;
	seats: object[];
}) {
	return db.query.request.findFirst({
		where: { committeeId, requestTypeId, status: 'PENDING', OR: seats }
	});
}

/**
 * Delegates are seated in one specific committee via committeeMemberId - keep them from filing
 * requests into a committee they are not part of. NSAs have no committeeMemberId and may request
 * into any committee of the conference they are currently present in.
 */
async function assertSeatedIn({
	committeeMemberId,
	committeeId
}: {
	committeeMemberId: string | null;
	committeeId: string;
}) {
	if (!committeeMemberId) return;
	const seat = await db.query.committeeMember
		.findFirst({ where: { id: committeeMemberId } })
		.then(assertFindFirstExists);
	if (seat.committeeId !== committeeId) {
		throw new RumbleError('You are not seated in this committee.');
	}
}

/** Files a request, answering `duplicateMessage` when the seat already has one pending. */
async function insertRequest({
	values,
	duplicateMessage
}: {
	values: typeof schema.request.$inferInsert;
	duplicateMessage: string;
}) {
	try {
		const result = await db
			.insert(schema.request)
			.values(values)
			.returning()
			.then(assertFirstEntryExists);
		pubsub.created();
		return result.id;
	} catch (err) {
		if (isUniqueViolation(err)) throw new RumbleError(duplicateMessage);
		throw err;
	}
}

/** Checks the seat a chair queues for belongs to the committee or its conference. */
async function assertManualSeat({
	seat,
	committee,
	delegatesOnly
}: {
	seat: { committeeMemberId: string } | { conferenceMemberId: string };
	committee: { id: string; conferenceId: string; observersVoteOnProcedure: boolean };
	delegatesOnly: boolean;
}) {
	if ('committeeMemberId' in seat) {
		const member = await db.query.committeeMember
			.findFirst({
				where: { id: seat.committeeMemberId, committeeId: committee.id },
				with: { representation: true }
			})
			.then(assertFindFirstExists);
		// Observer states outside the General Assembly get no delegates-only types
		assertRequestTypeFor({
			requestType: { delegatesOnly },
			filesDelegateMotions: filesDelegateMotions({
				conferenceUserType: 'DELEGATE',
				representationType: member.representation.type,
				observersVoteOnProcedure: committee.observersVoteOnProcedure
			}),
			refused: member.representation.type
		});
		return;
	}
	await assertConferenceMemberOf({ ...seat, conferenceId: committee.conferenceId });
	// Conference members are the NSAs, who never get delegates-only types
	assertRequestTypeFor({
		requestType: { delegatesOnly },
		filesDelegateMotions: false,
		refused: 'NSA'
	});
}

/** A pending request the caller may resolve (`update`) or withdraw (`delete`). */
async function findPendingRequest({
	guarded,
	id,
	action,
	message
}: {
	guarded: Guarded;
	id: string;
	action: 'update' | 'delete';
	message: string;
}) {
	const request = await guarded.request.findFirstOrThrow({ where: { id }, action });
	assertPending({ request, message });
	return request;
}

/** Closes a request; returns its id. */
async function closeRequest({
	id,
	set
}: {
	id: string;
	set: Partial<typeof schema.request.$inferInsert>;
}) {
	await db.update(schema.request).set(set).where(eq(schema.request.id, id));
	pubsub.removed();
	return id;
}

r.mutationField('createRequest', {
	type: RequestRef,
	args: {
		id: { type: 'ID', nullable: true },
		committeeId: 'ID',
		requestTypeId: 'ID'
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const committee = await guarded.committee.findFirstOrThrow({
			where: { id: args.committeeId }
		});
		if (!committee.allowRequests) {
			throw new RumbleError('Requests are not enabled for this committee.');
		}

		const requestType = await findEnabledRequestType({
			requestTypeId: args.requestTypeId,
			conferenceId: committee.conferenceId
		});
		const self = await findOwnConferenceUser(ctx, committee.conferenceId).then(
			assertFindFirstExists
		);
		await assertSeatedIn({
			committeeMemberId: self.committeeMemberId,
			committeeId: committee.id
		});
		const ownSeat = self.committeeMemberId
			? await db.query.committeeMember.findFirst({
					where: { id: self.committeeMemberId },
					with: { representation: true }
				})
			: undefined;
		assertRequestTypeFor({
			requestType,
			filesDelegateMotions: filesDelegateMotions({
				conferenceUserType: self.conferenceUserType,
				representationType: ownSeat?.representation.type,
				observersVoteOnProcedure: committee.observersVoteOnProcedure
			}),
			refused: self.conferenceUserType === 'NON_STATE_ACTOR' ? 'NSA' : ownSeat?.representation.type
		});

		// The chairs may already have queued this type for the delegate's seat
		const seats = requestSeats(self);
		const queuedByChairs =
			seats.length > 0 &&
			(await findPendingFor({ committeeId: committee.id, requestTypeId: requestType.id, seats }));
		if (queuedByChairs) {
			throw new RumbleError('The chairs already queued this request for you.');
		}

		const id = await insertRequest({
			values: {
				id: chosenId(args.id),
				committeeId: committee.id,
				requestTypeId: requestType.id,
				conferenceUserId: self.id
			},
			duplicateMessage: 'You already have a pending request of this type.'
		});

		return id;
	}
});

// Chairs queue a request on behalf of a seat, e.g. a raised placard or a
// delegation without an account. Mirrors addSpeakerOnList's seat arguments.
r.mutationField('createManualRequest', {
	type: RequestRef,
	args: {
		id: { type: 'ID', nullable: true },
		committeeId: 'ID',
		requestTypeId: 'ID',
		committeeMemberId: { type: 'ID', nullable: true },
		conferenceMemberId: { type: 'ID', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		const seat = manualRequestSeat(args);
		const committee = await findUpdatableCommittee(guarded, args.committeeId);
		const requestType = await findEnabledRequestType({
			requestTypeId: args.requestTypeId,
			conferenceId: committee.conferenceId
		});
		await assertManualSeat({ seat, committee, delegatesOnly: requestType.delegatesOnly });

		// The seat may already be in the queue through a delegate's own request
		const duplicate = await findPendingFor({
			committeeId: committee.id,
			requestTypeId: requestType.id,
			seats: [seat, { conferenceUser: seat }]
		});
		const duplicateMessage = 'This seat already has a pending request of this type.';
		if (duplicate) throw new RumbleError(duplicateMessage);

		const id = await insertRequest({
			values: {
				id: chosenId(args.id),
				committeeId: committee.id,
				requestTypeId: requestType.id,
				committeeMemberId: args.committeeMemberId,
				conferenceMemberId: args.conferenceMemberId
			},
			duplicateMessage
		});

		return id;
	}
});

r.mutationField('resolveRequest', {
	type: RequestRef,
	args: {
		id: 'ID'
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const request = await findPendingRequest({
			guarded,
			id: args.id,
			action: 'update',
			message: 'Only pending requests can be resolved.'
		});
		const committee = await findCommittee(request.committeeId);
		const resolvedBy = await findOwnConferenceUser(ctx, committee.conferenceId);

		return closeRequest({
			id: args.id,
			set: {
				status: 'RESOLVED',
				resolvedByConferenceUserId: resolvedBy?.id ?? null,
				resolvedAt: new Date()
			}
		});
	}
});

r.mutationField('withdrawRequest', {
	type: RequestRef,
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await findPendingRequest({
			guarded,
			id: args.id,
			action: 'delete',
			message: 'Only pending requests can be withdrawn.'
		});

		return closeRequest({ id: args.id, set: { status: 'WITHDRAWN' } });
	}
});
