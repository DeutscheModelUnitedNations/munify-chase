import { db, schema } from '#api/db/db';
import { pubsub } from '#api/rumble';
import { and, eq, inArray, isNull } from 'drizzle-orm';
import * as Y from 'yjs';
import {
	jsonToYDoc,
	replaceResolution
} from '@deutschemodelunitednations/munify-resolution-editor/yjs';
import { nanoid } from '#lib/helpers/nanoid';
import { applyServerMutation } from '#api/yjs/server';
import type { Transaction } from '#api/handlers/helpers/scopedLookups';
import type { DelegatorClient } from './delegatorRemote';
import type { Resolution } from '@deutschemodelunitednations/munify-resolution-editor/schema';
import { VERSIONS_LIMIT } from './nestedLimits';
import { PAGE_SIZE } from './liveTable';
import {
	readableResolution,
	workingPaperChanges,
	type DelegatorWorkingPaper,
	type LeftBehind,
	type PaperToTakeOver
} from './workingPapers';

const paperPubsub = pubsub({ table: 'resolutionPaper' });
const editorPubsub = pubsub({ table: 'paperEditor' });

/**
 * Takes a DELEGATOR conference's accepted working papers over as CHASE drafts
 * (`docs/plans/delegator-link.md`, `workingPapers.ts` for which and how). The worker hands over
 * the papers as it keeps them, without texts; only the versions that go across are read. A new
 * draft's text is written into its Yjs document before anybody can open it; a newer version
 * replaces the text through the live document, so open editors see it.
 */
export async function syncWorkingPapers({
	remote,
	conferenceId,
	papers
}: {
	remote: DelegatorClient;
	conferenceId: string;
	papers: readonly DelegatorWorkingPaper[];
}) {
	const [existing, seatRows, dismissed] = await Promise.all([
		db.query.resolutionPaper.findMany({
			where: { committee: { conferenceId }, delegatorPaperId: { isNotNull: true } },
			columns: {
				id: true,
				delegatorPaperId: true,
				delegatorVersion: true,
				detachedAt: true,
				committeeId: true,
				agendaItemId: true,
				creatorCommitteeMemberId: true
			}
		}),
		db.query.committeeMember.findMany({
			where: { committee: { conferenceId } },
			columns: { id: true }
		}),
		db.query.dismissedDelegatorPaper.findMany({
			where: { conferenceId },
			columns: { delegatorPaperId: true }
		})
	]);
	const changes = workingPaperChanges({
		papers,
		existing: existing.flatMap(({ delegatorPaperId, ...draft }) =>
			delegatorPaperId ? [{ ...draft, delegatorPaperId }] : []
		),
		seats: new Set(seatRows.map((row) => row.id)),
		dismissed: new Set(dismissed.map((row) => row.delegatorPaperId))
	});

	const contents = await readContents({
		remote,
		versionIds: changes.takeOver.map((paper) => paper.versionId)
	});
	const leftBehind: LeftBehind[] = [...changes.leftBehind];

	for (const draft of changes.move) await moveDraft(draft);
	for (const paper of changes.takeOver) {
		const taken = await takeOver({ paper, content: contents.get(paper.versionId) });
		if (!taken) leftBehind.push({ paperId: paper.delegatorPaperId, reason: 'unreadable' });
	}
	await removeDrafts(changes.remove);
	await addLateDelegates(conferenceId);
	return leftBehind;
}

/** Writes one paper's text into its draft, or a new draft; false when the text is unreadable. */
async function takeOver({ paper, content }: { paper: PaperToTakeOver; content: unknown }) {
	const resolution = readableResolution(content);
	if (!resolution) return false;
	if (paper.draftId) {
		await replaceText({ draftId: paper.draftId, version: paper.version, content: resolution });
	} else {
		await createDraft({ paper, content: resolution });
	}
	return true;
}

/** Puts a draft where DELEGATOR has its paper now, sponsored by the seat that writes it. */
async function moveDraft({
	id,
	...place
}: {
	id: string;
	committeeId: string;
	agendaItemId: string;
	creatorCommitteeMemberId: string;
}) {
	await db.transaction(async (tx) => {
		const before = await tx.query.resolutionPaper.findFirst({
			where: { id },
			columns: { creatorCommitteeMemberId: true }
		});
		const moved = await tx
			.update(schema.resolutionPaper)
			.set(place)
			.where(and(eq(schema.resolutionPaper.id, id), isNull(schema.resolutionPaper.detachedAt)))
			.returning({ id: schema.resolutionPaper.id });
		if (!before || moved.length === 0) return;
		if (before.creatorCommitteeMemberId !== place.creatorCommitteeMemberId) {
			await removeAuthors({ tx, paperId: id, seat: before.creatorCommitteeMemberId });
		}
		await addAuthors({ tx, paperId: id, seat: place.creatorCommitteeMemberId });
	});
	paperPubsub.updated(id);
}

/** Its delegation sponsors a draft and its delegates edit it, as with a paper written here. */
async function addAuthors({
	tx,
	paperId,
	seat
}: {
	tx: Transaction;
	paperId: string;
	seat: string;
}) {
	await tx
		.insert(schema.paperSponsor)
		.values({ paperId, committeeMemberId: seat })
		.onConflictDoNothing();
	const delegates = await tx.query.conferenceUser.findMany({
		where: { committeeMemberId: seat },
		columns: { id: true }
	});
	if (delegates.length === 0) return;
	await tx
		.insert(schema.paperEditor)
		.values(delegates.map((delegate) => ({ paperId, conferenceUserId: delegate.id })))
		.onConflictDoNothing();
}

