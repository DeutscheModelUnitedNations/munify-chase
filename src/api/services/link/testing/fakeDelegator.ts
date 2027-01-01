import type { DelegatorClient } from '../delegatorRemote';

/**
 * A DELEGATOR in memory for the worker's tests: tables a test changes, live queries that answer
 * them again after `changed()`, and ways to fail. It understands the filters the link uses.
 */

type Row = { id: string } & Record<string, unknown>;
type Where = Record<string, unknown>;
type Args = { __args?: { where?: Where; limit?: number; offset?: number } };

const TABLES = [
	'conferences',
	'committees',
	'committeeAgendaItems',
	'conferenceRoles',
	'teamMembers',
	'delegations',
	'delegationMembers',
	'singleParticipants',
	'conferenceSupervisors',
	'conferenceParticipants',
	'users',
	'papers'
] as const;
type Table = (typeof TABLES)[number];

/** The lists the link asks for within a row; what DELEGATOR takes for one without a limit. */
const NESTED_LISTS = ['roles', 'versions'];
const DEFAULT_LIMIT = 1000;
const MAX_ROWS = 250_000;

/** How many rows a request could answer, as DELEGATOR counts them: every list at its limit. */
function countRows({ __args: { limit = DEFAULT_LIMIT } = {}, ...selection }: Args): number {
	const nested = Object.entries(selection as Record<string, Args>)
		.filter(([key]) => NESTED_LISTS.includes(key))
		.map(([, list]) => countRows(list));
	return limit * (1 + nested.reduce((sum, rows) => sum + rows, 0));
}

function matchesValue(value: unknown, condition: unknown): boolean {
	if (typeof condition !== 'object' || condition === null) return value === condition;
	return Object.entries(condition).every(([key, wanted]) => {
		if (key === 'eq') return value === wanted;
		if (key === 'in') return (wanted as unknown[]).includes(value);
		if (key === 'isNotNull') return (value != null) === wanted;
		// a relation: one row, or some among several
		const related = Array.isArray(value) ? value : [value];
		return related.some((row) => row != null && matchesValue((row as Row)[key], wanted));
	});
}

export function fakeDelegator() {
	const tables = Object.fromEntries(TABLES.map((name) => [name, []])) as unknown as Record<
		Table,
		Row[]
	>;
	const listeners = new Map<Table, Set<() => void>>(TABLES.map((name) => [name, new Set()]));
	let failure: Error | undefined;
	/** Whether the link still has its role: without it, every list is empty. */
	let mayRead = true;
	const asked: Table[] = [];

	const answer = (name: Table, input: Args) => {
		const { __args: args = {} } = input;
		if (failure) throw failure;
		if (countRows(input) > MAX_ROWS) throw new Error(`${name}: too many rows asked for`);
		asked.push(name);
		if (!mayRead) return [];
		const { where = {}, offset = 0, limit = DEFAULT_LIMIT } = args;
		return tables[name]
			.filter((row) => matchesValue(row, where))
			.sort((a, b) => (a.id < b.id ? -1 : 1))
			.slice(offset, offset + limit)
			.map((row) => structuredClone(row));
	};

	/** What single queries wait for before they are answered. */
	let held: Promise<void> = Promise.resolve();
	const query = (name: Table) => (input: Args) => held.then(() => answer(name, input));
	const liveQuery = (name: Table) => (input: Args) => {
		const subscribers = new Set<(rows: Row[]) => void>();
		const tell = () => {
			if (failure) return;
			const rows = answer(name, input);
			for (const next of subscribers) next(rows);
		};
		const first = Promise.resolve().then(() => answer(name, input));
		return Object.assign(first, {
			subscribe: (next: (rows: Row[]) => void) => {
				subscribers.add(next);
				listeners.get(name)?.add(tell);
				void first.then((rows) => subscribers.has(next) && next(rows)).catch(() => undefined);
				return () => {
					subscribers.delete(next);
					listeners.get(name)?.delete(tell);
				};
			}
		});
	};

	const each = <T>(make: (name: Table) => T) =>
		Object.fromEntries(TABLES.map((name) => [name, make(name)]));

	let onConnected: ((again: boolean) => void) | undefined;
	return {
		tables,
		asked,
		client: (options: { onConnected?: (again: boolean) => void }) => {
			onConnected = options.onConnected;
			return {
				subscribe: each(liveQuery),
				query: {
					...each(query),
					signedCodeKeys: () => Promise.resolve([{ kid: 1, publicKey: 'key' }])
				},
				dispose: () => {}
			} as unknown as DelegatorClient;
		},
		/** Announces changes of a table to the live queries on it. */
		changed: (...names: Table[]) => {
			for (const name of names) for (const tell of [...(listeners.get(name) ?? [])]) tell();
		},
		fail: (error: Error | undefined) => {
			failure = error;
		},
		/** Keeps single queries waiting until the function it answers is called. */
		hold: () => {
			let letGo = () => {};
			held = new Promise((resolve) => (letGo = resolve));
			return letGo;
		},
		allow: (allowed: boolean) => {
			mayRead = allowed;
		},
		/** The connection broke and is back. */
		reconnect: () => onConnected?.(true),
		listening: (name: Table) => listeners.get(name)?.size ?? 0
	};
}

