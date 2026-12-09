import { buildSchema, parse } from 'graphql';
import { describe, expect, test } from 'vitest';
import { guardedExecute } from './kioskWriteGuard';

const schema = buildSchema(`
	type Query { ok: Boolean }
	type Mutation { registerDisplayDevice: Boolean, createAgendaItem: Boolean }
`);
const rootValue = { ok: true, registerDisplayDevice: true, createAgendaItem: true };

const run = (source: string, isKioskSession: boolean) =>
	guardedExecute({ schema, rootValue, document: parse(source), contextValue: { isKioskSession } });

describe('guardedExecute', () => {
	test('refuses a kiosk mutation outside the allowlist, also behind a fragment', async () => {
		const direct = await run('mutation { createAgendaItem }', true);
		expect(direct.errors?.[0]?.message).toContain('read-only');
		const hidden = await run('mutation { ... on Mutation { createAgendaItem } }', true);
		expect(hidden.data).toBeNull();
	});

	test('refuses a disallowed mutation hidden in a duplicate fragment', async () => {
		const result = await run(
			`mutation { ...F }
			fragment F on Mutation { registerDisplayDevice }
			fragment F on Mutation { createAgendaItem }`,
			true
		);
		expect(result.data).toBeUndefined();
		expect(result.errors?.length).toBeGreaterThan(0);
	});

	test('lets kiosks read and register, and everyone else mutate', async () => {
		expect((await run('{ ok }', true)).data).toEqual({ ok: true });
		expect((await run('mutation { registerDisplayDevice }', true)).errors).toBeUndefined();
		expect((await run('mutation { createAgendaItem }', false)).data).toEqual({
			createAgendaItem: true
		});
	});
});
