import { beforeEach, describe, expect, it, vi } from 'vitest';

/** What the GraphQL API grants a delegate and a chair, against the real schema and handlers. */
vi.mock('#api/db/db', async () =>
	(await import('#api/services/link/testing/pgliteDb')).pgliteDbForRumble()
);
// neither `dev` nor `building`: registering the handlers would write the generated client
vi.mock('$app/env', () => ({ browser: false, building: false, dev: false }));
vi.mock('$app/env/private', () => ({
	ADMIN_DOMAIN_WHITELIST: '',
	ADMIN_EMAIL_WHITELIST: '',
	AI_PROVIDERS: undefined,
	GITHUB_TOKEN: undefined,
	LINK_REMOTE_RESOURCE: undefined,
	LINK_REMOTE_URL: undefined,
	LINK_RESOURCE: undefined,
	OIDC_M2M_CLIENT_ID: undefined,
	OIDC_M2M_CLIENT_SECRET: undefined,
	OIDC_ROLE_CLAIM: 'roles',
	OTEL_ENDPOINT_URL: undefined,
	OTEL_SERVICE_NAME: 'test',
	OTEL_SERVICE_VERSION: undefined,
	REDIS_URL: undefined,
	SIGNED_CODE_SECRET: undefined
}));
vi.mock('$app/env/public', () => ({ PUBLIC_OIDC_AUTHORITY: 'https://idp.example' }));
// discovers the identity provider on import
vi.mock('#api/services/OIDC', () => ({ OIDC: {} }));

const { db, schema } = await import('#api/db/db');
await import('./register');
const { r } = await import('#api/rumble');

const jsonPost = (query: string) =>
	new Request('http://localhost/api/graphql', {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({ query })
	});

/** Runs a document as one of the people below, signed in by their user id; `null` is nobody. */
async function run(person: string | null, query: string, request = jsonPost) {
	const oidc = person ? { user: { sub: person, email: `${person}@example.org` } } : undefined;
	const response = await r.handle(request(query), { locals: { oidc } } as never);
	return (await response.json()) as {
		data?: Record<string, unknown> | null;
		errors?: { message: string }[];
	};
}

beforeEach(async () => {
	await db.delete(schema.conference);
	await db.delete(schema.user);
	await db.insert(schema.conference).values([
		{ id: 'mun', title: 'MUN', endDate: new Date('2027-01-10') },
		{ id: 'other', title: 'Other', endDate: new Date('2027-01-10') }
	]);
	await db.insert(schema.committee).values([
		{ id: 'ga', conferenceId: 'mun', name: 'General Assembly', abbreviation: 'GA' },
		{ id: 'sc', conferenceId: 'mun', name: 'Security Council', abbreviation: 'SC' }
	]);
	await db.insert(schema.representation).values([
		{ id: 'deu', conferenceId: 'mun', type: 'DELEGATION', alpha3Code: 'deu' },
		{ id: 'fra', conferenceId: 'mun', type: 'DELEGATION', alpha3Code: 'fra' }
	]);
	await db.insert(schema.committeeMember).values([
		{ id: 'ga-deu', committeeId: 'ga', representationId: 'deu' },
		{ id: 'ga-fra', committeeId: 'ga', representationId: 'fra' },
		{ id: 'sc-fra', committeeId: 'sc', representationId: 'fra' }
	]);
	const people = [
		{ id: 'anna', conferenceUserType: 'DELEGATE', committeeMemberId: 'ga-deu' },
		{ id: 'claire', conferenceUserType: 'DELEGATE', committeeMemberId: 'ga-fra' },
		{ id: 'chair', conferenceUserType: 'TEAM' },
		{ id: 'outsider', conferenceUserType: 'TEAM', conferenceId: 'other' }
	] as const;
	const emailOf = (id: string) => `${id}@example.org`;
	await db.insert(schema.user).values(
		people.map(({ id }) => ({
			id,
			email: emailOf(id),
			givenName: id,
			familyName: 'Doe',
			preferredUsername: id
		}))
	);
	await db
		.insert(schema.conferenceUser)
		.values(
			people.map((person) => ({ conferenceId: 'mun', userEmail: emailOf(person.id), ...person }))
		);
});

