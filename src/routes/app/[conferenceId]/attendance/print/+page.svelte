<script lang="ts">
	import { client } from '#lib/api/rumbleClient/client';
	import { m } from '#lib/paraglide/messages';
	import { page } from '$app/state';
	import NsaCard from '../NsaCard.svelte';
	import { onMount } from 'svelte';

	const conferenceId = page.params.conferenceId!;
	const filterId = page.url.searchParams.get('id');

	const conference = await client.liveQuery.conference({
		__args: { id: conferenceId },
		title: true,
		managedByDelegator: true
	});

	// Signed by this instance; people synced from DELEGATOR get their cards there.
	const issueCards = () =>
		client.mutate.issueNsaCards({
			__args: { conferenceId, conferenceUserIds: filterId ? [filterId] : undefined },
			conferenceUserId: true,
			code: true,
			name: true,
			nsaName: true,
			cardNumber: true
		});

	let cards = $state.raw<Awaited<ReturnType<typeof issueCards>>>();
	let error = $state<string>();

	// Only in the browser: a mutation cannot run while the server renders the page.
	onMount(async () => {
		try {
			cards = await issueCards();
		} catch (err) {
			error = err instanceof Error ? err.message : String(err);
			return;
		}
		// Auto-print on demand via ?autoprint=1 — caller can decide.
		if (page.url.searchParams.get('autoprint') === '1') {
			setTimeout(() => window.print(), 600);
		}
	});
</script>

<svelte:head>
	<title>{m.printAllCards()} — {conference?.title ?? ''}</title>
</svelte:head>

<div class="no-print sticky top-0 z-10 flex items-center gap-3 bg-base-100 p-4 shadow-sm">
	<h1 class="flex-1 text-xl font-bold">{m.printAllCards()}</h1>
	<span class="text-base-content/60 text-sm">
		{#if cards}
			{cards.length}
			{m.cards()}
		{:else if !error}
			<span class="loading loading-spinner loading-sm" aria-hidden="true"></span>
			<span class="sr-only">{m.toastLoading({ targetName: m.cards() })}</span>
		{/if}
	</span>
	<button class="btn btn-primary" disabled={!cards} onclick={() => window.print()}>
		<i aria-hidden="true" class="ph-fill ph-printer mr-2"></i>{m.print()}
	</button>
</div>

{#if conference.managedByDelegator}
	<p class="no-print p-6">{m.nsaCardsFromDelegator()}</p>
{/if}
{#if error}
	<div class="no-print p-6">
		<div class="alert alert-error" role="alert">
			{m.toastError({ targetName: m.cards() })}: {error}
		</div>
	</div>
{/if}
{#if cards?.length}
	<div class="cards-grid p-6">
		{#each cards as card (card.conferenceUserId)}
			<NsaCard {card} conferenceTitle={conference?.title ?? ''} />
		{/each}
	</div>
{/if}

<style>
	.cards-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, 55mm);
		gap: 5mm;
		justify-content: center;
		background: #f3f4f6;
	}

	@media print {
		:global(body) {
			background: white;
		}
		.no-print {
			display: none !important;
		}
		.cards-grid {
			grid-template-columns: repeat(auto-fill, 55mm);
			gap: 5mm;
			padding: 0;
			background: white;
		}
	}

	@page {
		size: A4;
		margin: 8mm;
	}
</style>
