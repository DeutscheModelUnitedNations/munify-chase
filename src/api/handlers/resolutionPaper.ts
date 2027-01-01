import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub, type Guarded } from '#api/rumble';
import {
	isDisplayKiosk,
	isPaperAuthor,
	readableInConference,
	isParticipantInConference,
	isTeamInConference,
	sessionUserId,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { assertFindFirstExists, assertFirstEntryExists } from '#api/services/rows';
import { nanoid, chosenId } from '#lib/helpers/nanoid';
import { RumbleError } from '@m1212e/rumble/error';
import { readPaperJson } from '#api/yjs/server';
import { detachFromDelegator } from '#api/services/link/detach';
import { and, count, eq, inArray } from 'drizzle-orm';
import type { Resolution } from '@deutschemodelunitednations/munify-resolution-editor/schema';
import { jsonToYDoc } from '@deutschemodelunitednations/munify-resolution-editor/yjs';
import { assertAgendaItemOf, assertVotingSessionOf, findCommittee } from './helpers/scopedLookups';
import { assertChairsPaper, chairsPaper } from './helpers/paperAccess';
import {
	assertSubmittable,
	draftResolutionNumber,
	needsChairCheck,
	paperMetaUpdate
} from './helpers/paperRules';
import type { Context } from '#api/context';
import * as Y from 'yjs';

function createInitialYjsState(): Buffer {
	const doc = new Y.Doc();
	jsonToYDoc(doc, { preamble: [], operative: [], committeeName: '' });
	return Buffer.from(Y.encodeStateAsUpdate(doc));
}

// The linked DELEGATOR takes the adopted resolutions of its conferences back
// (`docs/plans/delegator-link.md`).
r.abilities.resolutionPaper.allow('read').when(
	linkedDelegator({
		where: { status: 'FINAL' as const, committee: { conference: SYNCED_CONFERENCE } },
		columns: {
			id: true,
			committeeId: true,
			agendaItemId: true,
			status: true,
			title: true,
			documentNumber: true,
			voteVotingSessionId: true
		}
	})
);

r.abilities.resolutionPaper.allow('read').when(({ context: ctx }) => {
	return { where: { committee: isTeamInConference(ctx) } };
});

r.abilities.resolutionPaper.allow('read').when(({ context: ctx }) => {
	return { where: { ...isPaperAuthor(ctx) } };
});

r.abilities.resolutionPaper.allow('read').when(({ context: ctx }) => {
	// A display reads its committees' papers below, not those its signed-in person sponsors
	if (isDisplayKiosk(ctx)) return undefined;
	const userId = sessionUserId(ctx);
	if (!userId) return undefined;
	return {
		where: {
			sponsors: { committeeMember: { users: { user: { id: userId } } } }
		}
	};
});

r.abilities.resolutionPaper.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			OR: [
				{ status: 'SUBMITTED' as const, committee: isParticipantInConference(ctx) },
				{ status: 'DRAFT_RESOLUTION' as const, committee: isParticipantInConference(ctx) },
				{ status: 'AMENDMENT_PHASE' as const, committee: isParticipantInConference(ctx) },
				{ status: 'VOTING_PHASE' as const, committee: isParticipantInConference(ctx) },
				{ status: 'FINAL' as const, committee: isParticipantInConference(ctx) }
			]
		}
	};
});

// Never an unfinished one: no screen shows it (committee.ts refuses to present one)
r.abilities.resolutionPaper.allow('read').when(({ context: ctx }) => {
	if (!isDisplayKiosk(ctx)) return undefined;
	return {
		where: { status: { ne: 'WORKING_PAPER' as const }, committee: readableInConference(ctx) }
	};
});

r.abilities.resolutionPaper.allow('delete').when(({ context: ctx }) => {
	return {
		where: {
			committee: isTeamInConference(ctx)
		}
	};
});

r.abilities.resolutionPaper.allow('update').when(({ context: ctx }) => {
	return {
		where: {
			OR: [
				{ committee: isTeamInConference(ctx) },
				{ status: 'WORKING_PAPER' as const, ...isPaperAuthor(ctx) }
			]
		}
	};
});

const ref = r.implementObject({ table: 'resolutionPaper' });

const statusEnum = enumOf(schema.paperStatus);

