import { describe, expect, it } from 'vitest';
import { argumentProblems, singleQueryOperation } from './operationGuard';
import { dataPolicy } from './policy';
import { fixturePolicy, fixtureSchema, operationOf } from './testing/fixture';

function problems(query: string, variables: Record<string, unknown> = {}) {
	const { document, operation } = operationOf(query);
	return argumentProblems({
		policy: fixturePolicy,
		schema: fixtureSchema,
		document,
		operation,
		variables
	});
}

describe('argumentProblems', () => {
	it('lets filters, sorting and paging by visible fields through', () => {
		expect(
			problems(
				'{ users(where: { id: { eq: "u" }, committee: { name: { eq: "GA" } } }, orderBy: { id: asc }, limit: 5) { id } }'
			)
		).toEqual([]);
	});

	it('refuses filtering by a redacted field, also inside AND and in variables', () => {
		expect(problems('{ users(where: { AND: [{ name: { like: "M%" } }] }) { id } }')).toEqual([
			'users(where): filtering by User.name is not allowed, it is personal data'
		]);
		expect(
			problems('query($w: UserWhereInputArgument) { users(where: $w) { id } }', {
				w: { name: { eq: 'Ada' } }
			})
		).toHaveLength(1);
	});

	it('refuses sorting by a redacted field', () => {
		expect(problems('{ users(orderBy: { name: asc }) { id } }')).toEqual([
			'users(orderBy): sorting by User.name is not allowed, it is personal data'
		]);
	});

	it('refuses searching an entity with redacted text, but not one without', () => {
		expect(problems('{ users(search: "Ada") { id } }')).toHaveLength(1);
		expect(problems('{ committees(search: "GA") { id } }')).toEqual([]);
	});

	it('refuses free-form arguments unless the policy allows them', () => {
		expect(problems('{ lookup(email: "ada@example.org") { id } }')).toEqual([
			'lookup(email): this argument is not available to assistants, it could look up a person'
		]);
		expect(problems('{ searchCommittees(term: "GA") { id } }')).toEqual([]);
	});

	it('refuses hidden queries, at the root only', () => {
		const { document, operation } = operationOf('{ stats(conferenceId: "c") { total } }');
		expect(
			argumentProblems({
				policy: dataPolicy({ hiddenQueries: ['stats'] }),
				schema: fixtureSchema,
				document,
				operation,
				variables: {}
			})
		).toEqual(['stats: this query is not available to assistants']);
	});

	it('lets plain arguments (ids, numbers) through', () => {
		expect(problems('{ stats(conferenceId: "c") { total } }')).toEqual([]);
	});
});

describe('singleQueryOperation', () => {
	it('takes exactly one query', () => {
		expect(singleQueryOperation(operationOf('{ users { id } }').document)).toHaveProperty(
			'operation'
		);
		expect(
			singleQueryOperation(
				operationOf('query A { users { id } } query B { users { id } }').document
			)
		).toEqual({ problem: 'The document has to contain exactly one operation.' });
		expect(
			singleQueryOperation(operationOf('mutation { deleteCommittee(id: "c") }').document)
		).toMatchObject({ problem: expect.stringContaining('Only queries run here') });
	});
});
