import { beforeEach, describe, expect, it, vi } from 'vitest';

/** What the GraphQL API grants a delegate and a chair, against the real schema and handlers. */
vi.mock('#api/db/db', async () => (await import('#api/services/link/testing/pgliteDb')).pgliteDb());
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
const { createYoga } = await import('#api/rumble');
const yoga = createYoga({
	graphqlEndpoint: '/api/graphql',
	maskedErrors: false,
	// leaves out graphql-armor, whose own graphql 16 refuses the schema's types outside production
	enableApiDocs: true
});

/** Runs a document as one of the people below, signed in by their user id. */
async function run(person: string, query: string) {
	const event = { locals: { oidc: { user: { sub: person, email: `${person}@example.org` } } } };
	const response = await yoga.fetch(
		new Request('http://localhost/api/graphql', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ query })
		}),
		event as never
	);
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
			{ message: 'Value not found but required (findFirst)' }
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
