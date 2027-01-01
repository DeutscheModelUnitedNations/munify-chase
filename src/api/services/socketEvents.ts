import type { RequestEvent } from '@sveltejs/kit';

/** What the client sends in its `connection_init` message. */
export type ConnectionParams = Record<string, unknown> | undefined;

type ReadEvent = (connectionParams: ConnectionParams) => Promise<RequestEvent>;

const readEvents = new WeakMap<Request, ReadEvent>();

/** Tells how to authenticate the WebSocket connection this upgrade request opened. */
export function setSocketEvent({ request, readEvent }: { request: Request; readEvent: ReadEvent }) {
	readEvents.set(request, readEvent);
}

/**
 * The SvelteKit event standing for a WebSocket connection, which never went through SvelteKit's
 * hooks. Throws when the connection carries no session.
 */
export function socketEvent({
	request,
	connectionParams
}: {
	request: Request;
	connectionParams: ConnectionParams;
}) {
	const readEvent = readEvents.get(request);
	if (!readEvent) throw new Error('This request did not open a WebSocket connection');
	return readEvent(connectionParams);
}
