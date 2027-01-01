import { gql } from '@urql/core';
import { describe, expect, it, vi } from 'vitest';

vi.mock('#lib/api/localDemo/seedConference', () => ({
	resolveLocalDemoQuery: () => ({ conference: { id: 'localconference' } })
}));
vi.mock('$app/state', () => ({ page: {} }));

const { localDemoAnswer } = await import('./localDemoAnswer');

describe('localDemoAnswer', () => {
	it('answers queries and mutations on a page of the offline demo', () => {
		const pathname = '/app/localconference/participant';
		const query = gql('query { conference(id: "localconference") { id } }');
		expect(localDemoAnswer({ pathname, query, variables: {} })).toEqual({
			data: { conference: { id: 'localconference' } },
			errors: undefined,
			extensions: undefined
		});
		const mutation = gql('mutation { updateConference(id: "localconference") { id } }');
		expect(localDemoAnswer({ pathname, query: mutation, variables: {} })).toEqual({
			data: null,
			errors: undefined,
			extensions: undefined
		});
	});

	it('leaves every other page to the resolvers', () => {
		const query = gql('query { me { id } }');
		expect(
			localDemoAnswer({ pathname: '/app/c/participant', query, variables: {} })
		).toBeUndefined();
		expect(
			localDemoAnswer({ pathname: '/app/localconference2/x', query, variables: {} })
		).toBeUndefined();
	});
});
