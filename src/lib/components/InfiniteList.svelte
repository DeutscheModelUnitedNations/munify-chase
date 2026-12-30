<script lang="ts" generics="Row extends { id: string }">
	import type { Snippet } from 'svelte';
	import type { Feed } from '#lib/api/feed.svelte';
	import { m } from '#lib/paraglide/messages';

	interface Props {
		/** What to show, see `loadFeed` */
		feed: Feed<Row>;
		/** One row, an `<li>` */
		row: Snippet<[Row]>;
		/** Shown instead of the list while it has no rows */
		empty?: Snippet;
		class?: string;
	}

	let { feed, row, empty, class: className = 'flex flex-col gap-1' }: Props = $props();

	const isLong = $derived(feed.hasMore || feed.rows.length > feed.pageSize);

	// The rows are live, their number on the server has to be asked for again
	let countedRows = feed.rows;
	$effect(() => {
		if (feed.rows === countedRows) return;
		countedRows = feed.rows;
		if (feed.hasMore && !feed.isLoading) feed.recount().catch(() => {});
	});

	async function loadMore() {
		try {
			await feed.loadMore();
		} catch (error) {
			console.error('Loading more entries failed', error);
		}
	}

	/** How far before the end of the list the next page is loaded */
	const AHEAD = '600px';

	/**
	 * Loads the next page once the end of the list comes near. Runs again after every page, as an
	 * observer says nothing while the end stays in view.
	 */
	function loadWhenNear(end: HTMLElement) {
		if (feed.rows.length === 0 || feed.isLoading || feed.hasFailed) return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) loadMore();
			},
			{ rootMargin: AHEAD, root: scrollParent(end) }
		);
		observer.observe(end);
		return () => observer.disconnect();
	}

	/** `rootMargin` only counts for the element that scrolls */
	function scrollParent(element: HTMLElement): HTMLElement | null {
		const parent = element.parentElement;
		if (!parent) return null;
		const scrolls = ['auto', 'scroll'].includes(getComputedStyle(parent).overflowY);
		return scrolls ? parent : scrollParent(parent);
	}
</script>

{#if feed.rows.length === 0}
	{@render empty?.()}
{:else}
	<ul class={className}>
		{#each feed.rows as item (item.id)}
			{@render row(item)}
		{/each}
	</ul>
{/if}

{#if feed.hasMore}
	<div class="mt-2 flex justify-center" {@attach loadWhenNear}>
		<button class="btn btn-ghost btn-sm" onclick={loadMore} aria-disabled={feed.isLoading}>
			{#if feed.isLoading}
				<span class="loading loading-spinner loading-xs" aria-hidden="true"></span>
			{/if}
			{feed.hasFailed ? m.loadMoreFailed() : m.loadMore()}
		</button>
	</div>
{/if}
<!-- Always there, so that a screen reader hears of every page -->
<p class="text-base-content/60 text-center text-xs" role="status">
	{#if isLong}
		{m.entriesShown({ shown: feed.rows.length, total: feed.total })}
	{/if}
</p>
