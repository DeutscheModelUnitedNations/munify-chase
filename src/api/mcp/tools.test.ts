import { describe, expect, test, vi } from 'vitest';
import type { McpAppTool, ResultObject, ToolContext } from 'rumble-mcp';
import type { McpPrincipal } from './access';

const { readPaperJson } = vi.hoisted(() => ({ readPaperJson: vi.fn() }));
vi.mock('#api/yjs/server', () => ({ readPaperJson }));

const { committeeDebate, committeeOverview, resolutions, resolutionText } = await import('./tools');

/** Runs an app tool as the server would, with `answer` as what its queries return. */
async function run({
	tool,
	args = {},
	answer
}: {
	tool: McpAppTool<McpPrincipal>;
	args?: Record<string, unknown>;
	answer: ResultObject;
}) {
	let runTool:
		| ((input: Record<string, unknown>, context: ToolContext<McpPrincipal>) => Promise<unknown>)
		| undefined;
	tool.register({ add: (added) => (runTool = added.run) });
	const query = vi.fn().mockResolvedValue(answer);
	const result = await runTool!(args, {
		principal: { userId: 'u1', email: 'chair@example.org', isAdmin: false },
		scopeId: 'c1',
		origin: 'https://chase.example',
		query,
		queryUnredacted: query
	});
	return { result, query };
}

describe('committee_overview', () => {
	test('counts the seats and links each committee', async () => {
		const { result, query } = await run({
			tool: committeeOverview,
			answer: {
				committees: [{ id: 'k1', name: 'GA', members: [{ present: true }, { present: false }] }]
			}
		});
		expect(query).toHaveBeenCalledWith(expect.any(String), { conferenceId: 'c1' });
		expect(result).toEqual({
			committees: [
				{
					id: 'k1',
					name: 'GA',
					members: undefined,
					seats: 2,
					seatsPresent: 1,
					url: 'https://chase.example/app/c1/k1/speakers-list'
				}
			]
		});
	});
});

describe('committee_debate', () => {
	test('refuses a committee of another conference', async () => {
		await expect(
			run({
				tool: committeeDebate,
				args: { committeeId: 'k9' },
				answer: { committee: { id: 'k9', conferenceId: 'c2' } }
			})
		).rejects.toThrow(/not in the conference/);
	});
});

describe('resolutions', () => {
	test('filters by committee and counts amendments by status', async () => {
		const { result } = await run({
			tool: resolutions,
			args: { committeeId: 'k1' },
			answer: {
				resolutionPapers: [
					{
						id: 'p1',
						committeeId: 'k1',
						sponsors: [{ id: 's' }],
						amendments: [{ status: 'PENDING' }, { status: 'PENDING' }, { status: 'ACCEPTED' }]
					},
					{ id: 'p2', committeeId: 'k2', sponsors: [], amendments: [] }
				]
			}
		});
		expect(result).toEqual({
			papers: [
				{
					id: 'p1',
					committeeId: 'k1',
					sponsors: 1,
					amendments: { PENDING: 2, ACCEPTED: 1 },
					url: 'https://chase.example/app/c1/k1/resolutions/p1'
				}
			]
		});
	});
});

describe('resolution_text', () => {
	test('reads the text only of a paper in the conference', async () => {
		await expect(
			run({
				tool: resolutionText,
				args: { paperId: 'p1' },
				answer: { resolutionPaper: { id: 'p1', committee: { conferenceId: 'c2' } } }
			})
		).rejects.toThrow(/not in the conference/);
		expect(readPaperJson).not.toHaveBeenCalled();
	});
});
