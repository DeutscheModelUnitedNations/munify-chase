import {
	buildSchema,
	GraphQLBoolean,
	type GraphQLFieldResolver,
	GraphQLID,
	GraphQLNonNull,
	GraphQLObjectType,
	GraphQLSchema,
	GraphQLString,
	isObjectType,
	isScalarType,
	parse,
	type OperationDefinitionNode
} from 'graphql';
import { mcpTool } from '../mcpTool';
import { classificationTable, dataPolicy } from '../policy';

/**
 * A small API shaped like rumble's (lists with `where`, `orderBy`, `limit`, `offset`, `search`),
 * with a person (`User`) next to things (`Committee`), for the package's tests.
 */
const FIXTURE_SDL = /* GraphQL */ `
	scalar DateTime
	scalar EmailAddress

	type Query {
		users(
			limit: Int
			offset: Int
			where: UserWhereInputArgument
			orderBy: UserOrderInputArgument
			search: String
		): [User!]!
		committees(limit: Int, where: CommitteeWhereInputArgument, search: String): [Committee!]!
		stats(conferenceId: ID!): Stats
		lookup(email: String): User
		searchCommittees(term: String): [Committee!]!
	}

	type User {
		id: ID!
		name: String
		email: String!
		createdAt: DateTime!
		committee: Committee
	}

	type Committee {
		id: ID!
		name: String!
		conferenceId: ID!
		members: [User!]!
	}

	type Stats {
		diet: [Int!]!
		total: Int!
	}

	input StringWhere {
		eq: String
		like: String
	}

	input IDWhere {
		eq: ID
	}

	input UserWhereInputArgument {
		id: IDWhere
		name: StringWhere
		committee: CommitteeWhereInputArgument
		AND: [UserWhereInputArgument!]
	}

	input CommitteeWhereInputArgument {
		name: StringWhere
		conferenceId: IDWhere
	}

	enum SortingParameter {
		asc
		desc
	}

	input UserOrderInputArgument {
		id: SortingParameter
		name: SortingParameter
	}
`;

const base = buildSchema(FIXTURE_SDL);

function objectType(name: string) {
	const type = base.getType(name);
	if (!isObjectType(type)) throw new Error(`No object type ${name}`);
	return type;
}

function scalarType(name: string) {
	const type = base.getType(name);
	if (!isScalarType(type)) throw new Error(`No scalar ${name}`);
	return type;
}

const committee = objectType('Committee');
const user = objectType('User');
const emailAddress = scalarType('EmailAddress');

type Resolvers<Context> = Record<string, GraphQLFieldResolver<unknown, Context>>;

/** The fixture's mutations, opted in to MCP as the tests need them. */
function mutationType<Context>(resolvers: Resolvers<Context>) {
	return new GraphQLObjectType<unknown, Context>({
		name: 'Mutation',
		fields: {
			renameCommittee: {
				type: committee,
				description: 'Renames a committee.',
				args: {
					conferenceId: { type: new GraphQLNonNull(GraphQLID) },
					id: { type: new GraphQLNonNull(GraphQLID) },
					name: { type: new GraphQLNonNull(GraphQLString) },
					note: { type: GraphQLString }
				},
				extensions: mcpTool({ textArguments: ['name'], idempotent: true }),
				resolve: resolvers.renameCommittee
			},
			inviteUser: {
				type: user,
				args: {
					conferenceId: { type: new GraphQLNonNull(GraphQLID) },
					email: { type: new GraphQLNonNull(emailAddress) }
				},
				extensions: mcpTool(),
				resolve: resolvers.inviteUser
			},
			publishCommittee: {
				type: GraphQLBoolean,
				args: { id: { type: new GraphQLNonNull(GraphQLID) } },
				extensions: mcpTool({ outward: true }),
				resolve: resolvers.publishCommittee
			},
			deleteCommittee: {
				type: GraphQLBoolean,
				args: { id: { type: new GraphQLNonNull(GraphQLID) } },
				resolve: resolvers.deleteCommittee
			}
		}
	});
}

/** The fixture as an executable schema, its root fields answered by `resolvers`. */
export function fixtureSchemaWith<Context>({
	query = {},
	mutation = {}
}: {
	query?: Resolvers<Context>;
	mutation?: Resolvers<Context>;
}) {
	const baseQuery = base.getQueryType();
	if (!baseQuery) throw new Error('no query type');
	const config = baseQuery.toConfig();
	const queryType = new GraphQLObjectType<unknown, Context>({
		name: 'Query',
		fields: Object.fromEntries(
			Object.entries(config.fields).map(([name, field]) => [
				name,
				{ ...field, resolve: query[name] }
			])
		)
	});
	return new GraphQLSchema({
		query: queryType,
		mutation: mutationType(mutation),
		types: Object.values(base.getTypeMap()).filter((type) => type !== baseQuery)
	});
}

export const fixtureSchema = fixtureSchemaWith({});

const fixtureTable = classificationTable({
	types: {
		User: { redacted: ['name', 'email'] },
		Stats: { aggregate: ['diet'] }
	},
	fallback: 'visible'
});

export const fixturePolicy = dataPolicy({
	classify: fixtureTable.classify,
	freeArgumentAllowed: ({ typeName, fieldName, argumentName }) =>
		`${typeName}.${fieldName}.${argumentName}` === 'Query.searchCommittees.term',
	personalScalars: ['EmailAddress']
});

/** A document and its one operation. */
export function operationOf(query: string) {
	const document = parse(query);
	const operation = document.definitions.find(
		(definition): definition is OperationDefinitionNode => definition.kind === 'OperationDefinition'
	);
	if (!operation) throw new Error('no operation');
	return { document, operation };
}
