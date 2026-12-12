import { describe, expect, test, vi } from 'vitest';

vi.mock('$app/env/private', () => ({ ADMIN_EMAIL_WHITELIST: '', ADMIN_DOMAIN_WHITELIST: '' }));

const {
	readableConference,
	isGlobalAdmin,
	isTeamInConference,
	isAdmin,
	isAdminInConference,
	isParticipantInConference,
	isPaperAuthor
} = await import('./authHelper');

type Ctx = Parameters<typeof readableConference>[0];

const ctx = (isKioskSession: boolean, { admin = false } = {}) =>
	({
		isKioskSession,
		oidc: { user: { sub: 'user-1', email: 'someone@example.org' } },
		hasRole: (role: string) => admin && role === 'admin',
		mustBeLoggedIn: () => ({ sub: 'user-1', email: 'someone@example.org' })
	}) as unknown as Ctx;

describe('readableConference', () => {
	test('a kiosk reads only conferences of displays its person paired', () => {
		expect(readableConference(ctx(true))).toEqual({
			displayDevices: { revoked: false, provisionedByUserId: 'user-1' }
		});
	});

	test('anyone else reads the conferences they take part in', () => {
		expect(readableConference(ctx(false))).toEqual({ users: { user: { id: 'user-1' } } });
	});
});

describe('a display, whoever signed it in', () => {
	const display = ctx(true, { admin: true });

	test('is no global admin', () => {
		expect(isGlobalAdmin(display)).toBe(false);
		expect(isGlobalAdmin(ctx(false, { admin: true }))).toBe(true);
	});

	test("gets nothing from its person's role or memberships", () => {
		// The same no-row filter from every helper, not the any-row one a global admin gets
		const nothing = isAdmin(display);
		expect(nothing).not.toBe(isAdmin(ctx(false, { admin: true })));
		expect(isTeamInConference(display)).toBe(nothing);
		expect(isPaperAuthor(display)).toBe(nothing);
		expect(isParticipantInConference(display)).toEqual({ conference: nothing });
		expect(isAdminInConference(display)).toEqual({ conference: nothing });
	});

	test('still reads the conferences of the displays its person paired', () => {
		expect(readableConference(display)).toEqual({
			displayDevices: { revoked: false, provisionedByUserId: 'user-1' }
		});
	});
});