/** Fills in one conference: a committee with an agenda item, two countries, a delegate, a lead. */
export function addConference(
	{ tables }: Pick<ReturnType<typeof fakeDelegator>, 'tables'>,
	{ id = 'mun', state = 'ACTIVE' }: { id?: string; state?: string } = {}
) {
	const conferenceId = id;
	const conference = { id };
	const row = (name: string) => `${id}-${name}`;
	const person = (name: string) => ({
		id: row(name),
		email: `${row(name)}@example.org`,
		givenName: name,
		familyName: 'X'
	});
	tables.conferences.push({
		id,
		title: `Conference ${id}`,
		location: null,
		startConference: new Date('2027-03-01T08:00:00Z'),
		endConference: new Date('2027-03-04T16:00:00Z'),
		state,
		assignmentReleased: true
	});
	tables.committees.push({
		id: row('ga'),
		conferenceId,
		name: 'General Assembly',
		abbreviation: 'GA',
		roles: [{ id: row('peru') }, { id: row('chad') }]
	});
	tables.committeeAgendaItems.push({
		id: row('climate'),
		title: 'Climate',
		committeeId: row('ga'),
		committee: { conferenceId }
	});
	tables.conferenceRoles.push(
		{ id: row('peru'), conferenceId, kind: 'NATION', nation: { alpha2Code: 'PE' } },
		{ id: row('chad'), conferenceId, kind: 'NATION', nation: { alpha2Code: 'TD' } }
	);
	tables.users.push(person('lead'), person('delegate'));
	tables.teamMembers.push({
		id: row('team-lead'),
		conferenceId,
		role: 'PROJECT_MANAGEMENT',
		userId: row('lead')
	});
	tables.delegations.push({ id: row('delegation'), conferenceId, assignedRoleId: row('peru') });
	tables.conferenceParticipants.push({
		id: row('participant'),
		conferenceId,
		userId: row('delegate'),
		nsaCardNumber: 1
	});
	tables.delegationMembers.push({
		id: row('member'),
		conference,
		delegation: { assignedRoleId: row('peru') },
		delegationId: row('delegation'),
		conferenceParticipantId: row('participant'),
		assignedCommitteeId: row('ga')
	});
}

/** An accepted working paper of the conference's delegation. */
export function workingPaper({
	id = 'paper',
	version = 1,
	conferenceId = 'mun',
	content = { committeeName: 'GA', preamble: [], operative: [] } as unknown
} = {}) {
	return {
		id,
		type: 'WORKING_PAPER',
		delegation: { conferenceId },
		delegationId: `${conferenceId}-delegation`,
		agendaItemId: `${conferenceId}-climate`,
		versions: [{ id: `${id}-v${version}`, version, content }]
	};
}
