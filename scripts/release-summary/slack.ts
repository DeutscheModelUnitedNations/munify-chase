/**
 * The Slack message announcing a release to the team: what the release is about, the features
 * and improvements by audience, the fixes, and a button to the release on munify.cloud's news
 * page. Built from the notes `summary.ts` wrote into the release body (`munify-notes-data`), from
 * an older prose summary (`munify-summary:<locale>`), or, without either (maintenance only, or the
 * notes could not be written), with a pointer to munify.cloud that claims neither.
 * The same file lives in MUNify CHASE and DELEGATOR.
 */

type SlackLocale = 'de' | 'en';

type NotesItem = { kind: 'new' | 'improved'; title: string; before: string | null; text: string };
type Notes = {
	focus: string;
	groups: { audience: string; items: NotesItem[] }[];
	fixes: string[];
};

/** What the release body says, in the chosen locale */
export type ReleaseText = { notes: Notes } | { summary: string } | null;

function isObject(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null;
}

function isNotesItem(value: unknown): value is NotesItem {
	return (
		isObject(value) &&
		(value.kind === 'new' || value.kind === 'improved') &&
		typeof value.title === 'string' &&
		(value.before === null || value.before === undefined || typeof value.before === 'string') &&
		typeof value.text === 'string'
	);
}

function isNotes(value: unknown): value is Notes {
	return (
		isObject(value) &&
		typeof value.focus === 'string' &&
		value.focus.trim() !== '' &&
		Array.isArray(value.groups) &&
		value.groups.every(
			(group) =>
				isObject(group) &&
				typeof group.audience === 'string' &&
				Array.isArray(group.items) &&
				group.items.every(isNotesItem)
		) &&
		Array.isArray(value.fixes) &&
		value.fixes.every((fix) => typeof fix === 'string')
	);
}

const NOTES_DATA = /<!--\s*munify-notes-data\s+([\s\S]*?)\s*-->/;

function notesOf({ body, locale }: { body: string; locale: SlackLocale }): Notes | null {
	const data = NOTES_DATA.exec(body)?.[1];
	if (!data) return null;
	try {
		const parsed: unknown = JSON.parse(data);
		const notes = isObject(parsed) ? parsed[locale] : null;
		return isNotes(notes) ? notes : null;
	} catch {
		return null;
	}
}

/** The release notes in the body, else its prose summary, else null */
export function releaseTextOf({
	body,
	locale
}: {
	body: string;
	locale: SlackLocale;
}): ReleaseText {
	const notes = notesOf({ body, locale });
	if (notes) return { notes };
	const summary = new RegExp(
		`<!--\\s*munify-summary:${locale}\\s*-->([\\s\\S]*?)<!--\\s*/munify-summary:${locale}\\s*-->`
	)
		.exec(body)?.[1]
		?.trim();
	return summary ? { summary } : null;
}

const LABELS = {
	de: {
		released: 'ist erschienen',
		new: 'Neu',
		improved: 'Besser',
		before: 'Bisher',
		fixes: 'Fehlerbehebungen',
		noNotes: 'Was sich geändert hat, steht auf munify.cloud.',
		changelog: 'Ganzes Changelog auf munify.cloud',
		github: 'Release auf GitHub',
		dateLocale: 'de-DE'
	},
	en: {
		released: 'is out',
		new: 'New',
		improved: 'Improved',
		before: 'Before',
		fixes: 'Fixes',
		noNotes: 'What changed is on munify.cloud.',
		changelog: 'Full changelog on munify.cloud',
		github: 'Release on GitHub',
		dateLocale: 'en-GB'
	}
} as const;

/** munify.cloud's news page, scrolled to this release (`<app>-<version>`, see munify-website) */
export function newsUrlOf({
	app,
	version,
	locale
}: {
	app: 'chase' | 'delegator';
	version: string;
	locale: SlackLocale;
}): string {
	const path = locale === 'de' ? '/neuigkeiten' : '/en/news';
	return `https://munify.cloud${path}#${app}-${version}`;
}

