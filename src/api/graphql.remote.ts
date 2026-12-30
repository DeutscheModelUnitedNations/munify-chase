import { print, type DocumentNode } from 'graphql';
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

const performQuery = async (p: z.infer<typeof graphqlRequestSchema>) => {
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

export const graphqlQuery = query(graphqlRequestSchema, performQuery);
export const graphqlMutation = command(graphqlRequestSchema, performQuery);
