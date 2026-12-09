import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('$app/env', () => ({ browser: true }));

let store: Map<string, string>;

beforeEach(() => {
	store = new Map();
	vi.stubGlobal('localStorage', {
		getItem: (key: string) => store.get(key) ?? null,
		setItem: (key: string, value: string) => store.set(key, value)
	});
	vi.resetModules();
});

describe('tile selection', () => {
	it('starts calm, remembers a choice and survives broken storage', async () => {
		const selection = await import('./tileSelection.svelte');
		selection.initTileSelection();
		expect(selection.isTileShown('speakingPulse')).toBe(true);
		expect(selection.isTileShown('speakingByRegion')).toBe(false);

		selection.setTileShown('speakingByRegion', true);
		selection.setTileShown('speakingPulse', false);
		const stored = store.get('chase:mission-control:tiles') ?? null;
		expect(selection.parseTileSelection(stored)).toContain('speakingByRegion');
		expect(selection.parseTileSelection(stored)).not.toContain('speakingPulse');

		expect(selection.parseTileSelection('{oops')).toContain('speakingPulse');
		expect(selection.parseTileSelection('[]')).toEqual([]);
	});

	it('keeps a chosen chart type only where the tile offers it', async () => {
		const selection = await import('./tileSelection.svelte');
		selection.initTileSelection();
		expect(selection.chartTypeOf('resolutionFunnel')).toBe('bar');

		selection.setChartType('resolutionFunnel', 'doughnut');
		expect(selection.chartTypeOf('resolutionFunnel')).toBe('doughnut');
		expect(selection.parseChartTypes(store.get('chase:mission-control:charts') ?? null)).toEqual({
			resolutionFunnel: 'doughnut'
		});

		expect(
			selection.parseChartTypes('{"speakingByRegion":"bar","amendmentActivity":"bar"}')
		).toEqual({ amendmentActivity: 'bar' });
		expect(selection.parseChartTypes('{oops')).toEqual({});
		expect(selection.parseChartTypes('null')).toEqual({});
	});

	it('lists every tile once in the dialog', async () => {
		const { TILE_GROUPS } = await import('./tileSelection.svelte');
		const kinds = TILE_GROUPS.flatMap((group) => group.tiles.map((tile) => tile.kind));
		expect(new Set(kinds).size).toBe(kinds.length);
		expect(kinds).toHaveLength(17);
	});
});
