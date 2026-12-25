import { eq, inArray } from 'drizzle-orm';
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';
import { nanoid } from '#lib/helpers/nanoid';
import { db, schema } from './db/db';
import { context, type Context } from './context';
import { hocuspocus } from './yjs/server';
import { GET } from '../routes/api/graphql/+server';

// Asks the provider for its configuration when it loads; the test makes its sessions itself
vi.mock('./services/OIDC', () => ({ OIDC: { core: {} } }));
// As in production: in development, loading the handlers writes the generated client
vi.mock('$app/env', () => ({ browser: false, building: false, dev: false }));

type Event = Parameters<typeof context>[0];

const run = nanoid();
/** Everybody in the test: the chair, two delegates of one committee, and somebody elsewhere */
const people = ['chair', 'author', 'rival', 'outsider'] as const;
type Person = (typeof people)[number];
const userId = (person: Person) => `${person}-${run}`;
const email = (person: Person) => `${person}-${run}@example.org`.toLowerCase();

const ids = {
	conference: nanoid(),
	otherConference: nanoid(),
	committee: nanoid(),
	agendaItem: nanoid(),
	author: nanoid(),
	rival: nanoid(),
	draft: nanoid(),
	submitted: nanoid(),
	draftAmendment: nanoid(),
	session: nanoid()
};
const conferenceUsers = { chair: nanoid(), author: nanoid(), rival: nanoid(), outsider: nanoid() };

/** The request of a signed-in person, as the OIDC handle leaves it */
function eventOf(person: Person) {
	return {
		locals: { oidc: { user: { sub: userId(person), email: email(person) }, tokens: {} } },
		request: new Request('http://localhost/api/graphql')
	} as unknown as Event;
}

async function graphql(person: Person, source: string) {
	const {
		schema: graphqlSchema,
		contextFactory,
		parse,
		execute
	} = GET.getEnveloped(eventOf(person));
	const result = await execute({
		schema: graphqlSchema,
		document: parse(source),
		contextValue: await contextFactory()
	});
	return JSON.parse(JSON.stringify(result));
}

/** Whether a person's connection to a paper's document is accepted, and if they may write */
async function openDocument(person: Person, paperId: string) {
	const connectionConfig = { readOnly: false };
	const ctx: Context = context(eventOf(person));
	const onConnect = hocuspocus.configuration.onConnect as unknown as (
		data: unknown
	) => Promise<void>;
	try {
		await onConnect({ documentName: paperId, context: { ctx }, connectionConfig });
	} catch {
		return 'refused';
	}
	return connectionConfig.readOnly ? 'read' : 'write';
}

const committeeRow = () =>
	db.query.committee.findFirst({ where: { id: ids.committee } }).then((row) => row!);

beforeAll(async () => {
	await db.insert(schema.user).values(
		people.map((person) => ({
			id: userId(person),
			email: email(person),
			familyName: person,
			givenName: 'Test',
			preferredUsername: person
		}))
	);
	await db.insert(schema.conference).values([
		{ id: ids.conference, title: 'Access test' },
		{ id: ids.otherConference, title: 'Another conference' }
	]);
	await db.insert(schema.committee).values({
		id: ids.committee,
		conferenceId: ids.conference,
		name: 'General Assembly',
		abbreviation: 'GA'
	});
	await db
		.insert(schema.agendaItem)
		.values({ id: ids.agendaItem, committeeId: ids.committee, title: 'Topic' });
	for (const seat of ['author', 'rival'] as const) {
		const representationId = nanoid();
		await db.insert(schema.representation).values({
			id: representationId,
			conferenceId: ids.conference,
			name: seat,
			type: 'DELEGATION'
		});
		await db
			.insert(schema.committeeMember)
			.values({ id: ids[seat], committeeId: ids.committee, representationId, present: true });
	}
	const { conference: conferenceId } = ids;
	await db.insert(schema.conferenceUser).values([
		{
			id: conferenceUsers.chair,
			conferenceId,
			userEmail: email('chair'),
			conferenceUserType: 'TEAM'
		},
		...(['author', 'rival'] as const).map((seat) => ({
			id: conferenceUsers[seat],
			conferenceId,
			userEmail: email(seat),
			conferenceUserType: 'DELEGATE' as const,
			committeeMemberId: ids[seat]
		})),
		{
			id: conferenceUsers.outsider,
			conferenceId: ids.otherConference,
			userEmail: email('outsider'),
			conferenceUserType: 'DELEGATE'
		}
	]);
	const paper = {
		committeeId: ids.committee,
		agendaItemId: ids.agendaItem,
		creatorCommitteeMemberId: ids.author
	};
	await db.insert(schema.resolutionPaper).values([
		{ ...paper, id: ids.draft, status: 'WORKING_PAPER' },
		{ ...paper, id: ids.submitted, status: 'AMENDMENT_PHASE' }
	]);
	await db
		.insert(schema.paperEditor)
		.values({ paperId: ids.draft, conferenceUserId: conferenceUsers.author });
	await db
		.insert(schema.paperSponsor)
		.values({ paperId: ids.draft, committeeMemberId: ids.author });
	await db.insert(schema.amendment).values({
		id: ids.draftAmendment,
		paperId: ids.draft,
		proposerCommitteeMemberId: ids.author,
		type: 'DELETE'
	});
	await db.insert(schema.presenceEvent).values({
		conferenceUserId: conferenceUsers.author,
		committeeId: ids.committee,
		present: true,
		type: 'NSA_SCAN'
	});
});

