import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import { nanoid } from '#lib/helpers/nanoid';
import { db, schema } from '#api/db/db';
import { applyServerMutation, readPaperJson } from '#api/yjs/server';
import { replaceResolution } from '@deutschemodelunitednations/munify-resolution-editor/yjs';
import type { Resolution } from '@deutschemodelunitednations/munify-resolution-editor/schema';
import { GET } from '../../routes/api/graphql/+server';

// Asks the provider for its configuration when it loads; the test makes its sessions itself
vi.mock('#api/services/OIDC', () => ({ OIDC: { core: {} } }));
// As in production: in development, loading the handlers writes the generated client
vi.mock('$app/env', () => ({ browser: false, building: false, dev: false }));

const ids = { conference: nanoid(), committee: nanoid(), member: nanoid(), paper: nanoid() };
const chair = {
	sub: `chair-${nanoid()}`,
	email: `chair-${ids.conference}@example.org`.toLowerCase()
};

async function request(source: string) {
	const enveloped = GET.getEnveloped({
		locals: { oidc: { user: chair, tokens: {} } },
		request: new Request('http://localhost/api/graphql')
	} as unknown as Parameters<typeof GET.getEnveloped>[0]);
	return {
		enveloped,
		args: {
			schema: enveloped.schema,
			document: enveloped.parse(source),
			contextValue: await enveloped.contextFactory()
		}
	};
}

async function graphql(source: string) {
	const { enveloped, args } = await request(source);
	const result = await enveloped.execute(args);
	expect(result.errors).toBeUndefined();
}

async function propose(values: Partial<typeof schema.amendment.$inferInsert>) {
	const id = nanoid();
	await db.insert(schema.amendment).values({
		id,
		paperId: ids.paper,
		proposerCommitteeMemberId: ids.member,
		type: 'ADD',
		status: 'SUBMITTED',
		...values
	});
	return id;
}

const onProjector = (activeAmendmentId: string) =>
	db
		.update(schema.committee)
		.set({ activeAmendmentId })
		.where(eq(schema.committee.id, ids.committee));
const projector = () =>
	db.query.committee
		.findFirst({ where: { id: ids.committee } })
		.then((committee) => committee!.activeAmendmentId);
const clauses = async () => (JSON.parse(await readPaperJson(ids.paper)) as Resolution).operative;

beforeAll(async () => {
	await db.insert(schema.user).values({
		id: chair.sub,
		email: chair.email,
		familyName: 'Chair',
		givenName: 'Test',
		preferredUsername: 'chair'
	});
	await db.insert(schema.conference).values({ id: ids.conference, title: 'Amendment test' });
	await db.insert(schema.committee).values({
		id: ids.committee,
		conferenceId: ids.conference,
		name: 'General Assembly',
		abbreviation: 'GA'
	});
	await db.insert(schema.conferenceUser).values({
		conferenceId: ids.conference,
		userEmail: chair.email,
		conferenceUserType: 'TEAM'
	});
	const agendaItemId = nanoid();
	await db
		.insert(schema.agendaItem)
		.values({ id: agendaItemId, committeeId: ids.committee, title: 'Topic' });
	const representationId = nanoid();
	await db.insert(schema.representation).values({
		id: representationId,
		conferenceId: ids.conference,
		name: 'Member',
		type: 'DELEGATION'
	});
	await db
		.insert(schema.committeeMember)
		.values({ id: ids.member, committeeId: ids.committee, representationId, present: true });
	await db.insert(schema.resolutionPaper).values({
		id: ids.paper,
		committeeId: ids.committee,
		agendaItemId,
		creatorCommitteeMemberId: ids.member,
		status: 'AMENDMENT_PHASE'
	});
	await applyServerMutation(ids.paper, (doc) =>
		replaceResolution(doc, {
			committeeName: 'GA',
			preamble: [],
			operative: [{ id: 'a', blocks: [{ type: 'text', id: 'a-t', content: 'First' }] }]
		})
	);
});

afterAll(async () => {
	await db
		.update(schema.committee)
		.set({ activeAmendmentId: null })
		.where(eq(schema.committee.id, ids.committee));
	await db.delete(schema.resolutionPaper).where(eq(schema.resolutionPaper.id, ids.paper));
	await db.delete(schema.committee).where(eq(schema.committee.id, ids.committee));
	await db.delete(schema.conference).where(eq(schema.conference.id, ids.conference));
	await db.delete(schema.user).where(eq(schema.user.id, chair.sub));
});

describe('deciding an amendment', () => {
	test('accepting it twice changes the text once', async () => {
		const id = await propose({ newContent: 'Requests more', targetPosition: 0 });
		const accept = () => graphql(`mutation { acceptAmendment(id: "${id}") { id } }`);
		await Promise.all([accept(), accept()]);
		await accept();
		expect(await clauses()).toHaveLength(2);
	});

	test.each([
		['accepting', (id: string) => `acceptAmendment(id: "${id}") { id }`],
		['rejecting', (id: string) => `rejectAmendment(id: "${id}") { id }`],
		['withdrawing', (id: string) => `deleteAmendment(id: "${id}")`]
	])('%s takes it off the projector', async (_, decide) => {
		const id = await propose({ newContent: 'Requests more', targetPosition: 0 });
		await onProjector(id);
		expect(await projector()).toBe(id);
		await graphql(`mutation { ${decide(id)} }`);
		expect(await projector()).toBeNull();
	});
});

test('a rewritten amendment reaches everybody showing it', async () => {
	const change = { type: 'ALTER_TEXT', targetClauseId: 'a' } as const;
	const trigger = await propose({ ...change, newContent: 'One', status: 'ACCEPTED' });
	const subject = await propose({ ...change, newContent: 'Two' });
	const item = nanoid();
	await db.insert(schema.amendmentReviewItem).values({
		id: item,
		paperId: ids.paper,
		triggerAmendmentId: trigger,
		subjectAmendmentId: subject,
		phase: 'REWRITE'
	});

	const { enveloped, args } = await request(
		`subscription { amendment(id: "${subject}") { id newContent } }`
	);
	const live = (await enveloped.subscribe(args)) as AsyncGenerator<{
		data: { amendment: { newContent: string } };
	}>;
	const seen: string[] = [];
	void (async () => {
		for await (const { data } of live) seen.push(data.amendment.newContent);
	})();
	await vi.waitFor(() => expect(seen).toEqual(['Two']));

	await graphql(
		`mutation { updateAmendmentReviewItem(reviewItemId: "${item}", phase: RESOLVED, verdictRewrite: "Three") }`
	);
	await vi.waitFor(() => expect(seen).toEqual(['Two', 'Three']));
	void live.return(undefined);
});
