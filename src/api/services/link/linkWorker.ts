import { db, schema } from '#api/db/db';
import { and, eq, sql } from 'drizzle-orm';
import {
	conferenceChange,
	conferenceNotes,
	leftOutWarning,
	openConferences,
	tablesToAskAgain,
	type ConferenceRow
} from './conferenceRows';
import { watchConferenceTables, type ConferenceTables } from './conferenceTables';
import { createDelegatorClient, type DelegatorClient } from './delegatorRemote';
import { joinTables } from './joinTables';
import { instanceLinkPubsub } from './linkPubsub';
import { followSyncRequests } from './linkSync';
import { instanceSignals } from '#api/rumble';
import { logger } from '#lib/logger';
import { linkAccessToken, linkConfig } from './linkAuth';
import { syncLinkRow } from './linkState';
import { createRetries } from './conferenceRetries';
import { createGate, liveTable } from './liveTable';
import { mirrorConference } from './mirror';
import { reconcileConference, releaseConferencesExcept } from './reconcile';
import { createReleaseTurns } from './releaseTurns';
import { syncWorkingPapers } from './workingPaperSync';

/**
 * The link worker (`docs/plans/delegator-link.md`): mirrors every DELEGATOR conference that has not
 * ended. It runs in one app process at a time (a Postgres advisory lock) and keeps DELEGATOR's
 * tables of each conference in memory through live queries (`conferenceTables.ts`): a change
 * answers with the rows of the table it touched, the mirror is worked out from memory, and only the
 * rows that differ from CHASE's are written. The stream's (re)connect asks every table again,
 * since changes may have been missed while it was down. There is no timer: a dead stream is
 * noticed by the transport, and the reconnect catches up. "Sync now" (`linkSync.ts`) does the same
 * on request.
 */

/** pg advisory lock key for the worker, any constant no other lock uses. */
const LEADER_LOCK_KEY = 4_812_771;
/** A change usually touches several tables at once; one write after it is enough. */
const DEBOUNCE_MS = 400;
/** Under constant changes, a conference is still written this often. */
const DEBOUNCE_MAX_MS = 5_000;
/** The wait before the worker starts again after it stopped on an error. */
const RESTART_MS = 10_000;
/** First answers awaited at once, so starting up does not ask DELEGATOR for everything at once. */
const FIRST_ANSWERS_AT_ONCE = 4;
/** While DELEGATOR refuses the link token, it is asked again this often. */
const REFUSED_RETRY_MS = 60_000;

const CONFERENCE = {
	title: true,
	location: true,
	startConference: true,
	endConference: true,
	state: true,
	assignmentReleased: true
} as const;

type Running = { stop: () => void };

let running: Running | undefined;

/**
 * On server start: brings the link's row in line with the configuration and starts syncing. A
 * database that is not there yet, or goes away later, is waited for.
 */
export async function resumeLinkWorker(): Promise<Running> {
	let restart: ReturnType<typeof setTimeout> | undefined;
	let stopped = false;
	const again = (error: unknown) => {
		logger.error('The link worker stopped, and starts again shortly', error);
		running?.stop();
		running = undefined;
		clearTimeout(restart);
		if (!stopped) restart = setTimeout(() => void start(), RESTART_MS);
	};
	const start = async () => {
		try {
			if ((await syncLinkRow()) && !stopped) running ??= runWorker(again);
		} catch (error) {
			again(error);
		}
	};
	await start();
	return {
		stop: () => {
			stopped = true;
			clearTimeout(restart);
			running?.stop();
			running = undefined;
		}
	};
}

