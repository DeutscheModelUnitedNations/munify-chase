import { eq } from 'drizzle-orm';
import * as Y from 'yjs';
import { yDocToJson } from '@deutschemodelunitednations/munify-resolution-editor/yjs';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { joinTables, type DelegatorTables } from './joinTables';
import { mirrorConference } from './mirror';
import { addConference, fakeDelegator, workingPaper } from './testing/fakeDelegator';

/** Working papers against a real schema: what arrives, who may work on it, and what follows. */
vi.mock('#api/db/db', async () => (await import('./testing/pgliteDb')).pgliteDb());
vi.mock('#api/rumble', async () => (await import('./testing/pgliteDb')).rumbleStub());
vi.mock('#api/yjs/server', () => ({
	// the live document, without the server around it
	applyServerMutation: async (paperId: string, change: (doc: Y.Doc) => void) => {
		const doc = await storedDoc(paperId);
		change(doc);
		await db
			.update(schema.paperYjsDoc)
			.set({ state: Buffer.from(Y.encodeStateAsUpdate(doc)) })
			.where(eq(schema.paperYjsDoc.paperId, paperId));
	}
}));

const { db, schema } = await import('#api/db/db');
const { reconcileConference } = await import('./reconcile');
const { syncWorkingPapers } = await import('./workingPaperSync');

async function storedDoc(paperId: string) {
	const row = await db.query.paperYjsDoc.findFirst({ where: { paperId } });
	const doc = new Y.Doc();
	if (row) Y.applyUpdate(doc, new Uint8Array(row.state));
	return doc;
}

const text = (committeeName: string) => ({ committeeName, preamble: [], operative: [] });

let delegator: ReturnType<typeof fakeDelegator>;

/** One pass of the worker: the mirror, then the papers. */
async function sync() {
	const { tables } = delegator;
	const { source, papers } = joinTables({
		conference: tables.conferences[0] as never,
		tables: {
			committees: tables.committees,
			agendaItems: tables.committeeAgendaItems,
			roles: tables.conferenceRoles,
			teamMembers: tables.teamMembers,
			delegations: tables.delegations,
			delegationMembers: tables.delegationMembers,
			singleParticipants: tables.singleParticipants,
			supervisors: tables.conferenceSupervisors,
			participants: tables.conferenceParticipants,
			users: tables.users,
			papers: tables.papers
		} as unknown as DelegatorTables
	});
	await reconcileConference(mirrorConference(source));
	return syncWorkingPapers({ remote: delegator.client({}), conferenceId: 'mun', papers });
}

const draft = async () => {
	const rows = await db.query.resolutionPaper.findMany({
		with: { sponsors: true, editors: true }
	});
	expect(rows).toHaveLength(1);
	return rows[0]!;
};
const textOf = async (paperId: string) =>
	(yDocToJson(await storedDoc(paperId)) as { committeeName: string }).committeeName;

beforeEach(async () => {
	await db.delete(schema.conference);
	await db.delete(schema.user);
	delegator = fakeDelegator();
	addConference(delegator);
	delegator.tables.papers.push(workingPaper({ content: text('First') }));
});

describe('syncWorkingPapers', () => {
	it('brings a paper as a draft its delegation can open and submit', async () => {
		await sync();
		const paper = await draft();
		expect(paper).toMatchObject({ status: 'WORKING_PAPER', delegatorVersion: 1, detachedAt: null });
		expect(paper.sponsors).toMatchObject([{ committeeMemberId: 'mun-peru_mun-ga' }]);
		expect(paper.editors).toMatchObject([{ conferenceUserId: 'mun-member' }]);
	});

	it('changes nothing the second time', async () => {
		await sync();
		const before = await draft();
		await sync();
		expect(await draft()).toEqual(before);
	});

	it('follows a newer version', async () => {
		await sync();
		delegator.tables.papers = [workingPaper({ version: 2, content: text('Second') })];
		await sync();
		const paper = await draft();
		expect(paper.delegatorVersion).toBe(2);
		expect(await textOf(paper.id)).toBe('Second');
	});

	it('leaves a draft alone once CHASE changed it, also when the paper goes', async () => {
		await sync();
		await db.update(schema.resolutionPaper).set({ detachedAt: new Date() });
		delegator.tables.papers = [workingPaper({ version: 2, content: text('Second') })];
		await sync();
		expect(await textOf((await draft()).id)).toBe('First');
		delegator.tables.papers = [];
		await sync();
		await draft();
	});

	it('goes with its paper', async () => {
		await sync();
		delegator.tables.papers = [];
		await sync();
		expect(await db.$count(schema.resolutionPaper)).toBe(0);
	});

	it('moves with its paper to another agenda item', async () => {
		await sync();
		delegator.tables.committeeAgendaItems.push({
			id: 'mun-water',
			title: 'Water',
			committeeId: 'mun-ga',
			committee: { conferenceId: 'mun' }
		});
		delegator.tables.papers[0]!.agendaItemId = 'mun-water';
		await sync();
		expect(await draft()).toMatchObject({ agendaItemId: 'mun-water' });
	});

	it('does not come back after somebody deleted it here', async () => {
		await sync();
		const { delegatorPaperId } = await draft();
		await db.delete(schema.resolutionPaper);
		await db
			.insert(schema.dismissedDelegatorPaper)
			.values({ delegatorPaperId: delegatorPaperId!, conferenceId: 'mun' });
		await sync();
		expect(await db.$count(schema.resolutionPaper)).toBe(0);
	});

	it('names what it leaves behind, and brings the rest', async () => {
		delegator.tables.papers.push(workingPaper({ id: 'unreadable', content: { nothing: true } }), {
			...workingPaper({ id: 'homeless' }),
			agendaItemId: null as never
		});
		expect(await sync()).toEqual([
			{ paperId: 'homeless', reason: 'noAgendaItem' },
			{ paperId: 'unreadable', reason: 'unreadable' }
		]);
		await draft();
	});
});
