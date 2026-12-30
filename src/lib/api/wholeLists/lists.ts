import type { ArgumentNode, DocumentNode, FieldNode, SelectionNode, ValueNode } from 'graphql';
import { schema } from '../rumbleClient/schema';
import { uniqueRows } from '#lib/helpers/uniqueRows';
import { LIST_PAGE_SIZE } from '../listPageSize';

/** The response keys from the root of a document to one of its lists */
export type ListPath = readonly string[];

/** A list of a document that has to be loaded page by page once it is longer than one */
type PagedList = {
	path: ListPath;
	/** Where the page this document asks for starts */
	offset: number;
	/** What to sort by for stable pages, undefined where the document sorts already */
	missingOrder: 'createdAt' | 'id' | undefined;
};

type TypeRef = { kind: string; name?: string; ofType?: TypeRef | null };
type SchemaField = {
	name: string;
	type: TypeRef;
	args: readonly { name: string; type: TypeRef }[];
};

const fieldsByType = new Map<string, Map<string, SchemaField>>();
const inputFieldsByType = new Map<string, Set<string>>();
for (const type of schema.__schema.types) {
	if (type.kind === 'OBJECT') {
		const fields = type.fields as unknown as SchemaField[];
		fieldsByType.set(type.name, new Map(fields.map((field) => [field.name, field])));
	} else if (type.kind === 'INPUT_OBJECT') {
		inputFieldsByType.set(type.name, new Set(type.inputFields.map((field) => field.name)));
	}
}

function nameOf(type: TypeRef): string {
	return type.ofType ? nameOf(type.ofType) : type.name!;
}

const keyOf = (field: FieldNode) => field.alias?.value ?? field.name.value;
const argumentOf = (field: FieldNode, name: string) =>
	field.arguments?.find((argument) => argument.name.value === name);

/**
 * The lists of an operation that are to answer all their rows, so those without a `limit` or `offset` of
 * their own. Also those of a page, whose `offset` `nextPage` wrote into the document.
 */
export function pagedLists(document: DocumentNode): PagedList[] {
	const lists: PagedList[] = [];
	const visit = (selections: readonly SelectionNode[], typename: string, parents: ListPath) => {
		for (const field of selections) {
			// The generated client writes no fragments
			if (field.kind !== 'Field') continue;
			const definition = fieldsByType.get(typename)?.get(field.name.value);
			if (!definition || !field.selectionSet) continue;
			const path = [...parents, keyOf(field)];
			const list = pagedList(field, definition, path);
			if (list) lists.push(list);
			visit(field.selectionSet.selections, nameOf(definition.type), path);
		}
	};
	for (const definition of document.definitions) {
		if (definition.kind !== 'OperationDefinition') continue;
		const { mutationType, queryType } = schema.__schema;
		const root = definition.operation === 'mutation' ? mutationType : queryType;
		if (root) visit(definition.selectionSet.selections, root.name, []);
	}
	return lists;
}

function pagedList(
	field: FieldNode,
	definition: SchemaField,
	path: ListPath
): PagedList | undefined {
	if (!definition.args.some(({ name }) => name === 'offset')) return;
	const offset = argumentOf(field, 'offset')?.value;
	if (argumentOf(field, 'limit') || (offset && offset.kind !== 'IntValue')) return;
	return {
		path,
		offset: offset ? Number(offset.value) : 0,
		missingOrder: argumentOf(field, 'orderBy') ? undefined : defaultOrder(definition)
	};
}

/** Oldest first, about the order an unsorted list comes in. rumble sorts equal rows by their id. */
function defaultOrder(definition: SchemaField) {
	const orderBy = definition.args.find(({ name }) => name === 'orderBy');
	const columns = orderBy && inputFieldsByType.get(nameOf(orderBy.type));
	return columns?.has('createdAt') ? 'createdAt' : 'id';
}

/** Whether any of the lists at `path` is a full page, so that there may be more rows */
export function isFull(data: unknown, path: ListPath): boolean {
	if (Array.isArray(data)) {
		return path.length === 0
			? data.length >= LIST_PAGE_SIZE
			: data.some((item) => isFull(item, path));
	}
	if (path.length === 0 || !isRecord(data)) return false;
	return isFull(data[path[0]], path.slice(1));
}

/** The document with a sorting for each of `lists` */
export function sorted(document: DocumentNode, lists: PagedList[]): DocumentNode {
	return lists.reduce(
		(current, { path, missingOrder }) =>
			missingOrder
				? changeField(current, path, (field) =>
						withArgument(field, 'orderBy', orderByValue(missingOrder))
					)
				: current,
		document
	);
}

