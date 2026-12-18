/**
 * What of a GraphQL API an AI assistant may see and pass: the data policy every part of the
 * server consults (the query guard, the redaction of answers, the schema description, the
 * mutation tools). The app decides it; this module only gives it a shape and safe defaults.
 *
 * - `visible`: reaches the assistant as it is.
 * - `aggregate`: a count by an attribute that is redacted per person. Shown, but any count
 *   between 1 and `minGroupSize - 1` reads `<minGroupSize`, so it cannot single out a person.
 * - `redacted`: reads `[redacted]` (`null` stays `null`); filtering, sorting or searching by it is
 *   refused before anything runs.
 */

export type FieldClass = 'visible' | 'aggregate' | 'redacted';

/** A leaf field of an object type. */
export interface FieldCoordinate {
	typeName: string;
	fieldName: string;
}

/** An argument of a field, as `Type.field.argument`. */
export interface ArgumentCoordinate extends FieldCoordinate {
	argumentName: string;
}

/** What an assistant reads instead of a redacted value. `null` stays `null`. */
export const REDACTED = '[redacted]';

export interface DataPolicy {
	/** How a leaf field reaches the assistant. */
	classify(field: FieldCoordinate): FieldClass;
	/**
	 * Whether the assistant may pass a free-form argument (a string, JSON or an input object that is
	 * not rumble's `where`, `orderBy` or `search`) in a query. Ids, numbers, Booleans, enums and
	 * dates always pass: they cannot spell out anything about a person.
	 */
	freeArgumentAllowed(argument: ArgumentCoordinate): boolean;
	/** Scalars that hold a person's data by definition: never an argument a mutation tool takes. */
	personalScalars: ReadonlySet<string>;
	/** Input types that hold a person's data by definition: never an argument either. */
	personalInputs: ReadonlySet<string>;
	/** Queries the assistant may not use at all (a person's own figures, an AI call, a log). */
	hiddenQueries: ReadonlySet<string>;
	/** Below this many a count by a redacted attribute reads `<minGroupSize`. */
	minGroupSize: number;
	/** What such a small count reads. */
	smallGroup: string;
}

export interface DataPolicyOptions {
	/**
	 * How a leaf field reaches the assistant. Without it everything is visible: only right for an
	 * API that holds nothing about people. An app with personal data either lists every field and
	 * redacts the rest (fail closed, as `classificationTable` does), or redacts the fields it knows
	 * to be personal.
	 */
	classify?: (field: FieldCoordinate) => FieldClass;
	/** Free-form query arguments the assistant may pass (default: none). */
	freeArgumentAllowed?: (argument: ArgumentCoordinate) => boolean;
	personalScalars?: Iterable<string>;
	personalInputs?: Iterable<string>;
	hiddenQueries?: Iterable<string>;
	/** Default 5. */
	minGroupSize?: number;
}

/** A data policy, the options' gaps filled with the defaults. */
export function dataPolicy(options: DataPolicyOptions = {}): DataPolicy {
	const minGroupSize = options.minGroupSize ?? 5;
	return {
		classify: options.classify ?? (() => 'visible'),
		freeArgumentAllowed: options.freeArgumentAllowed ?? (() => false),
		personalScalars: new Set(options.personalScalars ?? []),
		personalInputs: new Set(options.personalInputs ?? []),
		hiddenQueries: new Set(options.hiddenQueries ?? []),
		minGroupSize,
		smallGroup: `<${minGroupSize}`
	};
}

/** Fields of one type, by class. Fields not listed fall to the table's default. */
export interface TypeClassification {
	visible?: readonly string[];
	aggregate?: readonly string[];
	redacted?: readonly string[];
}

/**
 * A `classify` from a table of types and their fields, with `fallback` for every field it does
 * not list: `redacted` fails closed (a field added later reaches no assistant until somebody
 * classifies it), `visible` redacts only what is listed.
 */
export function classificationTable({
	types,
	fallback
}: {
	types: Record<string, TypeClassification>;
	fallback: FieldClass;
}) {
	const lookup = new Map<string, FieldClass>();
	for (const [typeName, classes] of Object.entries(types)) {
		for (const fieldClass of ['visible', 'aggregate', 'redacted'] as const) {
			for (const field of classes[fieldClass] ?? []) lookup.set(`${typeName}.${field}`, fieldClass);
		}
	}
	return {
		classify: ({ typeName, fieldName }: FieldCoordinate): FieldClass =>
			lookup.get(`${typeName}.${fieldName}`) ?? fallback,
		/** Every listed field, as `Type.field`, for a coverage test. */
		listed: () => [...lookup.keys()]
	};
}
