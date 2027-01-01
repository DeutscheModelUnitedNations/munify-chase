<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import type { Representation } from './delegations';

	interface Props {
		/** Set for an observer state CHASE made of a DELEGATOR NSA; nothing shows otherwise */
		conversion: Representation['observerConversion'];
	}

	let { conversion }: Props = $props();

	let unseated = $derived(conversion?.seats.filter((seat) => !seat.committeeId).length ?? 0);
</script>

{#if conversion}
	<span class="badge badge-ghost badge-sm ml-1" title={m.observerFromDelegatorHint()}>
		{m.observerFromDelegator()}
	</span>
	{#if unseated > 0}
		<span class="badge badge-warning badge-sm ml-1">
			{m.observerUnseated({ count: unseated })}
		</span>
	{/if}
{/if}
