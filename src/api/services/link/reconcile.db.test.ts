import { eq } from 'drizzle-orm';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { mirrorConference, type MirrorSource } from './mirror';
import { CONFERENCE_ID as conferenceId, delegatorSource, person } from './testing/delegatorSource';
import { rumbleStub } from './testing/pgliteDb';

const rumble = vi.hoisted(() => ({ announced: [] as string[] }));
vi.mock('#api/db/db', async () => (await import('./testing/pgliteDb')).pgliteDb());
vi.mock('#api/rumble', () => {
	const stub = rumbleStub();
	rumble.announced = stub.announced;
	return stub;
});

const { db, schema } = await import('#api/db/db');
const { reconcileConference, releaseConferencesExcept } = await import('./reconcile');

const sync = (overrides: Partial<MirrorSource> = {}) =>
	reconcileConference(mirrorConference(delegatorSource(overrides)));

/** The usual conference with one part changed. */
const base = delegatorSource();
const [assembly, council] = base.committees;
const [peru, chad, redCross] = base.roles;
const [delegate, nsa] = base.delegationMembers;

const committee = (id: string) => db.query.committee.findFirst({ where: { id } });
const userOf = (userEmail: string) => db.query.conferenceUser.findMany({ where: { userEmail } });
const idsOf = (rows: { id: string }[]) => rows.map((row) => row.id).sort();

beforeEach(async () => {
	await db.delete(schema.conference);
	await db.delete(schema.user);
	rumble.announced.length = 0;
});

describe('a first sync', () => {
	it('writes everything as DELEGATOR has it, marked as its own', async () => {
		await sync();

		expect(await db.query.conference.findFirst()).toMatchObject({
			id: conferenceId,
			title: 'MUN',
			location: 'Bonn',
			startDate: new Date('2027-03-01'),
			endDate: new Date('2027-03-04'),
			managedByDelegator: true
		});
		expect(idsOf(await db.query.committee.findMany())).toEqual(['ga', 'sc']);
		expect(idsOf(await db.query.agendaItem.findMany())).toEqual(['climate', 'peace', 'water']);
		expect(idsOf(await db.query.committeeMember.findMany())).toEqual([
			'chad_ga',
			'peru_ga',
			'peru_sc'
		]);
		expect(await db.query.representation.findFirst({ where: { id: 'peru' } })).toMatchObject({
			alpha2Code: 'pe',
			alpha3Code: 'per',
			regionalGroup: 'LATIN_AMERICA_CARIBBEAN'
		});
		const users = await db.query.conferenceUser.findMany({ orderBy: { id: 'asc' } });
		expect(users).toMatchObject([
			{ id: 'delegate', conferenceUserType: 'DELEGATE', committeeMemberId: 'peru_ga' },
			{ id: 'lead', conferenceUserType: 'ADMIN' },
			{ id: 'nsa', conferenceMemberId: 'delegation-redcross', cardNumber: 2 },
			{ id: 'teacher', conferenceUserType: 'SPECTATOR' }
		]);
		expect(users.every((user) => user.managedByDelegator)).toBe(true);
	});

	it('gives every agenda item its speakers list and comment list', async () => {
		await sync();
		const lists = await db.query.speakersList.findMany({ where: { agendaItemId: 'climate' } });
		expect(lists.map((list) => list.type).sort()).toEqual(['COMMENT_LIST', 'SPEAKERS_LIST']);
	});

	it('adds the lists an agenda item synced earlier lacks, and keeps the ones it has', async () => {
		await sync();
		await db.delete(schema.speakersList).where(eq(schema.speakersList.type, 'COMMENT_LIST'));
		const before = await db.query.speakersList.findMany();

		expect(await sync()).toMatchObject({ changed: true });

		const after = await db.query.speakersList.findMany();
		expect(after).toHaveLength(6);
		expect(idsOf(after)).toEqual(expect.arrayContaining(idsOf(before)));
	});

	it('finds nothing to do the second time, although conferences start at a time of day', async () => {
		await sync();
		rumble.announced.length = 0;
		expect(await sync()).toMatchObject({ changed: false });
		expect(rumble.announced).toEqual([]);
	});

	it('takes over a conference created here under the same id', async () => {
		await db.insert(schema.conference).values({ id: conferenceId, title: 'Prepared' });
		await sync();
		expect(await db.query.conference.findMany()).toMatchObject([
			{ title: 'MUN', managedByDelegator: true }
		]);
	});

	it('refuses rows another conference holds under the same id', async () => {
		await db.insert(schema.conference).values({ id: 'other', title: 'Other' });
		await db
			.insert(schema.committee)
			.values({ id: 'ga', conferenceId: 'other', name: 'Copy', abbreviation: 'C' });
		await expect(sync()).rejects.toThrow('another conference here already holds its row ga');
		expect(await committee('ga')).toMatchObject({ conferenceId: 'other', name: 'Copy' });
		expect(idsOf(await db.query.conference.findMany())).toEqual(['other']);
	});

	it('writes more rows than one statement takes', async () => {
		const teamMembers = Array.from({ length: 2300 }, (_, i) => ({
			id: `team-${i}`,
			role: 'MEMBER',
			user: person(`team-${i}`)
		}));
		await sync({ teamMembers });
		expect(await db.$count(schema.conferenceUser)).toBe(2303);
		await sync();
		expect(await db.$count(schema.conferenceUser)).toBe(4);
	});
});

