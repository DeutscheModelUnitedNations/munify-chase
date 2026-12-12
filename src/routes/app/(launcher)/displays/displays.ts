import type { TileSelection } from '#lib/components/missionControl/tileKinds';

/** Who is looking at /app/displays, as far as assigning displays goes. */
export type Viewer = {
	isGlobalAdmin: boolean;
	userId: string;
	/** Conferences the viewer is ADMIN or TEAM in, the ones they may claim a display into. */
	adminOrTeamConferenceIds: Set<string>;
};

type Device = { conferenceId: string | null; provisionedByUserId: string | null };

/** The editable settings of one display, as the form holds them ('' for unset). */
export type Draft<L extends string = string> = {
	name: string;
	conferenceId: string;
	committeeId: string;
	locale: L | '';
	timezone: string;
	/** What it shows while no committee is assigned */
	view: DisplayView;
	/** Its mission control tiles, null for the defaults */
	missionControlTiles: TileSelection | null;
};

export type DisplayView = 'COMMITTEE_GRID' | 'MISSION_CONTROL';

/** The value of the "shows" select standing for mission control, no committee id looks like it */
export const MISSION_CONTROL = 'mission-control';

/**
 * What the display shows, as one select offers it: a committee, mission control, or (empty) the
 * committee overview. An assigned committee wins over the view, as on the kiosk.
 */
export function showsOf(draft: Pick<Draft, 'committeeId' | 'view'>): string {
	if (draft.committeeId) return draft.committeeId;
	return draft.view === 'MISSION_CONTROL' ? MISSION_CONTROL : '';
}

/** Sets the draft to show `shows` (see `showsOf`); picking a committee leaves the view as it is */
export function setShows(draft: Pick<Draft, 'committeeId' | 'view'>, shows: string) {
	if (shows === MISSION_CONTROL || shows === '') {
		draft.committeeId = '';
		draft.view = shows === MISSION_CONTROL ? 'MISSION_CONTROL' : 'COMMITTEE_GRID';
	} else {
		draft.committeeId = shows;
	}
}

/**
 * Whoever provisioned a still-unassigned display may claim it. Mirrors `assertMayClaim` on the
 * server; global admins don't need this, they may assign anything.
 */
export function canClaim(viewer: Viewer, device: Device): boolean {
	return (
		!viewer.isGlobalAdmin &&
		device.conferenceId === null &&
		device.provisionedByUserId === viewer.userId
	);
}

/**
 * The conferences the display's dropdown offers: all of them for a global admin, the viewer's own
 * ADMIN/TEAM conferences for a claim, and otherwise only the one it is already assigned to (from
 * the device row, since `conferences` only holds those the viewer takes part in).
 */
export function conferenceOptionsFor<C extends { id: string; title: string }>(
	viewer: Viewer,
	device: Device & { conference?: { id: string; title: string } | null },
	conferences: C[]
): { id: string; title: string }[] {
	if (viewer.isGlobalAdmin) return conferences;
	if (!canClaim(viewer, device)) return device.conference ? [device.conference] : [];
	return conferences.filter((c) => viewer.adminOrTeamConferenceIds.has(c.id));
}

/**
 * The arguments a save sends to `assignDisplayDevice`: only the fields edited since the form was
 * seeded (`seeded`), so a stale form can't overwrite what someone else saved meanwhile. An emptied
 * field clears the setting. The conference is only sent by someone who may change it: for
 * everyone else it is left out, so an unrelated settings save doesn't trip the server's
 * reassignment guard.
 */
export function assignArgs<L extends string>(
	viewer: Viewer,
	device: Device,
	id: string,
	draft: Draft<L>,
	seeded: Draft<L>
) {
	const orNull = <T extends string>(value: T | '') => (value === '' ? null : value);
	const edited = (key: keyof Draft<L>) =>
		JSON.stringify(draft[key]) !== JSON.stringify(seeded[key]);
	const mayMove = viewer.isGlobalAdmin || canClaim(viewer, device);
	return {
		id,
		...(edited('name') ? { name: orNull(draft.name.trim()) } : {}),
		...(mayMove && edited('conferenceId') ? { conferenceId: orNull(draft.conferenceId) } : {}),
		...(edited('committeeId') ? { committeeId: orNull(draft.committeeId) } : {}),
		...(edited('locale') ? { locale: orNull(draft.locale) } : {}),
		...(edited('timezone') ? { timezone: orNull(draft.timezone) } : {}),
		...(edited('view') ? { view: draft.view } : {}),
		...(edited('missionControlTiles') ? { missionControlTiles: draft.missionControlTiles } : {})
	};
}

/**
 * Brings a form up to date with the display's live settings: every field not edited since the
 * form was seeded (still equal to `seeded`) takes the live value, and so does its seed. Fields
 * with unsaved edits stay as they are. Without this, a setting someone else saved meanwhile would
 * neither show nor be clearable: picking the old value again would count as no edit.
 */
export function followLive<L extends string>(draft: Draft<L>, seeded: Draft<L>, live: Draft<L>) {
	const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
	for (const key of Object.keys(live) as (keyof Draft<L>)[]) {
		if (same(draft[key], seeded[key]) && !same(live[key], seeded[key])) {
			Object.assign(draft, { [key]: live[key] });
			Object.assign(seeded, { [key]: live[key] });
		}
	}
}
