/**
 * Adds the munify.cloud release notes to a GitHub release: reads the release of `RELEASE_TAG` and
 * the descriptions of the pull requests it lists, asks Claude for German and English notes, and
 * writes them into the release body between markers. Run by the `release-summary` job in ci.yml
 * after the release exists.
 *
 *   RELEASE_TAG=v3.1.0 GITHUB_REPOSITORY=owner/repo GITHUB_TOKEN=… ANTHROPIC_API_KEY=… \
 *     bun scripts/release-summary/run.ts
 */
import Anthropic from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { z } from 'zod';
import {
	descriptionOf,
	promptFor,
	pullRequestsOf,
	SummarySchema,
	SYSTEM_PROMPT,
	withSummary,
	uiTextsOf,
	type DescribedPullRequest
} from './summary';

const APP = 'MUNify CHASE, chairing software for committee sessions';

const { RELEASE_TAG, GITHUB_REPOSITORY, GITHUB_TOKEN } = process.env;
if (!RELEASE_TAG || !GITHUB_REPOSITORY || !GITHUB_TOKEN) {
	throw new Error('RELEASE_TAG, GITHUB_REPOSITORY and GITHUB_TOKEN are required');
}

const ReleaseSchema = z.object({ id: z.number(), body: z.string().nullable() });
const PullRequestSchema = z.object({ body: z.string().nullable() });
const FilesSchema = z.array(z.object({ filename: z.string(), patch: z.string().nullish() }));

async function github(path: string, init?: { method: string; body: string }): Promise<unknown> {
	const response = await fetch(`https://api.github.com/repos/${GITHUB_REPOSITORY}${path}`, {
		...init,
		headers: {
			accept: 'application/vnd.github+json',
			authorization: `Bearer ${GITHUB_TOKEN}`,
			'content-type': 'application/json'
		}
	});
	if (!response.ok) throw new Error(`GitHub answered ${response.status} for ${path}`);
	return response.json();
}

const release = ReleaseSchema.parse(await github(`/releases/tags/${RELEASE_TAG}`));
const listed = pullRequestsOf(release.body ?? '');
if (listed.length === 0) {
	console.log('No user-facing changes listed; the release keeps its body');
	process.exit(0);
}

/** Every file a pull request changes: GitHub pages them by 100 (up to 3000) */
async function changedFilesOf(number: number): Promise<z.infer<typeof FilesSchema>> {
	const files: z.infer<typeof FilesSchema> = [];
	for (let page = 1; page <= 30; page++) {
		const batch = FilesSchema.parse(
			await github(`/pulls/${number}/files?per_page=100&page=${page}`)
		);
		files.push(...batch);
		if (batch.length < 100) break;
	}
	return files;
}

async function describe(pullRequest: (typeof listed)[number]): Promise<DescribedPullRequest> {
	if (pullRequest.number === null) return { ...pullRequest, description: '', uiTexts: '' };
	const [details, files] = await Promise.all([
		github(`/pulls/${pullRequest.number}`),
		changedFilesOf(pullRequest.number)
	]);
	return {
		...pullRequest,
		description: descriptionOf(PullRequestSchema.parse(details).body),
		uiTexts: uiTextsOf(files)
	};
}

const pullRequests = await Promise.all(listed.map(describe));

const client = new Anthropic();
const message = await client.beta.messages.parse({
	model: 'claude-opus-5-5',
	max_tokens: 16000,
	// Sorting changes by audience and telling what came before takes some deliberation
	output_config: { effort: 'medium', format: betaZodOutputFormat(SummarySchema) },
	// Should a safety classifier decline, the API retries on a model it picks
	betas: ['server-side-fallback-2026-07-01'],
	fallbacks: 'default',
	system: SYSTEM_PROMPT,
	messages: [
		{
			role: 'user',
			content: promptFor({ app: APP, version: RELEASE_TAG.replace(/^v/, ''), pullRequests })
		}
	]
});

if (message.stop_reason !== 'end_turn' || !message.parsed_output) {
	throw new Error(`No release notes: the model stopped with ${message.stop_reason}`);
}

// The body as it is now: someone may have edited the release while Claude wrote
const current = ReleaseSchema.parse(await github(`/releases/${release.id}`));
await github(`/releases/${release.id}`, {
	method: 'PATCH',
	body: JSON.stringify({
		body: withSummary({ body: current.body ?? '', summary: message.parsed_output })
	})
});
console.log(`Release notes added to ${RELEASE_TAG}`);
