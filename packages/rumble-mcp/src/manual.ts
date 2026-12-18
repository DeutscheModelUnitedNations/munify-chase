import { z } from 'zod';
import { McpRefusal, toolsFor, type McpAppTool } from './server';

/**
 * An app's user manual for AI assistants (`search_manual`, `read_manual`): the manual's Markdown
 * pages split into sections at their `##`/`###` headings, searched by a small ranked full-text
 * search, and read back as Markdown whose links point at the app. Meant for the manual everyone
 * can read, so it holds no data about anyone. Pure: the pages come in as sources.
 */

/** How the app reads its pages: their frontmatter, and the ids its renderer gives headings. */
export interface ManualFormat {
	parseFrontmatter: (source: string) => {
		frontmatter: { title?: string; description?: string };
		body: string;
	};
	/** The ids the app's renderer gives a page's `##`/`###` headings, in order. */
	headingIds: (args: { source: string; page: string; locale: string }) => string[];
}

/** One section of a page: the text below a `##` or `###` heading, or the page's intro. */
export interface ManualSection {
	/** The page's slug below `docs/<locale>/`, e.g. `user-manual/team/formalities`. */
	page: string;
	pageTitle: string;
	/** The heading's id (its `{#id}` or the one the renderer generates); none for the intro. */
	id: string | undefined;
	heading: string;
	depth: 1 | 2 | 3;
	/** For a `###` section, the `##` section it is in. */
	parentId: string | undefined;
	/** The section's text without its heading, as an assistant reads it (`assistantMarkdown`). */
	markdown: string;
}

export interface ManualPage {
	page: string;
	title: string;
	description: string | undefined;
	/** The locale the page is written in (German when the requested one lacks it). */
	locale: string;
	url: string;
	sections: ManualSection[];
}

/** Where the manual is: the app's origin and the manual's path in the reader's locale. */
export interface ManualLocation {
	origin: string;
	/** `/docs`, or `/en/docs` for English. */
	docsPath: string;
}

