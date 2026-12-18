import { describe, expect, it } from 'vitest';
import {
	assistantMarkdown,
	buildManualIndex,
	findPage,
	manualContents,
	manualPages,
	matchWeight,
	normalizeWord,
	pageOf,
	readManualPage,
	searchManual,
	searchTerms,
	simpleManualFormat as format,
	snippetOf
} from './manual';

const location = { origin: 'https://app.example.org', docsPath: '/docs' };

const PAYMENTS = `---
title: Formalitäten
description: Zahlungen und Post
---

# Formalitäten

Hier geht es um alles Formale.

## Zahlungen {#payments}

Teilnehmende überweisen ihren Beitrag.

### Eine Zahlung bestätigen {#confirming-a-payment}

Öffne **Zahlungen** und wähle die Person. Siehe [Teilnehmende](./participants#filters).

![Die Zahlungsseite](shot:team/payments)

:::tip Bankabgleich
Der Abgleich läuft nachts.
:::

### Rückgängig machen

Ein Klick auf Zurücknehmen.

## Postalische Anmeldung {#postal}

Briefe mit Unterschriften kommen per Post.

\`\`\`
## kein Abschnitt
\`\`\`
`;

const PARTICIPANTS = `---
title: Teilnehmende
---

# Teilnehmende

## Filter {#filters}

Die Tabelle filtert nach Status, Schule und Ausschuss.
`;

function index() {
	return buildManualIndex(
		manualPages({
			format,
			sources: {
				'/docs/de/user-manual/team/formalities.md': PAYMENTS,
				'/docs/de/user-manual/team/participants.md': PARTICIPANTS,
				'/docs/en/user-manual/team/participants.md': PARTICIPANTS.replace('Filter', 'Filters')
			},
			slugs: ['user-manual/team/formalities', 'user-manual/team/participants'],
			locale: 'de',
			baseLocale: 'de',
			location
		})
	);
}

describe('assistantMarkdown', () => {
	it('makes links absolute, describes screenshots and quotes admonitions', () => {
		const markdown = assistantMarkdown({
			markdown: [
				'See [this](./participants#filters), [there](#x) and [out](https://example.org).',
				'![A shot](shot:team/payments)',
				':::warning Careful',
				'Text',
				'',
				'More',
				':::',
				'## Heading {#id}'
			].join('\n'),
			page: 'user-manual/team/formalities',
			location
		});
		expect(markdown).toBe(
			[
				'See [this](https://app.example.org/docs/user-manual/team/participants#filters), [there](https://app.example.org/docs/user-manual/team/formalities#x) and [out](https://example.org).',
				'*(Screenshot: A shot)*',
				'> **Warning: Careful**',
				'>',
				'> Text',
				'>',
				'> More',
				'## Heading'
			].join('\n')
		);
	});

	it('links into the localized manual', () => {
		expect(
			assistantMarkdown({
				markdown: '[x](./overview)',
				page: 'user-manual/team/ai-access',
				location: { ...location, docsPath: '/en/docs' }
			})
		).toBe('[x](https://app.example.org/en/docs/user-manual/team/overview)');
	});
});

describe('pageOf', () => {
	const page = pageOf({
		format,
		source: PAYMENTS,
		page: 'user-manual/team/formalities',
		locale: 'de',
		location
	});

	it('splits a page into its intro and a section per ## and ### heading', () => {
		expect(page.title).toBe('Formalitäten');
		expect(page.description).toBe('Zahlungen und Post');
		expect(page.url).toBe('https://app.example.org/docs/user-manual/team/formalities');
		expect(
			page.sections.map(({ id, heading, depth, parentId }) => ({ id, heading, depth, parentId }))
		).toEqual([
			{ id: undefined, heading: 'Formalitäten', depth: 1, parentId: undefined },
			{ id: 'payments', heading: 'Zahlungen', depth: 2, parentId: undefined },
			{
				id: 'confirming-a-payment',
				heading: 'Eine Zahlung bestätigen',
				depth: 3,
				parentId: 'payments'
			},
			// The format's generated id, for a heading without one of its own
			{ id: 'rückgängig-machen', heading: 'Rückgängig machen', depth: 3, parentId: 'payments' },
			{ id: 'postal', heading: 'Postalische Anmeldung', depth: 2, parentId: undefined }
		]);
	});

	it('keeps headings in code blocks in their section', () => {
		expect(page.sections.at(-1)?.markdown).toContain('## kein Abschnitt');
	});
});

