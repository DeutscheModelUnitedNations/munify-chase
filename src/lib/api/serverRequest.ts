import type { Client } from '@urql/core';

/**
 * What the server knows of the request it is handling, set by `hooks.server.ts` for every
 * request. Code that runs in load functions as well as during rendering reads it here: `page`
 * from `$app/state` may only be read while a component renders, and a throw inside an exchange
 * would leave the query waiting forever.
 */
export type ServerRequest = {
	/** The request's own GraphQL client (see `urqlClient` in `./client`) */
	client: Client;
	/** Whether the request is for the offline demo conference, which never reaches the API */
	localDemo: boolean;
};

let current: () => ServerRequest | undefined = () => undefined;

/** Server only (`hooks.server.ts`): where to find the request being handled */
export function useServerRequests(get: () => ServerRequest | undefined) {
	current = get;
}

/** The request being handled on the server, undefined in the browser and outside requests */
export function serverRequest() {
	return current();
}
