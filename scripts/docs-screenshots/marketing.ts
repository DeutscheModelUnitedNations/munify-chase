/**
 * Shots for munify.cloud: manual shots captured again, larger, as `marketing/<name>` into
 * `marketing-screenshots/<locale>/<theme>/<name>.jpg`, and clips (`marketing/clips/<name>`)
 * recorded into `marketing-clips/<locale>/<theme>/<name>.{mp4,webm,jpg}`. The Website
 * screenshots workflow copies them to src/lib/assets/{screenshots,clips}/chase/ in munify-website.
 * Pure, so it is unit tested.
 */
import type { Shot } from './types';

const PREFIX = 'marketing/';
// munify.cloud is German and English
const LOCALES = ['de', 'en'];
const VIEWPORT = { width: 1600, height: 1000 };

const CLIP_PREFIX = `${PREFIX}clips/`;

const isMarketing = (id: string) => id.startsWith(PREFIX);

/**
 * `shot` as the munify.cloud shot `name`. Shots that need a bigger viewport (the projector
 * view) keep theirs; clipped dialogs stay clipped, at twice the pixels.
 */
export function marketingShot({ shot, name }: { shot: Shot; name: string }): Shot {
	const wider = (shot.viewport?.width ?? 0) > VIEWPORT.width;
	return {
		...shot,
		id: `${PREFIX}${name}`,
		viewport: wider ? shot.viewport : VIEWPORT,
		scale: shot.clip ? 2 : 1
	};
}

/** The shots a run takes: ids starting with `filter`; munify.cloud's only when asked for */
export function shotsToCapture({ shots, filter }: { shots: Shot[]; filter?: string }) {
	return shots.filter((shot) => (filter ? shot.id.startsWith(filter) : !isMarketing(shot.id)));
}

/** The locales a shot is captured in */
export function localesOf({ id, locales }: { id: string; locales: string[] }) {
	return isMarketing(id) ? locales.filter((locale) => LOCALES.includes(locale)) : locales;
}

/** Where a shot's file goes: the manual's folder, or munify.cloud's under its name */
export function screenshotFile({
	id,
	locale,
	theme,
	dirs
}: {
	id: string;
	locale: string;
	theme: string;
	dirs: { manual: string; marketing: string };
}) {
	return isMarketing(id)
		? `${dirs.marketing}/${locale}/${theme}/${id.slice(PREFIX.length)}.jpg`
		: `${dirs.manual}/${locale}/${theme}/${id}.jpg`;
}

/**
 * A clip for munify.cloud: `shot`'s page, recorded while `record` runs. Its own viewport (a
 * phone for what delegates see) or the marketing one.
 */
export function marketingClip({
	shot,
	name,
	viewport = VIEWPORT,
	record
}: {
	shot: Shot;
	name: string;
	viewport?: Shot['viewport'];
	record: NonNullable<Shot['record']>;
}): Shot {
	return { ...shot, id: `${CLIP_PREFIX}${name}`, clip: undefined, viewport, scale: 1, record };
}

/** Playwright's `recordVideo` for a clip, at its viewport's size; nothing for a screenshot */
export function recordingOf({ shot, dir }: { shot?: Shot; dir: string }) {
	if (!shot?.record) return undefined;
	return { dir, size: shot.viewport ?? VIEWPORT };
}

/** A clip's files without extension: `<dir>/<locale>/<theme>/<name>` */
export function clipBase({
	id,
	locale,
	theme,
	dir
}: {
	id: string;
	locale: string;
	theme: string;
	dir: string;
}) {
	return `${dir}/${locale}/${theme}/${id.slice(CLIP_PREFIX.length)}`;
}

/**
 * The ffmpeg runs that turn a recording into the clip: from `from` seconds on (the page load
 * before is cut), H.264 MP4 and VP9 WebM without sound, and the first frame as poster
 */
export function encodeCommands({
	input,
	from,
	base
}: {
	input: string;
	from: number;
	base: string;
}): string[][] {
	const start = ['-y', '-ss', from.toFixed(2), '-i', input, '-an'];
	return [
		[
			...start,
			'-c:v',
			'libx264',
			'-pix_fmt',
			'yuv420p',
			'-crf',
			'28',
			'-preset',
			'slow',
			'-movflags',
			'+faststart',
			`${base}.mp4`
		],
		[...start, '-c:v', 'libvpx-vp9', '-crf', '38', '-b:v', '0', '-row-mt', '1', `${base}.webm`],
		[...start, '-frames:v', '1', '-q:v', '3', `${base}.jpg`]
	];
}
