/**
 * Announces a release in Slack: reads the release of `RELEASE_TAG` (after `run.ts` wrote its
 * notes) and posts them to the channel of the incoming webhook `SLACK_RELEASE_WEBHOOK_URL`, in
 * `SLACK_RELEASE_LOCALE` (`de`, the default, or `en`). Run by the `release-summary` job in ci.yml.
 *
 *   RELEASE_TAG=v3.1.0 GITHUB_REPOSITORY=owner/repo GITHUB_TOKEN=… \
 *     SLACK_RELEASE_WEBHOOK_URL=https://hooks.slack.com/services/… SLACK_RELEASE_LOCALE=de \
 *     bun scripts/release-summary/postToSlack.ts
 */
import { z } from 'zod';
import { releaseTextOf, slackMessage } from './slack';

const { RELEASE_TAG, GITHUB_REPOSITORY, GITHUB_TOKEN, SLACK_RELEASE_WEBHOOK_URL } = process.env;
if (!RELEASE_TAG || !GITHUB_REPOSITORY || !GITHUB_TOKEN || !SLACK_RELEASE_WEBHOOK_URL) {
	throw new Error(
		'RELEASE_TAG, GITHUB_REPOSITORY, GITHUB_TOKEN and SLACK_RELEASE_WEBHOOK_URL are required'
	);
}
const locale = (process.env.SLACK_RELEASE_LOCALE || 'de').trim().toLowerCase();
if (locale !== 'de' && locale !== 'en') {
	throw new Error(`SLACK_RELEASE_LOCALE must be "de" or "en", not "${locale}"`);
}
const app = /chase/i.test(GITHUB_REPOSITORY) ? 'chase' : 'delegator';

const ReleaseSchema = z.object({
	body: z.string().nullable(),
	html_url: z.string(),
	published_at: z.string().nullable()
});

const response = await fetch(
	`https://api.github.com/repos/${GITHUB_REPOSITORY}/releases/tags/${RELEASE_TAG}`,
	{ headers: { accept: 'application/vnd.github+json', authorization: `Bearer ${GITHUB_TOKEN}` } }
);
if (!response.ok) throw new Error(`GitHub answered ${response.status} for the release`);
const release = ReleaseSchema.parse(await response.json());

const message = slackMessage({
	app,
	version: RELEASE_TAG.replace(/^v/, ''),
	publishedAt: release.published_at ? new Date(release.published_at) : new Date(),
	releaseUrl: release.html_url,
	text: releaseTextOf({ body: release.body ?? '', locale }),
	locale
});

const posted = await fetch(SLACK_RELEASE_WEBHOOK_URL, {
	method: 'POST',
	headers: { 'content-type': 'application/json' },
	body: JSON.stringify(message)
});
if (!posted.ok) {
	throw new Error(`Slack answered ${posted.status}: ${await posted.text()}`);
}
console.log(`Announced ${RELEASE_TAG} in Slack (${locale})`);
