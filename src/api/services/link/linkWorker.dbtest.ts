import { eq, sql } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, test, vi } from 'vitest';
import { nanoid } from '#lib/helpers/nanoid';
import { db, schema } from '#api/db/db';

const ids = {
	conference: nanoid(),
	teamMember: nanoid(),
	teamUser: nanoid(),
	delegationMember: nanoid(),
	delegateUser: nanoid(),
	participant: nanoid(),
	delegation: nanoid(),
	role: nanoid(),
	committee: nanoid()
};

/** The stand-in for DELEGATOR: whether it takes us for the link, and what it holds */
const delegator = vi.hoisted(() => ({
	accepts: true,
	/** How often its conferences were asked for, which every (re)start of the worker does */
	starts: 0,
	reconnect: () => {},
	rows: {} as Record<string, unknown[]>
}));

vi.mock('$app/env', () => ({ browser: false, building: false, dev: false }));
vi.mock('#api/services/OIDC', () => ({ OIDC: { core: {} } }));
vi.mock('./linkAuth', () => ({
	linkConfig: () => ({ remoteUrl: 'http://delegator.test' }),
	linkAccessToken: () => Promise.resolve('token')
}));
vi.mock('./delegatorRemote', () => {
	/** Anybody reads the public conference; the people in it are only the link's to read */
	const PUBLIC = ['conferences', 'committees', 'conferenceRoles', 'signedCodeKeys'];
	const answer = (table: string) =>
		delegator.accepts || PUBLIC.includes(table) ? (delegator.rows[table] ?? []) : [];
	const query = new Proxy({}, { get: (_, table: string) => () => Promise.resolve(answer(table)) });
	const subscribe = new Proxy(
		{},
		{
			get: (_, table: string) => () => {
				if (table === 'conferences') delegator.starts++;
				return Object.assign(Promise.resolve(answer(table)), {
					subscribe: (next: (rows: unknown[]) => void) => {
						const timer = setTimeout(() => next(answer(table)), 5);
						return () => clearTimeout(timer);
					}
				});
			}
		}
	);
	return {
		createDelegatorClient: ({ onConnected }: { onConnected: () => void }) => {
			delegator.reconnect = onConnected;
			return { query, subscribe, dispose: () => undefined };
		}
	};
});

const people = async () =>
	(
		await db.query.conferenceUser.findMany({
			where: { conferenceId: ids.conference },
			orderBy: { userEmail: 'asc' }
		})
	).map((user) => user.userEmail.split('-')[0]);
const link = () => db.query.instanceLink.findFirst().then((row) => row!);

beforeAll(async () => {
	delegator.rows = {
		conferences: [
			{
				id: ids.conference,
				title: 'Link test',
				startConference: new Date(),
				endConference: new Date(),
				state: 'PREPARATION',
				assignmentReleased: true
			}
		],
		committees: [
			{ id: ids.committee, name: 'General Assembly', abbreviation: 'GA', roles: [{ id: ids.role }] }
		],
		conferenceRoles: [{ id: ids.role, kind: 'NATION', nation: { alpha2Code: 'de' } }],
		teamMembers: [{ id: ids.teamMember, role: 'PROJECT_MANAGEMENT', userId: ids.teamUser }],
		delegations: [{ id: ids.delegation, assignedRoleId: ids.role }],
		delegationMembers: [
			{
				id: ids.delegationMember,
				delegationId: ids.delegation,
				conferenceParticipantId: ids.participant,
				assignedCommitteeId: ids.committee
			}
		],
		conferenceParticipants: [{ id: ids.participant, userId: ids.delegateUser, nsaCardNumber: 1 }],
		users: [
			{
				id: ids.teamUser,
				email: `anna-${ids.teamUser}@example.org`,
				givenName: 'Anna',
				familyName: 'A'
			},
			{
				id: ids.delegateUser,
				email: `ben-${ids.delegateUser}@example.org`,
				givenName: 'Ben',
				familyName: 'B'
			}
		]
	};
	const { resumeLinkWorker } = await import('./linkWorker');
	await resumeLinkWorker();
	await vi.waitFor(async () => expect(await people()).toEqual(['anna', 'ben']), { timeout: 8000 });
}, 15_000);

afterAll(async () => {
	await db.delete(schema.committee).where(eq(schema.committee.conferenceId, ids.conference));
	await db.delete(schema.conference).where(eq(schema.conference.id, ids.conference));
	await db.delete(schema.instanceLink);
});

describe('the link worker', () => {
	test('keeps the people when DELEGATOR stops accepting its token, and goes on once it does', async () => {
		delegator.accepts = false;
		delegator.reconnect();
		// longer than the worker waits before it writes a change (DEBOUNCE_MS)
		await new Promise((done) => setTimeout(done, 1500));
		expect(await people()).toEqual(['anna', 'ben']);
		expect((await link()).lastError).toMatch(/token/);

		// somebody leaves while the token is still refused, and is gone once DELEGATOR is asked again
		delegator.rows.delegationMembers = [];
		delegator.accepts = true;
		delegator.reconnect();
		await vi.waitFor(async () => expect(await people()).toEqual(['anna']), { timeout: 4000 });
		expect((await link()).lastError).toBeNull();
	}, 15_000);

	test('starts again after its database connection broke', async () => {
		const crashes: unknown[] = [];
		const crash = (error: unknown) => crashes.push(error);
		// In production either of these ends the process
		process.prependListener('uncaughtException', crash);
		process.prependListener('unhandledRejection', crash);
		const { starts } = delegator;
		await db.execute(
			sql`select pg_terminate_backend(pid) from pg_locks where locktype = 'advisory' and granted`
		);
		// It waits 10 s before it starts again
		await vi.waitFor(() => expect(delegator.starts).toBeGreaterThan(starts), { timeout: 14_000 });
		process.off('uncaughtException', crash);
		process.off('unhandledRejection', crash);
		expect(crashes).toEqual([]);
	}, 20_000);
});
