<script lang="ts" generics="L extends string">
	import { m } from '#lib/paraglide/messages';
	import Modal from '#lib/components/Modal.svelte';
	import TileChooser from '#lib/components/missionControl/TileChooser.svelte';
	import { DEFAULT_TILE_SELECTION } from '#lib/components/missionControl/tileKinds';
	import { MISSION_CONTROL, setShows, showsOf, type Draft } from './displays';

	interface Props {
		/** The display's form, edited in place */
		draft: Draft<L>;
		/** The committees of the display's conference */
		committees: { id: string; name: string; abbreviation: string }[];
	}

	let { draft = $bindable(), committees }: Props = $props();

	let choosingTiles = $state(false);
	const shows = $derived(showsOf(draft));
	const tilesLabel = $derived(
		draft.missionControlTiles
			? m.displaysTilesChosen({ count: draft.missionControlTiles.tiles.length })
			: m.displaysTilesDefault()
	);
	const displayName = $derived(draft.name.trim());
</script>

<!-- One select for what the display shows: the overview, mission control or one committee -->
<select
	class="select select-sm select-bordered w-56"
	aria-label={m.displaysShows()}
	bind:value={() => shows, (next) => setShows(draft, next)}
	disabled={draft.conferenceId === ''}
>
	<option value="">{m.displaysAllCommittees()}</option>
	<option value={MISSION_CONTROL}>{m.missionControl()}</option>
	{#each committees as committee (committee.id)}
		<option value={committee.id}>{committee.abbreviation} — {committee.name}</option>
	{/each}
</select>

{#if shows === MISSION_CONTROL}
	<button
		type="button"
		class="btn btn-sm btn-outline w-56 justify-between"
		onclick={() => (choosingTiles = true)}
	>
		<span class="flex items-center gap-2">
			<i aria-hidden="true" class="ph-fill ph-sliders-horizontal"></i>
			{m.missionControlChooseTiles()}
		</span>
		<span class="text-base-content/60 text-xs font-normal">{tilesLabel}</span>
	</button>

	<Modal bind:open={choosingTiles}>
		<h2 class="text-lg font-bold">
			{m.missionControlChooseTiles()}{displayName ? ` · ${displayName}` : ''}
		</h2>
		<p class="text-base-content/70 mt-1 text-sm">{m.displaysTilesHint()}</p>
		<div class="mt-4">
			<TileChooser
				selection={draft.missionControlTiles ?? DEFAULT_TILE_SELECTION}
				onchange={(selection) => (draft.missionControlTiles = selection)}
			/>
		</div>
		<div class="modal-action">
			<button
				type="button"
				class="btn btn-ghost"
				disabled={!draft.missionControlTiles}
				onclick={() => (draft.missionControlTiles = null)}
			>
				{m.displaysTilesUseDefault()}
			</button>
			<button type="button" class="btn" onclick={() => (choosingTiles = false)}>
				{m.close()}
			</button>
		</div>
	</Modal>
{/if}
