<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import BasicCard from '#lib/components/BasicCard.svelte';
	import { client } from '#lib/api/rumbleClient/client';
	import { nanoid } from '#lib/helpers/nanoid';
	import toast from 'svelte-french-toast';
	import { promiseToastStrings } from '#lib/utils/toast';
	import Flag from '#lib/components/Flag.svelte';
	import { getTranslatedCountryNameFromAlpha3Code } from '#lib/utils/nationTranslationHelper.svelte';
	import AddCountriesModal from '#lib/components/AddCountriesModal.svelte';
	import EditDelegationModal from './EditDelegationModal.svelte';
	import ObserverSeatsModal from './ObserverSeatsModal.svelte';
	import ObserverConversionBadges from './ObserverConversionBadges.svelte';
	import ObserverConversionActions from './ObserverConversionActions.svelte';
	import RowActions from './RowActions.svelte';
	import { committeesSeating, type Committee, type Representation } from './delegations';
	import { isSeatedState } from '#lib/helpers/seatRights';

	interface Props {
		conferenceId: string;
		representations: Representation[];
		committees: Committee[];
	}

	let { conferenceId, representations, committees }: Props = $props();

	// Observer states are listed with the delegations: both are states with committee seats
	let delegations = $derived(representations.filter((r) => isSeatedState(r.type)));
	let addCountriesModalOpen = $state(false);
	// Observer states get no seat of their own: they sit only where the edit dialog seats them
	let addingType = $state<'DELEGATION' | 'OBSERVER'>('DELEGATION');

	function openAddModal(type: 'DELEGATION' | 'OBSERVER') {
		addingType = type;
		addCountriesModalOpen = true;
	}
	let editModalOpen = $state(false);
	let editingDelegation = $state<Representation | null>(null);

	function openEditModal(delegation: Representation) {
		editingDelegation = delegation;
		editModalOpen = true;
	}

	// Observer states made of a DELEGATOR NSA: CHASE seats their people and may turn them back
	let seatsModalOpen = $state(false);
	let seatsOf = $state<{ id: string; title: string } | null>(null);

	function delegationTitle(delegation: Representation) {
		return delegation.name || getTranslatedCountryNameFromAlpha3Code(delegation.alpha3Code);
	}

	function openSeatsModal(delegation: Representation) {
		seatsOf = { id: delegation.id, title: delegationTitle(delegation) };
		seatsModalOpen = true;
	}

	function getCommitteesForDelegation(representationId: string): string {
		return committeesSeating({ committees, representationId })
			.map((c) => c.abbreviation)
			.join(', ');
	}

	async function handleAddCountries(
		countries: { alpha2Code: string; alpha3Code: string; name: string }[]
	) {
		// the dialog may open again for the other kind before this batch is through
		const type = addingType;
		for (const country of countries) {
			await toast.promise(
				client.mutate.createRepresentation({
					__args: {
						id: nanoid(),
						conferenceId,
						type,
						alpha2Code: country.alpha2Code,
						alpha3Code: country.alpha3Code,
						name: country.name
					},
					id: true
				}),
				promiseToastStrings(m.delegations(), 'create')
			);
		}
	}

	async function deleteDelegation(id: string) {
		if (!confirm(m.confirmDeleteRepresentation())) return;

		await toast.promise(
			// eslint-disable-next-line @typescript-eslint/no-explicit-any -- rumble generator types delete mutations as plain `Boolean` instead of callable functions
			(client.mutate.deleteRepresentation as any)({ __args: { id } } as any),
			promiseToastStrings(m.delegations(), 'delete')
		);
	}
</script>

<BasicCard title={m.delegations()}>
	<div class="overflow-x-auto">
		<table class="table w-full">
			<thead>
				<tr>
					<th></th>
					<th>{m.name()}</th>
					<th>Alpha-3</th>
					<th>{m.committees()}</th>
					<th></th>
				</tr>
			</thead>
			<tbody>
				{#if delegations.length === 0}
					<tr>
						<td colspan="5" class="text-base-content/60 text-center">{m.noData()}</td>
					</tr>
				{:else}
					{#each delegations as delegation (delegation.id)}
						<tr>
							<td class="w-8">
								<Flag representation={delegation} size="xs" />
							</td>
							<td>
								{delegationTitle(delegation)}
								{#if delegation.type === 'OBSERVER'}
									<span class="badge badge-info badge-sm ml-2">{m.observerState()}</span>
								{/if}
								<ObserverConversionBadges conversion={delegation.observerConversion} />
							</td>
							<td class="font-mono">
								{delegation.alpha3Code?.toUpperCase() ?? '—'}
							</td>
							<td>
								{getCommitteesForDelegation(delegation.id) || '—'}
							</td>
							<td class="flex gap-1">
								<ObserverConversionActions
									conversion={delegation.observerConversion}
									managedByDelegator={delegation.managedByDelegator}
									onSeats={() => openSeatsModal(delegation)}
								/>
								<RowActions
									onEdit={() => openEditModal(delegation)}
									onDelete={() => deleteDelegation(delegation.id)}
									deleteLabel={m.deleteRepresentation()}
									lockedReason={delegation.managedByDelegator ? m.lockedByDelegator() : null}
									editUnlocked
								/>
							</td>
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>

	<div class="mt-6 flex flex-wrap gap-2">
		<button class="btn btn-primary" onclick={() => openAddModal('DELEGATION')}>
			<i aria-hidden="true" class="ph-fill ph-plus"></i>
			{m.addRepresentation()}
		</button>
		<button class="btn" onclick={() => openAddModal('OBSERVER')}>
			<i aria-hidden="true" class="ph-fill ph-eye"></i>
			{m.addObserverStates()}
		</button>
	</div>
</BasicCard>

<AddCountriesModal
	bind:open={addCountriesModalOpen}
	onSubmit={handleAddCountries}
	title={addingType === 'OBSERVER' ? m.addObserverStates() : undefined}
/>

<EditDelegationModal bind:open={editModalOpen} delegation={editingDelegation} {committees} />

<ObserverSeatsModal bind:open={seatsModalOpen} {conferenceId} observer={seatsOf} {committees} />
