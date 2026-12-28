import { describe, expect, it, vi } from 'vitest';
import type { Mirror } from './mirror';

vi.mock('#api/db/db', async () => ({ schema: await import('#api/db/schema') }));

const { assertNoCollisions, assertPlausible } = await import('./mirrorChecks');

const committee = (id: string, name: string, abbreviation: string, managedByDelegator = true) => ({
	id,
	name,
	abbreviation,
	managedByDelegator
});
const country = (id: string, alpha: string, managedByDelegator = true) => ({
	id,
	type: 'DELEGATION',
	name: null,
	alpha2Code: alpha.slice(0, 2),
	alpha3Code: alpha,
	managedByDelegator
});
const mirror = (rows: Partial<Record<keyof Mirror, unknown[]>>) =>
	({ committees: [], representations: [], conferenceUsers: [], ...rows }) as unknown as Mirror;

const ga = committee('ga', 'General Assembly', 'GA');

describe('assertPlausible', () => {
	const team = { managedByDelegator: true, conferenceUserType: 'ADMIN' };
	const full = mirror({ committees: [ga], conferenceUsers: [team] });

	it('believes a whole conference, and an empty one that never was more', () => {
		assertPlausible({ mirror: full, committees: [ga], users: [team] });
		assertPlausible({ mirror: mirror({}), committees: [], users: [] });
	});

	it('does not count what was added here as lost', () => {
		assertPlausible({
			mirror: mirror({}),
			committees: [{ managedByDelegator: false }],
			users: [{ ...team, managedByDelegator: false }]
		});
	});

	it('refuses a conference without its committees, or its team', () => {
		const here = { committees: [ga], users: [team] };
		expect(() => assertPlausible({ mirror: mirror({ conferenceUsers: [team] }), ...here })).toThrow(
			'no committees'
		);
		expect(() => assertPlausible({ mirror: mirror({ committees: [ga] }), ...here })).toThrow(
			'no team'
		);
	});
});

describe('assertNoCollisions', () => {
	const check = (rows: Partial<Parameters<typeof assertNoCollisions>[0]>) => () =>
		assertNoCollisions({
			mirror: mirror({ committees: [ga], representations: [country('peru', 'PER')] }),
			committees: [],
			representations: [],
			kept: new Set(),
			...rows
		});

	it('minds neither the rows it replaces nor those it removes', () => {
		check({
			committees: [committee('ga', 'Old name', 'GA'), committee('gone', 'General Assembly', 'X')],
			representations: [country('gone', 'PER')]
		})();
	});

	it('names what two committees share', () => {
		expect(check({ committees: [committee('own', 'Gala', 'GA', false)] })).toThrow(
			'Two committees have the abbreviation "GA"'
		);
		expect(
			check({ mirror: mirror({ committees: [ga, committee('b', 'General Assembly', 'B')] }) })
		).toThrow('Two committees are called "General Assembly"');
	});

	it('counts a country that stays although DELEGATOR removed it', () => {
		const representations = [country('gone', 'PER')];
		expect(check({ representations, kept: new Set(['gone']) })).toThrow(
			'stand for the country "PE/PER"'
		);
	});
});