/** Text Slack shows as is: `&`, `<` and `>` would start entities and links */
function escape(text: string): string {
	return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

/** Slack shortens `text` past 40000 characters; stay well below */
const TEXT_LIMIT = 30000;
/** Slack refuses section texts over 3000 characters */
const SECTION_LIMIT = 3000;
/** Slack refuses messages over 50 blocks; the frame takes a few */
const CONTENT_BLOCKS = 40;

type Block = Record<string, unknown>;

function section(text: string): Block {
	const cut = text.length > SECTION_LIMIT ? `${text.slice(0, SECTION_LIMIT - 1)}…` : text;
	return { type: 'section', text: { type: 'mrkdwn', text: cut } };
}

/** Lines in as few sections as fit, a heading over the first */
function sectionsOf({ heading, lines }: { heading: string; lines: string[] }): Block[] {
	const texts: string[] = [];
	let current = heading;
	for (const line of lines) {
		if (current.length + line.length + 1 > SECTION_LIMIT && current !== heading) {
			texts.push(current);
			current = line;
		} else current = `${current}\n${line}`;
	}
	texts.push(current);
	return texts.map(section);
}

function notesBlocks({ notes, locale }: { notes: Notes; locale: SlackLocale }): Block[] {
	const labels = LABELS[locale];
	const groups = notes.groups
		.filter((group) => group.items.length > 0)
		.flatMap((group) =>
			sectionsOf({
				heading: `*${escape(group.audience)}*`,
				lines: group.items.map((item) => {
					const before = item.before ? `\n      _${labels.before}:_ ${escape(item.before)}` : '';
					return `•  *${labels[item.kind]}: ${escape(item.title)}*${before}\n      ${escape(item.text)}`;
				})
			})
		);
	const fixes =
		notes.fixes.length > 0
			? sectionsOf({
					heading: `*${labels.fixes}*`,
					lines: notes.fixes.map((fix) => `•  ${escape(fix)}`)
				})
			: [];
	return [section(escape(notes.focus)), ...groups, ...fixes];
}

/** The whole content as plain lines, for `text`: screen readers read it instead of the blocks */
function plainLines({ text, locale }: { text: ReleaseText; locale: SlackLocale }): string[] {
	const labels = LABELS[locale];
	if (text === null) return [labels.noNotes];
	if (!('notes' in text)) return [text.summary];
	const { notes } = text;
	const groups = notes.groups
		.filter((group) => group.items.length > 0)
		.flatMap((group) => [
			'',
			`${group.audience}:`,
			...group.items.map((item) =>
				[
					`- ${labels[item.kind]}: ${item.title}.`,
					item.before ? `${labels.before}: ${item.before}` : null,
					item.text
				]
					.filter((part) => part !== null)
					.join(' ')
			)
		]);
	const fixes =
		notes.fixes.length > 0 ? ['', `${labels.fixes}:`, ...notes.fixes.map((fix) => `- ${fix}`)] : [];
	return [notes.focus, ...groups, ...fixes];
}

/** Slack refuses header texts over 150 characters (a very long prerelease tag) */
const HEADER_LIMIT = 150;

function headerText(title: string): string {
	const text = [...`🚀 ${title}`];
	return text.length > HEADER_LIMIT
		? `${text.slice(0, HEADER_LIMIT - 1).join('')}…`
		: text.join('');
}

const APP_NAMES = { chase: 'MUNify CHASE', delegator: 'MUNify DELEGATOR' } as const;

type SlackMessage = { text: string; blocks: Block[] };

/**
 * The message for Slack's incoming webhook: `blocks` to show, `text` for notifications and screen
 * readers (which read it instead of the blocks)
 */
export function slackMessage({
	app,
	version,
	publishedAt,
	releaseUrl,
	text,
	locale
}: {
	app: 'chase' | 'delegator';
	version: string;
	publishedAt: Date;
	releaseUrl: string;
	text: ReleaseText;
	locale: SlackLocale;
}): SlackMessage {
	const labels = LABELS[locale];
	const title = `${APP_NAMES[app]} ${version} ${labels.released}`;
	const date = publishedAt.toLocaleDateString(labels.dateLocale, {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'Europe/Berlin'
	});
	const content =
		text === null
			? [section(labels.noNotes)]
			: 'notes' in text
				? notesBlocks({ notes: text.notes, locale })
				: [section(escape(text.summary))];
	const shown =
		content.length > CONTENT_BLOCKS
			? [...content.slice(0, CONTENT_BLOCKS - 1), section('…')]
			: content;
	const newsUrl = newsUrlOf({ app, version, locale });
	// Screen readers read `text` instead of the blocks: it carries everything the blocks show
	// A cut keeps the link to the changelog at the end
	const ending = escape(`\n\n${labels.changelog}: ${newsUrl}`);
	const body = escape(
		[
			`🚀 ${title}`,
			`${date}. ${labels.github}: ${releaseUrl}`,
			'',
			...plainLines({ text, locale })
		].join('\n')
	);
	const room = TEXT_LIMIT - ending.length;
	return {
		text: (body.length > room ? `${body.slice(0, room - 1)}…` : body) + ending,
		blocks: [
			{ type: 'header', text: { type: 'plain_text', text: headerText(title), emoji: true } },
			{
				type: 'context',
				elements: [{ type: 'mrkdwn', text: `${date}  ·  <${releaseUrl}|${labels.github}>` }]
			},
			...shown,
			{ type: 'divider' },
			{
				type: 'actions',
				elements: [
					{
						type: 'button',
						style: 'primary',
						text: { type: 'plain_text', text: labels.changelog, emoji: true },
						url: newsUrl
					}
				]
			}
		]
	};
}