describe('changes in DELEGATOR', () => {
	beforeEach(async () => {
		await sync();
		rumble.announced.length = 0;
	});

	it('writes and announces only what changed, and leaves the session alone', async () => {
		await db
			.update(schema.committee)
			.set({ status: 'FORMAL', activeAgendaItemId: 'climate' })
			.where(eq(schema.committee.id, 'ga'));
		await sync({ committees: [{ ...assembly!, name: 'Plenary' }, council!] });
		expect(await committee('ga')).toMatchObject({
			name: 'Plenary',
			status: 'FORMAL',
			activeAgendaItemId: 'climate'
		});
		expect(rumble.announced).toEqual(['committee.updated']);
	});

	it('lets two committees swap their names', async () => {
		await sync({
			committees: [
				{ ...assembly!, name: council!.name, abbreviation: council!.abbreviation },
				{ ...council!, name: assembly!.name, abbreviation: assembly!.abbreviation }
			]
		});
		expect(await committee('ga')).toMatchObject({ name: 'Security Council', abbreviation: 'SC' });
		expect(await committee('sc')).toMatchObject({ name: 'General Assembly', abbreviation: 'GA' });
	});

	it('lets two roles swap their countries', async () => {
		await sync({
			roles: [{ ...peru!, nation: chad!.nation }, { ...chad!, nation: peru!.nation }, redCross!]
		});
		expect(await db.query.representation.findFirst({ where: { id: 'peru' } })).toMatchObject({
			alpha2Code: 'td'
		});
	});

	it('lets two people swap their addresses, and finds their accounts by the new ones', async () => {
		const lead = person('lead');
		const teacher = person('teacher');
		await sync({
			teamMembers: [
				{ ...base.teamMembers[0]!, user: { ...lead, email: teacher.email.toUpperCase() } }
			],
			supervisors: [{ ...base.supervisors[0]!, user: { ...teacher, email: lead.email } }]
		});
		expect(await userOf(teacher.email)).toMatchObject([{ id: 'lead' }]);
		expect(await db.query.user.findFirst({ where: { email: lead.email } })).toMatchObject({
			id: teacher.id
		});
	});

	it('follows an address that was moved to another account', async () => {
		await db.insert(schema.user).values({
			id: 'stranger',
			email: 'new@example.org',
			familyName: 'S',
			givenName: 'S',
			preferredUsername: 's'
		});
		await sync({
			teamMembers: [
				{ ...base.teamMembers[0]!, user: { ...person('lead'), email: 'new@example.org' } }
			]
		});
		expect(await db.query.user.findFirst({ where: { email: 'new@example.org' } })).toMatchObject({
			id: 'account-lead'
		});
	});

	it('removes a committee with its session, and nobody it seated by mistake', async () => {
		await db
			.update(schema.committee)
			.set({ activeAgendaItemId: 'climate' })
			.where(eq(schema.committee.id, 'ga'));
		await sync({
			committees: [council!],
			delegationMembers: [{ ...delegate!, assignedCommittee: { id: 'sc' } }, nsa!]
		});
		expect(idsOf(await db.query.committee.findMany())).toEqual(['sc']);
		expect(await userOf(person('delegate').email)).toMatchObject([
			{ id: 'delegate', committeeMemberId: 'peru_sc' }
		]);
	});

	it('keeps the presence of a delegate who changes the committee', async () => {
		await db.insert(schema.presenceEvent).values({
			conferenceUserId: 'delegate',
			committeeId: 'sc',
			present: true,
			type: 'ROLL_CALL'
		});
		await sync({
			committees: [{ ...assembly!, roles: [{ id: 'chad' }] }, council!],
			delegationMembers: [{ ...delegate!, assignedCommittee: { id: 'sc' } }, nsa!]
		});
		expect(await db.$count(schema.presenceEvent)).toBe(1);
	});

	it('removes the agenda item a committee is debating', async () => {
		await db
			.update(schema.committee)
			.set({ activeAgendaItemId: 'climate' })
			.where(eq(schema.committee.id, 'ga'));
		await sync({
			committees: [{ ...assembly!, agendaItems: [{ id: 'water', title: 'Water' }] }, council!]
		});
		expect(await committee('ga')).toMatchObject({ activeAgendaItemId: null });
		expect(rumble.announced).toContain('committee.updated');
	});

	it('ends the debate of an agenda item that moves to another committee', async () => {
		await db
			.update(schema.committee)
			.set({ activeAgendaItemId: 'climate' })
			.where(eq(schema.committee.id, 'ga'));
		await sync({
			committees: [
				{ ...assembly!, agendaItems: [{ id: 'water', title: 'Water' }] },
				{ ...council!, agendaItems: [...council!.agendaItems, { id: 'climate', title: 'Climate' }] }
			]
		});
		expect(await committee('ga')).toMatchObject({ activeAgendaItemId: null });
	});

	it('refuses two committees of one name, naming it', async () => {
		await expect(
			sync({ committees: [assembly!, { ...council!, name: assembly!.name }] })
		).rejects.toThrow('Two committees are called "General Assembly"');
	});

	it.each([
		['committees', { committees: [] }],
		['team', { teamMembers: [] }]
	])('does not believe a DELEGATOR that sends no %s any more', async (what, overrides) => {
		await expect(sync(overrides)).rejects.toThrow(`DELEGATOR sent no ${what}`);
		expect(await db.$count(schema.committee)).toBe(2);
		expect(await db.$count(schema.conferenceUser)).toBe(4);
	});
});