/** The document that asks for the page after the one `document` asks for, and for that list only */
export function nextPage(document: DocumentNode, { path, offset }: PagedList): DocumentNode {
	const value: ValueNode = { kind: 'IntValue', value: String(offset + LIST_PAGE_SIZE) } as never;
	return changeField(
		document,
		path,
		(field) => withArgument(field, 'offset', value),
		(sibling) => ['id', '__typename'].includes(keyOf(sibling))
	);
}

const orderByValue = (column: string) =>
	({
		kind: 'ObjectValue',
		fields: [
			{
				kind: 'ObjectField',
				name: { kind: 'Name', value: column },
				value: { kind: 'EnumValue', value: 'asc' }
			}
		]
	}) as never as ValueNode;

function withArgument(field: FieldNode, name: string, value: ValueNode): FieldNode {
	const others = (field.arguments ?? []).filter((argument) => argument.name.value !== name);
	const added = { kind: 'Argument', name: { kind: 'Name', value: name }, value } as ArgumentNode;
	return { ...field, arguments: [...others, added] };
}

/**
 * The document with the field at `path` changed. `keepsSibling` picks what stays of the fields
 * next to that path, by default all.
 */
function changeField(
	document: DocumentNode,
	path: ListPath,
	change: (field: FieldNode) => FieldNode,
	keepsSibling: (field: FieldNode) => boolean = () => true
): DocumentNode {
	const inSelections = (
		selections: readonly SelectionNode[],
		[key, ...rest]: ListPath
	): SelectionNode[] =>
		selections.flatMap((field): SelectionNode[] => {
			if (field.kind !== 'Field') return [field];
			if (keyOf(field) !== key) return keepsSibling(field) ? [field] : [];
			if (rest.length === 0) return [change(field)];
			const selectionSet = field.selectionSet!;
			return [
				{
					...field,
					selectionSet: { ...selectionSet, selections: inSelections(selectionSet.selections, rest) }
				}
			];
		});
	// Without `loc`, which holds the text of the unchanged document
	return {
		kind: document.kind,
		definitions: document.definitions.map((definition) => {
			if (definition.kind !== 'OperationDefinition') return definition;
			const selectionSet = {
				...definition.selectionSet,
				selections: inSelections(definition.selectionSet.selections, path)
			};
			const used = variablesIn(selectionSet);
			return {
				...definition,
				selectionSet,
				// The server refuses a document that declares a variable it doesn't use
				variableDefinitions: definition.variableDefinitions?.filter(({ variable }) =>
					used.has(variable.name.value)
				)
			};
		})
	};
}

/** The names of the variables used anywhere in `node` */
function variablesIn(node: unknown, names = new Set<string>()): Set<string> {
	if (Array.isArray(node)) {
		for (const item of node) variablesIn(item, names);
	} else if (isRecord(node)) {
		if (node.kind === 'Variable') names.add((node.name as { value: string }).value);
		else
			for (const [key, value] of Object.entries(node)) if (key !== 'loc') variablesIn(value, names);
	}
	return names;
}

/** The variables of `variables` that `document` declares */
export function declaredVariables(document: DocumentNode, variables: Record<string, unknown>) {
	const declared = document.definitions.flatMap((definition) =>
		definition.kind === 'OperationDefinition'
			? (definition.variableDefinitions ?? []).map(({ variable }) => variable.name.value)
			: []
	);
	return Object.fromEntries(Object.entries(variables).filter(([name]) => declared.includes(name)));
}

/** `data` with the rows `page` has for the lists at `path`, each row once */
export function withPage(data: unknown, page: unknown, path: ListPath): unknown {
	if (Array.isArray(data)) {
		if (!Array.isArray(page)) return data;
		if (path.length === 0) return uniqueRows([...data, ...page]);
		const pageById = new Map(page.map((item) => [idOf(item), item]));
		return data.map((item) => withPage(item, pageById.get(idOf(item)), path));
	}
	if (path.length === 0 || !isRecord(data) || !isRecord(page)) return data;
	const [key, ...rest] = path;
	return { ...data, [key]: withPage(data[key], page[key], rest) };
}

/** `data` without the lists at `path` that are a full page */
export function withoutFullLists(data: unknown, path: ListPath): unknown {
	if (Array.isArray(data)) return data.map((item) => withoutFullLists(item, path));
	if (path.length === 0 || !isRecord(data)) return data;
	const [key, ...rest] = path;
	const { [key]: value, ...others } = data;
	if (rest.length === 0 && isFull(value, rest)) return others;
	return { ...data, [key]: withoutFullLists(value, rest) };
}

const idOf = (row: unknown) => (isRecord(row) ? row.id : undefined);

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !(value instanceof Date);
}
