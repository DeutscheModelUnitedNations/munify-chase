<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { client } from '#lib/api/rumbleClient/client';
	import toast from 'svelte-french-toast';
	import { promiseToastStrings } from '#lib/utils/toast';
	import type { Representation } from './delegations';

	interface Props {
		/** Set for an observer state CHASE made of a DELEGATOR NSA; nothing shows otherwise */
		conversion: Representation['observerConversion'];
		/** Still synced: only DELEGATOR knows the NSA to turn back into, an unlinked one stays */
		managedByDelegator: boolean;
		onSeats: () => void;
	}

	let { conversion, managedByDelegator, onSeats }: Props = $props();

	async function revert() {
		if (!conversion || !confirm(m.revertObserverConversionConfirm())) return;
		// the conversion's id is its representation's
		const representationId = conversion.id;
		await toast.promise(
			(async () => {
				await client.mutate.revertObserverConversion({ __args: { representationId } });
			})(),
			promiseToastStrings(m.observerState(), 'update')
		);
	}
</script>

{#if conversion}
	<button
		class="btn btn-ghost btn-sm"
		onclick={onSeats}
		aria-label={m.observerSeats()}
		title={m.observerSeats()}
	>
		<i aria-hidden="true" class="ph-fill ph-chair text-sm"></i>
	</button>
	{#if managedByDelegator}
		<button
			class="btn btn-ghost btn-sm"
			onclick={revert}
			aria-label={m.revertObserverConversion()}
			title={m.revertObserverConversion()}
		>
			<i aria-hidden="true" class="ph-fill ph-arrow-counter-clockwise text-sm"></i>
		</button>
	{/if}
{/if}
