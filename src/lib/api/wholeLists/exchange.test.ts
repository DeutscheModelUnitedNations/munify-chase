import {
	Client,
	CombinedError,
	createRequest,
	formatDocument,
	gql,
	type GraphQLRequest,
	makeOperation,
	type Operation,
	type OperationResult,
	stringifyDocument
} from '@urql/core';
import { print, type OperationDefinitionNode } from 'graphql';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { filter, fromValue, makeSubject, map, mergeMap, pipe, subscribe, tap } from 'wonka';
import { wholeListsExchange } from './exchange';

type Row = { id: string };
type Server = (document: string, variables: Record<string, unknown>) => Record<string, unknown>;

const rows = (count: number, prefix = 'm'): Row[] =>
	Array.from({ length: count }, (_, index) => ({ id: `${prefix}${index}` }));
/** The page a server with `defaultLimit` 100 answers for a document's `offset` */
const page = (all: Row[], document: string, list = '') => {
	const offset = new RegExp(`${list}\\([^)]*offset: (\\d+)`).exec(document)?.[1];
	return all.slice(Number(offset ?? 0), Number(offset ?? 0) + 100);
};

function setup(server: Server) {
	const asked: { text: string; operation: Operation }[] = [];
	const answers: OperationResult[] = [];
	const { source, next } = makeSubject<Operation>();
	const { source: pushes, next: push } = makeSubject<Operation>();
	let failure: CombinedError | undefined;
	const answered = (operation: Operation): OperationResult => ({
		operation,
		data: failure
			? undefined
			: server(stringifyDocument(operation.query), operation.variables ?? {}),
		error: failure,
		stale: false,
		hasNext: false
	});
	const running = new Map<number, Operation>();
	const exchange = wholeListsExchange({
		client: { reexecuteOperation: next } as unknown as Client,
		dispatchDebug: vi.fn(),
		forward: (operations) => {
			pipe(
				operations,
				tap((operation) => {
					if (operation.kind === 'teardown') running.delete(operation.key);
					else {
						running.set(operation.key, operation);
						asked.push({ text: stringifyDocument(operation.query), operation });
						queueMicrotask(() => running.has(operation.key) && push(operation));
					}
				}),
				subscribe(() => {})
			);
			return pipe(
				pushes,
				filter((operation) => running.has(operation.key)),
				map(answered)
			);
		}
	});
	pipe(
		exchange(source),
		subscribe((result) => answers.push(result))
	);
	const sendOperation = (request: GraphQLRequest, kind: Operation['kind'] = 'query') => {
		const operation = makeOperation(kind, request, {
			url: '/graphql',
			requestPolicy: 'network-only'
		});
		next(operation);
		return operation;
	};
	return {
		asked,
		answers,
		running,
		send(document: string, variables = {}, kind: Operation['kind'] = 'query') {
			return sendOperation(createRequest(gql(document), variables), kind);
		},
		sendOperation,
		teardown: (operation: Operation) => next(makeOperation('teardown', operation)),
		/** A change on the server: every running query gets its new answer */
		change: () => [...running.values()].forEach((operation) => push(operation)),
		fail: (error: CombinedError) => {
			failure = error;
		}
	};
}

const settle = () => vi.advanceTimersByTimeAsync(100);

beforeEach(() => {
	vi.useFakeTimers();
});
afterEach(() => {
	vi.useRealTimers();
});

const MEMBERS = `query ($id: ID!) { committee(id: $id) { id name members(orderBy: { id: asc }) { id } } }`;
const membersServer = (state: { members: Row[] }): Server => {
	return (document) => ({
		committee: {
			id: 'c',
			...(document.includes('name') && { name: 'GA' }),
			members: page(state.members, document, 'members')
		}
	});
};
const membersOf = (result: OperationResult | undefined) =>
	(result?.data as { committee: { members: Row[] } }).committee.members;