function runWorker(onLost: (error: unknown) => void): Running {
	let stopped = false;
	const cleanups: (() => void)[] = [];
	const lost = (error: unknown) => {
		if (!stopped) onLost(error);
	};
	const stop = () => {
		stopped = true;
		for (const cleanup of cleanups.splice(0).reverse()) cleanup();
	};

	(async () => {
		if (!(await awaitLeadership({ cleanups, onLost: lost }))) return;
		if (stopped) return stop();

		const active = await activeLink();
		if (!active || stopped) return stop();
		const { config, link } = active;

		const conferences = new Map<string, ConferenceRow>();
		const watches = new Map<string, ConferenceTables>();
		/** Per conference, the ids rows pointed at that were missing and have been asked for again. */
		const askedAgain = new Map<string, Set<string>>();
		const timers = new Map<string, { timer: ReturnType<typeof setTimeout>; since: number }>();
		const retries = createRetries((conferenceId) => run(conferenceId));
		cleanups.push(() => {
			retries.stop();
			for (const { timer } of timers.values()) clearTimeout(timer);
			for (const watch of watches.values()) watch.stop();
		});

		// A live query's answer may fail (DELEGATOR unreachable, a rule refusing): that is noted on the
		// link, never left to crash the app. A first answer is asked again, an update waits for the next.
		const failed = (error: unknown) => {
			if (!stopped) void recordError({ linkId: link.id, error });
		};

		let reconnected = () => {};
		const remote: DelegatorClient = createDelegatorClient({
			url: config.remoteUrl,
			token: () => linkAccessToken(config),
			onError: failed,
			onConnected: () => {
				void storeIdentityKey({ remote, linkId: link.id });
				reconnected();
			}
		});
		cleanups.push(() => remote.dispose());

		/** A conference whose tables have all answered, with them. */
		const answered = (conferenceId: string) => {
			const watch = watches.get(conferenceId);
			const conference = conferences.get(conferenceId);
			return watch?.ready() && conference ? { watch, conference } : undefined;
		};

		/** Brings one conference's mirror up to what the tables hold, once they all answered. */
		const apply = async (conferenceId: string) => {
			const ready = answered(conferenceId);
			if (!ready) return;
			const { watch, conference } = ready;
			const { source, papers, missing } = joinTables({ conference, tables: watch.tables() });

			const { stale, stillMissing } = tablesToAskAgain({
				missing,
				asked: askedAgain.get(conferenceId) ?? new Set()
			});
			askedAgain.set(conferenceId, stillMissing);
			if (stale.length > 0) return watch.refresh(stale);

			await writeMirror({ conferenceId, source, papers, missing });
		};

		// DELEGATOR answers a caller it doesn't take for the link (the token was revoked, its provider
		// is misconfigured) like anybody: the public conferences, without their people. Mirroring that
		// would delete everybody, so nothing is written until every table answered to the link again.
		let refusedRetry: ReturnType<typeof setTimeout> | undefined;
		cleanups.push(() => clearTimeout(refusedRetry));
		const waitForLink = () => {
			clearTimeout(refusedRetry);
			refusedRetry = setTimeout(async () => {
				const recognised = await recognisesLink(remote).catch(() => false);
				if (stopped) return;
				if (recognised) reconnected();
				else waitForLink();
			}, REFUSED_RETRY_MS);
		};
		const mayWrite = async (conferenceId: string) => {
			if (refusedRetry) return false;
			if ((await recognisesLink(remote)) || !(await hasManagedPeople(conferenceId))) return true;
			if (stopped) return false;
			waitForLink();
			failed(new Error('DELEGATOR does not accept the link token, so nothing is synced'));
			return false;
		};

		const turns = createReleaseTurns();
		const notes = conferenceNotes();
		const writeMirror = async ({
			conferenceId,
			source,
			papers,
			missing
		}: { conferenceId: string } & Pick<
			ReturnType<typeof joinTables>,
			'source' | 'papers' | 'missing'
		>) => {
			try {
				const offered = await stillOffered(conferenceId);
				// another instance may hold the lock by now, and know better
				if (stopped) return;
				if (!offered) {
					// released once the list says so as well, else tried again
					retries.failed(conferenceId);
					return conferenceList.refresh();
				}
				if (!(await mayWrite(conferenceId)) || stopped) return;
				const mirrored = await turns.mirror({
					wanted: () => !stopped && conferences.has(conferenceId),
					run: () => reconcileConference(mirrorConference(source))
				});
				if (!mirrored || stopped) return;
				// after the mirror: a draft needs its committee, agenda item and seat in place
				await syncWorkingPapers({ remote, conferenceId, papers });
				if (stopped) return;
				retries.done(conferenceId);
				const warning = leftOutWarning({ title: source.conference.title, missing });
				if (warning) logger.warn('Rows were left out of a conference', { conferenceId, warning });
				notes.note({ conferenceId, text: warning });
				await db
					.update(schema.instanceLink)
					.set({ lastEventAt: new Date(), lastReconcileAt: new Date(), lastError: notes.text() })
					.where(eq(schema.instanceLink.id, link.id));
				instanceLinkPubsub.updated(link.id);
			} catch (error) {
				if (stopped || !conferences.has(conferenceId)) return;
				retries.failed(conferenceId);
				notes.note({ conferenceId, text: `${source.conference.title}: ${messageOf(error)}` });
				await recordError({ linkId: link.id, error, text: notes.text() });
			}
		};

		/**
		 * Asked right before writing: the tables of a conference just deleted in DELEGATOR, or of a
		 * link that lost its role there, may answer empty before the list of conferences tells.
		 */
		const stillOffered = async (conferenceId: string) => {
			const rows = await remote.query.conferences({
				__args: { where: { id: { eq: conferenceId } } },
				...CONFERENCE
			});
			return openConferences(rows).has(conferenceId);
		};

		// One write per conference at a time: two at once would both create what is new. A change
		// meanwhile asks for one more pass afterwards.
		const applying = new Set<string>();
		const again = new Set<string>();
		const run = (conferenceId: string) => {
			if (applying.has(conferenceId)) {
				again.add(conferenceId);
				return;
			}
			applying.add(conferenceId);
			void apply(conferenceId)
				.catch((error) => {
					retries.failed(conferenceId);
					return failed(error);
				})
				.finally(() => {
					applying.delete(conferenceId);
					if (again.delete(conferenceId) && !stopped) run(conferenceId);
				});
		};

		const schedule = (conferenceId: string) => {
			const waiting = timers.get(conferenceId);
			clearTimeout(waiting?.timer);
			const since = waiting?.since ?? Date.now();
			const wait = Math.min(DEBOUNCE_MS, Math.max(0, since + DEBOUNCE_MAX_MS - Date.now()));
			const timer = setTimeout(() => {
				timers.delete(conferenceId);
				if (!stopped) run(conferenceId);
			}, wait);
			timers.set(conferenceId, { timer, since });
		};

		const gate = createGate(FIRST_ANSWERS_AT_ONCE);
		const watch = (conferenceId: string) =>
			watchConferenceTables({
				remote,
				conferenceId,
				onChange: () => schedule(conferenceId),
				onError: failed,
				gate
			});

		// DELEGATOR shows the link the conferences it mirrors; a public one that has ended may still be
		// readable, so the state decides. Set up again on every (re)connect: a first answer that failed
		// (the other side was away) leaves no watch behind otherwise.
		/** Conferences that ended or went away: their watch stops and CHASE keeps them as they are. */
		const release = (current: ReadonlyMap<string, ConferenceRow>) => {
			for (const [conferenceId, tables] of watches) {
				if (current.has(conferenceId)) continue;
				tables.stop();
				watches.delete(conferenceId);
				conferences.delete(conferenceId);
				askedAgain.delete(conferenceId);
				retries.done(conferenceId);
				notes.note({ conferenceId, text: undefined });
			}
			// goes by `conferences`, which `follow` keeps current, so one offered again is left alone;
			// a worker that stopped before its turn, or between two conferences, releases nothing more
			const kept = { has: (id: string) => stopped || conferences.has(id) };
			void turns.release(() => releaseConferencesExcept(kept)).catch(failed);
		};

		const follow = (row: ConferenceRow) => {
			const change = conferenceChange({ before: conferences.get(row.id), row });
			conferences.set(row.id, row);
			const tables = watches.get(row.id);
			if (!tables) return void watches.set(row.id, watch(row.id));
			if (change.refresh) tables.refresh();
			if (change.write) schedule(row.id);
		};

		const conferenceList = liveTable<ConferenceRow>({
			watchPage: (page) =>
				remote.subscribe.conferences({ __args: { ...page, where: {} }, ...CONFERENCE }),
			readIds: (ids) =>
				remote.query.conferences({ __args: { where: { id: { in: ids } } }, ...CONFERENCE }),
			onChange: () => {
				if (conferenceList.rows().length === 0) return void nothingOffered(link.id);
				const current = openConferences(conferenceList.rows());
				release(current);
				for (const row of current.values()) follow(row);
			},
			onError: failed
		});
		cleanups.push(() => conferenceList.stop());
		// A stream that broke takes the subscriptions on it along, so every table is asked again
		const readAll = () => {
			// rows still missing get their one more ask (`tablesToAskAgain`) again
			askedAgain.clear();
			clearTimeout(refusedRetry);
			refusedRetry = undefined;
			for (const tables of watches.values()) tables.refresh();
			conferenceList.refresh();
		};
		reconnected = readAll;
		// "Sync now", asked on whichever instance (`requestLinkSync`), reaches this one as a signal
		cleanups.push(
			followSyncRequests({
				requests: instanceSignals.subscribe('linkSyncRequested'),
				sync: () => {
					if (!stopped) readAll();
				}
			})
		);
	})().catch(lost);

	return { stop };
}

