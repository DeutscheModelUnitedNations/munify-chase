import { CombinedError, makeErrorResult, type Exchange, type Operation } from '@urql/core';
import { empty, filter, fromPromise, fromValue, merge, mergeMap, pipe } from 'wonka';
import { graphqlMutation, graphqlQuery } from '#api/graphql.remote';
import { browser } from '$app/env';
import { isLocalConferenceActive } from '#lib/state/localDemo.svelte';
import {
	makeLocalDemoMutationResult,
	makeOfflineErrorResult,
	makeSuccessResult
} from './localDemo/operationResults';
import { resolveLocalDemoQuery } from './localDemo/seedConference';

/**
 * SSR renders local-demo pages by executing GraphQL in-process (see below), which would
 * otherwise hit the real access-control layer/DB for an anonymous visitor. There's no real
 * backend for this conference at all, so — mirroring localDemoExchange's browser-side
 * behavior — every operation is answered synthetically instead of ever reaching the
 * resolvers: queries succeed with their canned answer, or an empty one synthesized from the
 * schema (see resolveLocalDemoQuery — an error here would 500 the whole page), and mutations
 * always succeed (see makeLocalDemoMutationResult) since there's nothing to eventually retry
 * against.
 */
function localDemoResult(operation: Operation) {
	if (operation.kind === 'query') {
		// No `operationKey` passed here — SSR has no persistent cache to defer to (each
		// request is stateless), so it must always answer fresh; see
		// resolveLocalDemoRootField's doc comment.
		const data = resolveLocalDemoQuery(operation.query, operation.variables);
		return makeSuccessResult(operation, data);
	}
	if (operation.kind === 'mutation') return makeLocalDemoMutationResult(operation);
	return makeOfflineErrorResult(operation);
}

const REMOTE_FUNCTIONS: Partial<
	Record<Operation['kind'], typeof graphqlQuery | typeof graphqlMutation>
> = { query: graphqlQuery, mutation: graphqlMutation };

type RemoteCall = {
	operation: Operation;
	caller: typeof graphqlQuery | typeof graphqlMutation;
};

async function remoteResult({ operation, caller }: RemoteCall) {
	const result = await caller({
		query: operation.query,
		variables: operation.variables as Exclude<typeof operation.variables, void>
	});

	return {
		operation,
		data: structuredClone(result.data),
		error: Array.isArray(result.errors)
			? new CombinedError({
					graphQLErrors: result.errors as ConstructorParameters<
						typeof CombinedError
					>[0]['graphQLErrors']
				})
			: undefined,
		stale: false
	};
}

/**
 * A remote function that refuses the call (SvelteKit runs no mutation while a page renders) fails
 * the operation. wonka's `fromPromise` does not handle rejections, so they are caught here.
 */
function settledRemoteResult(call: RemoteCall) {
	return remoteResult(call).catch((cause: unknown) => {
		const networkError = cause instanceof Error ? cause : new Error(String(cause));
		return makeErrorResult(call.operation, networkError);
	});
}

/**
 * Whether the page being rendered is the offline demo. `page` can only be read while a
 * component renders, so a query a component starts after an `await` cannot read it and
 * failed the whole page with a 500 (the participant view). Such a query goes to the remote
 * function, which answers a demo page itself (`#api/localDemoAnswer`) and never runs the resolvers.
 */
function isLocalDemoRender() {
	try {
		return isLocalConferenceActive();
	} catch {
		return false;
	}
}

function serverResult(operation: Operation) {
	// we cannot do subscriptions on the server yet https://github.com/sveltejs/kit/pull/12973#issuecomment-2981290155
	// for SSR we return empty here and let the fetchExchange handle it in the browser
	if (operation.kind === 'subscription') return empty;
	if (isLocalDemoRender()) return fromValue(localDemoResult(operation));
	const caller = REMOTE_FUNCTIONS[operation.kind];
	return caller ? fromPromise(settledRemoteResult({ operation, caller })) : empty;
}

/**
 * Exchange to perform graphql calls via sveltekit remote functions (if possible)
 */
export const remoteFunctionsExchange: Exchange = ({ forward }) => {
	return (operations) => {
		const filtered = pipe(
			operations,
			// we only wanna use remote functions on the server
			filter((operation) => operation.kind !== 'teardown' && !browser),
			mergeMap(serverResult)
		);

		const forwarded = pipe(
			operations,
			filter((operation) => {
				return (
					operation.kind === 'teardown' ||
					// we want to use the fetch action when we are in the browser
					browser
				);
			}),
			forward
		);

		return merge([filtered, forwarded]);
	};
};