afterAll(async () => {
	await db
		.update(schema.committee)
		.set({ activeAgendaItemId: null, activeVotingSessionId: null })
		.where(eq(schema.committee.id, ids.committee));
	// The seats before the delegations they stand for, which don't cascade
	await db.delete(schema.committee).where(eq(schema.committee.id, ids.committee));
	await db
		.delete(schema.conference)
		.where(inArray(schema.conference.id, [ids.conference, ids.otherConference]));
	await db.delete(schema.user).where(inArray(schema.user.id, people.map(userId)));
});

describe('an unfinished paper', () => {
	test.each([
		['chair', 'write'],
		['author', 'write'],
		['rival', 'refused'],
		['outsider', 'refused']
	] as const)('its document: %s → %s', async (person, access) => {
		expect(await openDocument(person, ids.draft)).toBe(access);
	});

	test('its document can be read by a sponsor', async () => {
		const id = nanoid();
		await db
			.insert(schema.paperSponsor)
			.values({ id, paperId: ids.draft, committeeMemberId: ids.rival });
		expect(await openDocument('rival', ids.draft)).toBe('read');
		await db.delete(schema.paperSponsor).where(eq(schema.paperSponsor.id, id));
	});

	test.each([
		['chair', 1],
		['author', 1],
		['rival', 0],
		['outsider', 0]
	] as const)('what hangs on it: %s sees %i', async (person, count) => {
		const where = `where: { paperId: { eq: "${ids.draft}" } }`;
		const { data } = await graphql(
			person,
			`{ amendments(${where}) { id } paperSponsors(${where}) { id } paperEditors(${where}) { id } }`
		);
		expect(data.amendments).toHaveLength(count);
		expect(data.paperSponsors).toHaveLength(count);
		expect(data.paperEditors).toHaveLength(count);
	});

	test.each([
		['chair', true],
		['author', true],
		['rival', false],
		['outsider', false]
	] as const)('%s creates a share code: %s', async (person, allowed) => {
		const id = nanoid();
		await graphql(
			person,
			`mutation { createPaperShareCode(id: "${id}", paperId: "${ids.draft}", permission: EDIT) { id } }`
		);
		const code = await db.query.paperShareCode.findFirst({ where: { id } });
		expect(!!code).toBe(allowed);
	});
});

describe('a submitted paper', () => {
	test.each([
		['chair', 'write'],
		['author', 'read'],
		['rival', 'read'],
		['outsider', 'refused']
	] as const)('its document: %s → %s', async (person, access) => {
		expect(await openDocument(person, ids.submitted)).toBe(access);
	});
});

