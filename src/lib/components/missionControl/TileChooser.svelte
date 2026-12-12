<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { CHART_TYPE_LABELS, TILE_GROUPS } from './tileSelection.svelte';
	import {
		CHART_TYPE_OPTIONS,
		TILE_KINDS,
		chartTypeIn,
		type TileKind,
		type TileSelection
	} from './tileKinds';

	interface Props {
		selection: TileSelection;
		onchange: (selection: TileSelection) => void;
	}

	let { selection, onchange }: Props = $props();

	function setShown(kind: TileKind, on: boolean) {
		const tiles = TILE_KINDS.filter((k) => (k === kind ? on : selection.tiles.includes(k)));
		onchange({ ...selection, tiles });
	}
</script>

<div class="grid gap-4 sm:grid-cols-3">
	{#each TILE_GROUPS as group (group.title)}
		<fieldset class="fieldset">
			<legend class="fieldset-legend">{group.title()}</legend>
			{#each group.tiles as tile (tile.kind)}
				<label class="label cursor-pointer justify-start gap-2">
					<input
						type="checkbox"
						class="checkbox checkbox-sm"
						checked={selection.tiles.includes(tile.kind)}
						onchange={(e) => setShown(tile.kind, e.currentTarget.checked)}
					/>
					{tile.label()}
				</label>
				{@const options = CHART_TYPE_OPTIONS[tile.kind]}
				{#if options}
					<select
						class="select select-xs mb-1 ml-6 w-auto"
						aria-label={m.missionControlChartTypeOf({ tile: tile.label() })}
						value={chartTypeIn(selection.chartTypes, tile.kind)}
						onchange={(e) =>
							onchange({
								...selection,
								chartTypes: {
									...selection.chartTypes,
									[tile.kind]: options[e.currentTarget.selectedIndex]
								}
							})}
					>
						{#each options as option (option)}
							<option value={option}>{CHART_TYPE_LABELS[option]()}</option>
						{/each}
					</select>
				{/if}
			{/each}
		</fieldset>
	{/each}
</div>
