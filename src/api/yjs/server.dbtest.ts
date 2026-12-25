import { expect, test, vi } from 'vitest';

vi.mock('$app/env', () => ({ browser: false, building: false, dev: false }));
vi.mock('#api/services/OIDC', () => ({ OIDC: { core: {} } }));
vi.mock('#api/services/link/detach', () => ({
	detachFromDelegator: () => Promise.reject(new Error('database is away'))
}));

const { hocuspocus } = await import('./server');

test('an edit while the database is away does not end the process', async () => {
	// Hocuspocus doesn't wait for this hook, so a rejection would be nobody's
	const onChange = hocuspocus.configuration.onChange as unknown as (data: unknown) => Promise<void>;
	await expect(onChange({ documentName: 'paper', context: { ctx: {} } })).resolves.toBeUndefined();
});