/**
 * Waits until this process holds the worker's lock, which the instance holding it now gives up
 * when it stops or dies. False where there is no database to hold it on.
 */
async function awaitLeadership({
	cleanups,
	onLost
}: {
	cleanups: (() => void)[];
	/** The connection broke, and the lock with it: another instance may hold it by now. */
	onLost: (error: unknown) => void;
}) {
	// a string under `drizzle.mock()`, which only `vite build` uses
	if (typeof db.$client === 'string') return false;
	const leadership = await db.$client.connect();
	let broken = false;
	// without a listener, a lost connection would end the whole process
	leadership.on('error', (error) => {
		broken = true;
		onLost(error);
	});
	cleanups.push(() => {
		if (broken) return leadership.release(true);
		leadership.query('select pg_advisory_unlock($1)', [LEADER_LOCK_KEY]).then(
			() => leadership.release(),
			() => leadership.release(true)
		);
	});
	await leadership.query('select pg_advisory_lock($1)', [LEADER_LOCK_KEY]);
	return true;
}

/** Whether DELEGATOR takes us for the link: nobody else is shown every conference's team. */
async function recognisesLink(remote: DelegatorClient) {
	return (await remote.query.teamMembers({ __args: { limit: 1 }, id: true })).length > 0;
}

/** Whether CHASE holds people of the conference that DELEGATOR brought. */
async function hasManagedPeople(conferenceId: string) {
	return !!(await db.query.conferenceUser.findFirst({
		where: { conferenceId, managedByDelegator: true },
		columns: { id: true }
	}));
}

