/**
 * The release summary for munify.cloud: a few sentences in German and English that tell
 * conference organisers what a release changes for them. The site reads them from the release
 * body between `<!-- munify-summary:<locale> -->` markers; everything else stays as GitHub wrote it.
 */
import { z } from 'zod';

const SUMMARY_LOCALES = ['de', 'en'] as const;

export const SummarySchema = z.object({
	de: z.string().describe('German summary, informal "ihr", gender-inclusive'),
	en: z.string().describe('English summary')
});
export type Summary = z.infer<typeof SummarySchema>;

const SKIPPED = /^(deps|chore|ci|build|test|refactor|style)\b/i;

/** The PR titles GitHub lists under "What's Changed", without authors, links and housekeeping */
export function changeLinesOf(body: string): string[] {
	const start = body.search(/^##\s+What'?s Changed/m);
	if (start < 0) return [];
	const [, ...lines] = body.slice(start).split('\n');
	const end = lines.findIndex((line) => /^##?\s/.test(line));
	return (end < 0 ? lines : lines.slice(0, end))
		.map((line) => /^\s*[*-]\s+(.*)$/.exec(line)?.[1] ?? '')
		.map((item) =>
			item
				.replace(/\s+by\s+@[\w[\]-]+(?:(?:,\s*|\s+and\s+|\s+with\s+)@[\w[\]-]+)*/, '')
				.replace(/\s+in\s+https?:\/\/\S+\s*$/, '')
				.trim()
		)
		.filter((item) => item !== '' && !SKIPPED.test(item));
}

export const SYSTEM_PROMPT = `You write the release notes that munify.cloud shows for an app of the MUNify suite, open-source software for Model United Nations conferences by Deutsche Model United Nations e.V.

Readers are conference organisers, chairs and team members, not developers. From the list of merged pull requests, write what changed for them: what they can now do, what works better, what was fixed that they would have noticed. Name who it is for (chairs, delegates, the team) where that helps.

- One to three short sentences per language, plain prose, no lists, no headings, no Markdown.
- Leave out internals: refactors, dependencies, tests, CI, code structure, library names, issue numbers.
- If nothing in the list matters to users, say in one sentence that the release brings maintenance and smaller fixes.
- German: informal ("ihr", "euch"), gender-inclusive neutral forms ("Teilnehmende", "Vorsitzende"), otherwise the gender asterisk.
- Do not invent anything the list does not say.`;

export function promptFor({
	app,
	version,
	changes
}: {
	app: string;
	version: string;
	changes: string[];
}): string {
	return `App: ${app}\nVersion: ${version}\n\nMerged pull requests:\n${changes.map((change) => `- ${change}`).join('\n')}`;
}

function markerBlock({ locale, text }: { locale: string; text: string }) {
	return `<!-- munify-summary:${locale} -->\n${text.trim()}\n<!-- /munify-summary:${locale} -->`;
}

const MARKERS = /<!-- munify-summary:(\w+) -->[\s\S]*?<!-- \/munify-summary:\1 -->\n*/g;

/**
 * The release body with the summary in it: an earlier summary is replaced, a new one goes right
 * after the title block (the first `</div>`) or at the top.
 */
export function withSummary({ body, summary }: { body: string; summary: Summary }): string {
	const blocks = SUMMARY_LOCALES.map((locale) => markerBlock({ locale, text: summary[locale] }));
	const rest = body.replace(MARKERS, '');
	const titleEnd = rest.indexOf('</div>');
	if (titleEnd < 0) return `${blocks.join('\n')}\n\n${rest}`;
	const cut = titleEnd + '</div>'.length;
	return `${rest.slice(0, cut)}\n\n${blocks.join('\n')}\n${rest.slice(cut)}`;
}
