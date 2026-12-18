import { describe, expect, test, vi } from 'vitest';
import type { Context } from '#api/context';

vi.mock('$app/env/private', () => ({
	ADMIN_EMAIL_WHITELIST: 'admin@example.org',
	ADMIN_DOMAIN_WHITELIST: ''
}));

const { isAdmin, isGlobalAdmin, isParticipant, isTeamInConference, NO_ROWS, ownRows, ownUserId } =
	await import('./authHelper');

const MCP = { userId: 'u1', email: 'chair@example.org', isAdmin: false, conferenceId: 'c1' };

function ctx({
	mcp,
	roles = [],
	email = 'chair@example.org'
}: {
	mcp?: typeof MCP;
	roles?: string[];
	email?: string;
}): Context {
	const user = { sub: 'u1', email };
	return {
		oidc: mcp ? undefined : { user },
		mcp,
		linkRequest: false,
		mustBeLoggedIn: () => user,
		hasRole: (role: string) => roles.includes(role),
		isSessionLive: () => Promise.resolve(true)
	} as unknown as Context;
}

describe('rules for an AI assistant (ctx.mcp)', () => {
	test('reach only the call’s conference, while it has switched MCP on, as its team', () => {
		expect(isTeamInConference(ctx({ mcp: MCP }))).toEqual({
			conference: {
				id: 'c1',
				mcpEnabled: true,
				users: { user: { id: 'u1' }, conferenceUserType: { in: ['ADMIN', 'TEAM'] } }
			}
		});
		// participants' rules too: the assistant reads what the team reads, nowhere else
		expect(isParticipant(ctx({ mcp: MCP }))).toMatchObject({ id: 'c1', mcpEnabled: true });
		expect(isAdmin(ctx({ mcp: MCP }))).toMatchObject({
			users: { conferenceUserType: { in: ['ADMIN'] } }
		});
	});

	test('give a global admin that one conference only', () => {
		const admin = ctx({ mcp: { ...MCP, isAdmin: true }, roles: ['admin'] });
		expect(isGlobalAdmin(admin)).toBe(false);
		expect(isTeamInConference(admin)).toEqual({ conference: { id: 'c1', mcpEnabled: true } });
		expect(isAdmin(admin)).toEqual({ id: 'c1', mcpEnabled: true });
	});

	test('grant nothing about the person themselves, whose rows may lie elsewhere', () => {
		expect(ownUserId(ctx({ mcp: MCP }))).toBeUndefined();
		expect(ownRows(ctx({ mcp: MCP }), (id) => ({ author: { id } }))).toBe(NO_ROWS);
	});

	test('leave the rules of a signed-in person as they were', () => {
		expect(ownUserId(ctx({}))).toBe('u1');
		expect(ownRows(ctx({}), (id) => ({ author: { id } }))).toEqual({ author: { id: 'u1' } });
		expect(isTeamInConference(ctx({ email: 'admin@example.org' }))).toEqual({
			RAW: expect.anything()
		});
		expect(isAdmin(ctx({}))).toEqual({
			users: { user: { id: 'u1' }, conferenceUserType: 'ADMIN' }
		});
	});
});
