import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub } from '#api/rumble';
import {
	isAdminInConference,
	isParticipantInConference,
	isTeamInConference,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import {
	assertFindFirstExists,
	assertFirstEntryExists,
	mapNullFieldsToUndefined
} from '#api/services/rows';
import { and, eq, isNull } from 'drizzle-orm';
import { calculateMajority } from '#lib/utils/majorities';
import { chosenId } from '#lib/helpers/nanoid';
import { cleanWhiteboard } from './helpers/whiteboard';
import { RumbleError } from '@m1212e/rumble/error';
import {
	NOT_MANAGED_BY_DELEGATOR,
	assertNotManagedByDelegator
} from '#api/services/link/managedRows';
import {
	assertAgendaItemOf,
	countPresentSeats,
	countPresentVoters,
	findCommittee,
	findUpdatableCommittee,
	findUpdatableConference
} from './helpers/scopedLookups';

// The linked DELEGATOR reads back the presence of its conferences (`docs/plans/delegator-link.md`).
r.abilities.committee.allow('read').when(
	linkedDelegator({
		where: { conference: SYNCED_CONFERENCE },
		columns: { id: true, conferenceId: true }
	})
);

r.abilities.committee.allow('read').when(({ context: ctx }) => {
	return {
		where: isParticipantInConference(ctx)
	};
});

r.abilities.committee.allow('update').when(({ context: ctx }) => {
	return {
		where: isTeamInConference(ctx)
	};
});

r.abilities.committee.allow('delete').when(({ context: ctx }) => {
	// a committee synced from a linked DELEGATOR is removed there
	return { where: { ...isAdminInConference(ctx), ...NOT_MANAGED_BY_DELEGATOR } };
});

/** The present voters of a procedural vote: observer states count only in the General Assembly. */
const countProceduralVoters = (committee: { id: string; observersVoteOnProcedure: boolean }) =>
	countPresentVoters(committee.id, { observers: committee.observersVoteOnProcedure });

const ref = r.implementObject({
	table: 'committee',
	fields: (t) => ({
		// cleaned on writing too, but stored ones may be older than that
		whiteboardContent: t.field({
			type: 'String',
			nullable: true,
			resolve: ({ parent }) => parent.whiteboardContent && cleanWhiteboard(parent.whiteboardContent)
		}),
		totalPresent: t.field({
			type: 'Int',
			resolve: ({ parent }) => countPresentVoters(parent.id)
		}),
		simpleMajority: t.field({
			type: 'Int',
			resolve: async ({ parent }) => {
				const custom = parent.customSimpleMajority;
				if (custom) return custom;
				const total = await countPresentVoters(parent.id);
				return calculateMajority(total, 'simple');
			}
		}),
		twoThirdsMajority: t.field({
			type: 'Int',
			resolve: async ({ parent }) => {
				const custom = parent.customTwoThirdsMajority;
				if (custom) return custom;
				const total = await countPresentVoters(parent.id);
				return calculateMajority(total, 'twoThirds');
			}
		}),
		// Procedural votes: the same as above, plus the present observer states in the General
		// Assembly. The custom majorities a committee sets apply to both kinds.
		proceduralPresent: t.field({
			type: 'Int',
			resolve: ({ parent }) => countProceduralVoters(parent)
		}),
		proceduralSimpleMajority: t.field({
			type: 'Int',
			resolve: async ({ parent }) => {
				const custom = parent.customSimpleMajority;
				if (custom) return custom;
				return calculateMajority(await countProceduralVoters(parent), 'simple');
			}
		}),
		proceduralTwoThirdsMajority: t.field({
			type: 'Int',
			resolve: async ({ parent }) => {
				const custom = parent.customTwoThirdsMajority;
				if (custom) return custom;
				return calculateMajority(await countProceduralVoters(parent), 'twoThirds');
			}
		}),
		// Present observer states, in any committee: the cards show them next to the delegations
		observersPresent: t.field({
			type: 'Int',
			resolve: ({ parent }) => countPresentSeats(parent.id, ['OBSERVER'])
		}),
		paperSupportThreshold: t.field({
			type: 'Int',
			resolve: async ({ parent }) => {
				const total = await countPresentVoters(parent.id);
				return Math.ceil(total * (parent.paperSupportThreshold / 100));
			}
		})
	})
});

const statusEnum = enumOf(schema.committeeStatus);

const pubsub = rumblePubsub({ table: 'committee' });
r.implementQuery({
	table: 'committee'
});

/** Only a submitted paper of the active agenda item can go on the beamer. */
async function assertMayPresentPaper({
	paperId,
	committeeId
}: {
	paperId: string;
	committeeId: string;
}) {
	const paper = await db.query.resolutionPaper
		.findFirst({ where: { id: paperId, committeeId } })
		.then(assertFindFirstExists);
	const committee = await findCommittee(committeeId);

	if (paper.status === 'WORKING_PAPER') {
		throw new RumbleError(
			'Working papers cannot be set as active, the paper must be submitted or promoted first'
		);
	}
	if (committee.activeAgendaItemId && paper.agendaItemId !== committee.activeAgendaItemId) {
		throw new RumbleError(
			'Only papers belonging to the currently active agenda item may be set as active'
		);
	}
}

/**
 * An amendment goes on the beamer only for the committee's selected draft resolution; the first
 * time it does is stamped as presentedAt.
 */
async function presentAmendment({
	amendmentId,
	committeeId
}: {
	amendmentId: string;
	committeeId: string;
}) {
	const committee = await findCommittee(committeeId);
	if (!committee.activeDraftResolutionId) {
		throw new RumbleError('No active draft resolution selected');
	}
	await db.query.amendment
		.findFirst({ where: { id: amendmentId, paperId: committee.activeDraftResolutionId } })
		.then(assertFindFirstExists);

	await db
		.update(schema.amendment)
		.set({ presentedAt: new Date() })
		.where(and(eq(schema.amendment.id, amendmentId), isNull(schema.amendment.presentedAt)));
}

r.mutationField('createCommittee', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		conferenceId: 'ID',
		name: 'String',
		abbreviation: 'String'
	},
	resolve: async ({ args, guarded }) => {
		await findUpdatableConference(guarded, args.conferenceId);

		const result = await db
			.insert(schema.committee)
			.values({
				id: chosenId(args.id),
				conferenceId: args.conferenceId,
				name: args.name,
				abbreviation: args.abbreviation
			})
			.returning()
			.then(assertFirstEntryExists);

		pubsub.updated(result.id);

		return result.id;
	}
});

