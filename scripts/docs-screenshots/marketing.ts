/**
 * Shots for munify.cloud: manual shots captured again, larger, as `marketing/<name>` into
 * `marketing-screenshots/<locale>/<theme>/<name>.jpg`, and the video (`marketingVideo.ts`). The
 * Website screenshots workflow copies them to src/lib/assets/{screenshots,videos}/chase/ in
 * munify-website. Pure, so it is unit tested.
 */
import type { Shot } from './types';

const PREFIX = 'marketing/';
// munify.cloud is German and English
const LOCALES = ['de', 'en'];
const VIEWPORT = { width: 1600, height: 1000 };

const VIDEO = `${PREFIX}video`;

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
 * Whether a run records the video: with all of munify.cloud's media (`marketing/`, or
 * `marketing`, which selects the same shots) or alone
 */
export function wantsVideo(filter?: string) {
	return filter === PREFIX || filter === PREFIX.slice(0, -1) || filter === VIDEO;
}

/** The items `names` picks (all without names), in their order; an unknown name is an error */
export function selectByName<T extends { name: string }>({
	items,
	names
}: {
	items: T[];
	names?: string[];
}) {
	if (!names) return items;
	const unknown = names.filter((name) => !items.some((item) => item.name === name));
	if (unknown.length) throw new Error(`Unknown names: ${unknown.join(', ')}`);
	return items.filter((item) => names.includes(item.name));
}
