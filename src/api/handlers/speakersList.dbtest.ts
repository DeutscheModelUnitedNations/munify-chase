import { and, eq } from 'drizzle-orm';
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';
import { nanoid } from '#lib/helpers/nanoid';
import { db, schema } from '#api/db/db';
import { r } from '#api/rumble';
import '#api/handlers/register';
import { context } from '#api/context';

// Asks the provider for its configuration when it loads; the test makes its sessions itself
vi.mock('#api/services/OIDC', () => ({ OIDC: { core: {} } }));
// As in production: in development, loading the handlers writes the generated client
vi.mock('$app/env', () => ({ browser: false, building: false, dev: false }));

const ids = { conference: nanoid(), committee: nanoid(), agendaItem: nanoid(), list: nanoid() };
const seats = [nanoid(), nanoid(), nanoid(), nanoid()];
const conferenceUserId = nanoid();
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
	const { data, errors } = await r.execute({ query: source }, callerContext());
	expect(errors).toBeUndefined();
	// eslint-disable-next-line @typescript-eslint/no-explicit-any -- each test knows what it asked for
	return data as any;
}

const list = () => db.query.speakersList.findFirst({ where: { id: ids.list } }).then((row) => row!);
const entries = () =>
	db.query.speakerOnList.findMany({
		where: { speakersListId: ids.list },
		orderBy: { position: 'asc' }
	});
const periods = () => db.query.spokenTimePeriod.findMany({ where: { speakersListId: ids.list } });
const add = (seat: string, position?: number) =>
	graphql(
		`mutation { addSpeakerOnList(speakersListId: "${ids.list}", committeeMemberId: "${seat}"${position === undefined ? '' : `, position: ${position}`}) { id } }`
	);
const remove = (id: string) =>
	graphql(`mutation { removeSpeakerOnList(speakerOnListId: "${id}") { id } }`);
const stopWithFreshTime = () =>
	graphql(
		`mutation { updateSpeakersList(id: "${ids.list}", stopTimer: true, timeLeft: 180, phase: SPEECH) { id } }`
	);
/** The first speaker has been speaking for a minute of their three */
const running = () =>
	db
		.update(schema.speakersList)
		.set({ timeLeft: 180, startTimestamp: new Date(Date.now() - 60_000) })
		.where(eq(schema.speakersList.id, ids.list));

beforeAll(async () => {
	await db.insert(schema.user).values({
		id: chair.sub,
		email: chair.email,
		familyName: 'Chair',
		givenName: 'Test',
		preferredUsername: 'chair'
	});
	await db.insert(schema.conference).values({ id: ids.conference, title: 'Speakers test' });
	await db.insert(schema.committee).values({
		id: ids.committee,
		conferenceId: ids.conference,
		name: 'General Assembly',
		abbreviation: 'GA'
	});
	await db
		.insert(schema.agendaItem)
		.values({ id: ids.agendaItem, committeeId: ids.committee, title: 'Topic' });
	await db.insert(schema.speakersList).values({
		id: ids.list,
		agendaItemId: ids.agendaItem,
		type: 'SPEAKERS_LIST',
		speakingTime: 180
	});
	await db.insert(schema.conferenceUser).values({
		id: conferenceUserId,
		conferenceId: ids.conference,
		userEmail: chair.email,
		conferenceUserType: 'TEAM'
	});
});

beforeEach(async () => {
	await db
		.delete(schema.spokenTimePeriod)
		.where(eq(schema.spokenTimePeriod.speakersListId, ids.list));
	await db
		.delete(schema.committeeMember)
		.where(eq(schema.committeeMember.committeeId, ids.committee));
	await db
		.delete(schema.representation)
		.where(eq(schema.representation.conferenceId, ids.conference));
	for (const id of seats) {
		const representationId = nanoid();
		await db.insert(schema.representation).values({
			id: representationId,
			conferenceId: ids.conference,
			name: id,
			type: 'DELEGATION'
		});
		await db
			.insert(schema.committeeMember)
			.values({ id, committeeId: ids.committee, representationId, present: true });
	}
	await db
		.update(schema.speakersList)
		.set({ timeLeft: 180, startTimestamp: null, phase: 'SPEECH' })
		.where(eq(schema.speakersList.id, ids.list));
	for (const seat of seats) await add(seat);
});

