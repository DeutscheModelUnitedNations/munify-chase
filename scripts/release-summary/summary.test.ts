import { describe, expect, it } from 'vitest';
import { changeLinesOf, promptFor, withSummary } from './summary';

const BODY = `<div align="center">

# MUNify CHASE \`v3.1.0\`

</div>

### Docker images

## What's Changed
### Features
* feat (voting): roll-call votes by @a in https://github.com/x/y/pull/1
* fix: timer drift by @m1212e with @Copilot in https://github.com/x/y/pull/2
* deps: bump svelte by @dependabot[bot] in https://github.com/x/y/pull/3
* chore (ci): cache by @b in https://github.com/x/y/pull/4

## New Contributors
* @c made their first contribution in https://github.com/x/y/pull/5

**Full Changelog**: https://github.com/x/y/compare/v3.0.0...v3.1.0`;

describe('changeLinesOf', () => {
	it('lists the PR titles without credits, links and housekeeping', () => {
		expect(changeLinesOf(BODY)).toEqual(['feat (voting): roll-call votes', 'fix: timer drift']);
	});

	it('is empty without the section', () => {
		expect(changeLinesOf('# Release')).toEqual([]);
	});
});

describe('promptFor', () => {
	it('names the app and version and lists the changes', () => {
		expect(promptFor({ app: 'CHASE', version: '3.1.0', changes: ['fix: a'] })).toBe(
			'App: CHASE\nVersion: 3.1.0\n\nMerged pull requests:\n- fix: a'
		);
	});
});

describe('withSummary', () => {
	const summary = { de: 'Namentliche Abstimmungen.', en: 'Roll-call votes.' };

	it('puts the summary after the title block', () => {
		const body = withSummary({ body: BODY, summary });
		expect(body).toContain(
			'</div>\n\n<!-- munify-summary:de -->\nNamentliche Abstimmungen.\n<!-- /munify-summary:de -->\n<!-- munify-summary:en -->\nRoll-call votes.\n<!-- /munify-summary:en -->\n'
		);
		expect(body.indexOf('munify-summary')).toBeLessThan(body.indexOf('### Docker images'));
	});

	it('replaces an earlier summary instead of adding a second', () => {
		const once = withSummary({ body: BODY, summary });
		const twice = withSummary({ body: once, summary: { de: 'Neu.', en: 'New.' } });
		expect(twice.match(/<!-- munify-summary:de -->/g)).toHaveLength(1);
		expect(twice).toContain('Neu.');
		expect(twice).not.toContain('Roll-call votes.');
	});

	it('goes to the top of a body without a title block', () => {
		expect(withSummary({ body: 'Notes', summary }).startsWith('<!-- munify-summary:de -->')).toBe(
			true
		);
	});
});
