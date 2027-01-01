import { ResettableClient } from '@m1212e/rumble/client';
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

/**
 * The same for the generated client. rumble lets equal live queries on one urql client share
 * their result before they reach `executeRequestOperation`, so it takes a source instead that
 * makes a new client for each of its requests wherever there is no page.
 */
export function createIsolatedSource(options: ClientOptions): ResettableClient {
	return new ResettableClient(options, { isForBrowser: true });
}
