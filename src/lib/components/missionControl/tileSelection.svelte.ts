import { browser } from '$app/env';
import { m } from '#lib/paraglide/messages';
import type { InsightTile } from './insights';

type TileKind = InsightTile['kind'];

/** Every insight tile, grouped as the settings dialog lists them */
export const TILE_GROUPS: {
	title: () => string;
	tiles: { kind: TileKind; label: () => string }[];
}[] = [
	{
		title: m.missionControlTilesNow,
		tiles: [
			{ kind: 'votingSessions', label: m.missionControlActiveVotes },
			{ kind: 'speakingPulse', label: m.missionControlSpeakingNow },
			{ kind: 'attendance', label: m.missionControlAttendance }
		]
	},
	{
		title: m.missionControlTilesToday,
		tiles: [
			{ kind: 'heartbeat', label: m.missionControlHeartbeatTitle },
			{ kind: 'closestVote', label: m.missionControlClosestVote },
			{ kind: 'longestSpeechToday', label: m.missionControlLongestSpeech },
			{ kind: 'busiestCommittee', label: m.missionControlBusiestCommittee },
			{ kind: 'voteOutcomesToday', label: m.missionControlVoteOutcomesToday }
		]
	},
	{
		title: m.missionControlTilesOverall,
		tiles: [
			{ kind: 'adoptions', label: m.missionControlRecentAdoptions },
			{ kind: 'papersAwaitingVote', label: m.missionControlPapersAwaitingVote },
			{ kind: 'papersPerCommittee', label: m.missionControlPapersPerCommittee },
			{ kind: 'resolutionFunnel', label: m.missionControlResolutionFunnel },
			{ kind: 'amendmentActivity', label: m.missionControlAmendmentActivity },
			{ kind: 'committeeActivity', label: m.missionControlCommitteeActivity },
			{ kind: 'speakingByRegion', label: m.missionControlSpeakingByRegion },
			{ kind: 'speakingByRepresentationType', label: m.missionControlSpeakingByType },
			{ kind: 'conferenceOverview', label: m.missionControlConferenceOverview }
		]
	}
];

/** A calm default for the wall display: what's happening now and today */
const DEFAULT_TILES: readonly TileKind[] = [
	'votingSessions',
	'speakingPulse',
	'attendance',
	'heartbeat',
	'adoptions',
	'closestVote',
	'longestSpeechToday'
];

// ponytail: kept per browser (the room's projector), a per-conference setting if teams want to share it
const STORAGE_KEY = 'chase:mission-control:tiles';

/** The stored selection, or the default when there is none or it is unreadable */
export function parseTileSelection(raw: string | null): readonly TileKind[] {
	const known = TILE_GROUPS.flatMap((group) => group.tiles.map((tile) => tile.kind));
	try {
		const stored: unknown = JSON.parse(raw ?? 'null');
		if (Array.isArray(stored)) return known.filter((kind) => stored.includes(kind));
	} catch {
		// unreadable, fall back to the default
	}
	return DEFAULT_TILES;
}

let shown = $state<readonly TileKind[]>(DEFAULT_TILES);

/** Reads the stored selection; call on mount so server and client render the same first */
export function initTileSelection() {
	if (browser) shown = parseTileSelection(localStorage.getItem(STORAGE_KEY));
}

export const isTileShown = (kind: TileKind) => shown.includes(kind);

export function setTileShown(kind: TileKind, on: boolean) {
	shown = on ? [...shown.filter((k) => k !== kind), kind] : shown.filter((k) => k !== kind);
	if (browser) localStorage.setItem(STORAGE_KEY, JSON.stringify(shown));
}
