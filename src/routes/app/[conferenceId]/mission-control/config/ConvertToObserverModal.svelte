<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import Modal from '#lib/components/Modal.svelte';
	import CountryBadge from '#lib/components/CountryBadge.svelte';
	import PersonCommitteeSelect from './PersonCommitteeSelect.svelte';
	import { parseCountryCodes } from '#lib/components/parseCountryCodes';
	import { client } from '#lib/api/rumbleClient/client';
	import toast from 'svelte-french-toast';
	import { promiseToastStrings } from '#lib/utils/toast';

	interface Props {
		open: boolean;
		conferenceId: string;
		actor: { id: string; name: string | null; managedByDelegator?: boolean } | null;
		committees: { id: string; name: string; abbreviation: string }[];
	}

	let { open = $bindable(), conferenceId, actor, committees }: Props = $props();

	// The people sitting for the NSA, each of whom needs a committee
	const users = await client.subscribe.conferenceUsers({
		__args: { where: { conference: { id: { eq: conferenceId } } } },
		id: true,
		userEmail: true,
		name: true,
		conferenceMember: { id: true, representation: { id: true } }
	});
	let actorUsers = $derived(
		(users ?? []).filter((u) => actor && u.conferenceMember?.representation?.id === actor.id)
	);

	let countryText = $state('');
	let country = $derived(parseCountryCodes(countryText).countries[0]);
	let committeeOf = $state<Record<string, string>>({});
	let ready = $derived(!!country && actorUsers.every((u) => committeeOf[u.id]));

	$effect(() => {
		if (!open) {
			countryText = '';
			committeeOf = {};
		}
	});

	async function convert() {
		if (!actor || !country || !confirm(m.convertToObserverConfirm())) return;
		await toast.promise(
			(async () => {
				await client.mutate.convertNsaToObserver({
					__args: {
						representationId: actor.id,
						alpha2Code: country.alpha2Code,
						alpha3Code: country.alpha3Code,
						seats: actorUsers.map((u) => ({
							conferenceUserId: u.id,
							committeeId: committeeOf[u.id]
						}))
					}
				});
			})(),
			promiseToastStrings(m.observerState(), 'update')
		);
		open = false;
	}
</script>

<Modal bind:open>
	<h3 class="mb-2 text-lg font-bold">{m.convertToObserver()}: {actor?.name ?? ''}</h3>
	<p class="mb-4 text-sm">{m.convertToObserverDescription()}</p>
	{#if actor?.managedByDelegator}
		<div class="alert alert-info mb-4 text-sm">
			<i aria-hidden="true" class="ph-fill ph-arrows-clockwise"></i>
			<span>{m.convertToObserverSyncedHint()}</span>
		</div>
	{/if}

	<fieldset class="fieldset w-full">
		<legend class="fieldset-legend">{m.country()}</legend>
		<input
			class="input input-bordered w-full"
			placeholder={m.enterCountryCodes()}
			bind:value={countryText}
		/>
		{#if country}
			<CountryBadge alpha2Code={country.alpha2Code} alpha3Code={country.alpha3Code} />
		{/if}
	</fieldset>

	{#if actorUsers.length > 0}
		<fieldset class="fieldset w-full">
			<legend class="fieldset-legend">{m.committees()}</legend>
			{#each actorUsers as user (user.id)}
				<PersonCommitteeSelect
					person={user.name || user.userEmail || '—'}
					bind:value={committeeOf[user.id]}
					{committees}
					none={{ label: m.committee(), selectable: false }}
				/>
			{/each}
		</fieldset>
	{/if}

	<div class="modal-action">
		<button class="btn" onclick={() => (open = false)}>{m.abort()}</button>
		<button class="btn btn-primary" disabled={!ready} onclick={convert}>
			<i aria-hidden="true" class="ph-fill ph-eye"></i>
			{m.convertToObserver()}
		</button>
	</div>
</Modal>