const pubsub = rumblePubsub({ table: 'resolutionPaper' });
// An adoption also changes its committee: without this, screens already open would not celebrate it
const committeePubsub = rumblePubsub({ table: 'committee' });
const snapshotPubsub = rumblePubsub({ table: 'paperContentSnapshot' });

r.implementQuery({ table: 'resolutionPaper' });

type PaperStatus = typeof schema.resolutionPaper.$inferSelect.status;

/** The paper as far as the caller may update it, for writes and reads past `guarded`. */
async function updatablePaper(guarded: Guarded, id: string) {
	const mayUpdate = await guarded.resolutionPaper.sql('update');
	return {
		where: and(eq(schema.resolutionPaper.id, id), mayUpdate()),
		find: () => guarded.resolutionPaper.findFirst({ where: { id }, action: 'update' })
	};
}

type UpdatablePaper = Awaited<ReturnType<typeof updatablePaper>>;

interface PaperCreator {
	creatorCommitteeMemberId: string;
	status: PaperStatus;
	editorConferenceUserIds: string[];
}

/** A chair creates a paper for the committee member they name, submitted unless they say else. */
async function chairCreator(args: {
	committeeId: string;
	creatorCommitteeMemberId?: string | null;
	status?: PaperStatus | null;
}): Promise<PaperCreator> {
	if (!args.creatorCommitteeMemberId) {
		throw new RumbleError('creatorCommitteeMemberId is required when creating as chair');
	}
	const creator = await db.query.committeeMember
		.findFirst({
			where: { id: args.creatorCommitteeMemberId, committeeId: args.committeeId },
			with: { users: true }
		})
		.then(assertFindFirstExists);
	return {
		creatorCommitteeMemberId: creator.id,
		status: args.status ?? 'SUBMITTED',
		editorConferenceUserIds: creator.users.map((u) => u.id)
	};
}

/** A committee member creates a working paper of their own. */
async function memberCreator({
	ctx,
	committeeId
}: {
	ctx: Context;
	committeeId: string;
}): Promise<PaperCreator> {
	const user = ctx.mustBeLoggedIn();
	if (!user.email) throw new RumbleError('User email is required');

	const conferenceUser = await db.query.conferenceUser
		.findFirst({
			where: { userEmail: user.email, committeeMember: { committeeId } },
			with: { committeeMember: true }
		})
		.then(assertFindFirstExists);

	if (!conferenceUser.committeeMember) {
		throw new RumbleError('You are not assigned as a committee member');
	}
	return {
		creatorCommitteeMemberId: conferenceUser.committeeMember.id,
		status: 'WORKING_PAPER',
		editorConferenceUserIds: [conferenceUser.id]
	};
}

/** Only the paper's creator or a chair may submit it. */
async function assertMaySubmit({ ctx, paperId }: { ctx: Context; paperId: string }) {
	if (await chairsPaper({ ctx, paperId })) return;
	const submitter = ctx.mustBeLoggedIn();
	const isCreator = !!(await db.query.resolutionPaper.findFirst({
		where: { id: paperId, creatorCommitteeMember: { users: { user: { id: submitter.sub } } } },
		columns: { id: true }
	}));
	if (!isCreator) {
		throw new RumbleError('Only the paper creator or a chair may submit this paper');
	}
}

/**
 * Submits a working paper, with a snapshot of its text, once it has a sponsor and content. A
 * paper at a later stage just goes back to SUBMITTED (chairs only, which the ability enforces).
 */
async function submitPaper({
	ctx,
	paperId,
	updatable
}: {
	ctx: Context;
	paperId: string;
	updatable: UpdatablePaper;
}) {
	const paper = assertFindFirstExists(await updatable.find());

	if (paper.status !== 'WORKING_PAPER') {
		await db.update(schema.resolutionPaper).set({ status: 'SUBMITTED' }).where(updatable.where);
		return;
	}

	await assertMaySubmit({ ctx, paperId });

	const sponsors = await db.query.paperSponsor.findMany({ where: { paperId } });
	if (sponsors.length === 0) {
		throw new RumbleError('Paper needs at least one sponsor to submit');
	}

	const content = await readPaperJson(paperId);
	assertSubmittable(JSON.parse(content) as Resolution);

	await db.transaction(async (tx) => {
		await tx.insert(schema.paperContentSnapshot).values({
			id: nanoid(),
			paperId,
			content,
			trigger: 'SUBMITTED'
		});
		await tx.update(schema.resolutionPaper).set({ status: 'SUBMITTED' }).where(updatable.where);
	});
}

