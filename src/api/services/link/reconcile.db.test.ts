import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq, inArray } from 'drizzle-orm';
import * as schema from '#api/db/schema';
import { relations } from '#api/db/relations';
import { mirrorConference, type MirrorSource } from './mirror';

/**
 * The reconcile against a real, migrated database (`TEST_DATABASE_URL`, CI's e2e job sets it): an
 * NSA of DELEGATOR turned into an observer state in CHASE stays one through every sync, and its
 * people keep their rows, so their presence stays. Skipped without a database.
 */
const url = process.env.TEST_DATABASE_URL;

// the app's database module reads SvelteKit's env; the subscriptions are not under test
vi.mock('#api/db/db', async () => {
	const { drizzle } = await import('drizzle-orm/node-postgres');
	const schema = await import('#api/db/schema');
	const { relations } = await import('#api/db/relations');
	return {
		db: drizzle(process.env.TEST_DATABASE_URL ?? 'postgres://invalid', { relations, jit: true }),
		schema
	};
});
vi.mock('#api/rumble', () => ({
	pubsub: () => ({ created: () => {}, removed: () => {}, updated: () => {} })
}));

const { reconcileConference } = await import('./reconcile');

const db = drizzle(url ?? 'postgres://invalid', { relations });

const run = Date.now().toString(36);
const id = (name: string) => `e2e-${run}-${name}`;
const CONFERENCE = id('conf');
const VATICAN = id('role-vatican');
const GA = id('ga');
const HRC = id('hrc');

const person = (name: string) => ({
	id: id(`user-${name}`),
	email: `${run}-${name}@example.org`,
	givenName: name,
	familyName: 'Doe'
});

const nsaMember = (name: string) => ({
	id: id(`dm-${name}`),
	assignedCommittee: null,
	delegation: { id: id('del-vatican'), assignedRole: { id: VATICAN } },
	participant: { nsaCardNumber: 1 },
	user: person(name)
});

/** What DELEGATOR has: the Holy See as an NSA with its people, and Germany in the GA. */
function source(members = [nsaMember('anna'), nsaMember('ben')]): MirrorSource {
	return sourceWith({ members });
}

/** The same, optionally with the Holy See seated in the GA as a nation as well, listed first. */
function sourceWith({
	members = [nsaMember('anna'), nsaMember('ben')],
	holySeeNation = false
}: {
	members?: ReturnType<typeof nsaMember>[];
	holySeeNation?: boolean;
}): MirrorSource {
	const nation = {
		id: id('role-holy-see-nation'),
		kind: 'NATION' as const,
		nation: { alpha2Code: 'va' }
	};
	return {
		conference: {
			id: CONFERENCE,
			title: 'Observer link test',
			startConference: new Date('2027-03-01'),
			endConference: new Date('2027-03-04')
		},
		committees: [
			{
				id: GA,
				name: 'General Assembly',
				abbreviation: 'GA',
				agendaItems: [],
				roles: holySeeNation ? [{ id: nation.id }] : []
			},
			{ id: HRC, name: 'Human Rights Council', abbreviation: 'HRC', agendaItems: [], roles: [] }
		],
		roles: [
			...(holySeeNation ? [nation] : []),
			{ id: VATICAN, kind: 'NON_STATE_ACTOR', name: 'Holy See', icon: 'church' }
		],
		teamMembers: [],
		supervisors: [],
		delegationMembers: members,
		singleParticipants: []
	};
}

const sync = (members?: ReturnType<typeof nsaMember>[]) =>
	reconcileConference(mirrorConference(source(members)));

const userRow = (name: string) =>
	db.query.conferenceUser.findFirst({ where: { id: id(`dm-${name}`) } });

