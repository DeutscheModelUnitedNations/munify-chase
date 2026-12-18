import { describe, expect, it } from 'vitest';
import { describeSchema } from './schemaDescription';
import { dataPolicy } from './policy';
import { fixturePolicy, fixtureSchema } from './testing/fixture';

function describe_(typeName: string | undefined) {
	return describeSchema({ policy: fixturePolicy, schema: fixtureSchema, typeName });
}

describe('describeSchema', () => {
	it('lists the root queries', () => {
		expect(describe_(undefined)).toMatchObject({
			queries: expect.arrayContaining(['stats(conferenceId: ID!): Stats'])
		});
	});

	it('leaves hidden queries out', () => {
		const description = describeSchema({
			policy: dataPolicy({ hiddenQueries: ['stats'] }),
			schema: fixtureSchema,
			typeName: undefined
		});
		expect(description).toMatchObject({
			queries: expect.not.arrayContaining(['stats(conferenceId: ID!): Stats'])
		});
	});

	it('marks redacted fields and small-group counts', () => {
		expect(describe_('User')).toMatchObject({
			fields: expect.arrayContaining(['email: String!  # [redacted]', 'id: ID!'])
		});
		expect(describe_('Stats')).toMatchObject({
			fields: expect.arrayContaining(['diet: [Int!]!  # counts of 1-4 read <5'])
		});
	});

	it('describes inputs and enums, and says when a type is missing', () => {
		expect(describe_('StringWhere')).toEqual({
			input: 'StringWhere',
			fields: ['eq: String', 'like: String']
		});
		expect(describe_('Nope')).toEqual({ error: 'There is no type called Nope.' });
	});
});
