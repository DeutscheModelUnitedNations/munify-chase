import type { DocumentNode, GraphQLError, GraphQLSchema, OperationDefinitionNode } from 'graphql';
import type { DataPolicy } from './policy';
import { redactResult, type ResultValue } from './redact';
import { dataOfResult, McpRefusal, validationMessages, type ReportError } from './toolResults';

/**
 * Runs GraphQL for an AI assistant in-process, through the app's yoga instance: its envelop
 * builds the context (the caller's abilities, from the initial context the app hands in), and
 * graphql-armor's limits and the app's other plugins apply as over HTTP.
 */

/** What of yoga's `getEnveloped(…)` result this needs. */
interface Enveloped {
	schema: GraphQLSchema;
	validate: (schema: GraphQLSchema, document: DocumentNode) => readonly { message: string }[];
	execute: (args: {
		schema: GraphQLSchema;
		document: DocumentNode;
		variableValues: Record<string, unknown>;
		contextValue: unknown;
	}) => unknown;
	contextFactory: () => unknown;
}

/** A yoga instance (rumble's `createYoga(...)`), or anything with its `getEnveloped`. */
export interface YogaLike<InitialContext> {
	getEnveloped: (initialContext: InitialContext) => Enveloped;
}

export type ResultObject = { [key: string]: ResultValue };

interface ExecutionResultLike {
	data?: unknown;
	errors?: readonly GraphQLError[];
}

function isExecutionResult(value: unknown): value is ExecutionResultLike {
	return typeof value === 'object' && value !== null && !(Symbol.asyncIterator in value);
}

export function createExecutor<InitialContext>({
	yoga,
	policy,
	report
}: {
	yoga: YogaLike<InitialContext>;
	policy: DataPolicy;
	report: ReportError;
}) {
	/** The executable schema, for building and checking documents. */
	function schema(initialContext: InitialContext) {
		return yoga.getEnveloped(initialContext).schema;
	}

	/** Validates a document with the app's rules (graphql-armor's limits); the problems, or none. */
	function validationProblems({
		initialContext,
		document
	}: {
		initialContext: InitialContext;
		document: DocumentNode;
	}) {
		const envelop = yoga.getEnveloped(initialContext);
		return validationMessages(() => envelop.validate(envelop.schema, document));
	}

	/**
	 * Executes a validated operation with the caller's abilities and answers its data unredacted,
	 * or throws `McpRefusal` with what failed. Only for code that redacts or aggregates before
	 * anything reaches the assistant; tools answer through `runRedacted`.
	 */
	async function runUnredacted({
		initialContext,
		document,
		variables
	}: {
		initialContext: InitialContext;
		document: DocumentNode;
		variables: Record<string, unknown>;
	}): Promise<ResultObject> {
		const envelop = yoga.getEnveloped(initialContext);
		const result = await envelop.execute({
			schema: envelop.schema,
			document,
			variableValues: variables,
			contextValue: await envelop.contextFactory()
		});
		if (!isExecutionResult(result)) throw new McpRefusal('Incremental delivery is not supported.');
		return dataOfResult({ result, report });
	}

	/** Executes a validated operation with the caller's abilities and answers its redacted data. */
	async function runRedacted({
		initialContext,
		document,
		operation,
		variables
	}: {
		initialContext: InitialContext;
		document: DocumentNode;
		operation: OperationDefinitionNode;
		variables: Record<string, unknown>;
	}) {
		const data = await runUnredacted({ initialContext, document, variables });
		return redactResult({ policy, schema: schema(initialContext), document, operation, data });
	}

	return { schema, validationProblems, runUnredacted, runRedacted };
}
