import { buildManualIndex, manualPages, manualTools, type ManualIndex } from 'rumble-mcp/manual';
import { manualSources } from '#lib/docs/content.server';
import { flatDocsSlugs } from '#lib/docs/nav';
import { parseFrontmatter, renderDoc } from '#lib/docs/render';
import { baseLocale, locales } from '#lib/paraglide/runtime';
import type { McpPrincipal } from './access';

/** The labels of live demos, which the manual's text for assistants leaves out anyway. */
const NO_LIVE_LABELS = { start: '', hint: '', openInTab: '' };

const indexes = new Map<string, ManualIndex>();

/** The manual in `locale` (the base locale where a page is not translated), built once. */
function manualIndex({ locale, origin }: { locale: string; origin: string }) {
	const key = `${locale} ${origin}`;
	const cached = indexes.get(key);
	if (cached) return cached;
	const index = buildManualIndex(
		manualPages({
			format: {
				parseFrontmatter,
				// the ids the app's renderer gives the headings, so links into sections match
				headingIds: ({ source, page, locale: pageLocale }) =>
					renderDoc(source, page, { locale: pageLocale, liveLabels: NO_LIVE_LABELS }).toc.map(
						(entry) => entry.id
					)
			},
			sources: manualSources(),
			slugs: flatDocsSlugs(),
			locale,
			baseLocale,
			location: { origin, docsPath: '/docs' }
		})
	);
	indexes.set(key, index);
	return index;
}

export const manual = manualTools<McpPrincipal>({
	appName: 'MUNify CHASE',
	locales,
	defaultLocale: baseLocale,
	indexOf: manualIndex
});
