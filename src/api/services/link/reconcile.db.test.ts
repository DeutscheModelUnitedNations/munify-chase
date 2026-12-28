import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Mirror } from './mirror';

/**
 * The sync against a real schema: an in-process Postgres (PGlite) with every migration applied, as
 * what is tested here are the database's own constraints.
 */
vi.mock('#api/db/db', async () => {
	const { PGlite } = await import('@electric-sql/pglite');
	const { drizzle } = await import('drizzle-orm/pglite');
	const { readdir, readFile } = await import('node:fs/promises');
	const schema = await import('#api/db/schema');
	const { relations } = await import('#api/db/relations');
	const client = new PGlite();
	// not drizzle's migrator: it sends a file as one prepared statement, which takes no second one
	for (const name of (await readdir('drizzle')).sort()) {
		await client.exec(await readFile(`drizzle/${name}/migration.sql`, 'utf8'));
	}
	return { db: drizzle({ client, relations }), schema };
});

// the real one needs the whole server's environment
vi.mock('#api/rumble', () => ({
	pubsub: () => ({ created() {}, updated() {}, removed() {} })
}));

const { db, schema } = await import('#api/db/db');
const { reconcileConference, releaseConferencesExcept } = await import('./reconcile');

const conferenceId = 'conference';
const peru = {
	id: 'delegator-peru',
	type: 'DELEGATION' as const,
	alpha2Code: 'pe',
	alpha3Code: 'per',
	regionalGroup: null,
	name: null,
	icon: null
};
const assembly = { id: 'delegator-assembly', name: 'General Assembly', abbreviation: 'GA' };
const council = { id: 'delegator-council', name: 'Security Council', abbreviation: 'SC' };

function mirror(rows: Partial<Mirror> = {}): Mirror {
	return {
		conference: {
			id: conferenceId,
			title: 'MUN',
			location: null,
			startDate: new Date('2027-03-01'),
			endDate: new Date('2027-03-04')
		},
		committees: [],
		agendaItems: [],
		representations: [],
		committeeMembers: [],
		conferenceMembers: [],
		conferenceUsers: [],
		accounts: [],
		...rows
	};
}

const committeeIds = async () =>
	(await db.query.committee.findMany({ orderBy: { id: 'asc' } })).map((row) => row.id);

/** The constraint a sync fails on; undefined when it goes through. */
const violatedConstraint = (rows: Partial<Mirror>) =>
	reconcileConference(mirror(rows)).then(
		() => undefined,
		(error) => error.cause?.constraint ?? error
	);

beforeEach(async () => {
	await db.delete(schema.conference);
	await reconcileConference(mirror());
});

describe('additions made in CHASE to a synced conference', () => {
	it('stay next to the rows DELEGATOR sends', async () => {
		await db.insert(schema.committee).values({
			id: 'local',
			conferenceId,
			name: 'Crisis Committee',
			abbreviation: 'CC'
		});

		await reconcileConference(mirror({ committees: [assembly], representations: [peru] }));

		expect(await committeeIds()).toEqual([assembly.id, 'local']);
		expect(await db.query.representation.findMany()).toMatchObject([
			{ id: peru.id, managedByDelegator: true }
		]);
	});

	it('keep a person whose seat DELEGATOR removes, without the seat', async () => {
		const seat = { id: 'delegator-seat', committeeId: assembly.id, representationId: peru.id };
		const actor = { id: 'delegator-member', representationId: peru.id };
		const rows = { committees: [assembly], representations: [peru] };
		await reconcileConference(
			mirror({ ...rows, committeeMembers: [seat], conferenceMembers: [actor] })
		);
		await db.insert(schema.conferenceUser).values([
			{
				id: 'guest-delegate',
				conferenceId,
				conferenceUserType: 'DELEGATE',
				userEmail: 'delegate@example.org',
				committeeMemberId: seat.id
			},
			{
				id: 'guest-nsa',
				conferenceId,
				conferenceUserType: 'NON_STATE_ACTOR',
				userEmail: 'nsa@example.org',
				conferenceMemberId: actor.id
			}
		]);

		await reconcileConference(mirror(rows));

		expect(await db.query.conferenceUser.findMany({ orderBy: { id: 'asc' } })).toMatchObject([
			{ id: 'guest-delegate', committeeMemberId: null },
			{ id: 'guest-nsa', conferenceMemberId: null }
		]);
	});

	/**
	 * Known gap, not the wanted behaviour: DELEGATOR's row and the one added here collide, and the
	 * whole sync of the conference is rolled back, so the Security Council sent along is missing too.
	 * It stays that way until someone removes the addition. Whoever closes the gap turns these around.
	 */
	describe('known gap: block the whole sync', () => {
		it('when DELEGATOR adds the same country later', async () => {
			await db.insert(schema.representation).values({ ...peru, id: 'local', conferenceId });

			expect(await violatedConstraint({ committees: [council], representations: [peru] })).toBe(
				'representation_conference_id_alpha2_code_alpha3_code_unique'
			);
			expect(await committeeIds()).toEqual([]);

			await db.delete(schema.representation);
			await reconcileConference(mirror({ committees: [council], representations: [peru] }));
			expect(await committeeIds()).toEqual([council.id]);
		});

		it.each([
			{ same: 'name', abbreviation: 'other', name: assembly.name },
			{ same: 'abbreviation', abbreviation: assembly.abbreviation, name: 'Other' }
		])('when DELEGATOR adds a committee with the same $same later', async (local) => {
			const { name, abbreviation, same } = local;
			await db.insert(schema.committee).values({ id: 'local', conferenceId, name, abbreviation });

			expect(await violatedConstraint({ committees: [council, assembly] })).toBe(
				`committee_conference_id_${same}_unique`
			);
			expect(await committeeIds()).toEqual(['local']);
		});

		it('when DELEGATOR removes a country that holds a seat added here', async () => {
			await reconcileConference(mirror({ representations: [peru] }));
			await db.insert(schema.committee).values({ ...assembly, id: 'local', conferenceId });
			await db
				.insert(schema.committeeMember)
				.values({ committeeId: 'local', representationId: peru.id });

			expect(await violatedConstraint({ committees: [council] })).toBe(
				'committee_member_representation_id_representation_id_fk'
			);
			expect(await committeeIds()).toEqual(['local']);
		});
	});
});

describe('releaseConferencesExcept', () => {
	const managedCommittees = () =>
		db.query.committee.findMany({ where: { managedByDelegator: true } });

	it('hands over conferences DELEGATOR no longer offers, and no other', async () => {
		await reconcileConference(mirror({ committees: [assembly] }));

		await releaseConferencesExcept(new Set([conferenceId]));
		expect(await managedCommittees()).toHaveLength(1);

		await releaseConferencesExcept(new Set());
		expect(await managedCommittees()).toEqual([]);
		expect(await db.query.conference.findMany()).toMatchObject([{ managedByDelegator: false }]);
	});

	it("unlocks rows left marked in a conference that is CHASE's own already", async () => {
		await reconcileConference(mirror({ committees: [assembly] }));
		await db.update(schema.conference).set({ managedByDelegator: false });

		await releaseConferencesExcept(new Set());

		expect(await managedCommittees()).toEqual([]);
	});
});
