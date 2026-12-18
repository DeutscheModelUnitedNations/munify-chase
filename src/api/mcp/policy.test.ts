import { readFileSync } from 'node:fs';
import { buildSchema, isObjectType } from 'graphql';
import { describe, expect, test } from 'vitest';
import { mcpClassification, mcpPolicy } from './policy';

// The schema the dev server writes (`register.ts`), as clients and the assistants see it.
const schema = buildSchema(readFileSync('schema.graphql', 'utf8'));

describe('mcpPolicy', () => {
	test('names fields that exist, so a rename cannot unredact one', () => {
		for (const coordinate of mcpClassification.listed()) {
			const [typeName, fieldName] = coordinate.split('.');
			const type = schema.getType(typeName);
			expect(isObjectType(type) && type.getFields()[fieldName], coordinate).toBeTruthy();
		}
	});

	test('hides queries that exist', () => {
		const queries = schema.getQueryType()?.getFields() ?? {};
		for (const name of mcpPolicy.hiddenQueries) {
			expect(queries[name], name).toBeDefined();
		}
	});

	test('redacts names and email addresses, keeps texts', () => {
		const classOf = (typeName: string, fieldName: string) =>
			mcpPolicy.classify({ typeName, fieldName });
		expect(classOf('User', 'email')).toBe('redacted');
		expect(classOf('Conferenceuser', 'name')).toBe('redacted');
		expect(classOf('Amendment', 'newContent')).toBe('visible');
		expect(classOf('Resolutionpaper', 'title')).toBe('visible');
	});
});
