import { NOT_MANAGED_BY_DELEGATOR } from '#api/services/link/managedRows';
import { r, pubsub as rumblePubsub, enumOf } from '#api/rumble';
import { eq } from 'drizzle-orm';
import { db, schema } from '#api/db/db';
import {
	isAdminInConference,
	isDisplayKiosk,
	readableInConference,
	isParticipantInConference,
	isTeamInConference,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { RumbleError } from '@m1212e/rumble/error';
import { assertFirstEntryExists } from '#api/services/rows';
import { emailValidation } from '#api/services/emailValidation';
import { chosenId } from '#lib/helpers/nanoid';
import { findUpdatableConference, type Transaction } from './helpers/scopedLookups';
import { assertNotDemotingSelf, conferenceUserUpdate } from './helpers/conferenceUserRules';
import { valid } from '#api/services/valid';

// The linked DELEGATOR reads back the presence of its conferences (`docs/plans/delegator-link.md`).
r.abilities.conferenceUser.allow('read').when(
	linkedDelegator({
		where: { conference: SYNCED_CONFERENCE },
		columns: {
			id: true,
			conferenceId: true,
			conferenceUserType: true,
			userEmail: true,
			committeeMemberId: true,
			conferenceMemberId: true
		}
	})
);

r.abilities.conferenceUser.allow('read').when(({ context: ctx }) => {
	return {
		where: isParticipantInConference(ctx),
		columns: {
			id: true,
			conferenceId: true,
			userEmail: false,
			name: false,
			committeeMemberId: true,
			conferenceMemberId: true,
			conferenceUserType: true,
			createdAt: true,
			updatedAt: true
		}
	};
});

// A display shows a delegate's request under their seat, and a request the delegate filed
// themselves reaches the seat only through their conference user: the seat links, nothing else
r.abilities.conferenceUser.allow('read').when(({ context: ctx }) => {
	if (!isDisplayKiosk(ctx)) return undefined;
	return {
		where: readableInConference(ctx),
		columns: { id: true, conferenceId: true, committeeMemberId: true, conferenceMemberId: true }
	};
});

// Team read — exposes name/email so team members can see who wrote comments, and what the NSA
// scanner identifies a nametag or card by.
r.abilities.conferenceUser.allow('read').when(({ context: ctx }) => {
	return {
		where: isTeamInConference(ctx),
		columns: {
			id: true,
			conferenceId: true,
			userEmail: true,
			name: true,
			committeeMemberId: true,
			conferenceMemberId: true,
			conferenceUserType: true,
			managedByDelegator: true,
			cardNumber: true,
			createdAt: true,
			updatedAt: true
		}
	};
});

// Self read, not on a display: its signed-in person's accounts are none of its screens' business
r.abilities.conferenceUser.allow('read').when(({ context: ctx }) => {
	if (isDisplayKiosk(ctx)) return undefined;
	const sub = ctx.oidc?.user.sub;
	if (sub) {
		return {
			where: {
				user: {
					id: sub
				}
			},
			columns: {
				id: true,
				conferenceId: true,
				userEmail: true,
				name: true,
				committeeMemberId: true,
				conferenceMemberId: true,
				conferenceUserType: true,
				createdAt: true,
				updatedAt: true
			}
		};
	}
});

r.abilities.conferenceUser.allow('read').when(({ context: ctx }) => {
	return {
		where: isAdminInConference(ctx),
		// Explicit all-columns include so the merge with the participant rule's
		// hide-list doesn't drop userEmail for non-global admins.
		columns: {
			id: true,
			conferenceId: true,
			userEmail: true,
			name: true,
			committeeMemberId: true,
			conferenceMemberId: true,
			conferenceUserType: true,
			managedByDelegator: true,
			cardNumber: true,
			createdAt: true,
			updatedAt: true
		}
	};
});

// a person synced from a linked DELEGATOR is changed there
r.abilities.conferenceUser.allow(['update', 'delete']).when(({ context: ctx }) => ({
	where: { ...isAdminInConference(ctx), ...NOT_MANAGED_BY_DELEGATOR }
}));

const ConferenceUserRef = r.implementObject({
	table: 'conferenceUser',
	fields: (t) => ({
		// Nullable although the column is not: participants may not read each other's address, and a
		// masked value in a non-null field fails the whole query (a delegate reading comments).
		userEmail: t.field({
			type: 'String',
			nullable: true,
			resolve: ({ parent }) => parent.userEmail
		}),
		// Live attendance state derived from the latest presenceEvent.
		// Per-row queries here can N+1 on large dashboards; a bulk top-level
		// query in presenceEvent.ts is provided for live overview tabs.
		isCheckedIn: t.field({
			type: 'Boolean',
			resolve: async ({ parent }) => {
				const latest = await db.query.presenceEvent.findFirst({
					where: { conferenceUserId: parent.id },
					orderBy: { timestamp: 'desc' }
				});
				return latest?.present ?? false;
			}
		}),
		currentCommitteeId: t.field({
			type: 'String',
			nullable: true,
			resolve: async ({ parent }) => {
				const latest = await db.query.presenceEvent.findFirst({
					where: { conferenceUserId: parent.id },
					orderBy: { timestamp: 'desc' }
				});
				return latest?.present ? latest.committeeId : null;
			}
		}),
		currentCheckedInSince: t.field({
			type: 'DateTime',
			nullable: true,
			resolve: async ({ parent }) => {
				const latest = await db.query.presenceEvent.findFirst({
					where: { conferenceUserId: parent.id },
					orderBy: { timestamp: 'desc' }
				});
				return latest?.present ? latest.timestamp : null;
			}
		})
	})
});

const conferenceUserTypeEnum = enumOf(schema.conferenceUserType);

const pubsub = rumblePubsub({ table: 'conferenceUser' });
r.implementQuery({ table: 'conferenceUser' });

/**
 * A conference keeps at least one admin. Checked inside the transaction of the change, so two
 * concurrent changes cannot both pass the count.
 */
async function assertOtherAdminRemains({
	tx,
	conferenceUser,
	message
}: {
	tx: Transaction;
	conferenceUser: { id: string; conferenceId: string };
	message: string;
}) {
	const otherAdmin = await tx.query.conferenceUser.findFirst({
		where: {
			conferenceId: conferenceUser.conferenceId,
			conferenceUserType: 'ADMIN',
			id: { ne: conferenceUser.id }
		}
	});
	if (!otherAdmin) throw new RumbleError(message);
}

/** The seats a conference user is given must be of their own conference. */
async function assertSeatsInConference({
	conferenceId,
	committeeMemberId,
	conferenceMemberId
}: {
	conferenceId: string;
	committeeMemberId?: string | null;
	conferenceMemberId?: string | null;
}) {
	const committeeMember = committeeMemberId
		? await db.query.committeeMember.findFirst({
				where: { id: committeeMemberId },
				with: { committee: true }
			})
		: undefined;
	if (committeeMemberId && committeeMember?.committee.conferenceId !== conferenceId) {
		throw new RumbleError('Committee member does not belong to this conference');
	}

	const conferenceMember = conferenceMemberId
		? await db.query.conferenceMember.findFirst({ where: { id: conferenceMemberId } })
		: undefined;
	if (conferenceMemberId && conferenceMember?.conferenceId !== conferenceId) {
		throw new RumbleError('Conference member does not belong to this conference');
	}
}

r.mutationField('createConferenceUser', {
	type: ConferenceUserRef,
	args: {
		id: { type: 'ID', nullable: true },
		conferenceId: 'ID',
		userEmail: 'String',
		name: { type: 'String', nullable: true },
		conferenceUserType: conferenceUserTypeEnum
	},
	resolve: async ({ args, guarded }) => {
		const userEmail = valid({ schema: emailValidation, value: args.userEmail, name: 'userEmail' });
		await findUpdatableConference(guarded, args.conferenceId);

		// Check if user already exists in this conference
		const existing = await db.query.conferenceUser.findFirst({
			where: {
				conferenceId: args.conferenceId,
				userEmail
			}
		});

		if (existing) {
			throw new RumbleError(`User already exists in this conference: ${userEmail}`);
		}

		const result = await db
			.insert(schema.conferenceUser)
			.values({
				id: chosenId(args.id),
				conferenceId: args.conferenceId,
				userEmail,
				name: args.name?.trim() || null,
				conferenceUserType: args.conferenceUserType
			})
			.returning()
			.then(assertFirstEntryExists);

		pubsub.updated(result.id);

		return result.id;
	}
});

r.mutationField('deleteConferenceUser', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const conferenceUser = await guarded.conferenceUser.findFirstOrThrow({
			where: { id: args.id },
			action: 'delete'
		});

		const currentUser = ctx.mustBeLoggedIn();

		// Prevent self-deletion
		if (conferenceUser.userEmail === currentUser.email) {
			throw new RumbleError('You cannot delete yourself from the conference');
		}

		await db.transaction(async (tx) => {
			if (conferenceUser.conferenceUserType === 'ADMIN') {
				await assertOtherAdminRemains({
					tx,
					conferenceUser,
					message: 'Cannot delete the last ADMIN. Promote another user to ADMIN first.'
				});
			}
			await tx.delete(schema.conferenceUser).where(eq(schema.conferenceUser.id, args.id));
		});

		pubsub.removed();

		return true;
	}
});

