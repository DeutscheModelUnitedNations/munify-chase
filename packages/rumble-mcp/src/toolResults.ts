import type { CallToolResult } from '@modelcontextprotocol/server';
import {
	GraphQLError,
	parse,
	validate,
	type DocumentNode,
	type GraphQLSchema,
	type OperationDefinitionNode
} from 'graphql';
import { argumentProblems, singleQueryOperation } from './operationGuard';
import type { ResultValue } from './redact';
import type { DataPolicy } from './policy';

/**
 * What a tool call answers: the pure part of the MCP server's plumbing, kept apart from the
 * request so it is tested on its own.
 */

/**
 * Where failures someone must look at go: the app's logger. Unexpected errors are never told
 * to the assistant (they can quote a statement's parameters), only reported here.
 */
export type ReportError = (message: string, error: unknown) => void;

/** Something that keeps an operation from running, or made it fail, worded for the assistant. */
export class McpRefusal extends Error {
	constructor(
		message: string,
		readonly outcome: 'REFUSED' | 'ERROR' = 'REFUSED'
	) {
		super(message);
		this.name = 'McpRefusal';
	}
}

/** At most this many characters of JSON go back; larger answers are refused with advice. */
export const MAX_ANSWER_LENGTH = 200_000;

/** A tool's answer: JSON as text. Refuses one too large for an assistant's context. */
export function answerOf(value: unknown): CallToolResult {
	const text = typeof value === 'string' ? value : JSON.stringify(value);
	if (text.length > MAX_ANSWER_LENGTH) {
		throw new McpRefusal(
			`The answer is too large (${text.length} characters). Ask for fewer fields or rows (limit, offset, where).`
		);
	}
	return { content: [{ type: 'text', text }] };
}

/** A tool's answer that it refused or failed. */
export function refusal(message: string): CallToolResult {
	return { content: [{ type: 'text', text: message }], isError: true };
}

/**
 * How a tool call ended that threw, for the answer and the log. An unexpected error tells the
 * assistant nothing (it can quote a statement's parameters) and is logged instead.
 */
export function failureOf({ error, report }: { error: unknown; report: ReportError }) {
	if (error instanceof McpRefusal) return { outcome: error.outcome, message: error.message };
	report('An MCP tool failed', error);
	return { outcome: 'ERROR' as const, message: 'Unexpected error.' };
}

/**
 * The problems a validation found, as the assistant is told them. graphql-armor throws the limit
 * it hit (`propagateOnRejection`) rather than returning it among the validation errors, possibly as
 * a `GraphQLError` of its own copy of graphql, so it is recognised by name, not by `instanceof`:
 * missed, the rejection would escape as an unexpected failure and tell the assistant only
 * "Unexpected error.".
 */
export function validationMessages(validate: () => readonly { message: string }[]): string[] {
	try {
		return validate().map((error) => error.message);
	} catch (error) {
		if (error instanceof Error && error.name === 'GraphQLError') return [error.message];
		throw error;
	}
}

/** yoga's rule: an error is expected when it was raised as a `GraphQLError` all the way down. */
function isExpected(value: unknown): boolean {
	if (!(value instanceof GraphQLError)) return false;
	return value.originalError == null || isExpected(value.originalError);
}

/** One failed field as the assistant is told: an expected error's message, nothing else. */
function assistantMessage(error: GraphQLError) {
	const message = isExpected(error) ? error.message : 'Unexpected error.';
	return error.path ? `${error.path.join('.')}: ${message}` : message;
}

/** The refusal an operation's errors make: refused when all were expected, an error otherwise. */
export function refusalOfErrors({
	errors,
	report
}: {
	errors: readonly GraphQLError[];
	report: ReportError;
}) {
	const unexpected = errors.filter((error) => !isExpected(error));
	for (const error of unexpected) report('An MCP operation failed', error);
	return new McpRefusal(
		errors.map(assistantMessage).join('\n'),
		unexpected.length > 0 ? 'ERROR' : 'REFUSED'
	);
}

function isResultRecord(value: unknown): value is { [key: string]: ResultValue } {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** An executed operation's data, or the refusal its errors make. */
export function dataOfResult({
	result,
	report
}: {
	result: { data?: unknown; errors?: readonly GraphQLError[] };
	report: ReportError;
}) {
	if (result.errors?.length) throw refusalOfErrors({ errors: result.errors, report });
	return isResultRecord(result.data) ? result.data : {};
}

function parsed(query: string) {
	try {
		return parse(query);
	} catch (error) {
		throw new McpRefusal(error instanceof Error ? error.message : 'The query does not parse.');
	}
}

/**
 * An assistant's query, checked before it runs: it parses, holds one read-only operation, is
 * valid (with `extraRules`, graphql-armor's limits), and asks by nothing personal
 * (`argumentProblems`). Throws `McpRefusal` with what is wrong.
 */
export function checkedQuery({
	policy,
	schema,
	query,
	variables,
	validateDocument = (document) => validate(schema, document).map((error) => error.message)
}: {
	policy: DataPolicy;
	schema: GraphQLSchema;
	query: string;
	variables: Record<string, unknown>;
	validateDocument?: (document: DocumentNode) => string[];
}): { document: DocumentNode; operation: OperationDefinitionNode } {
	const document = parsed(query);
	const single = singleQueryOperation(document);
	if ('problem' in single) throw new McpRefusal(single.problem);
	const invalid = validateDocument(document);
	if (invalid.length > 0) throw new McpRefusal(invalid.join('\n'));
	const problems = argumentProblems({
		policy,
		schema,
		document,
		operation: single.operation,
		variables
	});
	if (problems.length > 0) throw new McpRefusal(problems.join('\n'));
	return { document, operation: single.operation };
}
