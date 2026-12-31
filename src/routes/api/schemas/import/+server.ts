import type { RequestHandler } from './$types';
import { importDataSchema } from '#lib/utils/import';
import { z } from 'zod/v4';

/** JSON has no dates: they are written as strings. */
function importJsonSchema() {
	return z.toJSONSchema(importDataSchema, {
		unrepresentable: 'any',
		io: 'input',
		override: ({ zodSchema, jsonSchema }) => {
			if (zodSchema._zod.def.type === 'date') {
				Object.assign(jsonSchema, { type: 'string', format: 'date-time' });
			}
		}
	});
}

export const GET = (() => {
	return new Response(JSON.stringify(importJsonSchema(), null, 2), {
		status: 200,
		headers: { 'Content-Type': 'application/json' }
	});
}) satisfies RequestHandler;
