<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import Modal from '#lib/components/Modal.svelte';
	import PersonCommitteeSelect from './PersonCommitteeSelect.svelte';
	import { client } from '#lib/api/rumbleClient/client';
	import toast from 'svelte-french-toast';
	import { promiseToastStrings } from '#lib/utils/toast';

	interface Props {
		open: boolean;
		conferenceId: string;
		/** The observer state made of a DELEGATOR NSA: its representation id is the conversion's. */
		observer: { id: string; title: string } | null;
		committees: { id: string; name: string; abbreviation: string }[];
	}

	let { open = $bindable(), conferenceId, observer, committees }: Props = $props();

	// Everybody DELEGATOR has with the NSA, each with the committee picked in CHASE, if any
	const allSeats = await client.subscribe.observerSeats({
		__args: { where: { conversion: { conferenceId: { eq: conferenceId } } } },
		id: true,
		conversionId: true,
		committeeId: true,
		conferenceUser: { id: true, name: true, userEmail: true }
	});
	let seats = $derived((allSeats ?? []).filter((row) => row.conversionId === observer?.id));

	/** Bumped on a failed save: the pickers start over from the committees the server holds */
	let failedSaves = $state(0);

	async function seat(conferenceUserId: string, committeeId: string) {
		try {
			await toast.promise(
				(async () => {
					await client.mutate.setObserverSeat({
						__args: { conferenceUserId, committeeId: committeeId || null }
					});
				})(),
				promiseToastStrings(m.observerState(), 'update')
			);
		} catch {
			failedSaves++;
		}
	}
</script>

<Modal bind:open>
	<h3 class="mb-2 text-lg font-bold">{m.observerSeats()}: {observer?.title ?? ''}</h3>
	<p class="mb-4 text-sm">{m.observerSeatsDescription()}</p>

	{#if seats.length === 0}
		<p class="text-base-content/60 text-sm">{m.noData()}</p>
	{:else}
		<fieldset class="fieldset w-full">
			<legend class="fieldset-legend">{m.committees()}</legend>
			{#each seats as row (`${row.id}:${failedSaves}`)}
				<PersonCommitteeSelect
					person={row.conferenceUser?.name || row.conferenceUser?.userEmail || '—'}
					value={row.committeeId ?? ''}
					{committees}
					none={{ label: m.noCommittee(), selectable: true }}
					onpick={(committeeId) => seat(row.id, committeeId)}
				/>
			{/each}
		</fieldset>
	{/if}

	<div class="modal-action">
		<button class="btn" onclick={() => (open = false)}>{m.close()}</button>
	</div>
</Modal>
