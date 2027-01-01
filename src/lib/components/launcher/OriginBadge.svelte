<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import type { ConferenceOrigin } from './types';

	/** Tells a conference synced from DELEGATOR from one this instance manages itself. */
	let { origin }: { origin: ConferenceOrigin } = $props();
</script>

{#if origin.managedIn === 'DELEGATOR'}
	<span class="badge badge-sm badge-info gap-1">
		<i aria-hidden="true" class="ph-fill ph-link"></i>
		{m.managedByDelegator()}
	</span>
{:else}
	<span class="badge badge-sm badge-outline gap-1">
		<i aria-hidden="true" class="ph-fill ph-house-simple"></i>
		{m.managedInChase()}
	</span>
{/if}
