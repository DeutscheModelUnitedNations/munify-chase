/**
 * Adds the munify.cloud summary to a GitHub release: reads the release of `RELEASE_TAG`, asks
 * Claude for a German and English summary of its changes, and writes them into the release body
 * between markers. Run by the `release-summary` job in ci.yml after the release exists.
 *
 *   RELEASE_TAG=v3.1.0 GITHUB_REPOSITORY=owner/repo GITHUB_TOKEN=… ANTHROPIC_API_KEY=… \
 *     bun scripts/release-summary/run.ts
 */
import Anthropic from '@anthropic-ai/sdk';
import { betaZodOutputFormat } from '@anthropic-ai/sdk/helpers/beta/zod';
import { z } from 'zod';
import { changeLinesOf, promptFor, SummarySchema, SYSTEM_PROMPT, withSummary } from './summary';

const APP = 'MUNify CHASE, chairing software for committee sessions';

const { RELEASE_TAG, GITHUB_REPOSITORY, GITHUB_TOKEN } = process.env;
if (!RELEASE_TAG || !GITHUB_REPOSITORY || !GITHUB_TOKEN) {
	throw new Error('RELEASE_TAG, GITHUB_REPOSITORY and GITHUB_TOKEN are required');
}

const ReleaseSchema = z.object({ id: z.number(), body: z.string().nullable() });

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
const body = release.body ?? '';
const changes = changeLinesOf(body);
if (changes.length === 0) {
	console.log('No user-facing changes listed; the release keeps its body');
	process.exit(0);
}

const client = new Anthropic();
const message = await client.beta.messages.parse({
	model: 'claude-opus-5-5',
	max_tokens: 16000,
	// A summary of a list needs little deliberation
	output_config: { effort: 'low', format: betaZodOutputFormat(SummarySchema) },
	// Should a safety classifier decline, the API retries on a model it picks
	betas: ['server-side-fallback-2026-07-01'],
	fallbacks: 'default',
	system: SYSTEM_PROMPT,
	messages: [
		{
			role: 'user',
			content: promptFor({ app: APP, version: RELEASE_TAG.replace(/^v/, ''), changes })
		}
	]
});

if (message.stop_reason !== 'end_turn' || !message.parsed_output) {
	throw new Error(`No summary: the model stopped with ${message.stop_reason}`);
}

// The body as it is now: someone may have edited the release while Claude wrote
const current = ReleaseSchema.parse(await github(`/releases/${release.id}`));
await github(`/releases/${release.id}`, {
	method: 'PATCH',
	body: JSON.stringify({
		body: withSummary({ body: current.body ?? '', summary: message.parsed_output })
	})
});
console.log(`Summary added to ${RELEASE_TAG}`);
