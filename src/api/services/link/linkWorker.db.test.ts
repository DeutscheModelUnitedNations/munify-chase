import { EventEmitter } from 'node:events';
import { eq } from 'drizzle-orm';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { addConference, fakeDelegator, workingPaper } from './testing/fakeDelegator';

/**
 * The whole worker against a DELEGATOR in memory and a real schema: what it follows, and what it
 * does when either side fails.
 */
const link = vi.hoisted(() => ({
	remote: undefined as unknown,
	configured: true,
	/** The worker's connection holding the lock, as a test can break it. */
	leadership: undefined as unknown
}));

vi.mock('#api/db/db', async () => {
	const { client, db, schema } = await (await import('./testing/pgliteDb')).pgliteDb();
	Object.assign(client, {
		connect: async () => {
			const { EventEmitter } = await import('node:events');
			const connection = Object.assign(new EventEmitter(), {
				query: (text: string, values: unknown[]) => client.query(text, values),
				release: vi.fn()
			});
			link.leadership = connection;
			return connection;
		}
	});
	return { db, schema };
});
vi.mock('#api/rumble', async () => ({
	...(await import('./testing/pgliteDb')).rumbleStub(),
	instanceSignals: {
		subscribe: () => (async function* () {})(),
		publish: () => {}
	}
}));
vi.mock('#api/yjs/server', () => ({ applyServerMutation: vi.fn() }));
// only asked by the "sync now" mutation, and it reads the server's environment
vi.mock('#api/services/authHelper', () => ({ isGlobalAdmin: () => false }));
vi.mock('./linkAuth', () => ({
	linkConfig: () => (link.configured ? { remoteUrl: 'https://delegator.example' } : undefined),
	linkAccessToken: () => Promise.resolve('token')
}));
vi.mock('./delegatorRemote', () => ({
	createDelegatorClient: (options: object) =>
		(link.remote as ReturnType<typeof fakeDelegator>).client(options)
}));

const { db, schema } = await import('#api/db/db');
const { resumeLinkWorker } = await import('./linkWorker');

let delegator: ReturnType<typeof fakeDelegator>;
let worker: { stop: () => void } | undefined;

const start = async () => {
	worker = await resumeLinkWorker();
};
const state = () => db.query.instanceLink.findFirst();
const names = async () =>
	(await db.query.committee.findMany({ orderBy: { id: 'asc' } })).map((row) => row.name);
/** Lets the timers run (debounce, retries) until the condition holds. */
const until = (check: () => Promise<void> | void) =>
	vi.waitFor(check, { timeout: 5000, interval: 10 });
const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);
/** Long enough for a change to be written, had there been one to write. */
const settle = async () => {
	for (let i = 0; i < 5; i++) await pass(500);
};

beforeEach(async () => {
	vi.useFakeTimers({
		shouldAdvanceTime: true,
		advanceTimeDelta: 50,
		toFake: ['setTimeout', 'clearTimeout', 'Date']
	});
	vi.spyOn(console, 'error').mockImplementation(() => {});
	vi.spyOn(console, 'warn').mockImplementation(() => {});
	await db.delete(schema.conference);
	await db.delete(schema.user);
	await db.delete(schema.instanceLink);
	link.configured = true;
	delegator = fakeDelegator();
	link.remote = delegator;
});

afterEach(async () => {
	worker?.stop();
	worker = undefined;
	await settle();
	vi.useRealTimers();
	vi.restoreAllMocks();
});