/** The configured link and its row, or undefined while there is none. */
async function activeLink() {
	const config = linkConfig();
	const link = await db.query.instanceLink.findFirst({ columns: { id: true } });
	return config && link ? { config, link } : undefined;
}

/**
 * Keeps DELEGATOR's public keys, which the scanners check nametags and cards against offline.
 * Read on every (re)connect: they only change when DELEGATOR rotates them.
 */
async function storeIdentityKey({ remote, linkId }: { remote: DelegatorClient; linkId: string }) {
	try {
		const published = await remote.query.signedCodeKeys({ kid: true, publicKey: true });
		const keys = published.map(({ kid, publicKey }) => ({ kid, publicKey }));
		const updated = await db
			.update(schema.instanceLink)
			.set({ remoteSigningKeys: keys })
			.where(
				and(
					eq(schema.instanceLink.id, linkId),
					sql`${schema.instanceLink.remoteSigningKeys} is distinct from ${JSON.stringify(keys)}::jsonb`
				)
			)
			.returning({ id: schema.instanceLink.id });
		if (updated.length > 0) instanceLinkPubsub.updated(linkId);
	} catch (error) {
		await recordError({ linkId, error });
	}
}

/**
 * A link that lost its role in DELEGATOR sees no conference at all, just as if all were deleted.
 * The conferences here stay as they are, locked, until somebody looks.
 */
async function nothingOffered(linkId: string) {
	const synced = await db.query.conference
		.findFirst({ where: { managedByDelegator: true }, columns: { id: true } })
		.catch(() => undefined);
	if (!synced) return;
	const error = new Error(
		'DELEGATOR shows no conferences any more, so nothing is synced. Check that the link still has its role there.'
	);
	await recordError({ linkId, error });
}

function messageOf(error: unknown) {
	return error instanceof Error ? error.message : String(error);
}

/** Notes on the link why something failed; `text` names it together with what else is wrong. */
async function recordError({
	linkId,
	error,
	text
}: {
	linkId: string;
	error: unknown;
	text?: string | null;
}) {
	logger.error('Syncing from DELEGATOR failed', error);
	await db
		.update(schema.instanceLink)
		.set({ lastError: text ?? messageOf(error) })
		.where(eq(schema.instanceLink.id, linkId))
		.catch(() => undefined);
	instanceLinkPubsub.updated(linkId);
}