afterAll(async () => {
	await db.delete(schema.committee).where(eq(schema.committee.id, ids.committee));
	await db.delete(schema.conference).where(eq(schema.conference.id, ids.conference));
	await db.delete(schema.user).where(eq(schema.user.id, chair.sub));
});

describe('moving on to the next speaker', () => {
	// The two are sent at once, so the server sees them in any order
	test.each([
		['removed first', (id: string) => remove(id).then(stopWithFreshTime)],
		['stopped first', (id: string) => stopWithFreshTime().then(() => remove(id))],
		['both at once', (id: string) => Promise.all([remove(id), stopWithFreshTime()])]
	])('gives them the full time, and the speech to who held it: %s', async (_, next) => {
		const [speaker] = await entries();
		await running();
		await next(speaker.id);
		expect(await list()).toMatchObject({ timeLeft: 180, startTimestamp: null });
		expect((await periods()).map((period) => period.committeeMemberId)).toEqual([seats[0]]);
		expect((await entries()).map((entry) => entry.committeeMemberId)).toEqual(seats.slice(1));
	});

	test('works for the last one on the list', async () => {
		const [first, second, third, last] = await entries();
		await remove(first.id);
		await remove(second.id);
		await remove(third.id);
		await running();
		await remove(last.id);
		await stopWithFreshTime();
		expect((await periods()).map((period) => period.committeeMemberId)).toEqual([seats[3]]);
	});
});

test('clearing the list stops its timer, and the next speaker gets the full time', async () => {
	await running();
	await graphql(`mutation { clearSpeakersList(id: "${ids.list}") { id } }`);
	expect(await list()).toMatchObject({ timeLeft: 180, startTimestamp: null, phase: 'SPEECH' });
	expect((await periods()).map((period) => period.committeeMemberId)).toEqual([seats[0]]);
});

test('a timer left running on an empty list can be stopped', async () => {
	await db.delete(schema.speakerOnList).where(eq(schema.speakerOnList.speakersListId, ids.list));
	await running();
	await graphql(`mutation { updateSpeakersList(id: "${ids.list}", stopTimer: true) { id } }`);
	expect((await list()).startTimestamp).toBeNull();
});

test('the list still takes speakers after a delegation in it was deleted', async () => {
	const [first] = await entries();
	await db.delete(schema.committeeMember).where(eq(schema.committeeMember.id, seats[1]));
	await remove(first.id);
	await add(seats[0]);
	expect((await entries()).map((entry) => entry.committeeMemberId)).toEqual([
		seats[2],
		seats[3],
		seats[0]
	]);
});

test('a speaker can be put in the middle', async () => {
	await db
		.delete(schema.speakerOnList)
		.where(
			and(
				eq(schema.speakerOnList.speakersListId, ids.list),
				eq(schema.speakerOnList.committeeMemberId, seats[3])
			)
		);
	await add(seats[3], 1);
	expect((await entries()).map((entry) => entry.committeeMemberId)).toEqual([
		seats[0],
		seats[3],
		seats[1],
		seats[2]
	]);
});

test('a new agenda item starts its lists with the full time', async () => {
	const { createAgendaItem } = await graphql(
		`mutation { createAgendaItem(title: "Next", committeeId: "${ids.committee}") { speakersList { speakingTime timeLeft } } }`
	);
	expect(createAgendaItem.speakersList).toHaveLength(2);
	for (const { speakingTime, timeLeft } of createAgendaItem.speakersList) {
		expect(timeLeft).toBe(speakingTime);
	}
});

test('my statistics add up what I spoke', async () => {
	await db
		.update(schema.conferenceUser)
		.set({ committeeMemberId: seats[0] })
		.where(eq(schema.conferenceUser.id, conferenceUserId));
	const start = new Date(Date.now() - 3_600_000);
	const spoke = (seconds: number) => ({
		speakersListId: ids.list,
		committeeMemberId: seats[0],
		queuedAt: start,
		startTimestamp: start,
		endTimestamp: new Date(start.getTime() + seconds * 1000),
		phase: 'SPEECH' as const
	});
	await db.insert(schema.spokenTimePeriod).values([spoke(60), spoke(90)]);
	const { myStats } = await graphql(
		`query { myStats(conferenceId: "${ids.conference}") { speaking { totalSeconds avgSpeechSeconds longestSpeechSeconds } } }`
	);
	expect(myStats.speaking).toEqual({
		totalSeconds: 150,
		avgSpeechSeconds: 75,
		longestSpeechSeconds: 90
	});
});