describe('following DELEGATOR', () => {
	it('brings every open conference, and none that ended', async () => {
		addConference(delegator);
		addConference(delegator, { id: 'second' });
		addConference(delegator, { id: 'over', state: 'POST' });
		await start();
		await until(async () => expect(await names()).toHaveLength(2));
		await until(async () =>
			expect(
				await db.query.conferenceUser.findMany({ where: { conferenceId: 'mun' } })
			).toHaveLength(2)
		);
		expect(await db.query.conference.findFirst({ where: { id: 'over' } })).toBeUndefined();
		expect(await state()).toMatchObject({ lastError: null });
	});

	it('writes a change, and a conference created later', async () => {
		addConference(delegator);
		await start();
		await until(async () => expect(await names()).toEqual(['General Assembly']));

		delegator.tables.committees[0]!.name = 'Plenary';
		delegator.changed('committees');
		await until(async () => expect(await names()).toEqual(['Plenary']));

		addConference(delegator, { id: 'second' });
		delegator.changed('conferences');
		await until(async () => expect(await names()).toHaveLength(2));
	});

	it('asks for a new person their other tables name', async () => {
		addConference(delegator);
		await start();
		await until(async () => expect(await db.$count(schema.conferenceUser)).toBe(2));
		delegator.tables.users.push({
			id: 'new',
			email: 'new@example.org',
			givenName: 'New',
			familyName: 'X'
		});
		delegator.tables.teamMembers.push({
			id: 'new-team',
			conferenceId: 'mun',
			role: 'MEMBER',
			userId: 'new'
		});
		delegator.changed('teamMembers');
		await until(async () => expect(await db.$count(schema.conferenceUser)).toBe(3));
	});

	it('leaves out somebody it may not read, says so, and still writes the rest', async () => {
		addConference(delegator);
		delegator.tables.users = delegator.tables.users.filter((user) => user.id !== 'mun-delegate');
		await start();
		await until(async () => expect((await state())?.lastError).toContain('left out: 1 users'));
		expect(await db.$count(schema.conferenceUser)).toBe(1);
	});

	it('writes under constant changes too', async () => {
		addConference(delegator);
		await start();
		await until(async () => expect(await names()).toEqual(['General Assembly']));
		delegator.tables.committees[0]!.name = 'Plenary';
		const changing = setInterval(() => delegator.changed('committees'), 200);
		try {
			await vi.waitFor(async () => expect(await names()).toEqual(['Plenary']), {
				timeout: 15_000,
				interval: 10
			});
		} finally {
			clearInterval(changing);
		}
	});

	it('hands a conference over when it ends, and takes it back when it opens again', async () => {
		addConference(delegator);
		await start();
		const managed = async () =>
			(await db.query.committee.findFirst({ where: { id: 'mun-ga' } }))?.managedByDelegator;
		await until(async () => expect(await managed()).toBe(true));

		delegator.tables.conferences[0]!.state = 'POST';
		delegator.changed('conferences');
		await until(async () => expect(await managed()).toBe(false));
		expect(delegator.listening('committees')).toBe(0);

		delegator.tables.conferences[0]!.state = 'ACTIVE';
		delegator.changed('conferences');
		await until(async () => expect(await managed()).toBe(true));
	});
});

describe('when DELEGATOR fails', () => {
	it('starts as soon as it answers, without a change there', async () => {
		addConference(delegator);
		delegator.fail(new Error('away'));
		await start();
		await until(async () => expect(await state()).toMatchObject({ lastError: 'away' }));
		delegator.fail(undefined);
		await pass(5000);
		await until(async () => expect(await names()).toEqual(['General Assembly']));
		await until(async () => expect(await state()).toMatchObject({ lastError: null }));
	});

	it('catches up on what it missed once reconnected', async () => {
		addConference(delegator);
		await start();
		await until(async () => expect(await names()).toEqual(['General Assembly']));
		delegator.tables.committees[0]!.name = 'Plenary';
		delegator.reconnect();
		await until(async () => expect(await names()).toEqual(['Plenary']));
	});

	it('deletes nothing when the link lost its role there and every list is empty', async () => {
		addConference(delegator);
		await start();
		await until(async () => expect(await db.$count(schema.conferenceUser)).toBe(2));

		delegator.allow(false);
		delegator.reconnect();
		await until(async () =>
			expect((await state())?.lastError).toContain('DELEGATOR shows no conferences any more')
		);
		await settle();
		expect(await names()).toEqual(['General Assembly']);
		expect(await db.query.conference.findFirst()).toMatchObject({ managedByDelegator: true });

		delegator.allow(true);
		delegator.tables.committees[0]!.name = 'Plenary';
		delegator.reconnect();
		await until(async () => expect(await names()).toEqual(['Plenary']));
	});

	it('keeps a deleted conference whose tables are empty before the list tells', async () => {
		addConference(delegator);
		addConference(delegator, { id: 'second' });
		await start();
		await until(async () => expect(await names()).toHaveLength(2));

		const { tables } = delegator;
		tables.conferences.splice(0, 1);
		tables.committees.splice(0, 1);
		tables.committeeAgendaItems.splice(0, 1);
		delegator.changed('committees', 'committeeAgendaItems');

		await until(async () =>
			expect(await db.query.conference.findFirst({ where: { id: 'mun' } })).toMatchObject({
				managedByDelegator: false
			})
		);
		expect(await names()).toHaveLength(2);
	});
});

