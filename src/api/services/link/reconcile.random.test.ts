import { eq } from 'drizzle-orm';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mirrorConference, type MirrorSource } from './mirror';
import { CONFERENCE_ID as conferenceId, delegatorSource, person } from './testing/delegatorSource';
import { rumbleStub } from './testing/pgliteDb';

/**
 * Random changes on both sides, a sync after each round: whatever the order, CHASE must end up
 * with exactly what DELEGATOR has, plus what was added here.
 */
vi.mock('#api/db/db', async () => (await import('./testing/pgliteDb')).pgliteDb());
vi.mock('#api/rumble', () => rumbleStub());

const { db, schema } = await import('#api/db/db');
const { reconcileConference, releaseConferencesExcept } = await import('./reconcile');

/** A small seeded generator (mulberry32), so a failing run can be repeated. */
function random(seed: number) {
	let state = seed;
	const next = () => {
		state = (state + 0x6d2b79f5) | 0;
		let t = Math.imul(state ^ (state >>> 15), 1 | state);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
	return {
		chance: (p: number) => next() < p,
		pick: <T>(values: readonly T[]) => values[Math.floor(next() * values.length)]!,
		some: <T>(values: readonly T[], p: number) => values.filter(() => next() < p)
	};
}
type Random = ReturnType<typeof random>;

const NAMES = ['General Assembly', 'Security Council', 'Crisis', 'Press'];
const COUNTRIES = ['PE', 'TD', 'DE', 'FR'];
const PEOPLE = ['ada', 'ben', 'cleo', 'dan', 'eve'];

/** A random DELEGATOR conference. Ids come from few, so rows go, come back and swap their values. */
function randomSource(r: Random): MirrorSource {
	const shuffled = <T>(values: readonly T[]) =>
		values
			.map((value) => ({ value, at: r.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]) }))
			.sort((a, b) => a.at - b.at)
			.map(({ value }) => value);
	const names = shuffled(NAMES);
	const nations = r
		.some(['r1', 'r2', 'r3', 'r4'], 0.7)
		.map((id, i, all) => ({ id, nation: shuffled(COUNTRIES).slice(0, all.length)[i]! }));
	const used = new Set<string>();
	const roles = nations
		.filter(({ nation }) => !used.has(nation) && used.add(nation))
		.map(({ id, nation }) => ({ id, kind: 'NATION' as const, nation: { alpha2Code: nation } }));
	const kept = r.some(['c1', 'c2', 'c3'], 0.7);
	const items = r.some(['i1', 'i2', 'i3', 'i4'], 0.7);
	const committees = (kept.length > 0 ? kept : ['c1']).map((id, i, all) => ({
		id,
		name: names[i]!,
		abbreviation: names[i]!.slice(0, 3),
		agendaItems: items
			.filter((_, at) => at % all.length === i)
			.map((item) => ({ id: item, title: r.pick(['Water', 'Peace']) })),
		roles: r.some(roles, 0.7).map((role) => ({ id: role.id }))
	}));
	const people = shuffled(PEOPLE);
	const [lead, teacher, first, second] = people;
	const nsaRoles = r.chance(0.7)
		? [{ id: 'n1', kind: 'NON_STATE_ACTOR' as const, name: r.pick(['Red Cross', 'WWF']) }]
		: [];
	const allRoles = [...roles, ...nsaRoles];
	return delegatorSource({
		committees,
		roles: allRoles,
		teamMembers: [{ id: 'lead', role: 'PROJECT_MANAGEMENT', user: person(lead!) }],
		supervisors: r.chance(0.6) ? [{ id: 'teacher', user: person(teacher!) }] : [],
		delegationMembers: [first!, second!]
			.filter(() => allRoles.length > 0 && r.chance(0.8))
			.map((name, i) => ({
				id: `member-${i}`,
				assignedCommittee: { id: r.pick(committees).id },
				delegation: { id: `delegation-${i}`, assignedRole: { id: r.pick(allRoles).id } },
				user: person(name)
			}))
	});
}

