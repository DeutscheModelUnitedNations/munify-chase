import { eq } from 'drizzle-orm';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mirrorConference, type MirrorSource } from './mirror';
import { CONFERENCE_ID as conferenceId, delegatorSource, person } from './testing/delegatorSource';
import { rumbleStub } from './testing/pgliteDb';

/**
 * An NSA of DELEGATOR turned into an observer state in CHASE stays one through every sync, and its
 * people keep their rows, so their presence stays.
 */
vi.mock('#api/db/db', async () => (await import('./testing/pgliteDb')).pgliteDb());
vi.mock('#api/rumble', () => rumbleStub());

const { db, schema } = await import('#api/db/db');
const { reconcileConference } = await import('./reconcile');

const base = delegatorSource();
const holySee = {
	id: 'holysee',
	kind: 'NON_STATE_ACTOR' as const,
	name: 'Holy See',
	icon: 'church'
};
const nation = { id: 'nation', kind: 'NATION' as const, nation: { alpha2Code: 'VA' } };
/** The nation sits in the General Assembly. */
const nationSeated = base.committees.map((committee) =>
	committee.id === 'ga'
		? { ...committee, roles: [...committee.roles, { id: nation.id }] }
		: committee
);

const member = (name: string) => ({
	id: name,
	assignedCommittee: null,
	delegation: { id: 'delegation-holysee', assignedRole: { id: holySee.id } },
	participant: { nsaCardNumber: 1 },
	user: person(name)
});

/** DELEGATOR's conference with the Holy See as an NSA, and the people it has there. */
const sync = (people = ['anna', 'ben'], overrides: Partial<MirrorSource> = {}) =>
	reconcileConference(
		mirrorConference(
			delegatorSource({
				roles: [...base.roles, holySee],
				delegationMembers: [...base.delegationMembers, ...people.map(member)],
				...overrides
			})
		)
	);

const userOf = (id: string) => db.query.conferenceUser.findFirst({ where: { id } });
const seatOf = (id: string) => db.query.observerSeat.findFirst({ where: { id } });
const representation = (id: string) => db.query.representation.findFirst({ where: { id } });

beforeEach(async () => {
	await db.delete(schema.conference);
	await db.delete(schema.user);
	await sync();
	// a chair scanned Anna in before the conversion
	await db.insert(schema.presenceEvent).values({
		id: 'scan',
		conferenceUserId: 'anna',
		committeeId: 'ga',
		present: true,
		type: 'NSA_SCAN'
	});
	await db
		.insert(schema.observerConversion)
		.values({ id: 'holysee', conferenceId, alpha2Code: 'va', alpha3Code: 'vat' });
	await db.insert(schema.observerSeat).values([
		{ id: 'anna', conversionId: 'holysee', committeeId: 'ga' },
		{ id: 'ben', conversionId: 'holysee', committeeId: 'sc' }
	]);
});

describe('an observer state made of a DELEGATOR NSA', () => {
	it('is written as the conversion says, without losing the people or their presence', async () => {
		expect((await userOf('anna'))?.conferenceUserType).toBe('NON_STATE_ACTOR');

		await sync();

		expect(await representation('holysee')).toMatchObject({
			type: 'OBSERVER',
			alpha3Code: 'vat',
			name: null
		});
		expect(
			await db.query.conferenceMember.findMany({ where: { representationId: 'holysee' } })
		).toEqual([]);
		expect(await userOf('anna')).toMatchObject({
			conferenceUserType: 'DELEGATE',
			conferenceMemberId: null,
			committeeMemberId: 'holysee_ga'
		});
		expect((await userOf('ben'))?.committeeMemberId).toBe('holysee_sc');
		// the same row, so what hangs on it stayed, and so did the picked committee
		expect(await db.$count(schema.presenceEvent)).toBe(1);
		expect((await seatOf('anna'))?.committeeId).toBe('ga');
	});

	it('changes nothing on the next sync', async () => {
		await sync();
		expect(await sync()).toEqual({ changed: false, skippedConversions: [] });
	});

	it('keeps someone DELEGATOR adds later as a spectator until a committee is picked', async () => {
		await sync(['anna', 'ben', 'carl']);
		expect(await userOf('carl')).toMatchObject({
			conferenceUserType: 'SPECTATOR',
			conferenceMemberId: null,
			committeeMemberId: null
		});
		expect(await seatOf('carl')).toMatchObject({ conversionId: 'holysee', committeeId: null });

		await db
			.update(schema.observerSeat)
			.set({ committeeId: 'ga' })
			.where(eq(schema.observerSeat.id, 'carl'));
		await sync(['anna', 'ben', 'carl']);
		expect((await userOf('carl'))?.committeeMemberId).toBe('holysee_ga');
	});

	it('lets go of someone DELEGATOR takes away, with their seat', async () => {
		await sync();
		await sync(['ben']);
		expect(await userOf('anna')).toBeUndefined();
		expect(await seatOf('anna')).toBeUndefined();
	});

	it('is an NSA again while DELEGATOR seats its country as a nation', async () => {
		await sync();
		// the nation comes first: it takes the codes the observer state still holds
		const { skippedConversions } = await sync(undefined, {
			roles: [nation, ...base.roles, holySee],
			committees: nationSeated
		});
		expect(skippedConversions).toEqual([{ id: 'holysee', reason: 'countryTaken' }]);
		expect(await representation('nation')).toMatchObject({ type: 'DELEGATION', alpha3Code: 'vat' });
		expect(await representation('holysee')).toMatchObject({ type: 'NSA', alpha3Code: null });

		// the conversion is kept and applies again once the nation is gone
		await sync();
		expect(await representation('nation')).toBeUndefined();
		expect(await representation('holysee')).toMatchObject({ type: 'OBSERVER', alpha3Code: 'vat' });
		expect((await userOf('anna'))?.committeeMemberId).toBe('holysee_ga');
	});

	it('becomes the nation DELEGATOR replaces the NSA with', async () => {
		await sync();
		await sync([], { roles: [...base.roles, nation], committees: nationSeated });
		expect(await representation('nation')).toMatchObject({ type: 'DELEGATION', alpha3Code: 'vat' });
		expect(await representation('holysee')).toBeUndefined();
		expect(await db.$count(schema.observerConversion)).toBe(0);
		expect(await db.$count(schema.observerSeat)).toBe(0);
	});

	it('is the NSA again when the conversion goes, the people with their presence', async () => {
		await sync();
		await db.delete(schema.observerConversion);

		await sync();

		expect(await representation('holysee')).toMatchObject({
			type: 'NSA',
			name: 'Holy See',
			alpha3Code: null
		});
		expect(await userOf('anna')).toMatchObject({
			conferenceUserType: 'NON_STATE_ACTOR',
			conferenceMemberId: 'delegation-holysee',
			committeeMemberId: null
		});
		expect(
			await db.query.committeeMember.findMany({ where: { representationId: 'holysee' } })
		).toEqual([]);
		expect(await db.$count(schema.presenceEvent)).toBe(1);
	});
});