describe.skipIf(!url)('reconcile with an observer state made of a DELEGATOR NSA', () => {
	beforeAll(async () => {
		await sync();
	});

	afterAll(async () => {
		await db.delete(schema.conference).where(eq(schema.conference.id, CONFERENCE));
		const accounts = ['anna', 'ben', 'carl'].map((name) => id(`user-${name}`));
		await db.delete(schema.user).where(inArray(schema.user.id, accounts));
		await db.$client.end();
	});

	it('mirrors the NSA as DELEGATOR has it first', async () => {
		const rep = await db.query.representation.findFirst({ where: { id: VATICAN } });
		expect(rep?.type).toBe('NSA');
		expect((await userRow('anna'))?.conferenceUserType).toBe('NON_STATE_ACTOR');
	});

	it('applies the conversion CHASE keeps, without losing the people or their presence', async () => {
		// a chair scanned Anna in before the conversion
		await db.insert(schema.presenceEvent).values({
			id: id('presence-anna'),
			conferenceUserId: id('dm-anna'),
			committeeId: GA,
			present: true,
			type: 'NSA_SCAN'
		});
		await db
			.insert(schema.observerConversion)
			.values({ id: VATICAN, conferenceId: CONFERENCE, alpha2Code: 'va', alpha3Code: 'vat' });
		await db.insert(schema.observerSeat).values([
			{ id: id('dm-anna'), conversionId: VATICAN, committeeId: GA },
			{ id: id('dm-ben'), conversionId: VATICAN, committeeId: HRC }
		]);

		await sync();

		const rep = await db.query.representation.findFirst({ where: { id: VATICAN } });
		expect(rep).toMatchObject({ type: 'OBSERVER', alpha3Code: 'vat', name: null });
		expect(
			await db.query.conferenceMember.findMany({ where: { representationId: VATICAN } })
		).toEqual([]);
		expect(await userRow('anna')).toMatchObject({
			conferenceUserType: 'DELEGATE',
			conferenceMemberId: null,
			committeeMemberId: `${VATICAN}_${GA}`
		});
		expect((await userRow('ben'))?.committeeMemberId).toBe(`${VATICAN}_${HRC}`);
		// the same row, so what hangs on it stayed
		expect(
			await db.query.presenceEvent.findFirst({ where: { id: id('presence-anna') } })
		).toBeDefined();
		// the committees picked stay too
		expect(
			(await db.query.observerSeat.findFirst({ where: { id: id('dm-anna') } }))?.committeeId
		).toBe(GA);
	});

	it('changes nothing on the next sync', async () => {
		expect((await sync()).changed).toBe(false);
	});

	it('keeps someone DELEGATOR adds later as a spectator until a committee is picked', async () => {
		await sync([nsaMember('anna'), nsaMember('ben'), nsaMember('carl')]);
		expect(await userRow('carl')).toMatchObject({
			conferenceUserType: 'SPECTATOR',
			conferenceMemberId: null,
			committeeMemberId: null
		});
		expect(await db.query.observerSeat.findFirst({ where: { id: id('dm-carl') } })).toMatchObject({
			conversionId: VATICAN,
			committeeId: null
		});

		await db
			.update(schema.observerSeat)
			.set({ committeeId: GA })
			.where(eq(schema.observerSeat.id, id('dm-carl')));
		await sync([nsaMember('anna'), nsaMember('ben'), nsaMember('carl')]);
		expect((await userRow('carl'))?.committeeMemberId).toBe(`${VATICAN}_${GA}`);
	});

	it('lets go of someone DELEGATOR takes away, with their seat', async () => {
		await sync();
		expect(await userRow('carl')).toBeUndefined();
		expect(await db.query.observerSeat.findFirst({ where: { id: id('dm-carl') } })).toBeUndefined();
	});

	it('leaves the NSA as it is while DELEGATOR seats its country as a nation', async () => {
		// the nation row comes first: it takes the codes the observer state still holds
		const { skippedConversions } = await reconcileConference(
			mirrorConference(sourceWith({ holySeeNation: true }))
		);
		expect(skippedConversions).toEqual([{ id: VATICAN, reason: 'countryTaken' }]);
		expect(
			await db.query.representation.findFirst({ where: { id: id('role-holy-see-nation') } })
		).toMatchObject({ type: 'DELEGATION', alpha2Code: 'va', alpha3Code: 'vat' });
		expect(await db.query.representation.findFirst({ where: { id: VATICAN } })).toMatchObject({
			type: 'NSA',
			alpha2Code: null,
			alpha3Code: null
		});
		// the conversion is kept and applies again once the nation is gone
		await sync();
		expect(await db.query.representation.findFirst({ where: { id: VATICAN } })).toMatchObject({
			type: 'OBSERVER',
			alpha3Code: 'vat'
		});
	});

	it('brings the NSA back when the conversion goes, the people with their presence', async () => {
		await db.delete(schema.observerConversion).where(eq(schema.observerConversion.id, VATICAN));

		await sync();

		const rep = await db.query.representation.findFirst({ where: { id: VATICAN } });
		expect(rep).toMatchObject({ type: 'NSA', name: 'Holy See', alpha3Code: null });
		expect(await userRow('anna')).toMatchObject({
			conferenceUserType: 'NON_STATE_ACTOR',
			conferenceMemberId: id('del-vatican'),
			committeeMemberId: null
		});
		expect(
			await db.query.committeeMember.findMany({ where: { representationId: VATICAN } })
		).toEqual([]);
		expect(
			await db.query.presenceEvent.findFirst({ where: { id: id('presence-anna') } })
		).toBeDefined();
	});
});
