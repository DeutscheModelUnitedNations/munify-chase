import { expect, test } from 'vitest';
import { GET } from './+server';

test('describes an import file, its dates as strings', async () => {
	const schema = await GET().json();
	expect(schema.properties.startDate).toMatchObject({ type: 'string', format: 'date-time' });
	expect(schema.required).toContain('committees');
	expect(schema.required).not.toContain('startDate');
});
