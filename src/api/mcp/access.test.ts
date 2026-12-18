import { beforeEach, describe, expect, test, vi } from 'vitest';

const { findMany, findFirst } = vi.hoisted(() => ({ findMany: vi.fn(), findFirst: vi.fn() }));

vi.mock('$app/env/private', () => ({
	OIDC_ROLE_CLAIM: 'roles',
	ADMIN_EMAIL_WHITELIST: 'boss@example.org',
	ADMIN_DOMAIN_WHITELIST: ''
}));
vi.mock('#api/db/db', () => ({
	db: { query: { conference: { findMany }, user: { findFirst } } }
}));

const { assertCanUseMcpIn, principalOf, reachableConferences } = await import('./access');

const chair = { userId: 'u1', email: 'chair@example.org', isAdmin: false };

beforeEach(() => {
	findMany.mockReset();
	findFirst.mockReset();
	findMany.mockResolvedValue([
		{ id: 'c1', title: 'MUN 1', users: [{ conferenceUserType: 'TEAM' }] },
		{ id: 'c2', title: 'MUN 2', users: [] }
	]);
});

describe('principalOf', () => {
	test('refuses a token of somebody who never signed in to CHASE', async () => {
		findFirst.mockResolvedValue(undefined);
		expect(await principalOf({ sub: 'u1' })).toBeUndefined();
	});

	test('makes a global admin by role claim or by whitelist', async () => {
		findFirst.mockResolvedValue({ id: 'u1', email: 'chair@example.org' });
		expect(await principalOf({ sub: 'u1' })).toEqual(chair);
		expect(await principalOf({ sub: 'u1', roles: ['admin'] })).toMatchObject({ isAdmin: true });
		findFirst.mockResolvedValue({ id: 'u2', email: 'boss@example.org' });
		expect(await principalOf({ sub: 'u2' })).toMatchObject({ isAdmin: true });
	});
});

describe('reachableConferences', () => {
	test('lists the conferences with AI access whose team the caller is on', async () => {
		expect(await reachableConferences(chair)).toEqual([{ id: 'c1', title: 'MUN 1', role: 'TEAM' }]);
		expect(findMany).toHaveBeenCalledWith(expect.objectContaining({ where: { mcpEnabled: true } }));
	});

	test('lists every one of them for a global admin', async () => {
		expect(await reachableConferences({ ...chair, isAdmin: true })).toEqual([
			{ id: 'c1', title: 'MUN 1', role: 'TEAM' },
			{ id: 'c2', title: 'MUN 2', role: 'GLOBAL_ADMIN' }
		]);
	});

	test('refuses any other conference', async () => {
		await expect(assertCanUseMcpIn({ principal: chair, scopeId: 'c1' })).resolves.toBeUndefined();
		await expect(assertCanUseMcpIn({ principal: chair, scopeId: 'c2' })).rejects.toThrow(
			/not open to AI assistants/
		);
	});
});
