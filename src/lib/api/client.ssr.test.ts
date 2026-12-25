import { beforeEach, describe, expect, test, vi } from 'vitest';

const { graphqlQuery } = vi.hoisted(() => ({ graphqlQuery: vi.fn() }));

vi.mock('$app/env', () => ({ browser: false }));
vi.mock('$app/state', () => ({ page: { url: new URL('http://localhost/app') } }));
vi.mock('#api/graphql.remote', () => ({ graphqlQuery, graphqlMutation: vi.fn() }));

const { getCurrentUser } = await import('#lib/state/currentUser.svelte');

/** The page of somebody rendering: whose session the server answers with, and when */
let answers: ((name: string) => void)[];

beforeEach(() => {
	answers = [];
	graphqlQuery.mockReset().mockImplementation(
		() =>
			new Promise((resolve) => {
				answers.push((id) => resolve({ data: { currentUserClaims: { id } } }));
			})
	);
});

describe('rendering pages on the server', () => {
	test('answers two people at the same time with their own data', async () => {
		const pages = [getCurrentUser(), getCurrentUser()];
		await vi.waitFor(() => expect(answers.length).toBeGreaterThan(0));
		answers.forEach((answer, i) => answer(['anna', 'ben'][i]));
		expect((await Promise.all(pages)).map((user) => user?.id)).toEqual(['anna', 'ben']);
	});

	test('forgets who the last page was for', async () => {
		for (const name of ['anna', 'ben']) {
			const page = getCurrentUser();
			await vi.waitFor(() => expect(answers).toHaveLength(1), { timeout: 500 });
			answers.pop()!(name);
			expect((await page)?.id).toBe(name);
		}
	});
});