r.mutationField('updateConferenceUser', {
	type: ConferenceUserRef,
	args: {
		id: 'ID',
		conferenceUserType: conferenceUserTypeEnum,
		committeeMemberId: { type: 'ID', nullable: true },
		conferenceMemberId: { type: 'ID', nullable: true },
		name: { type: 'String', nullable: true }
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const conferenceUser = await guarded.conferenceUser.findFirstOrThrow({
			where: { id: args.id },
			action: 'update'
		});

		assertNotDemotingSelf({
			conferenceUser,
			callerEmail: ctx.mustBeLoggedIn().email,
			newType: args.conferenceUserType
		});
		await assertSeatsInConference({ conferenceId: conferenceUser.conferenceId, ...args });

		const demotesAdmin =
			conferenceUser.conferenceUserType === 'ADMIN' && args.conferenceUserType !== 'ADMIN';
		await db.transaction(async (tx) => {
			if (demotesAdmin) {
				await assertOtherAdminRemains({
					tx,
					conferenceUser,
					message: 'Cannot demote the last ADMIN. Promote another user to ADMIN first.'
				});
			}
			await tx
				.update(schema.conferenceUser)
				.set(conferenceUserUpdate(args))
				.where(eq(schema.conferenceUser.id, args.id));
		});

		pubsub.updated(args.id);

		return args.id;
	}
});