/** The seat a draft moved away from; anybody else it was shared with keeps their access. */
async function removeAuthors({
	tx,
	paperId,
	seat
}: {
	tx: Transaction;
	paperId: string;
	seat: string;
}) {
	const { paperSponsor, paperEditor, conferenceUser } = schema;
	await tx
		.delete(paperSponsor)
		.where(and(eq(paperSponsor.paperId, paperId), eq(paperSponsor.committeeMemberId, seat)));
	const delegates = tx
		.select({ id: conferenceUser.id })
		.from(conferenceUser)
		.where(eq(conferenceUser.committeeMemberId, seat));
	await tx
		.delete(paperEditor)
		.where(and(eq(paperEditor.paperId, paperId), inArray(paperEditor.conferenceUserId, delegates)));
}

/** Delegates who took their seat after its draft arrived edit it like the others. */
async function addLateDelegates(conferenceId: string) {
	const drafts = await db.query.resolutionPaper.findMany({
		where: {
			committee: { conferenceId },
			delegatorPaperId: { isNotNull: true },
			detachedAt: { isNull: true }
		},
		columns: { id: true, creatorCommitteeMemberId: true },
		with: { editors: { columns: { conferenceUserId: true } } }
	});
	if (drafts.length === 0) return;
	const delegates = await db.query.conferenceUser.findMany({
		where: { committeeMemberId: { in: drafts.map((draft) => draft.creatorCommitteeMemberId) } },
		columns: { id: true, committeeMemberId: true }
	});
	const late = drafts.flatMap((draft) => {
		const editors = new Set(draft.editors.map((editor) => editor.conferenceUserId));
		return delegates
			.filter((delegate) => delegate.committeeMemberId === draft.creatorCommitteeMemberId)
			.filter((delegate) => !editors.has(delegate.id))
			.map((delegate) => ({ paperId: draft.id, conferenceUserId: delegate.id }));
	});
	if (late.length === 0) return;
	await db.insert(schema.paperEditor).values(late).onConflictDoNothing();
	editorPubsub.created();
	for (const id of new Set(late.map((row) => row.paperId))) paperPubsub.updated(id);
}

/** Drafts whose paper DELEGATOR no longer offers; one somebody detached stays. */
async function removeDrafts(ids: readonly string[]) {
	if (ids.length === 0) return;
	await db
		.delete(schema.resolutionPaper)
		.where(
			and(inArray(schema.resolutionPaper.id, [...ids]), isNull(schema.resolutionPaper.detachedAt))
		);
	paperPubsub.removed();
}

/** The texts of the given versions, by id; a list answers at most a page. */
async function readContents({
	remote,
	versionIds
}: {
	remote: DelegatorClient;
	versionIds: readonly string[];
}) {
	const contents = new Map<string, unknown>();
	for (let start = 0; start < versionIds.length; start += PAGE_SIZE) {
		const ids = versionIds.slice(start, start + PAGE_SIZE);
		// a version is read through its paper: DELEGATOR has no list of versions
		const papers = await remote.query.papers({
			__args: { where: { versions: { id: { in: ids } } } },
			versions: {
				__args: { where: { id: { in: ids } }, limit: VERSIONS_LIMIT },
				id: true,
				content: true
			}
		});
		for (const paper of papers) {
			for (const version of paper.versions) contents.set(version.id, version.content);
		}
	}
	return contents;
}

async function createDraft({ paper, content }: { paper: PaperToTakeOver; content: Resolution }) {
	const doc = new Y.Doc();
	jsonToYDoc(doc, content);
	const id = nanoid();
	const created = await db.transaction(async (tx) => {
		// deleted here after the dismissed ones were read, but before the drafts were
		const dismissed = await tx.query.dismissedDelegatorPaper.findFirst({
			where: { delegatorPaperId: paper.delegatorPaperId }
		});
		if (dismissed) return false;
		await tx.insert(schema.resolutionPaper).values({
			id,
			committeeId: paper.committeeId,
			agendaItemId: paper.agendaItemId,
			creatorCommitteeMemberId: paper.creatorCommitteeMemberId,
			status: 'WORKING_PAPER',
			delegatorPaperId: paper.delegatorPaperId,
			delegatorVersion: paper.version
		});
		await tx
			.insert(schema.paperYjsDoc)
			.values({ paperId: id, state: Buffer.from(Y.encodeStateAsUpdate(doc)) });
		await addAuthors({ tx, paperId: id, seat: paper.creatorCommitteeMemberId });
		return true;
	});
	if (created) paperPubsub.created();
}

async function replaceText({
	draftId,
	version,
	content
}: {
	draftId: string;
	version: number;
	content: Resolution;
}) {
	// somebody may have started editing it since the drafts were read
	const following = await db.query.resolutionPaper.findFirst({
		where: { id: draftId, detachedAt: { isNull: true } },
		columns: { id: true }
	});
	if (!following) return;
	await applyServerMutation(draftId, (doc) => replaceResolution(doc, content));
	await db
		.update(schema.resolutionPaper)
		.set({ delegatorVersion: version })
		.where(eq(schema.resolutionPaper.id, draftId));
	paperPubsub.updated(draftId);
}
