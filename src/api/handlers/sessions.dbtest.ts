import { eq } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import { nanoid } from '#lib/helpers/nanoid';
import { db, schema } from '#api/db/db';
import { r } from '#api/rumble';
import '#api/handlers/register';
import { context } from '#api/context';

// Asks the provider for its configuration when it loads; the test makes its sessions itself
vi.mock('#api/services/OIDC', () => ({ OIDC: { core: {} } }));
// As in production: in development, loading the handlers writes the generated client
vi.mock('$app/env', () => ({ browser: false, building: false, dev: false }));

const ids = { conference: nanoid(), committee: nanoid() };
const chair = {
	sub: `chair-${nanoid()}`,
	email: `chair-${ids.conference}@example.org`.toLowerCase()
};

/** The context of a request by them, as the OIDC handle leaves it */
const callerContext = () =>
	context({
		locals: { oidc: { user: chair, tokens: {} } },
		request: new Request('http://localhost/api/graphql')
	} as unknown as Parameters<typeof context>[0]);

async function graphql(source: string) {
	const { errors } = await r.execute({ query: source }, callerContext());
	expect(errors).toBeUndefined();
}

const startVote = (id: string) =>
	graphql(
		`mutation { startVotingSession(id: "${id}", committeeId: "${ids.committee}", mode: ROLL_CALL, majority: SIMPLE, majorityAmount: 0, withAbstentions: false) { id } }`
	);
const completeVote = (id: string, outcome: 'ADOPTED' | null) =>
	graphql(`mutation { completeVotingSession(id: "${id}", outcome: ${outcome}) }`);
const vote = (id: string) =>
	db.query.votingSession.findFirst({ where: { id } }).then((row) => row!);
const committee = () =>
	db.query.committee.findFirst({ where: { id: ids.committee } }).then((row) => row!);

beforeAll(async () => {
	await db.insert(schema.user).values({
		id: chair.sub,
		email: chair.email,
		familyName: 'Chair',
		givenName: 'Test',
		preferredUsername: 'chair'
	});
	await db.insert(schema.conference).values({ id: ids.conference, title: 'Session test' });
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
});

afterAll(async () => {
	await db
		.update(schema.committee)
		.set({ activeVotingSessionId: null, activeRollCallSessionId: null })
		.where(eq(schema.committee.id, ids.committee));
	await db.delete(schema.committee).where(eq(schema.committee.id, ids.committee));
	await db.delete(schema.conference).where(eq(schema.conference.id, ids.conference));
	await db.delete(schema.user).where(eq(schema.user.id, chair.sub));
});

describe('a second chair with the same dialog open', () => {
	const first = nanoid();
	const second = nanoid();

	test('does not change the result of a completed vote', async () => {
		await startVote(first);
		await completeVote(first, 'ADOPTED');
		await completeVote(first, null);
		await graphql(`mutation { updateVotingSession(id: "${first}", votesPro: 99) { id } }`);
		expect(await vote(first)).toMatchObject({ outcome: 'ADOPTED', votesPro: 0 });
	});

	test('does not end the next vote by closing the one before', async () => {
		await startVote(second);
		await completeVote(first, null);
		expect((await committee()).activeVotingSessionId).toBe(second);
	});

	test('does not end the next roll call by closing the one before', async () => {
		const [before, running] = [nanoid(), nanoid()];
		const start = (id: string) =>
			graphql(
				`mutation { startRollCallSession(id: "${id}", committeeId: "${ids.committee}") { id } }`
			);
		await start(before);
		await graphql(`mutation { completeRollCallSession(id: "${before}") }`);
		await start(running);
		await graphql(`mutation { completeRollCallSession(id: "${before}") }`);
		expect((await committee()).activeRollCallSessionId).toBe(running);
	});
});