describe('setVoteForMember', () => {
	beforeEach(async () => {
		await db.insert(schema.votingSession).values({
			id: 'vote',
			committeeId: 'ga',
			mode: 'ROLL_CALL',
			majority: 'SIMPLE',
			majorityAmount: 2,
			withAbstentions: true
		});
		await db.update(schema.committee).set({ activeVotingSessionId: 'vote' });
	});

	const vote = (person: string, seat: string) =>
		run(
			person,
			`mutation { setVoteForMember(sessionId: "vote", committeeMemberId: "${seat}", vote: PRO) { committeeMemberId vote } }`
		);

	it('records a vote called by the chair', async () => {
		expect(await vote('chair', 'ga-fra')).toEqual({
			data: { setVoteForMember: { committeeMemberId: 'ga-fra', vote: 'PRO' } }
		});
	});

	it.each([
		['a delegate for another delegation', 'anna', 'ga-fra'],
		['a delegate for their own', 'anna', 'ga-deu'],
		['the team of another conference', 'outsider', 'ga-fra'],
		['the chair for a seat of another committee', 'chair', 'sc-fra']
	])('refuses %s', async (_case, person, seat) => {
		expect((await vote(person, seat)).errors).toMatchObject([
			{ extensions: { code: 'NOT_FOUND' } }
		]);
		expect(await db.query.votingVote.findMany()).toEqual([]);
	});
});

describe('the author of a comment', () => {
	beforeEach(async () => {
		await db.insert(schema.agendaItem).values({ id: 'item', committeeId: 'ga', title: 'Peace' });
		await db.insert(schema.resolutionPaper).values({
			id: 'paper',
			committeeId: 'ga',
			agendaItemId: 'item',
			creatorCommitteeMemberId: 'ga-deu'
		});
		await db.insert(schema.resolutionComment).values(
			['anna', 'claire'].map((author) => ({
				id: `by-${author}`,
				paperId: 'paper',
				authorConferenceUserId: author,
				content: 'Agreed',
				visibility: 'PUBLIC' as const
			}))
		);
	});

	const emails = (person: string) =>
		run(person, '{ resolutionComments(orderBy: { id: asc }) { id author { id userEmail } } }');
	const comments = (anna: string | null, claire: string | null) => ({
		data: {
			resolutionComments: [
				{ id: 'by-anna', author: { id: 'anna', userEmail: anna } },
				{ id: 'by-claire', author: { id: 'claire', userEmail: claire } }
			]
		}
	});

	it('keeps other people’s address from a delegate without failing the comments', async () => {
		expect(await emails('anna')).toEqual(comments('anna@example.org', null));
	});

	it('shows the team every address', async () => {
		expect(await emails('chair')).toEqual(comments('anna@example.org', 'claire@example.org'));
	});
});

describe('how a request reaches the API', () => {
	const rename = 'mutation { updateCommittee(id: "ga", stateOfDebate: "changed") { id } }';
	const stateOfDebate = async () =>
		(await db.query.committee.findFirst({ where: { id: 'ga' } }))?.stateOfDebate;

	// the session cookie is SameSite=Lax: a link on another site sends it along with a GET
	it('runs no mutation sent as a GET', async () => {
		const asGet = (query: string) =>
			new Request(`http://localhost/api/graphql?query=${encodeURIComponent(query)}`);
		expect((await run('chair', rename, asGet)).errors).toHaveLength(1);
		expect(await stateOfDebate()).toBeNull();
	});

	// a form on another site posts these without a preflight
	it.each(['text/plain', 'application/x-www-form-urlencoded', 'multipart/form-data'])(
		'runs no mutation posted as %s',
		async (contentType) => {
			const asForm = (query: string) =>
				new Request('http://localhost/api/graphql', {
					method: 'POST',
					headers: { 'content-type': contentType },
					body: JSON.stringify({ query })
				});
			expect((await run('chair', rename, asForm)).errors).toHaveLength(1);
			expect(await stateOfDebate()).toBeNull();
		}
	);

	it('tells nobody its schema', async () => {
		expect((await run('anna', '{ __schema { queryType { name } } }')).data).toBeNull();
	});

	it.each(['conferences', 'committees', 'users', 'conferenceUsers', 'resolutionPapers'])(
		'shows %s to nobody without a session',
		async (table) => {
			const { data, errors } = await run(null, `{ ${table} { id } }`);
			expect(data).toBeNull();
			expect(errors).toMatchObject([{ message: 'Must be logged in' }]);
		}
	);
});

