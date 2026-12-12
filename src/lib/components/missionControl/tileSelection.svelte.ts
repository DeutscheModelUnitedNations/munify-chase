import { browser } from '$app/env';
import { m } from '#lib/paraglide/messages';
import type { InsightTile } from './insights';
import type { MissionControlChartKind } from './chartConfig';
import {
	DEFAULT_TILES,
	chartTypesOf,
	tilesOf,
	type ChartTypes,
	type TileKind,
	type TileSelection
} from './tileKinds';

// every insight tile has an entry in TILE_KINDS, and nothing else does
type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
const tileKindsMatch: Same<TileKind, InsightTile['kind']> = true;
void tileKindsMatch;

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
			{ kind: 'speakingByListType', label: m.missionControlSpeakingByListType },
			{ kind: 'conferenceOverview', label: m.missionControlConferenceOverview }
		]
	}
];

export const CHART_TYPE_LABELS: Record<MissionControlChartKind, () => string> = {
	bar: m.missionControlChartBar,
	doughnut: m.missionControlChartDoughnut,
	pie: m.missionControlChartPie,
	polarArea: m.missionControlChartPolarArea
};

// ponytail: kept per browser (the room's projector), a per-conference setting if teams want to share it
const STORAGE_KEY = 'chase:mission-control:tiles';
const CHARTS_STORAGE_KEY = 'chase:mission-control:charts';

/** The stored selection, or the default when there is none or it is unreadable */
export function parseTileSelection(raw: string | null): readonly TileKind[] {
	return tilesOf(parseStored(raw));
}

/** The stored chart types a tile offers, anything else is dropped */
export function parseChartTypes(raw: string | null): ChartTypes {
	return chartTypesOf(parseStored(raw));
}

function parseStored(raw: string | null): unknown {
	try {
		return JSON.parse(raw ?? 'null');
	} catch {
		return null; // unreadable, fall back to the default
	}
}

/** Storage can be missing or refuse access (private mode, full quota): read null then */
function readStored(key: string): string | null {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
}

/** Best effort: the choice still applies on this page when it can't be kept */
function writeStored(key: string, value: unknown) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// not persisted, the selection on screen stays as chosen
	}
}

let shown = $state<readonly TileKind[]>(DEFAULT_TILES);
let chartTypes = $state<ChartTypes>({});

/** Reads the stored choice; call on mount so server and client render the same first */
export function initTileSelection() {
	if (!browser) return;
	shown = parseTileSelection(readStored(STORAGE_KEY));
	chartTypes = parseChartTypes(readStored(CHARTS_STORAGE_KEY));
}

/** This browser's choice, as the grid takes it */
export const browserTileSelection = (): TileSelection => ({ tiles: shown, chartTypes });

/** Takes a whole choice at once, as the tile chooser hands it over */
export function setTileSelection(selection: TileSelection) {
	shown = selection.tiles;
	chartTypes = selection.chartTypes;
	if (!browser) return;
	writeStored(STORAGE_KEY, shown);
	writeStored(CHARTS_STORAGE_KEY, chartTypes);
}