describe('a vote', () => {
	const votesSeenBy = async (person: Person) => {
		const { data } = await graphql(
			person,
			`{ votingVotes(where: { votingSessionId: { eq: "${ids.session}" } }) { committeeMemberId } }`
		);
		return (data.votingVotes as { committeeMemberId: string }[])
			.map(({ committeeMemberId }) => (committeeMemberId === ids.author ? 'author' : 'rival'))
			.toSorted();
	};

	/** The committee's running vote, with one ballot of each delegate */
	async function vote(set: Partial<typeof schema.votingSession.$inferInsert> = {}) {
		await db.delete(schema.votingSession).where(eq(schema.votingSession.id, ids.session));
		await db.insert(schema.votingSession).values({
			id: ids.session,
			committeeId: ids.committee,
			mode: 'DEVICE_BASED',
			majority: 'SIMPLE',
			majorityAmount: 2,
			deviceVotingStartedAt: new Date(),
			deviceVotingWindowSeconds: 60,
			...set
		});
		await db.insert(schema.votingVote).values(
			(['author', 'rival'] as const).map((seat) => ({
				votingSessionId: ids.session,
				committeeMemberId: ids[seat],
				vote: 'PRO' as const
			}))
		);
		await db
			.update(schema.committee)
			.set({ activeVotingSessionId: ids.session })
			.where(eq(schema.committee.id, ids.committee));
	}

	test('on devices shows a delegate only their own ballot while it runs', async () => {
		await vote();
		expect(await votesSeenBy('author')).toEqual(['author']);
		expect(await votesSeenBy('chair')).toEqual(['author', 'rival']);
		expect(await votesSeenBy('outsider')).toEqual([]);
	});

	test.each([
		['is evaluated', { currentStage: 'EVALUATION' as const }],
		['is over', { completedAt: new Date() }],
		['is a roll call, which is called out aloud', { mode: 'ROLL_CALL' as const }]
	])('shows every ballot once it %s', async (_, set) => {
		await vote(set);
		expect(await votesSeenBy('author')).toEqual(['author', 'rival']);
	});

	test.each([
		['chair', 'CON'],
		['author', 'PRO'],
		['outsider', 'PRO']
	] as const)('recorded for a delegation by %s leaves it at %s', async (person, left) => {
		await vote({ mode: 'ROLL_CALL' });
		await graphql(
			person,
			`mutation { setVoteForMember(id: "${nanoid()}", sessionId: "${ids.session}", committeeMemberId: "${ids.rival}", vote: CON) { id } }`
		);
		const ballot = await db.query.votingVote.findFirst({
			where: { votingSessionId: ids.session, committeeMemberId: ids.rival }
		});
		expect(ballot?.vote).toBe(left);
	});
});

describe('where somebody is checked in', () => {
	test.each([
		['chair', 'author', true],
		['author', 'author', true],
		['rival', 'author', false]
	] as const)('%s asks about %s: %s', async (person, about, told) => {
		const { data } = await graphql(
			person,
			`{ conferenceUser(id: "${conferenceUsers[about]}") { isCheckedIn currentCommitteeId currentCheckedInSince } }`
		);
		expect(data.conferenceUser).toEqual({
			isCheckedIn: told,
			currentCommitteeId: told ? ids.committee : null,
			currentCheckedInSince: told ? expect.any(String) : null
		});
	});
});

describe('a committee', () => {
	beforeEach(() =>
		db
			.delete(schema.committeeTopicChangedTimestamp)
			.where(eq(schema.committeeTopicChangedTimestamp.committeeId, ids.committee))
	);

	test.each([
		['chair', 1],
		['author', 0],
		['outsider', 0]
	] as const)('switched to an agenda item by %s records %i changes', async (person, count) => {
		await graphql(
			person,
			`mutation { updateCommittee(id: "${ids.committee}", activeAgendaItemId: "${ids.agendaItem}") { id } }`
		);
		const changes = await db.query.committeeTopicChangedTimestamp.findMany({
			where: { committeeId: ids.committee }
		});
		expect(changes).toHaveLength(count);
	});

	test.each([
		['author', false],
		['chair', true]
	] as const)('presents an amendment for %s: %s', async (person, presented) => {
		const amendment = nanoid();
		await db.insert(schema.amendment).values({
			id: amendment,
			paperId: ids.submitted,
			proposerCommitteeMemberId: ids.author,
			type: 'DELETE',
			status: 'SUBMITTED'
		});
		await db
			.update(schema.committee)
			.set({ activeDraftResolutionId: ids.submitted })
			.where(eq(schema.committee.id, ids.committee));
		await graphql(
			person,
			`mutation { setActiveAmendment(committeeId: "${ids.committee}", amendmentId: "${amendment}") { id } }`
		);
		const row = await db.query.amendment.findFirst({ where: { id: amendment } });
		expect(!!row?.presentedAt).toBe(presented);
	});

	test('hands out its whiteboard without anything that runs', async () => {
		await db
			.update(schema.committee)
			.set({
				whiteboardContent:
					'<h2>Rules</h2><p onclick="x()">Be <strong>kind</strong><script>x()</script></p>' +
					'<img src="data:image/png;base64,AAAA" onerror="x()"><a href="javascript:x()">link</a>' +
					'<a href="https://example.org">ok</a><iframe src="https://example.org"></iframe>'
			})
			.where(eq(schema.committee.id, ids.committee));
		const { data } = await graphql(
			'author',
			`{ committee(id: "${ids.committee}") { whiteboardContent } }`
		);
		const html = data.committee.whiteboardContent as string;
		expect(html).not.toMatch(/x\(\)|script|iframe|onclick|onerror/);
		expect(html).toContain('<h2>Rules</h2><p>Be <strong>kind</strong></p>');
		expect(html).toContain('src="data:image/png;base64,AAAA"');
		expect(html).toContain('href="https://example.org"');
		// What the chair wrote stays as it is
		expect((await committeeRow()).whiteboardContent).toContain('<h2>Rules</h2>');
	});
});
