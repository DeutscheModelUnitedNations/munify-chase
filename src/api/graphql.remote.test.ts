import { gql } from '@urql/core';
import { describe, expect, it, vi } from 'vitest';

const event = vi.hoisted(() => ({ requestUrl: '' }));

vi.mock('$app/server', () => ({
	// A query's event refuses `url` (SvelteKit throws `remote_request_property`)
	getRequestEvent: () => ({
		request: new Request(event.requestUrl),
		get url(): URL {
			throw new Error('Cannot access `event.url` in a query');
		}
	}),
	// The handler itself, marked the way SvelteKit checks a remote module's exports
	query: (_schema: unknown, fn: object) => Object.assign(fn, { __: { type: 'query' } }),
	command: () => Object.assign(() => undefined, { __: { type: 'command' } })
}));
vi.mock('./rumble', () => ({
	r: {
		execute: () => {
			throw new Error('reached the resolvers');
		}
	}
}));
vi.mock('./context', () => ({ context: () => ({}) }));
vi.mock('./handlers/register', () => ({}));
vi.mock('#lib/api/localDemo/seedConference', () => ({
	resolveLocalDemoQuery: () => ({ conference: { id: 'localconference' } })
}));
vi.mock('$app/state', () => ({ page: {} }));

const { graphqlQuery } = await import('./graphql.remote');

describe('graphqlQuery', () => {
	it('answers a demo page from the request it renders, without reading event.url', async () => {
		event.requestUrl = 'http://localhost/app/localconference/participant';
		const query = gql('query { conference(id: "localconference") { id } }');
		// `query` is mocked to hand back the function itself
		const run: unknown = graphqlQuery;
		if (typeof run !== 'function') throw new Error('graphqlQuery is not a function');
		await expect(run({ query, variables: {} })).resolves.toEqual({
			data: { conference: { id: 'localconference' } },
			errors: undefined,
			extensions: undefined
		});
	});

	it.each([
		['a mutation', 'mutation { deleteConference(id: "c") }'],
		[
			'a mutation next to a query',
			'query Read { me { id } } mutation Write { deleteConference(id: "c") }'
		],
		['a subscription', 'subscription { committees { id } }']
	])('refuses %s, which a GET from another site could send', (_case, source) => {
		event.requestUrl = 'http://localhost/_app/remote/abc/graphqlQuery';
		const run: unknown = graphqlQuery;
		if (typeof run !== 'function') throw new Error('graphqlQuery is not a function');
		expect(() => run({ query: gql(source), variables: {} })).toThrow(
			expect.objectContaining({ status: 405 })
		);
	});

	it.each([
		['a definition', { kind: 'Name', value: 'mutation { deleteConference(id: "c") }' }],
		[
			'the name of a query',
			{
				kind: 'OperationDefinition',
				operation: 'query',
				name: { kind: 'Name', value: 'A { a } mutation B' },
				selectionSet: gql('{ b }').definitions[0]
			}
		]
	])('goes by the text that would run, not by %s made to hide a mutation', (_case, definition) => {
		const run: unknown = graphqlQuery;
		if (typeof run !== 'function') throw new Error('graphqlQuery is not a function');
		const query = { kind: 'Document', definitions: [definition] };
		expect(() => run({ query, variables: {} })).toThrow(expect.objectContaining({ status: 405 }));
	});

	it('refuses what is no document', () => {
		const run: unknown = graphqlQuery;
		if (typeof run !== 'function') throw new Error('graphqlQuery is not a function');
		expect(() => run({ query: 'mutation { deleteConference(id: "c") }' })).toThrow(
			expect.objectContaining({ status: 405 })
		);
	});

	it('sends every other page to the resolvers', async () => {
		event.requestUrl = 'http://localhost/_app/remote/abc/graphqlQuery';
		const query = gql('query { me { id } }');
		const run: unknown = graphqlQuery;
		if (typeof run !== 'function') throw new Error('graphqlQuery is not a function');
		await expect(run({ query, variables: {} })).rejects.toThrow('reached the resolvers');
	});
});
