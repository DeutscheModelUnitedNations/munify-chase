import { describe, expect, test, vi } from 'vitest';

vi.mock('$app/env/private', () => ({ ADMIN_EMAIL_WHITELIST: '', ADMIN_DOMAIN_WHITELIST: '' }));

const { readableConference } = await import('./authHelper');

type Ctx = Parameters<typeof readableConference>[0];

const ctx = (isKioskSession: boolean) =>
	({
		isKioskSession,
		oidc: { user: { sub: 'user-1', email: 'someone@example.org' } },
		hasRole: () => false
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
