import { describe, expect, it } from 'vitest';
import { cleanWhiteboard } from './whiteboard';

describe('cleanWhiteboard', () => {
	it.each([
		'<p></p>',
		'<h2>Agenda</h2><p><strong>Bold</strong> <em>it</em> <s>s</s> <u>u</u> <code>c</code></p>',
		'<ol start="3"><li><p>Three</p></li></ol><ul><li><p>x</p></li></ul>',
		'<blockquote><p>Quote</p></blockquote>',
		'<p><a target="_blank" rel="noopener noreferrer nofollow" href="https://example.org">l</a></p>'
	])('keeps what the editor writes: %s', (html) => {
		expect(cleanWhiteboard(html)).toBe(html);
	});

	it('keeps uploaded and linked images', () => {
		for (const src of ['data:image/png;base64,AAAA', 'https://example.org/a.png']) {
			expect(cleanWhiteboard(`<img src="${src}" alt="a">`)).toContain(`src="${src}"`);
		}
	});

	it.each([
		'<script>alert(1)</script>',
		'<img src="x" onerror="alert(1)">',
		'<a href="javascript:alert(1)">x</a>',
		'<a href="data:text/html,<script>alert(1)</script>">x</a>',
		'<svg onload="alert(1)"></svg>',
		'<iframe srcdoc="<script>alert(1)</script>"></iframe>',
		'<p style="position:fixed" onclick="alert(1)">x</p>'
	])('drops what could run or cover the page: %s', (html) => {
		expect(cleanWhiteboard(html)).not.toMatch(/alert|style|iframe|svg|on\w+=/);
	});
});
