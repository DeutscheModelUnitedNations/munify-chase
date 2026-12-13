import type { MissionControlChartKind } from './chartConfig';

/**
 * Every mission control insight tile, in the order the grid shows them. Plain data without
 * messages or browser state, so the server can check a display's stored choice against it too.
 */
export const TILE_KINDS = [
	'votingSessions',
	'speakingPulse',
	'attendance',
	'heartbeat',
	'closestVote',
	'longestSpeechToday',
	'busiestCommittee',
	'voteOutcomesToday',
	'adoptions',
	'papersAwaitingVote',
	'papersPerCommittee',
	'resolutionFunnel',
	'amendmentActivity',
	'committeeActivity',
	'speakingByRegion',
	'speakingByRepresentationType',
	'speakingByListType',
	'conferenceOverview'
] as const;

export type TileKind = (typeof TILE_KINDS)[number];

/** A calm default for the wall display: what's happening now and today */
export const DEFAULT_TILES: readonly TileKind[] = [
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

export type ChartTypes = Partial<Record<TileKind, MissionControlChartKind>>;

/** Which tiles a mission control screen shows, and the chart type of each chart tile */
export interface TileSelection {
	tiles: readonly TileKind[];
	chartTypes: ChartTypes;
}

/** The known tiles among `value`, in the grid's order, or the default when it is no list */
export function tilesOf(value: unknown): readonly TileKind[] {
	if (!Array.isArray(value)) return DEFAULT_TILES;
	return TILE_KINDS.filter((kind) => value.includes(kind));
}

/** The chart types in `value` that their tile offers, anything else is dropped */
export function chartTypesOf(value: unknown): ChartTypes {
	const stored = value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
	const chosen: ChartTypes = {};
	for (const [kind, options] of Object.entries(CHART_TYPE_OPTIONS)) {
		const type = options.find((option) => option === stored[kind]);
		if (type) chosen[kind as TileKind] = type;
	}
	return chosen;
}

/** A selection read from anywhere (storage, the database, a request), cleaned up */
export function tileSelectionOf(value: unknown): TileSelection {
	const stored = value && typeof value === 'object' ? (value as Record<string, unknown>) : {};
	return { tiles: tilesOf(stored.tiles), chartTypes: chartTypesOf(stored.chartTypes) };
}

/** A stored choice cleaned up, null (the defaults) staying null */
export const storedTileSelection = (value: unknown): TileSelection | null =>
	value == null ? null : tileSelectionOf(value);

export const DEFAULT_TILE_SELECTION: TileSelection = { tiles: DEFAULT_TILES, chartTypes: {} };

/** The chart type a tile is drawn with under `chartTypes` */
export const chartTypeIn = (chartTypes: ChartTypes, kind: TileKind): MissionControlChartKind =>
	chartTypes[kind] ?? CHART_TYPE_OPTIONS[kind]?.[0] ?? 'doughnut';
