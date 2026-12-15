/**
 * The stage the video is drawn on: one 1920×1080 page in the DMUN corporate design (navy and
 * paper grounds, Outfit, DMUN-Blau, the turquoise accent, flat, no radius) holding every
 * element of the video. `window.__apply(state)` shows a `frameState` and waits until its
 * recorded frames are decoded. Kept identical in munify-chase and munify-delegator.
 */
import { LAYOUTS, FRAME, hookWords, type Caption, type SceneLayout } from './timeline';

/** What the video says, in one locale */
export type VideoText = {
	/** The intro's hook, shown word by word under the logo */
	hook: string;
	/** One per scene, in order */
	captions: Caption[];
	/** The outro under the logo: the first line large, the last one small (the credits) */
	outro: string[];
};

const NAVY = '#1B1837';
const PAPER = '#F0EFF5';
const BLUE = '#01548F';
const ACCENT = '#6D9392';

/** The URL a recorded frame or an asset is served at, by its file path */
const assetUrl = (file: string) => `/asset?file=${encodeURIComponent(file)}`;

const escape = (text: string) =>
	text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

const box = ({ x, y, width, height }: { x: number; y: number; width: number; height: number }) =>
	`left:${x}px;top:${y}px;width:${width}px;height:${height}px`;

function sceneHtml({
	index,
	caption,
	layout
}: {
	index: number;
	caption: Caption;
	layout: SceneLayout;
}) {
	const id = `scene-${index}`;
	const { window, phone } = LAYOUTS[layout];
	const number = String(index + 1).padStart(2, '0');
	const phoneHtml = phone
		? `<div class="phone" data-el="${id}-phone" style="${box({ ...phone, x: phone.x - 14, y: phone.y - 14, width: phone.width + 28, height: phone.height + 28 })}"><img alt="" style="${box({ x: 0, y: 0, width: phone.width, height: phone.height })}"></div>`
		: '';
	return `
<div class="number" data-el="${id}-number" style="left:${window.x}px"><span class="stripe"></span>${number}</div>
<h2 class="title" data-el="${id}-title" style="left:${window.x + 92}px">${escape(caption.title)}</h2>
<p class="text" data-el="${id}-text" style="left:${window.x + 92}px">${escape(caption.text)}</p>
<div class="window" data-el="${id}-window" style="${box({ ...window, x: window.x - 1, y: window.y - 1, width: window.width + 2, height: window.height + 2 })}"><img alt="" style="${box({ x: 0, y: 0, width: window.width, height: window.height })}"></div>
${phoneHtml}`;
}

/** The stage page, every element hidden until `__apply` shows it */
export function stageHtml({
	text,
	layouts,
	logo,
	fonts
}: {
	text: VideoText;
	/** Each scene's layout, in order */
	layouts: SceneLayout[];
	/** The product lockup in white, for the navy ground */
	logo: string;
	fonts: { light: string; regular: string; semibold: string };
}) {
	if (layouts.length !== text.captions.length) {
		throw new Error(`${layouts.length} scenes but ${text.captions.length} captions`);
	}
	const words = hookWords(text.hook)
		.map((word, index) => `<span class="word" data-el="intro-word-${index}">${escape(word)}</span>`)
		.join(' ');
	const outro = text.outro
		.map((line, index) => {
			const kind = index === 0 ? 'lead' : index === text.outro.length - 1 ? 'credit' : 'line';
			return `<p class="${kind}" data-el="outro-line-${index}">${escape(line)}</p>`;
		})
		.join('');
	const scenes = layouts
		.map((layout, index) => sceneHtml({ index, caption: text.captions[index], layout }))
		.join('');
	return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><style>
@font-face { font-family: Outfit; font-weight: 300; src: url("${assetUrl(fonts.light)}") format('woff2'); }
@font-face { font-family: Outfit; font-weight: 400; src: url("${assetUrl(fonts.regular)}") format('woff2'); }
@font-face { font-family: Outfit; font-weight: 600; src: url("${assetUrl(fonts.semibold)}") format('woff2'); }
* { margin: 0; box-sizing: border-box; }
body { width: ${FRAME.width}px; height: ${FRAME.height}px; overflow: hidden; position: relative;
	font-family: Outfit, sans-serif; font-weight: 300; background: ${PAPER}; color: ${NAVY};
	-webkit-font-smoothing: antialiased; }
body[data-ground='navy'] { background: ${NAVY}; color: #fff; }
[data-el] { position: absolute; visibility: hidden; will-change: opacity, transform; }
.word { position: relative; display: inline-block; }
.intro-logo { left: 50%; top: 300px; width: 600px; margin-left: -300px; }
.hook { position: absolute; left: 160px; right: 160px; top: 540px; text-align: center;
	font-size: 92px; line-height: 1.1; letter-spacing: -0.01em; }
.number { top: 62px; font-size: 30px; font-weight: 400; color: ${ACCENT}; letter-spacing: 0.06em;
	display: flex; align-items: center; gap: 14px; }
.stripe { display: inline-block; width: 28px; height: 4px; background: ${ACCENT}; }
.title { top: 46px; font-size: 52px; font-weight: 300; color: ${BLUE}; line-height: 1.1; white-space: nowrap; }
.text { top: 114px; font-size: 26px; line-height: 1.3; --base-opacity: 0.75; white-space: nowrap; }
.window { background: #fff; border: 1px solid #D4D2E0; overflow: hidden; }
.window img, .phone img { position: absolute; display: block; }
.phone { background: ${NAVY}; padding: 14px; }
.phone img { left: 14px !important; top: 14px !important; }
.outro { position: absolute; left: 0; right: 0; top: 520px; text-align: center; }
.outro-logo { left: 50%; top: 330px; width: 600px; margin-left: -300px; }
.lead, .line, .credit { position: absolute; left: 0; right: 0; text-align: center; }
.lead { top: 540px; font-size: 56px; }
.line { top: 630px; font-size: 32px; --base-opacity: 0.85; }
.credit { top: 990px; font-size: 20px; --base-opacity: 0.55; }
.line + .line { top: 684px; }
</style></head>
<body data-ground="navy">
<img class="intro-logo" data-el="intro-logo" src="${assetUrl(logo)}" alt="">
<h1 class="hook">${words}</h1>
${scenes}
<img class="outro-logo" data-el="outro-logo" src="${assetUrl(logo)}" alt="">
${outro}
<script>
window.__apply = async (state) => {
	document.body.dataset.ground = state.ground;
	const loads = [];
	for (const el of document.querySelectorAll('[data-el]')) {
		const s = state.elements[el.dataset.el];
		if (!s) { el.style.visibility = 'hidden'; continue; }
		el.style.visibility = 'visible';
		// The fade scales an element's own opacity (dimmed captions and credits)
		const base = Number(getComputedStyle(el).getPropertyValue('--base-opacity')) || 1;
		el.style.opacity = String(s.opacity * base);
		el.style.transform = s.dy ? 'translateY(' + s.dy + 'px)' : '';
		if (s.src) {
			const img = el.querySelector('img');
			const url = '/asset?file=' + encodeURIComponent(s.src);
			if (img.getAttribute('src') !== url) { img.src = url; loads.push(img.decode()); }
		}
	}
	await Promise.all(loads);
};
</script>
</body></html>`;
}
