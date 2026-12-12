import { browser } from '$app/env';
import { m } from '#lib/paraglide/messages';
import type { InsightTile } from './insights';
import type { MissionControlChartKind } from './chartConfig';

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
			{ kind: 'speakingByListType', label: m.missionControlSpeakingByListType },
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

/** Chart types that suit each chart tile's data, the first is the default */
export const CHART_TYPE_OPTIONS: Partial<Record<TileKind, readonly MissionControlChartKind[]>> = {
	resolutionFunnel: ['bar', 'doughnut', 'polarArea'],
	speakingByRegion: ['doughnut', 'pie', 'polarArea', 'bar'],
	speakingByRepresentationType: ['pie', 'doughnut', 'polarArea', 'bar'],
	speakingByListType: ['doughnut', 'pie', 'bar'],
	amendmentActivity: ['polarArea', 'bar', 'doughnut']
};

export const CHART_TYPE_LABELS: Record<MissionControlChartKind, () => string> = {
	bar: m.missionControlChartBar,
	doughnut: m.missionControlChartDoughnut,
	pie: m.missionControlChartPie,
	polarArea: m.missionControlChartPolarArea
};

type ChartTypes = Partial<Record<TileKind, MissionControlChartKind>>;

// ponytail: kept per browser (the room's projector), a per-conference setting if teams want to share it
const STORAGE_KEY = 'chase:mission-control:tiles';
const CHARTS_STORAGE_KEY = 'chase:mission-control:charts';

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

/** The stored chart types a tile offers, anything else is dropped */
export function parseChartTypes(raw: string | null): ChartTypes {
	let stored: Record<string, unknown> = {};
	try {
		stored = JSON.parse(raw ?? '{}') ?? {};
	} catch {
		// unreadable, every chart keeps its default
	}
	const chosen: ChartTypes = {};
	for (const [kind, options] of Object.entries(CHART_TYPE_OPTIONS)) {
		const type = options.find((option) => option === stored[kind]);
		if (type) chosen[kind as TileKind] = type;
	}
	return chosen;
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

export const isTileShown = (kind: TileKind) => shown.includes(kind);

export function setTileShown(kind: TileKind, on: boolean) {
	shown = on ? [...shown.filter((k) => k !== kind), kind] : shown.filter((k) => k !== kind);
	if (browser) writeStored(STORAGE_KEY, shown);
}

export const chartTypeOf = (kind: TileKind): MissionControlChartKind =>
	chartTypes[kind] ?? CHART_TYPE_OPTIONS[kind]?.[0] ?? 'doughnut';

export function setChartType(kind: TileKind, type: MissionControlChartKind) {
	chartTypes = { ...chartTypes, [kind]: type };
	if (browser) writeStored(CHARTS_STORAGE_KEY, chartTypes);
}