/** The document number a paper gets as a draft resolution. */
async function nextDraftNumber(paper: { committeeId: string; agendaItemId: string }) {
	const committee = await db.query.committee
		.findFirst({ where: { id: paper.committeeId } })
		.then(assertFindFirstExists);
	const agendaItems = await db.query.agendaItem.findMany({
		where: { committeeId: paper.committeeId }
	});
	const existing = await db
		.select({ n: count() })
		.from(schema.resolutionPaper)
		.where(
			and(
				eq(schema.resolutionPaper.agendaItemId, paper.agendaItemId),
				inArray(schema.resolutionPaper.status, [
					'DRAFT_RESOLUTION',
					'AMENDMENT_PHASE',
					'VOTING_PHASE',
					'FINAL'
				])
			)
		)
		.then(assertFirstEntryExists);
	return draftResolutionNumber({
		committeeAbbreviation: committee.abbreviation,
		agendaItemIds: agendaItems.map((ai) => ai.id),
		agendaItemId: paper.agendaItemId,
		existingDrafts: existing.n
	});
}

/** Promotes a paper to draft resolution, numbering it unless it has a number already. */
async function promoteToDraft(updatable: UpdatablePaper) {
	const paper = assertFindFirstExists(await updatable.find());
	const documentNumber = paper.documentNumber ? undefined : await nextDraftNumber(paper);
	await db
		.update(schema.resolutionPaper)
		.set({ status: 'DRAFT_RESOLUTION', ...(documentNumber ? { documentNumber } : {}) })
		.where(updatable.where);
}

/** Sets any later status; adopting with confetti marks the committee's adoption date. */
async function setChairStatus({
	paperId,
	status,
	deployConfetti,
	updatable
}: {
	paperId: string;
	status: PaperStatus;
	deployConfetti: boolean | null | undefined;
	updatable: UpdatablePaper;
}) {
	await db.update(schema.resolutionPaper).set({ status }).where(updatable.where);
	if (status !== 'FINAL' || !deployConfetti) return;
	const paper = await db.query.resolutionPaper
		.findFirst({ where: { id: paperId }, columns: { committeeId: true } })
		.then(assertFindFirstExists);
	await db
		.update(schema.committee)
		.set({ lastResolutionAdoptionDate: new Date() })
		.where(eq(schema.committee.id, paper.committeeId));
	committeePubsub.updated(paper.committeeId);
}

function assertChair(isChair: boolean, message: string) {
	if (!isChair) throw new RumbleError(message);
}

/** The status change an update asks for, each with its own flow. */
async function changeStatus({
	ctx,
	args,
	isChair,
	updatable
}: {
	ctx: Context;
	args: { id: string; status?: PaperStatus | null; deployConfetti?: boolean | null };
	isChair: boolean;
	updatable: UpdatablePaper;
}) {
	const { status } = args;
	if (status == null) return;
	if (status === 'SUBMITTED') {
		await submitPaper({ ctx, paperId: args.id, updatable });
	} else if (status === 'DRAFT_RESOLUTION') {
		assertChair(isChair, 'Only chairs may promote a paper to draft resolution');
		await promoteToDraft(updatable);
	} else {
		assertChair(isChair, 'Only chairs may change the paper status');
		await setChairStatus({
			paperId: args.id,
			status,
			deployConfetti: args.deployConfetti,
			updatable
		});
	}
}

/**
 * Adopts the paper by the vote: FINAL, with a snapshot of the adopted text, and the committee's
 * adoption date. Only chairs may conclude a vote.
 */
async function concludeVote({
	ctx,
	guarded,
	paperId,
	votingSessionId
}: {
	ctx: Context;
	guarded: Guarded;
	paperId: string;
	votingSessionId: string;
}) {
	const { committeeId } = await assertChairsPaper({ ctx, paperId });
	await assertVotingSessionOf({ votingSessionId, committeeId });
	const updatable = await updatablePaper(guarded, paperId);

	const content = await readPaperJson(paperId);
	await db.transaction(async (tx) => {
		await tx
			.update(schema.resolutionPaper)
			.set({ status: 'FINAL', voteVotingSessionId: votingSessionId })
			.where(updatable.where);
		await tx.insert(schema.paperContentSnapshot).values({
			id: nanoid(),
			paperId,
			content,
			trigger: 'VOTE_CONCLUDED'
		});
		await tx
			.update(schema.committee)
			.set({ lastResolutionAdoptionDate: new Date() })
			.where(eq(schema.committee.id, committeeId));
	});
	committeePubsub.updated(committeeId);
}

