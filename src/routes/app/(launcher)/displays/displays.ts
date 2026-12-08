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
};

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
 * The arguments a save sends to `assignDisplayDevice`. Empty fields clear the setting. The
 * conference is only sent by someone who may change it: for everyone else it is left out, so an
 * unrelated settings save doesn't trip the server's reassignment guard.
 */
export function assignArgs<L extends string>(
	viewer: Viewer,
	device: Device,
	id: string,
	draft: Draft<L>
) {
	const orNull = <T extends string>(value: T | '') => (value === '' ? null : value);
	return {
		id,
		name: orNull(draft.name.trim()),
		...(viewer.isGlobalAdmin || canClaim(viewer, device)
			? { conferenceId: orNull(draft.conferenceId) }
			: {}),
		committeeId: orNull(draft.committeeId),
		locale: orNull(draft.locale),
		timezone: orNull(draft.timezone)
	};
}
