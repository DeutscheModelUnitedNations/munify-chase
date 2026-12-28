import { Client, type ClientOptions } from '@urql/core';

/**
 * A client that runs every operation on a client of its own, for the server. urql hands the
 * result of a running query to every caller asking for the same one, and there is one module
 * level client for all requests, while results depend on who is asking. Within a request the
 * remote functions still answer a repeated query once.
 */
export function createIsolatedClient(options: ClientOptions): Client {
	const client = new Client(options);
	// every query, subscription and mutation goes through here
	client.executeRequestOperation = (operation) =>
		new Client(options).executeRequestOperation(operation);
	return client;
}
