<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import Modal from '../Modal.svelte';
	import {
		CHART_TYPE_LABELS,
		CHART_TYPE_OPTIONS,
		TILE_GROUPS,
		chartTypeOf,
		isTileShown,
		setChartType,
		setTileShown
	} from './tileSelection.svelte';

	let open = $state(false);
</script>

<button
	type="button"
	class="btn btn-ghost btn-square mr-2"
	aria-label={m.missionControlChooseTiles()}
	title={m.missionControlChooseTiles()}
	onclick={() => (open = true)}
>
	<i aria-hidden="true" class="ph-fill ph-sliders-horizontal text-2xl"></i>
</button>

<Modal bind:open>
	<h2 class="text-lg font-bold">{m.missionControlChooseTiles()}</h2>
	<p class="text-base-content/70 mt-1 text-sm">{m.missionControlChooseTilesHint()}</p>
	<div class="mt-4 grid gap-4 sm:grid-cols-3">
		{#each TILE_GROUPS as group (group.title)}
			<fieldset class="fieldset">
				<legend class="fieldset-legend">{group.title()}</legend>
				{#each group.tiles as tile (tile.kind)}
					<label class="label cursor-pointer justify-start gap-2">
						<input
							type="checkbox"
							class="checkbox checkbox-sm"
							checked={isTileShown(tile.kind)}
							onchange={(e) => setTileShown(tile.kind, e.currentTarget.checked)}
						/>
						{tile.label()}
					</label>
					{@const options = CHART_TYPE_OPTIONS[tile.kind]}
					{#if options}
						<select
							class="select select-xs mb-1 ml-6 w-auto"
							aria-label={m.missionControlChartTypeOf({ tile: tile.label() })}
							value={chartTypeOf(tile.kind)}
							onchange={(e) => setChartType(tile.kind, options[e.currentTarget.selectedIndex])}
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
	<div class="modal-action">
		<button type="button" class="btn" onclick={() => (open = false)}>{m.close()}</button>
	</div>
</Modal>
