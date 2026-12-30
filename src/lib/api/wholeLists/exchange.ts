import {
	type Client,
	type Exchange,
	makeOperation,
	type Operation,
	type OperationResult
} from '@urql/core';
import type { DocumentNode } from 'graphql';
import {
	filter,
	make,
	makeSubject,
	map,
	merge,
	mergeMap,
	onEnd,
	pipe,
	share,
	type Source,
	subscribe,
	type Subscription,
	takeUntil
} from 'wonka';
import {
	declaredVariables,
	isFull,
	type ListPath,
	nextPage,
	pagedLists,
	sorted,
	withoutFullLists,
	withPage
} from './lists';

/**
 * How long a change waits for the changes of the other pages, in milliseconds. A row that is
 * deleted moves the others up by one, and every page brings its own part of that.
 */
const SETTLE_MS = 20;

/** Keys of the pages' operations, apart from urql's (positive) and rumble's (small negative ones) */
let lastKey = -(2 ** 40);

type Answer = Pick<OperationResult, 'data' | 'error' | 'extensions'>;
type Ask = (document: DocumentNode) => Source<Answer>;

/**
 * Makes every list of a query whole: the server cuts lists after `LIST_PAGE_SIZE` rows, so this
 * loads page after page until one isn't full, and answers the query once it has them all. The
 * pages of a live query are live too, also when the list grows into a new one.
 *
 * A list with a `limit` is meant as a part and stays as it is, see `createFeed`.
 *
 * Goes below everything that answers or caches queries and above what talks to the API, so the
 * cache only ever sees whole lists.
 */
export const wholeListsExchange: Exchange =
	({ client, forward }) =>
	(incoming) => {
		const operations = share(incoming);
		const { source: requests, next: send } = makeSubject<Operation>();
		const results = share(
			forward(
				merge([
					pipe(
						operations,
						filter((operation) => !isPaged(operation))
					),
					requests
				])
			)
		);
		const parts = new Set<number>();

		const whole = pipe(
			operations,
			filter(isPaged),
			mergeMap((query) => {
				const ask: Ask = (document) =>
					askPart(document, { query, operations, results, send, parts, client });
				return pipe(
					wholeAnswer(query.query, ask),
					map((answer): OperationResult => ({
						...answer,
						operation: query,
						stale: false,
						hasNext: false
					})),
					// The same query again asks anew, its teardown ends it
					takeUntil(
						pipe(
							operations,
							filter(({ key }) => key === query.key)
						)
					)
				);
			})
		);
		const others = pipe(
			results,
			filter(({ operation }) => !parts.has(operation.key)),
			map((result) => (result.operation.kind === 'mutation' ? withoutCutLists(result) : result))
		);
		return merge([others, whole]);
	};

/**
 * A mutation's result without its full lists: they may be cut, and the cache would take the cut
 * list for the whole one. So it keeps the list it has until the live queries bring the new one.
 */
const withoutCutLists = (result: OperationResult): OperationResult => ({
	...result,
	data: pagedLists(result.operation.query).reduce(
		(data, { path }) => withoutFullLists(data, path),
		result.data
	)
});

const isPaged = ({ kind, query }: Operation) => kind === 'query' && pagedLists(query).length > 0;

type Transport = {
	query: Operation;
	operations: Source<Operation>;
	results: Source<OperationResult>;
	send: (operation: Operation) => void;
	parts: Set<number>;
	client: Client;
};

/** Sends `document` with the context of `query` to the exchanges below and gives its results */
function askPart(
	document: DocumentNode,
	{ query, operations, results, send, parts, client }: Transport
): Source<OperationResult> {
	return make((observer) => {
		const variables = declaredVariables(document, query.variables ?? {});
		const operation = makeOperation(
			'query',
			{ key: --lastKey, query: document, variables, extensions: query.extensions },
			query.context
		);
		parts.add(operation.key);
		let isStopped = false;
		const running = pipe(
			results,
			filter((result) => result.operation.key === operation.key),
			takeUntil(
				pipe(
					operations,
					filter(({ key }) => key === operation.key)
				)
			),
			// An exchange below gave the request up, which ends the whole query
			onEnd(() => {
				if (!isStopped) client.reexecuteOperation(makeOperation('teardown', query));
			}),
			subscribe((result) => observer.next(result))
		);
		// Not while the query itself is being handed on: an exchange that answers at once, as for the
		// offline demo on the server, would answer before anyone listens
		queueMicrotask(() => {
			if (!isStopped) send(operation);
		});
		return () => {
			isStopped = true;
			running.unsubscribe();
			send(makeOperation('teardown', operation));
			parts.delete(operation.key);
		};
	});
}

/** The answers to `document` with all its lists whole */
function wholeAnswer(document: DocumentNode, ask: Ask): Source<Answer> {
	return make((observer) => {
		type Page = { path: ListPath; answer?: Answer; stop: () => void };
		const pages = new Map<string, Page>();
		let current = document;
		let first: Answer | undefined;
		let hasAnswered = false;
		let stopFirst = () => {};
		let settling: ReturnType<typeof setTimeout> | undefined;

		const answer = () => {
			if (!first) return;
			const all = [...pages.values()];
			const failed = [first, ...all.map((page) => page.answer)].find((part) => part?.error);
			if (failed) {
				observer.next({ ...failed, data: undefined });
				return;
			}
			if (all.some((page) => !page.answer)) return;
			hasAnswered = true;
			observer.next({
				...first,
				data: all.reduce((data, page) => withPage(data, page.answer!.data, page.path), first.data)
			});
		};
		const answerSoon = () => {
			clearTimeout(settling);
			if (hasAnswered && pages.size > 0) settling = setTimeout(answer, SETTLE_MS);
			else answer();
		};

		const startFirst = () => {
			first = undefined;
			let isStopped = false;
			let running: Subscription | undefined = undefined as Subscription | undefined;
			stopFirst = () => {
				isStopped = true;
				running?.unsubscribe();
			};
			running = pipe(
				ask(current),
				subscribe((result) => {
					if (isStopped) return;
					first = result;
					if (result.data && !result.error && !followPages(result.data)) return;
					answerSoon();
				})
			);
			if (isStopped) running.unsubscribe();
		};

		/** Starts and stops pages as `data` needs them, false where it asks the first one anew */
		const followPages = (data: unknown): boolean => {
			const lists = pagedLists(current);
			const full = lists.filter(({ path }) => isFull(data, path));
			if (full.some(({ missingOrder }) => missingOrder)) {
				// Pages of an unsorted list may repeat rows and miss others
				current = sorted(current, full);
				stopFirst();
				startFirst();
				return false;
			}
			const needed = new Set(full.map(({ path }) => path.join('.')));
			for (const [key, page] of pages) {
				if (needed.has(key)) continue;
				page.stop();
				pages.delete(key);
			}
			for (const list of full) {
				const key = list.path.join('.');
				if (!pages.has(key)) startPage(key, list.path, nextPage(current, list));
			}
			return true;
		};

		const startPage = (key: string, path: ListPath, pageDocument: DocumentNode) => {
			const page: Page = { path, stop: () => {} };
			pages.set(key, page);
			const running = pipe(
				// The page's own next page and the lists inside of it
				wholeAnswer(pageDocument, ask),
				subscribe((result) => {
					page.answer = result;
					answerSoon();
				})
			);
			page.stop = running.unsubscribe;
		};

		startFirst();
		return () => {
			clearTimeout(settling);
			stopFirst();
			for (const page of pages.values()) page.stop();
		};
	});
}
