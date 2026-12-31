import { print, type DocumentNode } from 'graphql';
import { error } from '@sveltejs/kit';
import { z } from 'zod';
import { command, getRequestEvent, query } from '$app/server';
import { context } from './context';
import { r } from './rumble';

import './handlers/register';

import { localDemoAnswer } from './localDemoAnswer';

// TODO batch this?

const graphqlRequestSchema = z.object({
	query: z.any(),
	variables: z.record(z.string(), z.any()).optional()
});

type GraphqlRequest = z.infer<typeof graphqlRequestSchema>;

/**
 * Whether a document only reads. A remote `query` travels as a GET, whose origin SvelteKit does
 * not check (it does for a `command`), and the session cookie is `SameSite=Lax`: a link on any
 * other site would run a mutation sent this way as whoever follows it.
 */
function readsOnly(document: unknown) {
	const definitions = (document as Partial<DocumentNode> | null)?.definitions;
	return (
		Array.isArray(definitions) &&
		definitions.every(
			(definition) => definition.kind !== 'OperationDefinition' || definition.operation === 'query'
		)
	);
}

const performQuery = async (p: GraphqlRequest) => {
	const requestEvent = await getRequestEvent();

	// A query may not read `event.url` (SvelteKit throws). While a page renders, the request is that
	// page's, so its URL says whether it is the offline demo; over HTTP it is the remote endpoint,
	// never a demo path, and the browser answers demo operations itself (localDemoExchange).
	const demo = localDemoAnswer({
		pathname: new URL(requestEvent.request.url).pathname,
		query: p.query,
		variables: p.variables
	});
	if (demo) return demo;

	const { data, errors } = await r.execute(
		{ query: print(p.query as DocumentNode), variables: p.variables },
		context(requestEvent)
	);
	return { data, errors };
};

export const graphqlQuery = query(graphqlRequestSchema, (p) => {
	if (!readsOnly(p.query)) error(405, 'Only queries can be sent as a query');
	return performQuery(p);
});
export const graphqlMutation = command(graphqlRequestSchema, performQuery);