describe('search', () => {
	it('normalizes umlauts and drops stopwords', () => {
		expect(normalizeWord('Rückgängig')).toBe('rueckgaengig');
		expect(normalizeWord('Straße')).toBe('strasse');
		expect(searchTerms('Wie bestätige ich eine Zahlung?')).toEqual(['bestaetige', 'zahlung']);
	});

	it('matches longer and shorter forms and compounds, weaker than the word itself', () => {
		expect(matchWeight({ query: 'zahlung', word: 'zahlung' })).toBe(1);
		expect(matchWeight({ query: 'zahlung', word: 'zahlungen' })).toBe(0.8);
		expect(matchWeight({ query: 'zahlungen', word: 'zahlung' })).toBe(0.7);
		expect(matchWeight({ query: 'zahlung', word: 'teilnahmezahlung' })).toBe(0.5);
		expect(matchWeight({ query: 'post', word: 'postalische' })).toBe(0.8);
		expect(matchWeight({ query: 'ab', word: 'abgleich' })).toBe(0);
	});

	it('finds the section about a task first, linked to its heading', () => {
		const [first] = searchManual({ index: index(), query: 'Zahlung bestätigen', limit: 3 });
		expect(first).toMatchObject({
			page: 'user-manual/team/formalities',
			section: 'confirming-a-payment',
			heading: 'Eine Zahlung bestätigen',
			url: 'https://app.example.org/docs/user-manual/team/formalities#confirming-a-payment'
		});
	});

	it('finds words inside admonitions and in other pages', () => {
		expect(searchManual({ index: index(), query: 'Abgleich', limit: 1 })[0]?.section).toBe(
			'confirming-a-payment'
		);
		expect(searchManual({ index: index(), query: 'Ausschuss', limit: 1 })[0]?.section).toBe(
			'filters'
		);
	});

	it('ranks the word asked for above a rarer compound containing it', () => {
		const filler = (n: number) =>
			`## Abschnitt ${n} {#s${n}}\n\nDie Warteliste ist hier nur erwähnt, mit viel anderem Text dazu.\n`;
		const source = [
			'---\ntitle: Seite\n---\n',
			...[1, 2, 3, 4].map(filler),
			'## Aufräumen {#cleanup}\n\nWartelisteneinträge werden zusammengeführt, dazu noch etwas Text.\n',
			'## Die Warteliste {#waiting-list}\n\nWer wartet, steht hier in der Reihenfolge der Anmeldung.\n'
		].join('\n');
		const pages = manualPages({
			format,
			sources: { '/docs/de/p.md': source },
			slugs: ['p'],
			locale: 'de',
			baseLocale: 'de',
			location
		});
		const [first] = searchManual({ index: buildManualIndex(pages), query: 'Warteliste', limit: 1 });
		expect(first?.section).toBe('waiting-list');
	});

	it('answers nothing for no match or only stopwords', () => {
		expect(searchManual({ index: index(), query: 'Raumschiff', limit: 5 })).toEqual([]);
		expect(searchManual({ index: index(), query: 'wie und die', limit: 5 })).toEqual([]);
	});

	it('cuts a snippet around the first match', () => {
		const text = `${'Vorlauf '.repeat(30)}Hier steht die Zahlung und ${'Nachlauf '.repeat(40)}`;
		const snippet = snippetOf({ text, query: ['zahlung'] });
		expect(snippet.startsWith('…')).toBe(true);
		expect(snippet.endsWith('…')).toBe(true);
		expect(snippet).toContain('Hier steht die Zahlung');
		expect(snippet.length).toBeLessThan(320);
	});
});

describe('reading', () => {
	const pages = index().pages;

	it('finds pages with or without the user-manual prefix', () => {
		expect(findPage({ pages, page: 'team/formalities' })?.page).toBe(
			'user-manual/team/formalities'
		);
		expect(findPage({ pages, page: '/user-manual/team/participants/' })?.page).toBe(
			'user-manual/team/participants'
		);
		expect(findPage({ pages, page: 'team/unknown' })).toBeUndefined();
	});

	it('lists the pages with their sections', () => {
		expect(manualContents(pages)[1]).toEqual({
			page: 'user-manual/team/participants',
			title: 'Teilnehmende',
			description: undefined,
			url: 'https://app.example.org/docs/user-manual/team/participants',
			sections: [{ section: 'filters', heading: 'Filter', depth: 2 }]
		});
	});

	it('reads a ## section with the ### sections in it', () => {
		const formalities = findPage({ pages, page: 'team/formalities' });
		if (!formalities) throw new Error('missing page');
		const read = readManualPage({ page: formalities, section: 'payments' });
		expect(read).toMatchObject({
			section: 'payments',
			url: 'https://app.example.org/docs/user-manual/team/formalities#payments'
		});
		expect('markdown' in read && read.markdown).toContain('### Eine Zahlung bestätigen');
		expect('markdown' in read && read.markdown).toContain('### Rückgängig machen');
		expect('markdown' in read && read.markdown).not.toContain('Briefe');
	});

	it('reads a whole page and names the sections of a wrong one', () => {
		const formalities = findPage({ pages, page: 'team/formalities' });
		if (!formalities) throw new Error('missing page');
		const whole = readManualPage({ page: formalities });
		expect('markdown' in whole && whole.markdown.startsWith('# Formalitäten')).toBe(true);
		expect(readManualPage({ page: formalities, section: 'nope' })).toEqual({
			problem:
				'The page has no section "nope". Its sections: payments, confirming-a-payment, rückgängig-machen, postal.'
		});
	});

	it('falls back to the base locale for a page not translated', () => {
		const english = manualPages({
			format,
			sources: {
				'/docs/de/user-manual/team/formalities.md': PAYMENTS,
				'/docs/en/user-manual/team/participants.md': PARTICIPANTS
			},
			slugs: ['user-manual/team/formalities', 'user-manual/team/participants'],
			locale: 'en',
			baseLocale: 'de',
			location: { ...location, docsPath: '/en/docs' }
		});
		expect(english.map((page) => page.locale)).toEqual(['de', 'en']);
	});
});
