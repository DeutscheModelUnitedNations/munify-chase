import type { DefinitionNode, DocumentNode } from 'graphql';
import { resolveLocalDemoQuery } from '#lib/api/localDemo/seedConference';
import { isLocalConferencePath } from '#lib/state/localDemo.svelte';

/**
 * The offline demo has no backend, so an operation made while rendering one of its pages never
 * reaches the resolvers, also when the client's local demo check could not run (a query started
 * after an `await` in SSR cannot read `page`). Queries get their synthetic answer, mutations an
 * empty success. Undefined for every other page.
 */
export function localDemoAnswer({
	pathname,
	query,
	variables
}: {
	pathname: string;
	query: DocumentNode;
	variables: unknown;
}) {
	if (!isLocalConferencePath(pathname)) return undefined;
	const isQuery = query.definitions.some(
		(definition: DefinitionNode) =>
			definition.kind === 'OperationDefinition' && definition.operation === 'query'
	);
	return {
		data: isQuery ? resolveLocalDemoQuery(query, variables) : null,
		errors: undefined,
		extensions: undefined
	};
}
