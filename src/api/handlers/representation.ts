import { getCountryData } from '#api/db/seedUtils';
import { db, schema } from '#api/db/db';
import {
	abilityBuilder,
	enum_,
	schemaBuilder,
	object,
	pubsub as rumblePubsub,
	query
} from '#api/rumble';
import {
	isAdminInConference,
	isLinkedDelegator,
	isParticipantInConference,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { representationTypeForDelegator } from '#api/services/link/delegatorRepresentationType';
import {
	assertFindFirstExists,
	assertFirstEntryExists,
	mapNullFieldsToUndefined
} from '@m1212e/rumble';
import { and, eq, inArray, or } from 'drizzle-orm';
import { nanoidValidation } from '#lib/helpers/nanoid';
import { findUpdatableConference, type Transaction } from './helpers/scopedLookups';
import { observerSeatPlan } from './helpers/observerConversion';
import { deleteSpeakerAndCloseGap } from './helpers/speakerQueue';
import { observerConversionChanged } from '#api/services/link/linkSync';
import { committeeMemberId } from '#api/services/link/mirror';
import { GraphQLError } from 'graphql';
import { NOT_MANAGED_BY_DELEGATOR } from '#api/services/link/managedRows';

// The linked DELEGATOR reads back the presence of its conferences (`docs/plans/delegator-link.md`).
abilityBuilder.representation.allow('read').when(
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

abilityBuilder.representation.allow('read').when((ctx) => {
	return {
		where: isParticipantInConference(ctx)
	};
});

abilityBuilder.representation.allow(['update', 'delete']).when((ctx) => {
	// a representation synced from a linked DELEGATOR is changed there
	return { where: { ...isAdminInConference(ctx), ...NOT_MANAGED_BY_DELEGATOR } };
});

const representationTypeEnum = enum_({
	tsName: 'representationType'
});

const ref = object({
	table: 'representation',
	adjust: (t) => ({
		type: t.field({
			type: representationTypeEnum,
			nullable: false,
			resolve: (rep, _args, ctx) =>
				isLinkedDelegator(ctx) ? representationTypeForDelegator(rep.type) : rep.type
		})
	})
});

const pubsub = rumblePubsub({ table: 'representation' });
const committeeMemberPubsub = rumblePubsub({ table: 'committeeMember' });
const conferenceMemberPubsub = rumblePubsub({ table: 'conferenceMember' });
const conferenceUserPubsub = rumblePubsub({ table: 'conferenceUser' });
const observerConversionPubsub = rumblePubsub({ table: 'observerConversion' });
const observerSeatPubsub = rumblePubsub({ table: 'observerSeat' });
const speakerOnListPubsub = rumblePubsub({ table: 'speakerOnList' });
const requestPubsub = rumblePubsub({ table: 'request' });

const ObserverSeatInput = schemaBuilder.inputType('ObserverSeatInput', {
	fields: (t) => ({
		conferenceUserId: t.id({ required: true }),
		committeeId: t.id({ required: true })
	})
});
query({ table: 'representation' });

/** The country an NSA becomes: both codes have to name the same one, stored lowercase */
function observerCountry(alpha2: string, alpha3: string) {
	let country: ReturnType<typeof getCountryData>;
	try {
		country = getCountryData(alpha2);
	} catch {
		throw new GraphQLError('Unknown country');
	}
	if (country.alpha3Code !== alpha3.toLowerCase()) {
		throw new GraphQLError('The country codes name different countries');
	}
	return { alpha2Code: country.alpha2Code, alpha3Code: country.alpha3Code };
}

/** The UN regional group of a country, none for a code the country data does not know. */
function regionalGroupOf(alpha2Code: string) {
	try {
		return getCountryData(alpha2Code).regionalGroup;
	} catch {
		return undefined;
	}
}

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

schemaBuilder.mutationFields((t) => ({
	createRepresentation: t.drizzleField({
		type: ref,
		args: {
			id: t.arg.id().validate(nanoidValidation),
			conferenceId: t.arg.id({ required: true }),
			type: t.arg({ type: representationTypeEnum, required: true }),
			name: t.arg.string(),
			alpha2Code: t.arg.string(),
			alpha3Code: t.arg.string(),
			icon: t.arg.string()
		},
		resolve: async (query, _root, args, ctx) => {
			await findUpdatableConference(ctx, args.conferenceId);

			const { conferenceId, type, name, alpha2Code, alpha3Code, icon } =
				mapNullFieldsToUndefined(args);
			const result = await db.transaction(async (tx) => {
				const rep = await tx
					.insert(schema.representation)
					.values({
						id: args.id,
						conferenceId,
						type,
						name,
						alpha2Code,
						alpha3Code,
						icon,
						// statistics group states by it, observer states included
						regionalGroup: alpha2Code ? regionalGroupOf(alpha2Code) : undefined
					})
					.returning()
					.then(assertFirstEntryExists);

				if (args.type === 'DELEGATION') {
					await seatInEveryCommittee({ tx, conferenceId, representationId: rep.id });
				}

				return rep;
			});

			pubsub.updated(result.id);

			return db.query.representation
				.findFirst(
					query(
						(await ctx.abilities.representation.filter('read')).merge({
							where: { id: result.id }
						}).query.single
					)
				)
				.then(assertFindFirstExists);
		}
	}),
	/**
	 * Turns a non-state actor into an observer state: the representation becomes the country, each
	 * of its people gets a seat in the committee picked for them, and the NSA's conference seat goes,
	 * with its speeches and requests (the people keep their presence). An NSA synced from
	 * DELEGATOR, which knows observer states only as NSAs, is converted the same way and the
	 * conversion is kept (`observerConversion`), so every later sync applies it again
	 * (`applyObserverConversions`).
	 */
	convertNsaToObserver: t.field({
		type: 'Boolean',
		args: {
			representationId: t.arg.id({ required: true }),
			alpha2Code: t.arg.string({ required: true }),
			alpha3Code: t.arg.string({ required: true }),
			seats: t.arg({ type: [ObserverSeatInput], required: true })
		},
		resolve: async (_root, args, ctx) => {
			const rep = await db.query.representation
				.findFirst({
					where: { id: args.representationId, type: 'NSA' },
					with: { conferenceMembers: { with: { users: true } } }
				})
				.then(assertFindFirstExists);
			await findUpdatableConference(ctx, rep.conferenceId);
			const managed = rep.managedByDelegator;

			const { alpha2Code, alpha3Code } = observerCountry(args.alpha2Code, args.alpha3Code);
			const taken = await db.query.representation.findFirst({
				where: { conferenceId: rep.conferenceId, OR: [{ alpha2Code }, { alpha3Code }] }
			});
			if (taken) throw new GraphQLError('This country already takes part in the conference');
			const planned = new Set(rep.conferenceMembers.flatMap((cm) => cm.users.map((u) => u.id)));

			const plan = observerSeatPlan({
				users: rep.conferenceMembers.flatMap((cm) => cm.users),
				seats: args.seats
			});
			const committeeIds = [...new Set(plan.map((p) => p.committeeId))];
			const committees = await db.query.committee.findMany({
				where: { id: { in: committeeIds }, conferenceId: rep.conferenceId }
			});
			if (committees.length !== committeeIds.length) {
				throw new GraphQLError('Every committee must belong to the conference');
			}

			const removed = await db.transaction(async (tx) => {
				// Only while it is still an NSA: a second conversion running at once waits for this
				// one, then matches no row and stops here instead of adding a second set of seats
				const converted = await tx
					.update(schema.representation)
					.set({
						type: 'OBSERVER',
						alpha2Code,
						alpha3Code,
						regionalGroup: regionalGroupOf(alpha2Code),
						name: null,
						icon: null
					})
					.where(and(eq(schema.representation.id, rep.id), eq(schema.representation.type, 'NSA')))
					.returning({ id: schema.representation.id });
				if (converted.length === 0) throw new GraphQLError('This NSA was converted already');
				// Lock the conference seats, so nobody joins them until they are gone, and make sure
				// the people are still the ones the plan seats: whoever is left would be deleted with them
				const conferenceSeats = await tx
					.select({ id: schema.conferenceMember.id })
					.from(schema.conferenceMember)
					.where(eq(schema.conferenceMember.representationId, rep.id))
					.for('update');
				const seatIds = conferenceSeats.map((seat) => seat.id);
				const people =
					seatIds.length === 0
						? []
						: await tx
								.select({ id: schema.conferenceUser.id })
								.from(schema.conferenceUser)
								.where(inArray(schema.conferenceUser.conferenceMemberId, seatIds));
				if (people.length !== planned.size || people.some((person) => !planned.has(person.id))) {
					throw new GraphQLError('The people of this NSA changed meanwhile, please try again');
				}
				if (managed) {
					await tx
						.insert(schema.observerConversion)
						.values({ id: rep.id, conferenceId: rep.conferenceId, alpha2Code, alpha3Code });
					if (plan.length > 0) {
						await tx.insert(schema.observerSeat).values(
							plan.map(({ conferenceUserId, committeeId }) => ({
								id: conferenceUserId,
								conversionId: rep.id,
								committeeId
							}))
						);
					}
				}
				// The committee seats the NSA held become the observer state's: the picked committees
				// keep theirs, the others go. Nobody with the NSA: it is seated later, in the delegations tab
				const held = await tx
					.select({
						id: schema.committeeMember.id,
						committeeId: schema.committeeMember.committeeId
					})
					.from(schema.committeeMember)
					.where(eq(schema.committeeMember.representationId, rep.id));
				const seatIn = new Map<string, string>();
				const unpicked: string[] = [];
				for (const seat of held) {
					if (committeeIds.includes(seat.committeeId) && !seatIn.has(seat.committeeId)) {
						seatIn.set(seat.committeeId, seat.id);
					} else {
						unpicked.push(seat.id);
					}
				}
				// New seats get the ids the sync gives them, so it finds them in place
				const missing = committeeIds.filter((committeeId) => !seatIn.has(committeeId));
				if (missing.length > 0) {
					const seats = missing.map((committeeId) => ({
						id: committeeMemberId({ roleId: rep.id, committeeId }),
						committeeId,
						representationId: rep.id,
						managedByDelegator: managed
					}));
					await tx.insert(schema.committeeMember).values(seats).onConflictDoNothing();
					for (const seat of seats) seatIn.set(seat.committeeId, seat.id);
				}
				// Move the people first: deleting the conference seat would delete them with it
				for (const { conferenceUserId, committeeId } of plan) {
					await tx
						.update(schema.conferenceUser)
						.set({
							committeeMemberId: seatIn.get(committeeId),
							conferenceMemberId: null,
							conferenceUserType: 'DELEGATE'
						})
						.where(eq(schema.conferenceUser.id, conferenceUserId));
				}
				// The places of the seats that go on speakers lists go with them: close the gaps first.
				// Their requests go with the seats.
				const speakerSeats = [
					...(seatIds.length > 0
						? [inArray(schema.speakerOnList.conferenceMemberId, seatIds)]
						: []),
					...(unpicked.length > 0
						? [inArray(schema.speakerOnList.committeeMemberId, unpicked)]
						: [])
				];
				const queued =
					speakerSeats.length === 0
						? []
						: await tx
								.select({ id: schema.speakerOnList.id })
								.from(schema.speakerOnList)
								.where(or(...speakerSeats));
				for (const entry of queued) {
					await deleteSpeakerAndCloseGap(tx, eq(schema.speakerOnList.id, entry.id));
				}
				if (unpicked.length > 0) {
					await tx
						.delete(schema.committeeMember)
						.where(inArray(schema.committeeMember.id, unpicked));
				}
				await tx
					.delete(schema.conferenceMember)
					.where(eq(schema.conferenceMember.representationId, rep.id));
				return { speakers: queued.length > 0, seats: seatIds.length + unpicked.length > 0 };
			});

			pubsub.updated(rep.id);
			committeeMemberPubsub.created();
			committeeMemberPubsub.removed();
			conferenceMemberPubsub.removed();
			for (const { conferenceUserId } of plan) conferenceUserPubsub.updated(conferenceUserId);
			if (managed) {
				// an open seats dialog lists the new rows right away; the sync finds them in place
				observerConversionPubsub.created();
				if (plan.length > 0) observerSeatPubsub.created();
				observerConversionChanged(rep.conferenceId);
			}
			// open speakers lists and request queues drop what went with the NSA's seats
			if (removed.speakers) speakerOnListPubsub.removed();
			if (removed.seats) requestPubsub.removed();
			return true;
		}
	}),
	deleteRepresentation: t.field({
		type: 'Boolean',
		args: {
			id: t.arg.id({ required: true })
		},
		resolve: async (_root, args, ctx) => {
			await db.query.representation
				.findFirst(
					(await ctx.abilities.representation.filter('delete')).merge({ where: { id: args.id } })
						.query.single
				)
				.then(assertFindFirstExists);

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
	})
}));