describe('additions made in CHASE to a synced conference', () => {
	const addCommittee = (values: Partial<typeof schema.committee.$inferInsert> = {}) =>
		db.insert(schema.committee).values({
			id: 'local',
			conferenceId,
			name: 'Crisis Committee',
			abbreviation: 'CC',
			...values
		});
	const addUser = (values: Partial<typeof schema.conferenceUser.$inferInsert>) =>
		db.insert(schema.conferenceUser).values({
			id: 'guest',
			conferenceId,
			conferenceUserType: 'SPECTATOR',
			userEmail: 'guest@example.org',
			...values
		});

	it('stay next to the rows DELEGATOR sends', async () => {
		await sync();
		await addCommittee();
		await addUser({});
		await sync({ committees: [assembly!] });
		expect(idsOf(await db.query.committee.findMany())).toEqual(['ga', 'local']);
		expect(await userOf('guest@example.org')).toMatchObject([{ managedByDelegator: false }]);
	});

	it('become the committee DELEGATOR adds later, with everything run in it', async () => {
		await sync({ committees: [council!] });
		await addCommittee({ name: 'General Assembly', abbreviation: 'Plenary', status: 'FORMAL' });
		await db.insert(schema.agendaItem).values({ id: 'own', committeeId: 'local', title: 'Own' });
		await db
			.update(schema.committee)
			.set({ activeAgendaItemId: 'own' })
			.where(eq(schema.committee.id, 'local'));

		await sync();

		expect(idsOf(await db.query.committee.findMany())).toEqual(['ga', 'sc']);
		expect(await committee('ga')).toMatchObject({
			abbreviation: 'GA',
			managedByDelegator: true,
			status: 'FORMAL',
			activeAgendaItemId: 'own'
		});
		expect(rumble.announced).toEqual(expect.arrayContaining(['committee.removed']));
	});

	it('become the country DELEGATOR adds later, whose seat counts once', async () => {
		const withoutPeru = {
			committees: [
				{ ...assembly!, roles: [{ id: 'chad' }] },
				{ ...council!, roles: [] }
			],
			roles: [chad!, redCross!]
		};
		await sync(withoutPeru);
		await db.insert(schema.representation).values({
			id: 'local-peru',
			conferenceId,
			type: 'DELEGATION',
			name: 'Peru',
			alpha2Code: 'pe',
			alpha3Code: 'per'
		});
		await db.insert(schema.committeeMember).values({
			id: 'local-seat',
			committeeId: 'ga',
			representationId: 'local-peru',
			present: true
		});
		await addUser({ conferenceUserType: 'DELEGATE', committeeMemberId: 'local-seat' });

		await sync();

		expect(idsOf(await db.query.representation.findMany())).toEqual(['chad', 'peru', 'redcross']);
		const seats = await db.query.committeeMember.findMany({
			where: { committeeId: 'ga', representationId: 'peru' }
		});
		expect(seats).toMatchObject([{ id: 'peru_ga', present: true, managedByDelegator: true }]);
		expect(await userOf('guest@example.org')).toMatchObject([{ committeeMemberId: 'peru_ga' }]);
	});

	it('become the person DELEGATOR adds later, with their presence', async () => {
		await sync();
		await addUser({ userEmail: 'late@example.org' });
		await db.insert(schema.presenceEvent).values({
			conferenceUserId: 'guest',
			committeeId: 'ga',
			present: true,
			type: 'ROLL_CALL'
		});
		await sync({
			supervisors: [{ id: 'late', user: { ...person('late'), email: 'Late@Example.org' } }]
		});
		expect(await userOf('late@example.org')).toMatchObject([
			{ id: 'late', managedByDelegator: true }
		]);
		expect(await db.query.presenceEvent.findMany()).toMatchObject([{ conferenceUserId: 'late' }]);
	});

	it('give way when somebody synced takes their address', async () => {
		await sync();
		await addUser({});
		await sync({
			supervisors: [{ id: 'teacher', user: { ...person('teacher'), email: 'guest@example.org' } }]
		});
		expect(await userOf('guest@example.org')).toMatchObject([{ id: 'teacher' }]);
	});

	it('merge into a seat DELEGATOR has already, with one vote per session', async () => {
		await sync();
		await db.insert(schema.committeeMember).values({
			id: 'local-seat',
			committeeId: 'ga',
			representationId: 'peru',
			present: true
		});
		const voting = {
			committeeId: 'ga',
			mode: 'DEVICE_BASED',
			majority: 'SIMPLE',
			majorityAmount: 1
		} as const;
		await db.insert(schema.votingSession).values([
			{ id: 'both', ...voting },
			{ id: 'local', ...voting }
		]);
		await db.insert(schema.votingVote).values([
			{ votingSessionId: 'both', committeeMemberId: 'peru_ga', vote: 'PRO' },
			{ votingSessionId: 'both', committeeMemberId: 'local-seat', vote: 'CON' },
			{ votingSessionId: 'local', committeeMemberId: 'local-seat', vote: 'CON' }
		]);

		await sync();

		expect(await db.query.committeeMember.findFirst({ where: { id: 'peru_ga' } })).toMatchObject({
			present: true
		});
		expect(
			await db.query.committeeMember.findFirst({ where: { id: 'local-seat' } })
		).toBeUndefined();
		const votes = await db.query.votingVote.findMany({ orderBy: { votingSessionId: 'asc' } });
		expect(votes).toMatchObject([
			{ votingSessionId: 'both', committeeMemberId: 'peru_ga', vote: 'PRO' },
			{ votingSessionId: 'local', committeeMemberId: 'peru_ga', vote: 'CON' }
		]);
	});

	it('merge into a seat that has a pending request of the same type, keeping the settled ones', async () => {
		await sync();
		await db
			.insert(schema.committeeMember)
			.values({ id: 'local-seat', committeeId: 'ga', representationId: 'peru' });
		await db
			.insert(schema.requestType)
			.values(['point', 'motion'].map((id) => ({ id, name: id, conferenceId, priority: 1 })));
		const request = (id: string, committeeMemberId: string, requestTypeId = 'point') => ({
			id,
			committeeId: 'ga',
			committeeMemberId,
			requestTypeId
		});
		await db
			.insert(schema.request)
			.values([
				request('theirs', 'peru_ga'),
				request('double', 'local-seat'),
				request('other-type', 'local-seat', 'motion'),
				{ ...request('settled', 'local-seat'), status: 'WITHDRAWN' }
			]);

		await sync();

		const requests = await db.query.request.findMany({ orderBy: { id: 'asc' } });
		expect(requests.map((row) => [row.id, row.committeeMemberId])).toEqual([
			['other-type', 'peru_ga'],
			['settled', 'peru_ga'],
			['theirs', 'peru_ga']
		]);
	});

	it('stop the sync, named, when only the abbreviation is the same', async () => {
		await sync({ committees: [council!] });
		await addCommittee({ abbreviation: 'GA' });
		await expect(sync()).rejects.toThrow('Two committees have the abbreviation "GA"');
		expect(idsOf(await db.query.committee.findMany())).toEqual(['local', 'sc']);

		await db
			.update(schema.committee)
			.set({ abbreviation: 'CC' })
			.where(eq(schema.committee.id, 'local'));
		await sync();
		expect(idsOf(await db.query.committee.findMany())).toEqual(['ga', 'local', 'sc']);
	});

	it('keep a country DELEGATOR removes, while a committee added here seats it', async () => {
		await sync();
		await addCommittee();
		await db
			.insert(schema.committeeMember)
			.values({ id: 'local-seat', committeeId: 'local', representationId: 'chad' });

		await sync({ committees: [{ ...assembly!, roles: [{ id: 'peru' }] }, council!] });

		expect(await db.query.representation.findFirst({ where: { id: 'chad' } })).toMatchObject({
			managedByDelegator: false
		});
		expect(idsOf(await db.query.committeeMember.findMany())).toEqual([
			'local-seat',
			'peru_ga',
			'peru_sc'
		]);

		await sync();
		expect(await db.query.representation.findFirst({ where: { id: 'chad' } })).toMatchObject({
			managedByDelegator: true
		});
	});

	it('keep a person whose seat DELEGATOR removes, without the seat', async () => {
		await sync();
		await addUser({ conferenceUserType: 'DELEGATE', committeeMemberId: 'chad_ga' });
		await addUser({
			id: 'guest-nsa',
			userEmail: 'guest-nsa@example.org',
			conferenceUserType: 'NON_STATE_ACTOR',
			conferenceMemberId: 'delegation-redcross'
		});
		rumble.announced.length = 0;

		await sync({
			committees: [{ ...assembly!, roles: [{ id: 'peru' }] }, council!],
			delegationMembers: [delegate!]
		});

		expect(await userOf('guest@example.org')).toMatchObject([{ committeeMemberId: null }]);
		expect(await userOf('guest-nsa@example.org')).toMatchObject([{ conferenceMemberId: null }]);
		expect(rumble.announced).toContain('conferenceUser.updated');
	});
});

describe('releaseConferencesExcept', () => {
	const managedCommittees = () =>
		db.$count(schema.committee, eq(schema.committee.managedByDelegator, true));

	it('hands over conferences DELEGATOR no longer offers, and no other', async () => {
		await sync();

		await releaseConferencesExcept(new Set([conferenceId]));
		expect(await managedCommittees()).toBe(2);

		await releaseConferencesExcept(new Set());
		expect(await managedCommittees()).toBe(0);
		for (const table of [
			schema.conference,
			schema.agendaItem,
			schema.representation,
			schema.committeeMember,
			schema.conferenceMember,
			schema.conferenceUser
		]) {
			expect(await db.$count(table, eq(table.managedByDelegator, true))).toBe(0);
		}
	});

	it("unlocks rows left marked in a conference that is CHASE's own already", async () => {
		await sync();
		await db.update(schema.conference).set({ managedByDelegator: false });
		await releaseConferencesExcept(new Set());
		expect(await managedCommittees()).toBe(0);
	});

	it('is taken back when DELEGATOR offers the conference again', async () => {
		await sync();
		await releaseConferencesExcept(new Set());
		await sync();
		expect(await managedCommittees()).toBe(2);
	});
});