describe('a working paper', () => {
	beforeEach(async () => {
		await db.insert(schema.agendaItem).values({ id: 'item', committeeId: 'ga', title: 'Peace' });
		await db.insert(schema.resolutionPaper).values({
			id: 'paper',
			committeeId: 'ga',
			agendaItemId: 'item',
			creatorCommitteeMemberId: 'ga-deu'
		});
		await db.insert(schema.paperEditor).values({ paperId: 'paper', conferenceUserId: 'anna' });
	});

	const papers = (person: string) => run(person, '{ resolutionPapers { id } }');
	const share = (person: string) =>
		run(person, 'mutation { createPaperShareCode(paperId: "paper", permission: EDIT) { code } }');

	it('is read by its editors and the team, not by other delegations', async () => {
		expect(await papers('anna')).toEqual({ data: { resolutionPapers: [{ id: 'paper' }] } });
		expect(await papers('chair')).toEqual({ data: { resolutionPapers: [{ id: 'paper' }] } });
		expect(await papers('claire')).toEqual({ data: { resolutionPapers: [] } });
		expect(await papers('outsider')).toEqual({ data: { resolutionPapers: [] } });
	});

	it.each(['anna', 'chair'])('gets a share code from %s', async (person) => {
		expect((await share(person)).data).toMatchObject({
			createPaperShareCode: { code: expect.stringMatching(/^[A-Z2-9]{6}$/) }
		});
	});

	it.each([
		['another delegation', 'claire'],
		['the team of another conference', 'outsider']
	])('gets no share code from %s', async (_case, person) => {
		expect((await share(person)).errors).toMatchObject([{ extensions: { code: 'NOT_FOUND' } }]);
		expect(await db.query.paperShareCode.findMany()).toEqual([]);
	});

	it('takes in whoever redeems its code, within the conference', async () => {
		await db
			.insert(schema.paperShareCode)
			.values({ paperId: 'paper', code: 'ABCDEF', permission: 'EDIT' });
		const redeem = (person: string) =>
			run(person, 'mutation { redeemPaperShareCode(code: "ABCDEF") }');
		const editors = async () =>
			(await db.query.paperEditor.findMany()).map((editor) => editor.conferenceUserId).sort();

		expect((await redeem('outsider')).errors).toMatchObject([
			{ extensions: { code: 'NOT_FOUND' } }
		]);
		expect(await editors()).toEqual(['anna']);
		expect(await redeem('claire')).toEqual({ data: { redeemPaperShareCode: true } });
		expect(await editors()).toEqual(['anna', 'claire']);
	});
});

describe('updateCommittee', () => {
	beforeEach(async () => {
		await db.insert(schema.agendaItem).values([
			{ id: 'item', committeeId: 'ga', title: 'Peace' },
			{ id: 'sc-item', committeeId: 'sc', title: 'Security' }
		]);
	});

	const activate = (person: string, item = 'item') =>
		run(person, `mutation { updateCommittee(id: "ga", activeAgendaItemId: "${item}") { id } }`);
	const state = async () => ({
		active: (await db.query.committee.findFirst({ where: { id: 'ga' } }))?.activeAgendaItemId,
		topicChanges: (await db.query.committeeTopicChangedTimestamp.findMany()).length
	});

	it('lets the chair move on to an agenda item, and records when', async () => {
		expect(await activate('chair')).toEqual({ data: { updateCommittee: { id: 'ga' } } });
		expect(await state()).toEqual({ active: 'item', topicChanges: 1 });
	});

	it.each([
		['a delegate', 'anna'],
		['the team of another conference', 'outsider']
	])('changes and records nothing for %s', async (_case, person) => {
		await activate(person);
		expect(await state()).toEqual({ active: null, topicChanges: 0 });
	});

	it('refuses the agenda item of another committee', async () => {
		expect((await activate('chair', 'sc-item')).errors).toMatchObject([
			{ extensions: { code: 'NOT_FOUND' } }
		]);
		expect(await state()).toEqual({ active: null, topicChanges: 0 });
	});
});

describe('a voting session', () => {
	beforeEach(async () => {
		await db.insert(schema.votingSession).values({
			id: 'vote',
			committeeId: 'ga',
			mode: 'ROLL_CALL',
			majority: 'SIMPLE',
			majorityAmount: 2,
			withAbstentions: true
		});
		await db.update(schema.committee).set({ activeVotingSessionId: 'vote' });
	});

	const votesPro = async () =>
		(await db.query.votingSession.findFirst({ where: { id: 'vote' } }))?.votesPro;

	it.each([
		['a delegate', 'anna'],
		['the team of another conference', 'outsider']
	])('keeps its count from %s', async (_case, person) => {
		await run(person, 'mutation { updateVotingSession(id: "vote", votesPro: 99) { id } }');
		await run(person, 'mutation { completeVotingSession(id: "vote", outcome: ADOPTED) }');
		expect(await votesPro()).toBe(0);
		expect(await db.query.committee.findFirst({ where: { id: 'ga' } })).toMatchObject({
			activeVotingSessionId: 'vote'
		});
	});

	it('takes the count of the chair', async () => {
		await run('chair', 'mutation { updateVotingSession(id: "vote", votesPro: 3) { id } }');
		expect(await votesPro()).toBe(3);
	});
});
