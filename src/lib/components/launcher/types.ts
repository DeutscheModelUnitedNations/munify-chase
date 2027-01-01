import type { LauncherBadge } from '#lib/helpers/launcher';

export type LauncherRepresentation = {
	type?: 'DELEGATION' | 'NSA' | 'UN' | 'OBSERVER' | null;
	alpha2Code?: string | null;
	alpha3Code?: string | null;
	icon?: string | null;
	name?: string | null;
};

/** Where a conference is managed: the linked DELEGATOR it is synced from, or this instance. */
export type ConferenceOrigin = { managedIn: 'DELEGATOR'; url: string } | { managedIn: 'CHASE' };

export type LauncherConference = {
	id: string;
	title: string;
	location?: string | null;
	startDate?: string | null;
	endDate?: string | null;
	committees: ReadonlyArray<{ abbreviation: string }>;
	role: LauncherBadge;
	roleDetail?: string | null;
	representation?: LauncherRepresentation | null;
	href: string;
	committeeId?: string | null;
	/** Only told apart while a DELEGATOR is linked. */
	origin?: ConferenceOrigin;
};