r.mutationField('createResolutionPaper', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		committeeId: 'ID',
		agendaItemId: 'ID',
		// Chairs must specify the creator; for committee-member callers this
		// arg is ignored and the caller's own committeeMember is used.
		creatorCommitteeMemberId: { type: 'ID', nullable: true },
		// Only honored on the chair path. Committee members always create
		// papers in WORKING_PAPER.
		status: { type: statusEnum, nullable: true },
		title: { type: 'String', nullable: true }
	},
	resolve: async ({ args, context: ctx }) => {
		const id = chosenId(args.id);
		const chair = !!(await db.query.committee.findFirst({
			where: { id: args.committeeId, ...isTeamInConference(ctx) }
		}));
		const { creatorCommitteeMemberId, status, editorConferenceUserIds } = chair
			? await chairCreator(args)
			: await memberCreator({ ctx, committeeId: args.committeeId });
		await assertAgendaItemOf(args);

		await db.transaction(async (tx) => {
			await tx.insert(schema.resolutionPaper).values({
				id,
				committeeId: args.committeeId,
				agendaItemId: args.agendaItemId,
				creatorCommitteeMemberId,
				status,
				title: args.title ?? null
			});
			await tx.insert(schema.paperSponsor).values({
				paperId: id,
				committeeMemberId: creatorCommitteeMemberId
			});
			for (const cuId of editorConferenceUserIds) {
				await tx.insert(schema.paperEditor).values({
					paperId: id,
					conferenceUserId: cuId
				});
			}
			// Pre-initialize the Y.Doc with empty preamble/operative arrays so
			// delegates can immediately add clauses without the store's operativeArr()
			// returning null for a fresh document.
			await tx.insert(schema.paperYjsDoc).values({
				paperId: id,
				state: createInitialYjsState()
			});
		});

		pubsub.created();

		return id;
	}
});

r.mutationField('updateResolutionPaper', {
	type: ref,
	args: {
		id: 'ID',
		title: { type: 'String', nullable: true },
		status: { type: statusEnum, nullable: true },
		documentNumber: { type: 'String', nullable: true },
		deployConfetti: { type: 'Boolean', nullable: true }
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const updatable = await updatablePaper(guarded, args.id);

		const isChair = needsChairCheck(args) && (await chairsPaper({ ctx, paperId: args.id }));
		if (args.documentNumber != null) {
			assertChair(isChair, 'Only chairs may set the document number');
		}

		// Persist plain metadata first, so it is set before any submission flow
		const metaUpdate = paperMetaUpdate(args);
		if (metaUpdate) {
			await db.update(schema.resolutionPaper).set(metaUpdate).where(updatable.where);
		}
		// any change here makes a draft taken over from DELEGATOR CHASE's own
		if (await updatable.find()) await detachFromDelegator(args.id);

		await changeStatus({ ctx, args, isChair, updatable });

		pubsub.updated(args.id);

		return args.id;
	}
});

r.mutationField('deleteResolutionPaper', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const mayDelete = await guarded.resolutionPaper.sql('delete');
		await db.transaction(async (tx) => {
			const [deleted] = await tx
				.delete(schema.resolutionPaper)
				.where(and(eq(schema.resolutionPaper.id, args.id), mayDelete()))
				.returning({
					delegatorPaperId: schema.resolutionPaper.delegatorPaperId,
					committeeId: schema.resolutionPaper.committeeId
				});
			if (!deleted?.delegatorPaperId) return;
			// or the next sync would bring it back
			const { conferenceId } = await findCommittee(deleted.committeeId);
			await tx
				.insert(schema.dismissedDelegatorPaper)
				.values({ delegatorPaperId: deleted.delegatorPaperId, conferenceId })
				.onConflictDoNothing();
		});
		pubsub.removed();
		// the paper's snapshots went with it
		snapshotPubsub.removed();
		return true;
	}
});

r.mutationField('concludeResolutionPaperVote', {
	type: ref,
	args: {
		paperId: 'ID',
		votingSessionId: 'ID'
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		await concludeVote({ ctx, guarded, ...args });

		pubsub.updated(args.paperId);
		snapshotPubsub.created();

		return args.paperId;
	}
});
