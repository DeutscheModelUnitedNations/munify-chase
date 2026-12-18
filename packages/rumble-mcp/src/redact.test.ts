import { describe, expect, it } from 'vitest';
import { redactResult, type ResultValue } from './redact';
import { dataPolicy } from './policy';
import { fixturePolicy, fixtureSchema, operationOf } from './testing/fixture';

function redact({
	query,
	data,
	policy = fixturePolicy
}: {
	query: string;
	data: { [key: string]: ResultValue };
	policy?: typeof fixturePolicy;
}) {
	const { document, operation } = operationOf(query);
	return redactResult({ policy, schema: fixtureSchema, document, operation, data });
}

describe('redactResult', () => {
	it('redacts personal leaves, keeps the rest and keeps null', () => {
		expect(
			redact({
				query: '{ users { id name email createdAt } }',
				data: {
					users: [{ id: 'u1', name: null, email: 'ada@example.org', createdAt: '2026-01-01' }]
				}
			})
		).toEqual({
			users: [{ id: 'u1', name: null, email: '[redacted]', createdAt: '2026-01-01' }]
		});
	});

	it('follows aliases, nesting and fragments', () => {
		expect(
			redact({
				query: `
					query { committees { id title: name members { who: name ...Mail } } }
					fragment Mail on User { email id }
				`,
				data: {
					committees: [
						{ id: 'c1', title: 'GA', members: [{ who: 'Grace', email: 'g@x.org', id: 'u2' }] }
					]
				}
			})
		).toEqual({
			committees: [
				{ id: 'c1', title: 'GA', members: [{ who: '[redacted]', email: '[redacted]', id: 'u2' }] }
			]
		});
	});

	it('hides small groups in counts by a redacted attribute', () => {
		expect(
			redact({
				query: '{ stats(conferenceId: "c") { diet total } }',
				data: { stats: { diet: [0, 3, 12], total: 2 } }
			})
		).toEqual({ stats: { diet: [0, '<5', 12], total: 2 } });
	});

	it('shows everything under the default policy', () => {
		expect(
			redact({
				query: '{ users { email } }',
				data: { users: [{ email: 'ada@example.org' }] },
				policy: dataPolicy()
			})
		).toEqual({ users: [{ email: 'ada@example.org' }] });
	});

	it('shows a mutation’s plain answer only when it cannot carry personal data', () => {
		expect(
			redact({
				query: 'mutation { publishCommittee(id: "c") }',
				data: { publishCommittee: true }
			})
		).toEqual({ publishCommittee: true });
	});
});