r.mutationField('deleteCommittee', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const deleted = await guarded.committee.delete({ where: { id: args.id } });
		if (deleted.length === 0) {
			const row = await guarded.committee.findFirst({ where: { id: args.id } });
			assertNotManagedByDelegator({ managed: row?.managedByDelegator });
		}

		pubsub.removed();

		return true;
	}
});

r.mutationField('updateCommittee', {
	type: ref,
	args: {
		id: 'ID',
		name: { type: 'String', nullable: true },
		abbreviation: { type: 'String', nullable: true },
		whiteboardContent: { type: 'String', nullable: true },
		showWhiteboard: { type: 'Boolean', nullable: true },
		status: { type: statusEnum, nullable: true },
		statusHeadline: { type: 'String', nullable: true },
		statusUntil: { type: 'DateTime', nullable: true },
		stateOfDebate: { type: 'String', nullable: true },
		activeAgendaItemId: { type: 'ID', nullable: true },
		allowDelegationsToAddThemselvesToSpeakersList: { type: 'Boolean', nullable: true },
		allowRequests: { type: 'Boolean', nullable: true },
		presentationLayout: { type: 'String', nullable: true },
		presentationRootFontSize: { type: 'Int', nullable: true },
		presentationResolutionFontSize: { type: 'Int', nullable: true },
		displayRegionalGroups: { type: 'Boolean', nullable: true },
		observersVoteOnProcedure: { type: 'Boolean', nullable: true },
		presentationShowRequests: { type: 'Boolean', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		// the name and abbreviation of a committee from DELEGATOR are changed there
		const row = await findUpdatableCommittee(guarded, args.id);
		assertNotManagedByDelegator({
			managed: row.managedByDelegator,
			touchesDelegatorFields: args.name != null || args.abbreviation != null
		});
		const { id, statusUntil, ...fields } = mapNullFieldsToUndefined(args);
		const mayUpdate = await guarded.committee.sql('update');
		if (args.activeAgendaItemId) {
			await assertAgendaItemOf({ agendaItemId: args.activeAgendaItemId, committeeId: id });
		}
		await db.transaction(async (tx) => {
			const updated = await tx
				.update(schema.committee)
				.set({
					...fields,
					whiteboardContent:
						fields.whiteboardContent === undefined
							? undefined
							: cleanWhiteboard(fields.whiteboardContent),
					statusUntil: statusUntil ? new Date(statusUntil) : undefined
				})
				.where(and(eq(schema.committee.id, id), mayUpdate()))
				.returning({ id: schema.committee.id });

			// only a change that happened is recorded: the statistics count these rows
			if (args.activeAgendaItemId && updated.length > 0) {
				await tx.insert(schema.committeeTopicChangedTimestamp).values({
					committeeId: id,
					agendaItemId: args.activeAgendaItemId,
					timestamp: new Date()
				});
			}
		});

		pubsub.updated(id);

		return id;
	}
});

r.mutationField('setActiveDraftResolution', {
	type: ref,
	args: {
		committeeId: 'ID',
		paperId: { type: 'ID', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		await findUpdatableCommittee(guarded, args.committeeId);
		if (args.paperId) {
			await assertMayPresentPaper({ paperId: args.paperId, committeeId: args.committeeId });
		}
		await guarded.committee.update({
			where: { id: args.committeeId },
			set: { activeDraftResolutionId: args.paperId ?? null, activeAmendmentId: null },
			returning: false
		});
		return args.committeeId;
	}
});

r.mutationField('setActiveAmendment', {
	type: ref,
	args: {
		committeeId: 'ID',
		amendmentId: { type: 'ID', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		await findUpdatableCommittee(guarded, args.committeeId);
		if (args.amendmentId) {
			await presentAmendment({ amendmentId: args.amendmentId, committeeId: args.committeeId });
		}
		await guarded.committee.update({
			where: { id: args.committeeId },
			set: { activeAmendmentId: args.amendmentId ?? null },
			returning: false
		});
		return args.committeeId;
	}
});

r.mutationField('setCommitteeResolutionToggles', {
	type: ref,
	args: {
		committeeId: 'ID',
		supportReevaluationOpen: { type: 'Boolean', nullable: true },
		amendmentSubmissionOpen: { type: 'Boolean', nullable: true },
		amendmentSponsoringOpen: { type: 'Boolean', nullable: true },
		currentOperativeIndex: { type: 'Int', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		const { committeeId, ...toggles } = mapNullFieldsToUndefined(args);
		await guarded.committee.update({
			where: { id: committeeId },
			set: toggles,
			returning: false
		});
		return committeeId;
	}
});
