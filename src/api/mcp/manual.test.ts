import { describe, expect, test } from 'vitest';
import type { ToolContext } from 'rumble-mcp';
import type { McpPrincipal } from './access';
import { manual } from './manual';

function tool(name: string) {
	let runTool:
		| ((input: Record<string, unknown>, context: ToolContext<McpPrincipal>) => Promise<unknown>)
		| undefined;
	manual
		.find((candidate) => candidate.name === name)
		?.register({ add: (added) => (runTool = added.run) });
	return (input: Record<string, unknown>) =>
		runTool!(input, {
			principal: { userId: 'u1', email: 'chair@example.org', isAdmin: false },
			scopeId: undefined,
			origin: 'https://chase.example',
			query: () => Promise.resolve({}),
			queryUnredacted: () => Promise.resolve({})
		});
}

describe('the manual over MCP', () => {
	test('finds the speakers list page in German, linked into /docs', async () => {
		const result = await tool('search_manual')({ query: 'Redeliste', locale: 'de' });
		expect(JSON.stringify(result)).toContain(
			'https://chase.example/docs/user-manual/chair/speakers-list'
		);
	});

	test('lists every page', async () => {
		const result = await tool('read_manual')({ locale: 'en' });
		expect(JSON.stringify(result)).toContain('user-manual/chair/ai-assistance');
	});
});