const HEADING = /^(#{1,6})[ \t]+(.+?)[ \t]*#*[ \t]*$/;
const FENCE = /^[ \t]*(```|~~~)/;
const EXPLICIT_ID = /\s*\{#([\w-]+)\}\s*$/;
const ADMONITION = /^:::(\w+)[ \t]*([^\n]*)\n([\s\S]*?)\n:::[ \t]*$/gm;
/** Markdown images and links; group 1 is `!` for an image. */
const LINK = /(!?)\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;

const ADMONITION_TITLES: Record<string, string> = {
	note: 'Note',
	info: 'Info',
	tip: 'Tip',
	caution: 'Caution',
	warning: 'Warning',
	danger: 'Danger'
};

/**
 * A plain format: frontmatter as `key: value` lines between `---`, heading ids from `{#id}` or the
 * heading lowercased with spaces as dashes. Apps with a renderer of their own pass its ids instead,
 * so links into sections match the rendered page.
 */
export const simpleManualFormat: ManualFormat = {
	parseFrontmatter(source) {
		const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/.exec(source);
		if (!match) return { frontmatter: {}, body: source };
		const fields = new Map(
			match[1].split(/\r?\n/).flatMap((line) => {
				const pair = /^(\w+):\s*(.*)$/.exec(line);
				return pair ? [[pair[1], pair[2].replace(/^(['"])(.*)\1$/, '$2')] as const] : [];
			})
		);
		return {
			frontmatter: { title: fields.get('title'), description: fields.get('description') },
			body: source.slice(match[0].length)
		};
	},
	headingIds({ source }) {
		let inFence = false;
		return source.split('\n').flatMap((line) => {
			if (FENCE.test(line)) inFence = !inFence;
			const heading = inFence ? undefined : /^#{2,3}[ \t]+(.+?)[ \t]*$/.exec(line);
			if (!heading) return [];
			const explicit = EXPLICIT_ID.exec(heading[1]);
			if (explicit) return [explicit[1]];
			return [
				heading[1]
					.toLowerCase()
					.replace(/[^\p{L}\p{N}\s-]/gu, '')
					.trim()
					.replace(/\s+/g, '-')
			];
		});
	}
};

/** A link target of a page, made absolute: other pages and anchors point at the app. */
function absoluteHref({
	href,
	page,
	location
}: {
	href: string;
	page: string;
	location: ManualLocation;
}) {
	if (/^[a-z][a-z0-9+.-]*:/i.test(href)) return href;
	const base = new URL(`${location.docsPath}/${page}`, location.origin);
	return new URL(href, base).toString();
}

/** A line's links absolute, its images described, a heading's `{#id}` dropped. */
function inlineForAssistant({
	line,
	page,
	location
}: {
	line: string;
	page: string;
	location: ManualLocation;
}) {
	return line
		.replace(EXPLICIT_ID, '')
		.replace(LINK, (_, image: string, text: string, href: string) => {
			if (!image) return `[${text}](${absoluteHref({ href, page, location })})`;
			return href.startsWith('shot:') ? `*(Screenshot: ${text})*` : `*(Image: ${text})*`;
		});
}

/** Admonitions (`:::tip Title … :::`) as quotes headed by their kind and title. */
function quoteAdmonitions(markdown: string) {
	return markdown.replace(ADMONITION, (_, kind: string, title: string, body: string) => {
		const label = ADMONITION_TITLES[kind] ?? 'Note';
		const heading = title.trim() ? `${label}: ${title.trim()}` : label;
		return `**${heading}**\n\n${body}`
			.split('\n')
			.map((line) => (line ? `> ${line}` : '>'))
			.join('\n');
	});
}

/**
 * A page's Markdown as an assistant reads it: links absolute, screenshots as their description,
 * admonitions as quotes, heading ids dropped.
 */
export function assistantMarkdown({
	markdown,
	page,
	location
}: {
	markdown: string;
	page: string;
	location: ManualLocation;
}) {
	const inline = markdown
		.split('\n')
		.map((line) => inlineForAssistant({ line, page, location }))
		.join('\n');
	return quoteAdmonitions(inline)
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

/** A part of a page: the intro (depth 1, no heading) or the lines below a `##`/`###` heading. */
interface RawSection {
	depth: 1 | 2 | 3;
	heading: string | undefined;
	lines: string[];
}

/** A `#`, `##` or `###` heading; undefined for any other line. */
function headingOf(line: string): Omit<RawSection, 'lines'> | undefined {
	const match = HEADING.exec(line);
	if (!match) return undefined;
	const depth = match[1].length;
	return depth === 1 || depth === 2 || depth === 3 ? { depth, heading: match[2] } : undefined;
}

/** A page's body cut at its `##`/`###` headings (not those in code blocks); `#` lines dropped. */
function splitAtHeadings(body: string) {
	const sections: RawSection[] = [{ depth: 1, heading: undefined, lines: [] }];
	let inFence = false;
	for (const line of body.split('\n')) {
		if (FENCE.test(line)) inFence = !inFence;
		const heading = inFence ? undefined : headingOf(line);
		if (!heading) sections[sections.length - 1].lines.push(line);
		else if (heading.depth > 1) sections.push({ ...heading, lines: [] });
	}
	return sections;
}

/** Splits one page into its intro and a section per `##`/`###` heading. */
export function pageOf({
	format,
	source,
	page,
	locale,
	location
}: {
	format: ManualFormat;
	source: string;
	page: string;
	locale: string;
	location: ManualLocation;
}): ManualPage {
	const { frontmatter, body } = format.parseFrontmatter(source);
	const ids = format.headingIds({ source, page, locale });
	const title = frontmatter.title ?? page;
	let parentId: string | undefined;
	const sections = splitAtHeadings(body).map((raw, index): ManualSection => {
		const id = raw.heading ? (ids[index - 1] ?? EXPLICIT_ID.exec(raw.heading)?.[1]) : undefined;
		if (raw.depth === 2) parentId = id;
		return {
			page,
			pageTitle: title,
			id,
			heading: raw.heading?.replace(EXPLICIT_ID, '').replace(/[*_`]/g, '') ?? title,
			depth: raw.depth,
			parentId: raw.depth === 3 ? parentId : undefined,
			markdown: assistantMarkdown({ markdown: raw.lines.join('\n'), page, location })
		};
	});
	return {
		page,
		title,
		description: frontmatter.description,
		locale,
		url: new URL(`${location.docsPath}/${page}`, location.origin).toString(),
		// An empty intro is no section
		sections: sections.filter((section) => section.depth > 1 || section.markdown)
	};
}

/** The manual's pages in `locale`, a page missing there in `baseLocale`, in `slugs`' order. */
export function manualPages({
	format,
	sources,
	slugs,
	locale,
	baseLocale,
	location,
	root = '/docs'
}: {
	format: ManualFormat;
	/** Raw Markdown keyed `<root>/<locale>/<slug>.md`. */
	sources: Record<string, string>;
	slugs: readonly string[];
	locale: string;
	baseLocale: string;
	location: ManualLocation;
	root?: string;
}) {
	return slugs.flatMap((page) => {
		const own = sources[`${root}/${locale}/${page}.md`];
		const source = own ?? sources[`${root}/${baseLocale}/${page}.md`];
		if (source === undefined) return [];
		const pageLocale = own === undefined ? baseLocale : locale;
		return [pageOf({ format, source, page, locale: pageLocale, location })];
	});
}

// ---------------------------------------------------------------------------------------------
// Search

/** Words that say nothing about what a section is about. */
const STOPWORDS = new Set(
	(
		'der die das den dem des ein eine einer eines einem einen und oder aber in im an am auf aus bei ' +
		'mit nach von vom zu zum zur fuer ueber unter vor ist sind wird werden wie was wer wo wann ' +
		'ich du er sie es wir ihr man sich kann koennen nicht kein keine auch nur noch so dann dass ' +
		'als wenn ob mein dein the a an and or of to in on at for by with is are be can how what ' +
		'where when who do does i you it this that from not'
	).split(' ')
);

/** Lowercase, umlauts spelled out, accents dropped: how words are compared. */
export function normalizeWord(word: string) {
	return word
		.toLowerCase()
		.replace(/ä/g, 'ae')
		.replace(/ö/g, 'oe')
		.replace(/ü/g, 'ue')
		.replace(/ß/g, 'ss')
		.normalize('NFKD')
		.replace(/\p{M}/gu, '');
}

const WORD = /[\p{L}\p{N}]+/gu;

/** The words of a text that count for the search. */
export function searchTerms(text: string) {
	return (text.match(WORD) ?? [])
		.map(normalizeWord)
		.filter((word) => word.length > 1 && !STOPWORDS.has(word));
}

/**
 * How well a word of the manual matches a word of the query: exactly, as its longer form
 * ("zahlung" → "zahlungen"), as its shorter form, or inside a compound ("zahlung" in
 * "zahlungsstatus"). Zero when not at all.
 */
export function matchWeight({ query, word }: { query: string; word: string }) {
	if (word === query) return 1;
	if (query.length >= 3 && word.startsWith(query)) return 0.8;
	if (word.length >= 4 && query.startsWith(word)) return 0.7;
	if (query.length >= 5 && word.includes(query)) return 0.5;
	return 0;
}

/** A section's words, counted, the heading's weighing more. */
interface IndexedSection {
	section: ManualSection;
	terms: Map<string, number>;
	length: number;
	text: string;
}

const HEADING_WEIGHT = 3;
const BM25_K1 = 1.2;
const BM25_B = 0.75;

export interface ManualIndex {
	pages: ManualPage[];
	sections: IndexedSection[];
	/** In how many sections each word appears. */
	documentFrequency: Map<string, number>;
	averageLength: number;
}

/** A section's text without Markdown syntax and link targets, for counting and snippets. */
function plainText(markdown: string) {
	return markdown
		.replace(/\]\([^)]*\)/g, ']')
		.replace(/[*_`>#[\]|]/g, ' ')
		.replace(/\s+/g, ' ')
		.trim();
}

export function buildManualIndex(pages: ManualPage[]): ManualIndex {
	const documentFrequency = new Map<string, number>();
	const sections = pages.flatMap((page) =>
		page.sections.map((section) => {
			const text = plainText(section.markdown);
			const terms = new Map<string, number>();
			const count = (words: string[], weight: number) => {
				for (const word of words) terms.set(word, (terms.get(word) ?? 0) + weight);
			};
			count(searchTerms(section.heading), HEADING_WEIGHT);
			if (section.heading !== page.title) count(searchTerms(page.title), 1);
			count(searchTerms(text), 1);
			for (const word of terms.keys()) {
				documentFrequency.set(word, (documentFrequency.get(word) ?? 0) + 1);
			}
			const length = [...terms.values()].reduce((sum, n) => sum + n, 0);
			return { section, terms, length, text };
		})
	);
	const averageLength =
		sections.reduce((sum, section) => sum + section.length, 0) / Math.max(sections.length, 1);
	return { pages, sections, documentFrequency, averageLength };
}

export interface ManualHit {
	page: string;
	pageTitle: string;
	section: string | undefined;
	heading: string;
	url: string;
	snippet: string;
	score: number;
}

const SNIPPET_BEFORE = 80;
const SNIPPET_AFTER = 220;

/** The part of `text` around its first word matching the query, cut at word boundaries. */
export function snippetOf({ text, query }: { text: string; query: string[] }) {
	let position = -1;
	for (const match of text.matchAll(WORD)) {
		const word = normalizeWord(match[0]);
		if (query.some((term) => matchWeight({ query: term, word }) > 0)) {
			position = match.index;
			break;
		}
	}
	if (position < 0) position = 0;
	let start = Math.max(0, position - SNIPPET_BEFORE);
	let end = Math.min(text.length, position + SNIPPET_AFTER);
	if (start > 0) start = text.indexOf(' ', start) + 1 || start;
	if (end < text.length) {
		const space = text.lastIndexOf(' ', end);
		if (space > position) end = space;
	}
	return `${start > 0 ? '…' : ''}${text.slice(start, end).trim()}${end < text.length ? '…' : ''}`;
}

/**
 * The sections best matching `query`, best first: BM25 over the sections' words, a query word
 * matching its longer and shorter forms and compounds a little less, sections matching more of
 * the query's words ranked higher.
 */
export function searchManual({
	index,
	query,
	limit
}: {
	index: ManualIndex;
	query: string;
	limit: number;
}): ManualHit[] {
	const queryTerms = [...new Set(searchTerms(query))];
	if (queryTerms.length === 0) return [];
	const total = index.sections.length;
	const vocabulary = [...index.documentFrequency.keys()];
	const idfOf = (frequency: number) => Math.log(1 + (total - frequency + 0.5) / (frequency + 0.5));
	const matches = queryTerms.map((term) => {
		// A rare compound ("Wartelisteneinträge") weighs no more than the common word asked for
		const own = index.documentFrequency.get(term);
		const cap = own === undefined ? Infinity : idfOf(own);
		return vocabulary.flatMap((word) => {
			const weight = matchWeight({ query: term, word });
			if (weight === 0) return [];
			const idf = Math.min(idfOf(index.documentFrequency.get(word) ?? 0), cap);
			return [{ word, weight, idf }];
		});
	});
	const scored = index.sections.flatMap((indexed) => {
		let score = 0;
		let matched = 0;
		for (const termMatches of matches) {
			let best = 0;
			for (const { word, weight, idf } of termMatches) {
				const tf = indexed.terms.get(word);
				if (!tf) continue;
				const norm = 1 - BM25_B + (BM25_B * indexed.length) / index.averageLength;
				best = Math.max(best, weight * idf * ((tf * (BM25_K1 + 1)) / (tf + BM25_K1 * norm)));
			}
			if (best > 0) matched += 1;
			score += best;
		}
		if (score === 0) return [];
		return [{ indexed, score: score * (matched / queryTerms.length) ** 2 }];
	});
	scored.sort((a, b) => b.score - a.score);
	return scored.slice(0, limit).map(({ indexed, score }) => {
		const { section } = indexed;
		const page = index.pages.find((candidate) => candidate.page === section.page);
		const pageUrl = page?.url ?? '';
		return {
			page: section.page,
			pageTitle: section.pageTitle,
			section: section.id,
			heading: section.heading,
			url: section.id ? `${pageUrl}#${section.id}` : pageUrl,
			snippet: snippetOf({ text: indexed.text || section.heading, query: queryTerms }),
			score: Math.round(score * 100) / 100
		};
	});
}

// ---------------------------------------------------------------------------------------------
// Reading

/** The manual's table of contents: every page with its sections. */
export function manualContents(pages: ManualPage[]) {
	return pages.map((page) => ({
		page: page.page,
		title: page.title,
		description: page.description,
		url: page.url,
		sections: page.sections
			.filter((section) => section.id)
			.map((section) => ({ section: section.id, heading: section.heading, depth: section.depth }))
	}));
}

/** Finds a page by its slug, also without the `user-manual/` prefix or with a leading slash. */
export function findPage({ pages, page }: { pages: ManualPage[]; page: string }) {
	const wanted = page.replace(/^\/+|\/+$/g, '').replace(/\.md$/, '');
	return pages.find(
		(candidate) => candidate.page === wanted || candidate.page === `user-manual/${wanted}`
	);
}

function sectionMarkdown(section: ManualSection) {
	const heading = section.depth === 1 ? '' : `${'#'.repeat(section.depth)} ${section.heading}\n\n`;
	return `${heading}${section.markdown}`.trim();
}

/** A page or section as an assistant reads it. */
export interface ManualRead {
	page: string;
	title: string;
	section?: string;
	heading?: string;
	locale: string;
	url: string;
	markdown: string;
}

/**
 * A page as Markdown, or one of its sections (a `##` section with the `###` sections in it);
 * a problem worded for the assistant when there is no such section.
 */
export function readManualPage({
	page,
	section
}: {
	page: ManualPage;
	section?: string;
}): ManualRead | { problem: string } {
	if (!section) {
		return {
			page: page.page,
			title: page.title,
			locale: page.locale,
			url: page.url,
			markdown: [`# ${page.title}`, ...page.sections.map(sectionMarkdown)].join('\n\n')
		};
	}
	const found = page.sections.find((candidate) => candidate.id === section);
	if (!found) {
		const ids = page.sections.flatMap((candidate) => (candidate.id ? [candidate.id] : []));
		return { problem: `The page has no section "${section}". Its sections: ${ids.join(', ')}.` };
	}
	const parts = [found, ...page.sections.filter((candidate) => candidate.parentId === found.id)];
	return {
		page: page.page,
		title: page.title,
		section: found.id,
		heading: found.heading,
		locale: page.locale,
		url: `${page.url}#${found.id}`,
		markdown: parts.map(sectionMarkdown).join('\n\n')
	};
}

// ---------------------------------------------------------------------------------------------
// Tools

const MAX_MANUAL_HITS = 20;

/**
 * `search_manual` and `read_manual` over the app's manual. About no scope: the manual is the same
 * for everyone, so the calls are not logged anywhere.
 */
export function manualTools<Principal>({
	appName,
	locales,
	defaultLocale,
	indexOf
}: {
	appName: string;
	locales: readonly [string, ...string[]];
	defaultLocale: string;
	/** The manual in `locale`, its links pointing at `origin` (build once, then cache). */
	indexOf: (args: { locale: string; origin: string }) => ManualIndex;
}): McpAppTool<Principal>[] {
	const locale = z
		.enum(locales)
		.default(defaultLocale)
		.describe(
			`The language to read the manual in: the one the user writes in (${locales.join(', ')}). Pages not translated yet come in the manual's base language.`
		);
	const { defineTool } = toolsFor<Principal>();
	return [
		defineTool({
			name: 'search_manual',
			scoped: false,
			description: `Searches ${appName}'s user manual: how the app works, what its pages and buttons do, where something is done and who may do it. Answers the best matching sections with a snippet and a link into the manual; read a whole section with read_manual. Search in the user's language with a few keywords, not a whole sentence.`,
			input: {
				query: z.string().min(1).max(200).describe('Keywords to search for.'),
				locale,
				limit: z.number().int().min(1).max(MAX_MANUAL_HITS).default(5)
			},
			run: (args, context) => {
				const index = indexOf({ locale: args.locale, origin: context.origin });
				const hits = searchManual({ index, query: args.query, limit: args.limit });
				return {
					hits,
					note:
						hits.length === 0
							? 'Nothing matched. Try other or fewer keywords, another language, or read_manual without a page for the table of contents.'
							: undefined
				};
			}
		}),
		defineTool({
			name: 'read_manual',
			scoped: false,
			description: `Reads ${appName}'s user manual as Markdown with links into the app. Without a page: the table of contents, every page with its sections. With a page (as search_manual names it): the whole page, or with a section id just that section and its subsections.`,
			input: {
				page: z.string().min(1).optional().describe('The page, as search_manual names it.'),
				section: z.string().min(1).optional().describe('A section id of the page.'),
				locale
			},
			run: (args, context) => {
				const { pages } = indexOf({ locale: args.locale, origin: context.origin });
				if (!args.page) return { pages: manualContents(pages) };
				const found = findPage({ pages, page: args.page });
				if (!found) {
					throw new McpRefusal(
						`The manual has no page "${args.page}". Its pages: ${pages.map((candidate) => candidate.page).join(', ')}.`
					);
				}
				const read = readManualPage({ page: found, section: args.section });
				if ('problem' in read) throw new McpRefusal(read.problem);
				return read;
			}
		})
	];
}