describe('wholeListsExchange', () => {
	it('asks once for lists shorter than a page', async () => {
		const { send, answers, asked } = setup(membersServer({ members: rows(99) }));
		const operation = send(MEMBERS, { id: 'c' });
		await settle();
		expect(asked).toHaveLength(1);
		expect(answers).toHaveLength(1);
		expect(answers[0].operation).toBe(operation);
		expect(membersOf(answers[0])).toHaveLength(99);
	});

	it('answers once, with every page of a longer list', async () => {
		const { send, answers, asked } = setup(membersServer({ members: rows(250) }));
		send(MEMBERS, { id: 'c' });
		await settle();
		expect(answers).toHaveLength(1);
		expect(membersOf(answers[0])).toEqual(rows(250));
		expect((answers[0].data as { committee: { name: string } }).committee.name).toBe('GA');
		expect(asked).toHaveLength(3);
		// The other pages ask for the list only
		expect(asked[1].text).not.toContain('name');
		expect(asked[1].operation.variables).toEqual({ id: 'c' });
	});

	it('asks for one more page where the last one is full', async () => {
		const { send, answers, asked } = setup(membersServer({ members: rows(200) }));
		send(MEMBERS, { id: 'c' });
		await settle();
		expect(asked).toHaveLength(3);
		expect(membersOf(answers[0])).toHaveLength(200);
	});

	it('follows a live list across the borders of its pages', async () => {
		const state = { members: rows(100) };
		const { send, answers, change, running } = setup(membersServer(state));
		send(MEMBERS, { id: 'c' });
		await settle();
		expect(running.size).toBe(2);

		state.members = rows(201);
		change();
		await settle();
		expect(membersOf(answers.at(-1))).toEqual(rows(201));
		expect(running.size).toBe(3);

		state.members = rows(201).slice(150);
		change();
		await settle();
		expect(membersOf(answers.at(-1))).toEqual(rows(201).slice(150));
		expect(running.size).toBe(1);
	});

	it('answers one change of several pages once, without rows twice', async () => {
		const state = { members: rows(150) };
		const { send, answers, change } = setup(membersServer(state));
		send(MEMBERS, { id: 'c' });
		await settle();
		state.members = rows(150).slice(1);
		change();
		await settle();
		expect(answers).toHaveLength(2);
		expect(membersOf(answers[1])).toEqual(rows(150).slice(1));
	});

	it('sorts a list that is longer than a page and comes unsorted', async () => {
		const { send, answers, asked } = setup((document) => ({
			committees: page(rows(120, 'c'), document, 'committees')
		}));
		send('query { committees { id } }');
		await settle();
		expect(asked[0].text).not.toContain('orderBy');
		expect(asked[1].text).toContain('createdAt: asc');
		expect(asked[2].text).toMatch(/createdAt: asc[^)]*offset: 100/);
		expect((answers[0].data as { committees: Row[] }).committees).toHaveLength(120);
		expect(answers).toHaveLength(1);
	});

	it('completes lists inside of lists, whatever page they are on', async () => {
		const committees = rows(130, 'c').map(({ id }) => ({
			id,
			members: rows(id === 'c3' || id === 'c120' ? 110 : 1, `${id}-`)
		}));
		const { send, answers } = setup((document) => {
			const all = document.replace(/members\([^)]*\)/, '');
			return {
				committees: page(committees, all, 'committees').map((committee) => ({
					id: committee.id,
					members: page((committee as (typeof committees)[0]).members, document, 'members')
				}))
			};
		});
		send('query { committees(orderBy: { id: asc }) { id members(orderBy: { id: asc }) { id } } }');
		await settle();
		expect(answers).toHaveLength(1);
		expect(answers[0].data).toEqual({ committees });
	});

	it('asks for the document the cache made, with its type names', async () => {
		const { asked, sendOperation } = setup(membersServer({ members: rows(101) }));
		const request = createRequest(gql(MEMBERS), { id: 'c' });
		sendOperation({ ...request, query: formatDocument(request.query) });
		await settle();
		for (const { operation } of asked) expect(print(operation.query)).toContain('__typename');
	});

	it('leaves lists with a limit alone', async () => {
		const { send, answers, asked } = setup((document) => ({
			committees: page(rows(120, 'c'), document)
		}));
		send('query { committees(limit: 100) { id } }');
		await settle();
		expect(asked).toHaveLength(1);
		expect((answers[0].data as { committees: Row[] }).committees).toHaveLength(100);
	});

	it('leaves out what may be cut of a mutation, not its own list', async () => {
		const { send, answers } = setup(() => ({
			updateSpeakersList: { id: 'l', speakers: rows(100) },
			setPresenceForCommitteeMembers: rows(100)
		}));
		send(
			'mutation { updateSpeakersList(id: "l") { id speakers { id } } setPresenceForCommitteeMembers(ids: [], present: true) { id } }',
			{},
			'mutation'
		);
		await settle();
		expect(answers[0].data).toEqual({
			updateSpeakersList: { id: 'l' },
			setPresenceForCommitteeMembers: rows(100)
		});
	});

	it('answers with the error of any page, and with data again after it', async () => {
		const { send, answers, change, fail } = setup(membersServer({ members: rows(150) }));
		send(MEMBERS, { id: 'c' });
		await settle();
		fail(new CombinedError({ networkError: new Error('offline') }));
		change();
		await settle();
		expect(answers.at(-1)?.error?.message).toContain('offline');
		expect(answers.at(-1)?.data).toBeUndefined();
	});

	it('stops every page with the query', async () => {
		const { send, answers, change, running, teardown } = setup(
			membersServer({ members: rows(250) })
		);
		const operation = send(MEMBERS, { id: 'c' });
		await settle();
		expect(running.size).toBe(3);
		teardown(operation);
		expect(running.size).toBe(0);
		change();
		await settle();
		expect(answers).toHaveLength(1);
	});

	it('declares only the variables a page uses', async () => {
		const { send, asked } = setup((document) => ({
			committee: { id: 'c', members: page(rows(101), document, 'members'), agendaItems: [] }
		}));
		send(
			`query ($id: ID!, $where: AgendaItemWhereInputArgument) {
				committee(id: $id) { id members(orderBy: { id: asc }) { id } agendaItems(where: $where) { id } }
			}`,
			{ id: 'c', where: {} }
		);
		await settle();
		const definition = asked[1].operation.query.definitions[0] as OperationDefinitionNode;
		expect(definition.variableDefinitions).toHaveLength(1);
		expect(asked[1].operation.variables).toEqual({ id: 'c' });
	});

	it('works above an exchange that answers at once', async () => {
		vi.useRealTimers();
		const client = new Client({
			url: '/graphql',
			preferGetMethod: false,
			exchanges: [
				wholeListsExchange,
				() => (operations) =>
					pipe(
						operations,
						filter(({ kind }) => kind !== 'teardown'),
						mergeMap((operation) =>
							fromValue<OperationResult>({
								operation,
								data: { committees: page(rows(150, 'c'), stringifyDocument(operation.query)) },
								stale: false,
								hasNext: false
							})
						)
					)
			]
		});
		const { data } = await client.query('query { committees { id } }', {}).toPromise();
		expect(data.committees).toHaveLength(150);
	});
});
