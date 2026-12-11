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
import { eq } from 'drizzle-orm';
import { nanoidValidation } from '#lib/helpers/nanoid';
import { findUpdatableConference, type Transaction } from './helpers/scopedLookups';
import { observerSeatPlan } from './helpers/observerConversion';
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

const ObserverSeatInput = schemaBuilder.inputType('ObserverSeatInput', {
	fields: (t) => ({
		conferenceUserId: t.id({ required: true }),
		committeeId: t.id({ required: true })
	})
});
query({ table: 'representation' });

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
	 * with its speeches, requests and presence. An NSA synced from DELEGATOR, which knows observer
	 * states only as NSAs, is converted the same way and the conversion is kept
	 * (`observerConversion`), so every later sync applies it again (`applyObserverConversions`).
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

			const alpha2Code = args.alpha2Code.toLowerCase();
			const alpha3Code = args.alpha3Code.toLowerCase();
			const taken = await db.query.representation.findFirst({
				where: { conferenceId: rep.conferenceId, alpha2Code, alpha3Code }
			});
			if (taken) throw new GraphQLError('This country already takes part in the conference');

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

			await db.transaction(async (tx) => {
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
				await tx
					.update(schema.representation)
					.set({
						type: 'OBSERVER',
						alpha2Code,
						alpha3Code,
						regionalGroup: regionalGroupOf(alpha2Code),
						name: null,
						icon: null
					})
					.where(eq(schema.representation.id, rep.id));
				// Nobody with the NSA: the observer state is seated later, in the delegations tab. The
				// seats get the ids the sync gives them, so it finds them in place.
				if (committeeIds.length > 0) {
					await tx
						.insert(schema.committeeMember)
						.values(
							committeeIds.map((committeeId) => ({
								id: committeeMemberId({ roleId: rep.id, committeeId }),
								committeeId,
								representationId: rep.id,
								managedByDelegator: managed
							}))
						)
						.onConflictDoNothing();
				}
				// Move the people first: deleting the conference seat would delete them with it
				for (const { conferenceUserId, committeeId } of plan) {
					await tx
						.update(schema.conferenceUser)
						.set({
							committeeMemberId: committeeMemberId({ roleId: rep.id, committeeId }),
							conferenceMemberId: null,
							conferenceUserType: 'DELEGATE'
						})
						.where(eq(schema.conferenceUser.id, conferenceUserId));
				}
				await tx
					.delete(schema.conferenceMember)
					.where(eq(schema.conferenceMember.representationId, rep.id));
			});

			pubsub.updated(rep.id);
			committeeMemberPubsub.created();
			conferenceMemberPubsub.removed();
			for (const { conferenceUserId } of plan) conferenceUserPubsub.updated(conferenceUserId);
			if (managed) observerConversionChanged(rep.conferenceId);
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
