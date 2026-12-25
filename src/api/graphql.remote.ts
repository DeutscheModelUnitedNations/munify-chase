import { error } from '@sveltejs/kit';
import { execute, getOperationAST } from 'graphql';
import { z } from 'zod';
import { command, getRequestEvent, query } from '$app/server';
import { GET } from '../routes/api/graphql/+server';
import { localDemoAnswer } from './localDemoAnswer';

// TODO batch this?
// https://the-guild.dev/graphql/yoga-server/docs/features/request-batching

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

	const envelop = GET.getEnveloped(requestEvent);
	const contextValue = envelop.contextFactory ? await envelop.contextFactory() : undefined;

	const result = await execute({
		schema: envelop.schema,
		document: p.query,
		variableValues: p.variables,
		contextValue
	});

	// The result goes through devalue to the client, which refuses class instances, so a failed
	// resolver's GraphQLError has to travel as its plain JSON form.
	return {
		data: result.data,
		errors: result.errors?.map((error) => error.toJSON()),
		extensions: result.extensions
	};
};

/**
 * Reads only: takes a single query. Everything that writes goes through `graphqlMutation`.
 */
export const graphqlQuery = query(graphqlRequestSchema, async (p) => {
	if (getOperationAST(p.query)?.operation !== 'query') error(400, 'Only queries are allowed here');
	return await performQuery(p);
});
export const graphqlMutation = command(graphqlRequestSchema, performQuery);
