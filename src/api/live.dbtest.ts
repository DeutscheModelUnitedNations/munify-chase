import { createServer, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { eq, inArray } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import { HocuspocusProvider } from '@hocuspocus/provider';
import { WebSocket } from 'ws';
import * as Y from 'yjs';
import { nanoid } from '#lib/helpers/nanoid';
import { db, schema } from '#api/db/db';
import { GET } from '../routes/api/graphql/+server';
import './websocket';

const admin = vi.hoisted(() => ({ sub: '', email: '' }));

// Asks the provider for its configuration when it loads. Here it accepts everybody, and hands out
// refreshed tokens as the library does when the old ones ran out.
vi.mock('#api/services/OIDC', () => ({
	OIDC: {
		core: { introspect: () => Promise.resolve({ active: true }) },
		handle: ({ event, resolve }: { event: unknown; resolve: (e: unknown) => unknown }) => {
			const options = { path: '/', httpOnly: true, sameSite: 'lax' as const, maxAge: 60 };
			const { cookies, locals } = event as unknown as {
				cookies: {
					set: (name: string, value: string, options: object) => void;
					delete: (name: string, options: object) => void;
				};
				locals: Record<string, unknown>;
			};
			cookies.set('refresh_token', 'new token', options);
			cookies.delete('id_token', { path: '/' });
			locals.oidc = { user: admin, tokens: {} };
			return resolve(event);
		}
	}
}));
// As in production: in development, loading the handlers writes the generated client
vi.mock('$app/env', () => ({ browser: false, building: false, dev: false }));

const ids = {
	conference: nanoid(),
	past: nanoid(),
	committee: nanoid(),
	representation: nanoid()
};

async function enveloped() {
	const yoga = GET.getEnveloped({
		locals: { oidc: { user: admin, tokens: {} } },
		request: new Request('http://localhost/api/graphql')
	} as unknown as Parameters<typeof GET.getEnveloped>[0]);
	const contextValue = await yoga.contextFactory();
	return { yoga, contextValue };
}

async function graphql(source: string) {
	const { yoga, contextValue } = await enveloped();
	const result = await yoga.execute({
		schema: yoga.schema,
		document: yoga.parse(source),
		contextValue
	});
	expect(result.errors).toBeUndefined();
	return JSON.parse(JSON.stringify(result.data));
}

async function live(source: string) {
	const { yoga, contextValue } = await enveloped();
	const events = await yoga.subscribe({
		schema: yoga.schema,
		document: yoga.parse(source),
		contextValue
	});
	return events as AsyncGenerator<{ data: Record<string, { id: string }[]> }>;
}

beforeAll(async () => {
	admin.sub = `admin-${nanoid()}`;
	admin.email = `${admin.sub}@example.org`.toLowerCase();
	await db.insert(schema.user).values({
		id: admin.sub,
		email: admin.email,
		familyName: 'Admin',
		givenName: 'Test',
		preferredUsername: 'admin'
	});
	const day = (offset: number) => new Date(Date.now() + offset * 86_400_000);
	await db.insert(schema.conference).values([
		{ id: ids.past, title: 'Last year', startDate: day(-400), endDate: day(-396) },
		{ id: ids.conference, title: 'Last day', startDate: day(-3), endDate: day(0) }
	]);
	await db.insert(schema.committee).values({
		id: ids.committee,
		conferenceId: ids.conference,
		name: 'General Assembly',
		abbreviation: 'GA'
	});
	await db.insert(schema.representation).values({
		id: ids.representation,
		conferenceId: ids.conference,
		name: 'France',
		type: 'DELEGATION'
	});
	for (const conferenceId of [ids.past, ids.conference]) {
		await db
			.insert(schema.conferenceUser)
			.values({ conferenceId, userEmail: admin.email, conferenceUserType: 'ADMIN' });
	}
});

afterAll(async () => {
	await db.delete(schema.committee).where(eq(schema.committee.conferenceId, ids.conference));
	await db
		.delete(schema.conference)
		.where(inArray(schema.conference.id, [ids.conference, ids.past]));
	await db.delete(schema.user).where(eq(schema.user.id, admin.sub));
});

describe('lists that are open elsewhere show', () => {
	const conference = `conferenceId: "${ids.conference}"`;
	const inConference = `conferenceId: { eq: "${ids.conference}" }`;
	const inCommittee = `committeeId: { eq: "${ids.committee}" }`;
	test.each([
		[
			'agenda items',
			'agendaItems',
			inCommittee,
			`createAgendaItem(committeeId: "${ids.committee}", title: "Topic")`
		],
		[
			'committees',
			'committees',
			inConference,
			`createCommittee(${conference}, name: "Security Council", abbreviation: "SC")`
		],
		[
			'conference members',
			'conferenceMembers',
			inConference,
			`createConferenceMember(${conference}, representationId: "${ids.representation}")`
		],
		[
			'users',
			'conferenceUsers',
			inConference,
			`createConferenceUser(${conference}, userEmail: "new@example.org", conferenceUserType: TEAM)`
		],
		[
			'committee members',
			'committeeMembers',
			inCommittee,
			`createCommitteeMember(committeeId: "${ids.committee}", representationId: "${ids.representation}")`
		],
		[
			'representations',
			'representations',
			inConference,
			`createRepresentation(${conference}, type: DELEGATION, name: "Spain")`
		],
		[
			'the seats of a new delegation',
			'committeeMembers',
			inCommittee,
			`createRepresentation(${conference}, type: DELEGATION, name: "Italy")`
		]
	])('new %s', async (_, list, where, create) => {
		const events = await live(`subscription { ${list}(where: { ${where} }) { id } }`);
		const { value: before } = await events.next();
		const next = events.next();
		await graphql(`mutation { ${create} { id } }`);
		const after = await Promise.race([
			next.then(({ value }) => value.data[list].length),
			new Promise((resolve) => setTimeout(resolve, 1000, 'no update'))
		]);
		void events.return(undefined);
		expect(after).toBe(before.data[list].length + 1);
	});
});

test('chairs may use the AI on the last day, also with an older conference', async () => {
	expect(await graphql('{ hasAiProviders }')).toEqual({ hasAiProviders: expect.any(Boolean) });
});

describe('a WebSocket', () => {
	let server: Server;
	beforeAll(async () => {
		server = createServer();
		server.on('upgrade', (globalThis as unknown as Record<string, () => void>).__wssUpgrade);
		await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
	});
	afterAll(() => server.close());

	test('hands refreshed tokens to the browser, which cannot use the old ones again', async () => {
		const { port } = server.address() as AddressInfo;
		const ws = new WebSocket(`ws://127.0.0.1:${port}/api/graphql`, 'graphql-transport-ws', {
			headers: { cookie: 'refresh_token=old; id_token=old' }
		});
		const cookies = await new Promise<string[] | undefined>((resolve, reject) => {
			ws.on('upgrade', (response) => resolve(response.headers['set-cookie']));
			ws.on('error', reject);
		});
		ws.terminate();
		expect(cookies).toEqual([
			'refresh_token=new%20token; Max-Age=60; Path=/; HttpOnly; SameSite=Lax',
			expect.stringMatching(/^id_token=; Max-Age=0; Path=\//)
		]);
	});

	test('leaves no edit of a paper behind when the server stops', async () => {
		const [agendaItemId, creatorCommitteeMemberId, paperId] = [nanoid(), nanoid(), nanoid()];
		const { committee: committeeId } = ids;
		const representationId = nanoid();
		await db.insert(schema.agendaItem).values({ id: agendaItemId, committeeId, title: 'Topic' });
		await db.insert(schema.representation).values({
			id: representationId,
			conferenceId: ids.conference,
			name: 'Chad',
			type: 'DELEGATION'
		});
		await db
			.insert(schema.committeeMember)
			.values({ id: creatorCommitteeMemberId, committeeId, representationId });
		await db
			.insert(schema.resolutionPaper)
			.values({ id: paperId, committeeId, agendaItemId, creatorCommitteeMemberId });

		const { port } = server.address() as AddressInfo;
		const document = new Y.Doc();
		const provider = new HocuspocusProvider({
			url: `ws://127.0.0.1:${port}/api/docs/${paperId}`,
			name: paperId,
			document
		});
		await new Promise<void>((resolve) => provider.on('synced', () => resolve()));
		document.getText('text').insert(0, 'The last sentence');
		await vi.waitFor(() => expect(provider.hasUnsyncedChanges).toBe(false));

		await (globalThis as unknown as Record<string, () => Promise<void>>).__wssShutdown();
		provider.destroy();

		const stored = await db.query.paperYjsDoc.findFirst({ where: { paperId } });
		const restored = new Y.Doc();
		Y.applyUpdate(restored, stored!.state);
		expect(restored.getText('text').toJSON()).toBe('The last sentence');
	});
});
