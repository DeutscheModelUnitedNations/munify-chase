import { describe, expect, it } from 'vitest';
import { newsUrlOf, releaseTextOf, slackMessage, type ReleaseText } from './slack';

const NOTES = {
	focus: 'Diese Version konzentriert sich auf Abstimmungen.',
	groups: [
		{
			audience: 'Für Vorsitzende',
			items: [
				{
					kind: 'improved',
					title: 'Namentliche Abstimmungen',
					before: 'Ihr musstet <alle> zählen.',
					text: 'Ruft jede Delegation auf & zählt.'
				}
			]
		},
		{ audience: 'Leer', items: [] }
	],
	fixes: ['Der Timer läuft wieder genau.']
};

const BODY = `<div align="center">

# MUNify DELEGATOR \`v3.1.0\`

</div>

<!-- munify-notes -->

<!-- munify-notes-data ${JSON.stringify({ de: NOTES, en: { ...NOTES, focus: 'This version focuses on votes.' } })} -->

<!-- /munify-notes -->`;

const PUBLISHED = new Date('2026-12-17T10:00:00Z');

function message(text: ReleaseText, locale: 'de' | 'en' = 'de') {
	return slackMessage({
		app: 'delegator',
		version: '3.1.0',
		publishedAt: PUBLISHED,
		releaseUrl: 'https://github.com/x/y/releases/tag/v3.1.0',
		text,
		locale
	});
}

function texts(blocks: Record<string, unknown>[]): string {
	return JSON.stringify(blocks);
}

describe('releaseTextOf', () => {
	it('reads the notes of the chosen locale', () => {
		expect(releaseTextOf({ body: BODY, locale: 'en' })).toEqual({
			notes: { ...NOTES, focus: 'This version focuses on votes.' }
		});
	});

	it('falls back to a prose summary', () => {
		const body = '<!-- munify-summary:de -->\nAbstimmungen.\n<!-- /munify-summary:de -->';
		expect(releaseTextOf({ body, locale: 'de' })).toEqual({ summary: 'Abstimmungen.' });
	});

	it('is null without notes or summary, or with broken notes', () => {
		expect(releaseTextOf({ body: 'Notes', locale: 'de' })).toBeNull();
		expect(releaseTextOf({ body: '<!-- munify-notes-data {broken -->', locale: 'de' })).toBeNull();
	});
});

describe('slackMessage', () => {
	it('lays out the notes with header, groups, fixes and the munify.cloud button', () => {
		const { text, blocks } = message(releaseTextOf({ body: BODY, locale: 'de' }));
		expect(text.split('\n')[0]).toBe('🚀 MUNify DELEGATOR 3.1.0 ist erschienen');
		// Screen readers read `text` instead of the blocks: it holds everything they show
		for (const part of [
			'17. Dezember 2026. Release auf GitHub: https://github.com/x/y/releases/tag/v3.1.0',
			'Diese Version konzentriert sich auf Abstimmungen.',
			'Für Vorsitzende:',
			'- Besser: Namentliche Abstimmungen. Bisher: Ihr musstet &lt;alle&gt; zählen. Ruft jede Delegation auf &amp; zählt.',
			'Fehlerbehebungen:',
			'- Der Timer läuft wieder genau.',
			'Ganzes Changelog auf munify.cloud: https://munify.cloud/neuigkeiten#delegator-3.1.0'
		]) {
			expect(text).toContain(part);
		}
		expect(text).not.toContain('Leer');
		expect(blocks[0]).toMatchObject({ type: 'header' });
		expect(texts(blocks)).toContain('17. Dezember 2026');
		expect(texts(blocks)).toContain('*Für Vorsitzende*');
		expect(texts(blocks)).toContain('*Besser: Namentliche Abstimmungen*');
		expect(texts(blocks)).toContain('Ihr musstet &lt;alle&gt; zählen.');
		expect(texts(blocks)).toContain('Ruft jede Delegation auf &amp; zählt.');
		expect(texts(blocks)).not.toContain('Leer');
		expect(texts(blocks)).toContain('*Fehlerbehebungen*');
		expect(blocks.at(-1)).toMatchObject({
			type: 'actions',
			elements: [{ url: 'https://munify.cloud/neuigkeiten#delegator-3.1.0' }]
		});
	});

	it('speaks English when chosen', () => {
		const { blocks } = message(releaseTextOf({ body: BODY, locale: 'en' }), 'en');
		expect(texts(blocks)).toContain('Full changelog on munify.cloud');
		expect(texts(blocks)).toContain('https://munify.cloud/en/news#delegator-3.1.0');
	});

	it('shows a summary, or without notes a pointer that claims nothing about the release', () => {
		expect(texts(message({ summary: 'Kurz.' }).blocks)).toContain('Kurz.');
		expect(texts(message(null).blocks)).toContain('steht auf munify.cloud');
		expect(texts(message(null).blocks)).not.toContain('Wartung');
	});

	it('keeps the header within 150 characters for a long prerelease tag', () => {
		const { blocks } = slackMessage({
			app: 'chase',
			version: `1.2.3-${'a'.repeat(200)}`,
			publishedAt: PUBLISHED,
			releaseUrl: 'https://github.com/x/y/releases/tag/v1',
			text: null,
			locale: 'de'
		});
		const header = blocks[0]?.text;
		const text =
			typeof header === 'object' && header !== null && 'text' in header ? String(header.text) : '';
		expect([...text].length).toBeLessThanOrEqual(150);
		expect(text.endsWith('…')).toBe(true);
	});

	it('stays within Slack limits for long notes', () => {
		const item = { kind: 'new' as const, title: 'T', before: null, text: 'x'.repeat(900) };
		const many = {
			notes: {
				focus: 'F',
				groups: Array.from({ length: 60 }, (_, index) => ({
					audience: `G${index}`,
					items: [item, item, item, item]
				})),
				fixes: []
			}
		};
		const { text: fallback, blocks } = message(many);
		expect(fallback.length).toBeLessThanOrEqual(30000);
		expect(fallback).toContain('…');
		expect(
			fallback.endsWith(
				'Ganzes Changelog auf munify.cloud: https://munify.cloud/neuigkeiten#delegator-3.1.0'
			)
		).toBe(true);
		expect(blocks.length).toBeLessThanOrEqual(50);
		for (const block of blocks) {
			const text = block.text;
			if (typeof text === 'object' && text !== null && 'text' in text) {
				expect(String(text.text).length).toBeLessThanOrEqual(3000);
			}
		}
	});
});

describe('newsUrlOf', () => {
	it('points at the release on the news page of the locale', () => {
		expect(newsUrlOf({ app: 'chase', version: '1.2.0', locale: 'de' })).toBe(
			'https://munify.cloud/neuigkeiten#chase-1.2.0'
		);
	});
});
