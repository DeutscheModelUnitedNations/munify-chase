import { AsyncLocalStorage } from 'node:async_hooks';
import type { Exchange } from '@urql/core';
import { describe, expect, it } from 'vitest';
import { fromPromise, mergeMap, pipe } from 'wonka';
import { makeSubscription, rumbleExchange } from '@m1212e/rumble/client';
import { createIsolatedClient, createIsolatedSource } from './isolatedOperations';
import type { Subscription } from './rumbleClient/client';
import { schema } from './rumbleClient/schema';

const viewer = new AsyncLocalStorage<string>();

/** Answers with whoever asked, after a moment in which other requests come in. */
const answerViewer: Exchange = () => (operations) =>
	pipe(
		operations,
		mergeMap((operation) =>
			fromPromise(
				(async () => {
					await new Promise((resolve) => setTimeout(resolve, 5));
					return { operation, data: { me: viewer.getStore() }, stale: false, hasNext: false };
				})()
			)
		)
	);

const client = createIsolatedClient({ url: '/api/graphql', exchanges: [answerViewer] });

describe('createIsolatedClient', () => {
	it('gives simultaneous identical queries of different requests their own result', async () => {
		const names = ['anna', 'marie', 'james'];
		const results = await Promise.all(
			names.map((name) => viewer.run(name, () => client.query('{ me }', {}).toPromise()))
		);
		expect(results.map((result) => result.data.me)).toEqual(names);
	});

	it('runs mutations', async () => {
		const result = await viewer.run('anna', () =>
			client.mutation('mutation { me }', {}).toPromise()
		);
		expect(result.data).toEqual({ me: 'anna' });
	});
});

describe('createIsolatedSource', () => {
	/** Answers every query with a conference named after whoever asked. */
	const answerConference: Exchange = () => (operations) =>
		pipe(
			operations,
			mergeMap((operation) =>
				fromPromise(
					(async () => {
						await new Promise((resolve) => setTimeout(resolve, 5));
						const conferences = [{ id: '1', title: viewer.getStore() }];
						return { operation, data: { conferences }, stale: false, hasNext: false };
					})()
				)
			)
		);

	it('gives simultaneous identical live queries of different requests their own result', async () => {
		const subscribe = makeSubscription<Subscription, false>({
			urqlClient: createIsolatedSource({
				url: '/api/graphql',
				exchanges: [answerConference, rumbleExchange]
			}),
			schema
		});
		const names = ['anna', 'marie', 'james'];
		const results = await Promise.all(
			names.map((name) =>
				viewer.run(name, async () => {
					const [conference] = await subscribe.conferences({ id: true, title: true });
					return conference?.title;
				})
			)
		);
		expect(results).toEqual(names);
	});
});
