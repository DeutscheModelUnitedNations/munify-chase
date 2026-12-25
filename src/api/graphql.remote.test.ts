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
vi.mock('../routes/api/graphql/+server', () => ({
	GET: {
		getEnveloped: () => {
			throw new Error('reached the resolvers');
		}
	}
}));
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

	it('sends every other page to the resolvers', async () => {
		event.requestUrl = 'http://localhost/_app/remote/abc/graphqlQuery';
		const query = gql('query { me { id } }');
		const run: unknown = graphqlQuery;
		if (typeof run !== 'function') throw new Error('graphqlQuery is not a function');
		await expect(run({ query, variables: {} })).rejects.toThrow('reached the resolvers');
	});

	it.each([
		'mutation { deleteConference(id: "a") }',
		'query A { me { id } } mutation B { deleteConference(id: "a") }',
		'subscription { conferences { id } }'
	])('refuses anything but a single query: %s', async (document) => {
		event.requestUrl = 'http://localhost/_app/remote/abc/graphqlQuery';
		const run: unknown = graphqlQuery;
		if (typeof run !== 'function') throw new Error('graphqlQuery is not a function');
		await expect(run({ query: gql(document), variables: {} })).rejects.toMatchObject({
			status: 400
		});
	});
});
