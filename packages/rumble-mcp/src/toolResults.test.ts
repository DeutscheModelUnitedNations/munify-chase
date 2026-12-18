import { describe, expect, it, vi } from 'vitest';
import { GraphQLError } from 'graphql';
import {
	answerOf,
	checkedQuery,
	dataOfResult,
	failureOf,
	MAX_ANSWER_LENGTH,
	McpRefusal,
	refusalOfErrors,
	validationMessages
} from './toolResults';
import { fixturePolicy, fixtureSchema } from './testing/fixture';

describe('answerOf', () => {
	it('answers JSON as text, and refuses an answer too large', () => {
		expect(answerOf({ a: 1 })).toEqual({ content: [{ type: 'text', text: '{"a":1}' }] });
		expect(() => answerOf('x'.repeat(MAX_ANSWER_LENGTH + 1))).toThrow(McpRefusal);
	});
});

describe('failures', () => {
	it('passes a refusal on, and tells nothing of an unexpected error but reports it', () => {
		const report = vi.fn();
		expect(failureOf({ error: new McpRefusal('No.'), report })).toEqual({
			outcome: 'REFUSED',
			message: 'No.'
		});
		expect(failureOf({ error: new Error('SELECT … $1'), report })).toEqual({
			outcome: 'ERROR',
			message: 'Unexpected error.'
		});
		expect(report).toHaveBeenCalledTimes(1);
	});

	it('words expected GraphQL errors with their path, unexpected ones not', () => {
		const report = vi.fn();
		const expected = new GraphQLError('Not allowed', { path: ['committee'] });
		const unexpected = new GraphQLError('boom', { originalError: new Error('db down') });
		const refusal = refusalOfErrors({ errors: [expected, unexpected], report });
		expect(refusal.message).toBe('committee: Not allowed\nUnexpected error.');
		expect(refusal.outcome).toBe('ERROR');
		expect(report).toHaveBeenCalledTimes(1);
		expect(() => dataOfResult({ result: { errors: [expected] }, report })).toThrow('Not allowed');
		expect(dataOfResult({ result: { data: { a: 1 } }, report })).toEqual({ a: 1 });
	});

	it('takes a validation rule that throws its GraphQLError as a problem', () => {
		const thrown = new Error('Query depth limit exceeded');
		thrown.name = 'GraphQLError';
		expect(
			validationMessages(() => {
				throw thrown;
			})
		).toEqual(['Query depth limit exceeded']);
	});
});

describe('checkedQuery', () => {
	const check = (query: string, variables: Record<string, unknown> = {}) =>
		checkedQuery({ policy: fixturePolicy, schema: fixtureSchema, query, variables });

	it('accepts a valid read-only query', () => {
		expect(check('{ users { id } }').operation.operation).toBe('query');
	});

	it('refuses what does not parse, is invalid, writes or asks by personal data', () => {
		expect(() => check('{ users {')).toThrow(McpRefusal);
		expect(() => check('{ users { nope } }')).toThrow('Cannot query field');
		expect(() => check('mutation { deleteCommittee(id: "c") }')).toThrow('Only queries');
		expect(() => check('{ users(orderBy: { name: asc }) { id } }')).toThrow('personal data');
	});
});
