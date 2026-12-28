import { beforeEach, describe, expect, it, vi } from 'vitest';

const env = vi.hoisted(() => ({ browser: false }));
const currentUserClaims = vi.hoisted(() => vi.fn());
vi.mock('$app/env', () => env);
vi.mock('#lib/api/client', () => ({ urqlClient: {} }));
vi.mock('#lib/api/rumbleClient/client', () => ({ client: { query: { currentUserClaims } } }));
vi.mock('#lib/state/localDemo.svelte', () => ({
	isLocalConferenceActive: () => false,
	LOCAL_DEMO_GUEST_CLAIMS: {}
}));

function loadModule({ browser }: { browser: boolean }) {
	env.browser = browser;
	vi.resetModules();
	return import('./currentUser.svelte');
}

beforeEach(() => {
	currentUserClaims.mockReset();
	currentUserClaims.mockResolvedValueOnce({ id: 'first' }).mockResolvedValueOnce({ id: 'second' });
});

describe('getCurrentUser', () => {
	it('asks for every request on the server', async () => {
		const { getCurrentUser } = await loadModule({ browser: false });
		expect(await getCurrentUser()).toEqual({ id: 'first' });
		expect(await getCurrentUser()).toEqual({ id: 'second' });
	});

	it('asks once in the browser', async () => {
		const { getCurrentUser } = await loadModule({ browser: true });
		await getCurrentUser();
		expect(await getCurrentUser()).toEqual({ id: 'first' });
		expect(currentUserClaims).toHaveBeenCalledOnce();
	});
});
