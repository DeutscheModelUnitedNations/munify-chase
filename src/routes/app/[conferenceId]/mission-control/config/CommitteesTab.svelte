<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import BasicCard from '#lib/components/BasicCard.svelte';
	import { client } from '#lib/api/rumbleClient/client';
	import { nanoid } from '#lib/helpers/nanoid';
	import toast from 'svelte-french-toast';
	import { promiseToastStrings } from '#lib/utils/toast';

	interface Committee {
		id: string;
		name: string;
		abbreviation: string;
		observersVoteOnProcedure: boolean;
		members: { id: string }[];
	}

	interface Props {
		conferenceId: string;
		committees: Committee[];
	}

	let { conferenceId, committees }: Props = $props();

	let newName = $state('');
	let newAbbreviation = $state('');
	let isCreating = $state(false);

	// Inline edit state
	let editingId = $state<string | null>(null);
	let editName = $state('');
	let editAbbreviation = $state('');

	async function createCommittee() {
		if (!newName.trim() || !newAbbreviation.trim()) return;
		isCreating = true;
		try {
			await toast.promise(
				client.mutate.createCommittee({
					__args: {
						id: nanoid(),
						conferenceId,
						name: newName.trim(),
						abbreviation: newAbbreviation.trim()
					},
					id: true
				}),
				promiseToastStrings(m.committee(), 'create')
			);
			newName = '';
			newAbbreviation = '';
		} finally {
			isCreating = false;
		}
	}

	async function deleteCommittee(id: string) {
		if (!confirm(m.confirmDeleteCommittee())) return;

		await toast.promise(
			// eslint-disable-next-line @typescript-eslint/no-explicit-any -- rumble generator types delete mutations as plain `Boolean` instead of callable functions
			(client.mutate.deleteCommittee as any)({ __args: { id } } as any),
			promiseToastStrings(m.committee(), 'delete')
		);
	}

	// The General Assembly: observer states vote on procedure and file every motion there. One
	// change at a time per committee, so two quick clicks cannot be saved in the wrong order.
	let savingObservers = $state<string[]>([]);
	async function setObserversVoteOnProcedure(id: string, toggle: HTMLInputElement) {
		const observersVoteOnProcedure = toggle.checked;
		savingObservers = [...savingObservers, id];
		try {
			await toast.promise(
				client.mutate.updateCommittee({ __args: { id, observersVoteOnProcedure }, id: true }),
				promiseToastStrings(m.committee(), 'update')
			);
		} catch {
			// the toast told why: show the stored value again
			toggle.checked = !observersVoteOnProcedure;
		} finally {
			savingObservers = savingObservers.filter((saving) => saving !== id);
		}
	}

	function startEdit(committee: Committee) {
		editingId = committee.id;
		editName = committee.name;
		editAbbreviation = committee.abbreviation;
	}

	function cancelEdit() {
		editingId = null;
	}

	async function saveEdit() {
		if (!editingId || !editName.trim() || !editAbbreviation.trim()) return;

		await toast.promise(
			client.mutate.updateCommittee({
				__args: {
					id: editingId,
					name: editName.trim(),
					abbreviation: editAbbreviation.trim()
				},
				id: true
			}),
			promiseToastStrings(m.committee(), 'update')
		);
		editingId = null;
	}
</script>

<BasicCard title={m.committees()}>
	<div class="overflow-x-auto">
		<table class="table w-full">
			<thead>
				<tr>
					<th>{m.committeeAbbreviation()}</th>
					<th>{m.committeeName()}</th>
					<th>{m.committeeMembers()}</th>
					<th>{m.observersVoteOnProcedure()}</th>
					<th></th>
				</tr>
			</thead>
			<tbody>
				{#if committees.length === 0}
					<tr>
						<td colspan="5" class="text-base-content/60 text-center">{m.noData()}</td>
					</tr>
				{:else}
					{#each committees as committee (committee.id)}
						<tr>
							{#if editingId === committee.id}
								<td>
									<input
										type="text"
										class="input input-bordered input-sm w-24"
										bind:value={editAbbreviation}
									/>
								</td>
								<td>
									<input
										type="text"
										class="input input-bordered input-sm w-full"
										bind:value={editName}
									/>
								</td>
								<td>{committee.members.length}</td>
								<td></td>
								<td>
									<div class="flex gap-1">
										<button class="btn btn-ghost btn-sm" onclick={saveEdit} aria-label={m.save()}>
											<i aria-hidden="true" class="ph-fill ph-check text-sm text-success"></i>
										</button>
										<button
											class="btn btn-ghost btn-sm"
											onclick={cancelEdit}
											aria-label={m.abort()}
										>
											<i aria-hidden="true" class="ph-fill ph-x text-sm"></i>
										</button>
									</div>
								</td>
							{:else}
								<td class="font-mono font-semibold">{committee.abbreviation}</td>
								<td>{committee.name}</td>
								<td>{committee.members.length}</td>
								<td>
									<input
										type="checkbox"
										class="toggle toggle-sm"
										aria-label="{m.observersVoteOnProcedure()}: {committee.name}"
										title={m.observersVoteOnProcedureHint()}
										checked={committee.observersVoteOnProcedure}
										disabled={savingObservers.includes(committee.id)}
										onchange={(e) => setObserversVoteOnProcedure(committee.id, e.currentTarget)}
									/>
								</td>
								<td>
									<div class="flex gap-1">
										<button
											class="btn btn-ghost btn-sm"
											onclick={() => startEdit(committee)}
											aria-label={m.edit()}
										>
											<i aria-hidden="true" class="ph-fill ph-pen text-sm"></i>
										</button>
										<button
											class="btn btn-ghost btn-sm text-error"
											onclick={() => deleteCommittee(committee.id)}
											aria-label={m.removeMember()}
										>
											<i aria-hidden="true" class="ph-fill ph-trash text-sm"></i>
										</button>
									</div>
								</td>
							{/if}
						</tr>
					{/each}
				{/if}
			</tbody>
		</table>
	</div>

	<!-- Add committee form -->
	<fieldset class="fieldset bg-base-200 border-base-300 rounded-box mt-6 border p-4">
		<legend class="fieldset-legend px-2 text-sm font-semibold">{m.addCommittee()}</legend>
		<div class="flex flex-wrap items-end gap-4">
			<div class="flex flex-col gap-1">
				<span class="text-sm">{m.committeeAbbreviation()}</span>
				<input
					type="text"
					class="input input-bordered w-24"
					placeholder="GA"
					bind:value={newAbbreviation}
				/>
			</div>
			<div class="flex flex-1 flex-col gap-1">
				<span class="text-sm">{m.committeeName()}</span>
				<input
					type="text"
					class="input input-bordered w-full"
					placeholder={m.committeeName()}
					bind:value={newName}
				/>
			</div>
			<button
				type="button"
				class="btn btn-primary"
				onclick={createCommittee}
				disabled={isCreating || !newName.trim() || !newAbbreviation.trim()}
			>
				{#if isCreating}
					<span class="loading loading-spinner loading-sm"></span>
				{:else}
					<i aria-hidden="true" class="ph-fill ph-plus"></i>
				{/if}
				{m.addCommittee()}
			</button>
		</div>
	</fieldset>
</BasicCard>