describe('when CHASE fails', () => {
	it('tries a conference again until its collision is resolved here', async () => {
		addConference(delegator);
		await db.insert(schema.conference).values({ id: 'mun', title: 'Prepared' });
		await db
			.insert(schema.committee)
			.values({ id: 'local', conferenceId: 'mun', name: 'Own', abbreviation: 'GA' });
		addConference(delegator, { id: 'second' });
		await start();
		await until(async () => expect(await names()).toEqual(['Own', 'General Assembly']));
		// the other conference being fine does not hide it
		await until(async () =>
			expect((await state())?.lastError).toMatch(/Conference mun: Two committees have the abb/)
		);

		await db.delete(schema.committee).where(eq(schema.committee.id, 'local'));
		await pass(20_000);
		await until(async () => expect(await names()).toHaveLength(2));
		await until(async () => expect(await state()).toMatchObject({ lastError: null }));
	});

	it('starts again when the connection holding the lock breaks', async () => {
		addConference(delegator);
		await start();
		await until(async () => expect(await names()).toEqual(['General Assembly']));
		(link.leadership as EventEmitter).emit('error', new Error('terminated'));
		expect(delegator.listening('committees')).toBe(0);
		delegator.tables.committees[0]!.name = 'Plenary';
		await pass(11_000);
		await until(async () => expect(await names()).toEqual(['Plenary']));
	});
});

describe('the link itself', () => {
	it('ends with the configuration, and leaves everything as CHASE has it', async () => {
		addConference(delegator);
		await start();
		await until(async () => expect(await db.$count(schema.conferenceUser)).toBe(2));
		worker?.stop();
		await settle();

		link.configured = false;
		await start();
		expect(await db.query.conference.findFirst()).toMatchObject({ managedByDelegator: false });
		expect(await db.$count(schema.committee, eq(schema.committee.managedByDelegator, true))).toBe(
			0
		);
		expect(delegator.listening('conferences')).toBe(0);
	});

	it('stops following and writing when stopped', async () => {
		addConference(delegator);
		await start();
		await until(async () => expect(await names()).toEqual(['General Assembly']));
		delegator.tables.committees[0]!.name = 'Plenary';
		delegator.changed('committees');
		worker?.stop();
		await settle();
		expect(await names()).toEqual(['General Assembly']);
		expect(delegator.listening('conferences')).toBe(0);
	});

	it('writes nothing when stopped while DELEGATOR is asked before a write', async () => {
		addConference(delegator);
		await start();
		await until(async () => expect(await names()).toEqual(['General Assembly']));
		const letGo = delegator.hold();
		delegator.tables.committees[0]!.name = 'Plenary';
		delegator.changed('committees');
		await pass(1000);
		worker?.stop();
		letGo();
		await settle();
		expect(await names()).toEqual(['General Assembly']);
	});
});

describe('working papers', () => {
	const drafts = () => db.query.resolutionPaper.findMany();

	it('arrive with their conference, and go with their paper', async () => {
		addConference(delegator);
		delegator.tables.papers.push(workingPaper());
		await start();
		await until(async () =>
			expect(await drafts()).toMatchObject([
				{
					delegatorPaperId: 'paper',
					committeeId: 'mun-ga',
					creatorCommitteeMemberId: 'mun-peru_mun-ga'
				}
			])
		);
		delegator.tables.papers.length = 0;
		delegator.changed('papers');
		await until(async () => expect(await drafts()).toEqual([]));
	});
});
