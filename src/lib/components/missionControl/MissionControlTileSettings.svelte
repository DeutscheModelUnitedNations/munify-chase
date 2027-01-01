<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import Modal from '../Modal.svelte';
	import TileChooser from './TileChooser.svelte';
	import { browserTileSelection, setTileSelection } from './tileSelection.svelte';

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
	<div class="mt-4">
		<TileChooser selection={browserTileSelection()} onchange={setTileSelection} />
	</div>
	<div class="modal-action">
		<button type="button" class="btn" onclick={() => (open = false)}>{m.close()}</button>
	</div>
</Modal>
