import { redisPubSub, rumble, type PubSub, type TypeRef } from '@m1212e/rumble';
import { db } from './db/db';
import { context } from './context';
import { Redis } from 'ioredis';
import { redis } from './services/redis';
import { createRedisEventTarget } from '@graphql-yoga/redis-event-target';
import { createPubSub } from 'graphql-yoga';
import {
	OTEL_ENDPOINT_URL,
	OTEL_SERVICE_NAME,
	OTEL_SERVICE_VERSION,
	REDIS_URL
} from '$app/env/private';
import { trace } from '@opentelemetry/api';
import type { RequestEvent } from '@sveltejs/kit';
import { dev } from '$app/env';
import { graphqlLogger } from '#lib/logger';
import { socketEvent, type ConnectionParams } from './services/socketEvents';
import { guardedMutation } from './services/kioskWriteGuard';
import { TAURI_ORIGINS } from './services/tauriCors';

let eventTarget: ReturnType<typeof createRedisEventTarget> | undefined;
/** Carries rumble's announcements between this app's instances. */
let announcements: PubSub | undefined;
if (REDIS_URL && redis) {
	const publishClient = redis;
	// a connection that subscribes takes no other commands, so it is one of its own
	const subscribeClient = new Redis(REDIS_URL, { protocol: 2 });

	eventTarget = createRedisEventTarget({
		publishClient,
		subscribeClient
	});
	announcements = redisPubSub({
		publisher: publishClient,
		subscriber: subscribeClient,
		channel: 'chase-rumble'
	});
}

/**
 * Signals between this app's instances, over Redis when there is more than one (the same event
 * target the subscriptions use), in memory otherwise. "Sync now" reaches the instance running the
 * link worker this way (`#api/services/link/linkSync`).
 */
export const instanceSignals = createPubSub<{ linkSyncRequested: [request: { at: string }] }>(
	eventTarget ? { eventTarget } : {}
);

/** A request brings its SvelteKit event (`+server.ts`), a WebSocket connection its parameters. */
type SocketOrRequest = { event?: RequestEvent; connectionParams?: ConnectionParams };

export const r = await rumble({
	db,
	context: async (request, { event, connectionParams }: SocketOrRequest) =>
		context(event ?? (await socketEvent({ request, connectionParams }))),
	defaultLimit: 1000,
	limits: {
		// The deepest query in this app reaches depth 7
		// (committee → activeAgendaItem → speakersList → speakers → committeeMember → representation → name).
		maxDepth: 10,
		// Counts every list with its full `defaultLimit`, multiplied through the nesting, so lists of
		// a thousand would refuse most of this app's queries. Only production enforces it.
		maxRows: null,
		// An imported conference is one message
		maxBodyBytes: 8 * 1024 * 1024
	},
	// The Tauri desktop shell opens its WebSocket from its own origin (`services/tauriCors.ts`),
	// which is an http one on Windows. rumble refuses the upgrade of any other site.
	cors: { origins: TAURI_ORIGINS, credentials: true },
	apiDocs: dev,
	exposeErrors: dev,
	pubsub: announcements,
	// A span per operation and root field, over HTTP and WebSocket (`src/instrumentation.server.ts`).
	// Variables carry personal data, so they stay out of spans and log lines.
	otel: {
		enabled: !!OTEL_ENDPOINT_URL,
		tracer: trace.getTracer(OTEL_SERVICE_NAME, OTEL_SERVICE_VERSION),
		includeVariables: false
	},
	// The trace ids come from the logger itself, on every line (`#lib/logger`)
	logger: { enabled: true, logger: graphqlLogger, includeVariables: false, injectTraceId: false }
});

// Every mutation passes the displays' write guard (`services/kioskWriteGuard.ts`), whatever carries it
const defineMutation = r.mutationField.bind(r);
r.mutationField = ((name, field) =>
	defineMutation(name, {
		...field,
		resolve: guardedMutation(name, field.resolve)
	})) as typeof r.mutationField;

/** What a resolver gets besides its arguments: the caller's context and what they may read and write. */
type ResolverTools = Parameters<Parameters<typeof r.mutationField>[1]['resolve']>[0];

/** The tables as far as the caller's abilities reach. */
export type Guarded = ResolverTools['guarded'];

type TableName = Parameters<typeof r.changed>[0];

/**
 * Announces writes to a table that went past `guarded`, which rumble cannot see, so that live
 * queries read it again.
 */
export function pubsub({ table }: { table: TableName }) {
	return {
		created: () => r.changed(table),
		removed: () => r.changed(table),
		updated: (ids?: string | readonly string[]) =>
			ids === undefined ? r.changed(table) : r.updated(table, typeof ids === 'string' ? [ids] : ids)
	};
}

/** The GraphQL enum rumble makes of a database enum, typed for a field's `args`. */
export function enumOf<V extends string>(dbEnum: {
	enumName: string;
	enumValues: readonly V[];
}): TypeRef<string, V> {
	const name = dbEnum.enumName.replace(/(?:^|_)(\w)/g, (_, letter: string) => letter.toUpperCase());
	return `${name}Enum` as TypeRef<string, V>;
}

type WhereOf<T extends TableName> = NonNullable<Parameters<Guarded[T]['findFirst']>[0]>['where'];

/** The filter argument rumble gives a table's list query, for a field of our own. */
export function whereInputOf<T extends TableName>(table: T) {
	const name = table.charAt(0).toUpperCase() + table.slice(1);
	return `${name}WhereInputArgument` as TypeRef<string, WhereOf<T> & object, 'input'>;
}