/** Something an admin adds in CHASE, if it is not there already. */
async function addLocally({ r, id }: { r: Random; id: string }) {
	const name = r.pick(NAMES);
	const committees = await db.query.committee.findMany({ where: { conferenceId } });
	const representations = await db.query.representation.findMany({ where: { conferenceId } });
	const seats = await db.query.committeeMember.findMany();
	const local = { id, conferenceId };
	const add = r.pick([
		() => db.insert(schema.committee).values({ ...local, name, abbreviation: name.slice(0, 3) }),
		() => {
			const [alpha2Code, alpha3Code] = r.pick([
				['pe', 'per'],
				['td', 'tcd']
			]);
			return db
				.insert(schema.representation)
				.values({ ...local, type: 'DELEGATION', alpha2Code, alpha3Code });
		},
		() =>
			db.insert(schema.committeeMember).values({
				id,
				committeeId: r.pick(committees).id,
				representationId: r.pick(representations).id
			}),
		() =>
			db.insert(schema.conferenceUser).values({
				...local,
				conferenceUserType: 'DELEGATE',
				userEmail: `${r.pick(PEOPLE)}@example.org`,
				committeeMemberId: seats.length > 0 ? r.pick(seats).id : null
			})
	]);
	// what is there already is refused, as it is by the resolvers
	await Promise.resolve()
		.then(add)
		.catch(() => undefined);
}

const byId = <T extends { id: string }>(rows: readonly T[]) =>
	[...rows].sort((a, b) => (a.id < b.id ? -1 : 1));

/** What CHASE holds of the conference as DELEGATOR's, in the shape of a mirror. */
async function managedRows() {
	const where = { managedByDelegator: true } as const;
	const orderBy = { id: 'asc' } as const;
	return {
		committees: await db.query.committee.findMany({
			where,
			orderBy,
			columns: { id: true, name: true, abbreviation: true }
		}),
		agendaItems: await db.query.agendaItem.findMany({
			where,
			orderBy,
			columns: { id: true, committeeId: true, title: true }
		}),
		representations: await db.query.representation.findMany({
			where,
			orderBy,
			columns: {
				id: true,
				type: true,
				alpha2Code: true,
				alpha3Code: true,
				regionalGroup: true,
				name: true,
				icon: true
			}
		}),
		committeeMembers: await db.query.committeeMember.findMany({
			where,
			orderBy,
			columns: { id: true, committeeId: true, representationId: true }
		}),
		conferenceMembers: await db.query.conferenceMember.findMany({
			where,
			orderBy,
			columns: { id: true, representationId: true }
		}),
		conferenceUsers: await db.query.conferenceUser.findMany({
			where,
			orderBy,
			columns: {
				id: true,
				conferenceUserType: true,
				userEmail: true,
				name: true,
				conferenceMemberId: true,
				committeeMemberId: true,
				cardNumber: true
			}
		})
	};
}

beforeEach(async () => {
	await db.delete(schema.conference);
	await db.delete(schema.user);
});

describe('random changes on both sides', () => {
	it.each(Array.from({ length: 12 }, (_, i) => i + 1))('run %i', async (seed) => {
		const r = random(seed);
		for (let round = 0; round < 12; round++) {
			const mirror = mirrorConference(randomSource(r));
			await reconcileConference(mirror).catch(async (error) => {
				// the one thing left to a person: a committee renamed to the name of one added here
				expect(String(error)).toMatch(/Two committees (are called|have the abbreviation)/);
				await db.delete(schema.committee).where(eq(schema.committee.managedByDelegator, false));
				await reconcileConference(mirror);
			});

			const { conference, accounts, ...expected } = mirror;
			expect(conference.id).toBe(conferenceId);
			const rows = await managedRows();
			for (const table of Object.keys(expected) as (keyof typeof expected)[]) {
				expect(rows[table], `${table} in round ${round}`).toEqual(
					byId<{ id: string }>(expected[table])
				);
			}
			const lists = await db.$count(schema.speakersList);
			expect(lists).toBe(2 * (await db.$count(schema.agendaItem)));
			for (const account of accounts) {
				expect(await db.query.user.findFirst({ where: { id: account.id } })).toMatchObject({
					email: account.email
				});
			}
			// nobody holds two seats of one country in a committee
			const seats = await db.query.committeeMember.findMany();
			const places = seats.map((seat) => `${seat.committeeId}/${seat.representationId}`);
			expect(new Set(places).size, `seats in round ${round}`).toBe(places.length);

			expect(await reconcileConference(mirror), `again in round ${round}`).toMatchObject({
				changed: false
			});
			for (let i = 0; i < 3; i++) {
				if (r.chance(0.5)) await addLocally({ r, id: `local-${round}-${i}` });
			}
			if (r.chance(0.1)) await releaseConferencesExcept(new Set());
		}
	});
});
