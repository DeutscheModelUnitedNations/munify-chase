import { expect, test, vi } from 'vitest';

vi.mock('$app/env', () => ({ building: false }));
vi.mock('$app/env/private', () => ({ DATABASE_URL: 'postgres://nobody@localhost:1/none' }));

const { db } = await import('./db');

test('survives the database closing a connection nobody is using', () => {
	if (typeof db.$client === 'string') throw new Error('expected a pool');
	const pool = db.$client;
	// An 'error' event without a listener is thrown, which ends the process
	expect(() => pool.emit('error', new Error('terminating connection'))).not.toThrow();
});
