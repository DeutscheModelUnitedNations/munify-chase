<script lang="ts">
	import { client } from '#lib/api/rumbleClient/client';
	import { m } from '#lib/paraglide/messages';
	import { loadFeed } from '#lib/api/feed.svelte';
	import InfiniteList from '#lib/components/InfiniteList.svelte';
	import BasicCard from '#lib/components/BasicCard.svelte';

	interface Props {
		conferenceUserId: string;
	}
	let { conferenceUserId }: Props = $props();

	const where = { conferenceUserId: { eq: conferenceUserId } };
	const events = await loadFeed({
		page: (paging) =>
			client.subscribe.presenceEvents({
				__args: { where, orderBy: { timestamp: 'desc' }, ...paging },
				id: true,
				present: true,
				timestamp: true,
				committee: { id: true, name: true, abbreviation: true }
			}),
		count: () => client.query.presenceEventsCount({ __args: { where } })
	});

	function fmt(ts: string | Date) {
		const d = ts instanceof Date ? ts : new Date(ts);
		return d.toLocaleString();
	}
</script>

<BasicCard title={m.myAttendance()}>
	<InfiniteList feed={events}>
		{#snippet row(ev)}
			<li class="card hover:bg-base-200 flex flex-row items-center gap-3 p-2">
				<i
					aria-hidden="true"
					class="ph-fill {ev.present
						? 'ph-sign-in text-success'
						: 'ph-sign-out text-warning'} text-lg"
				></i>
				<span class="flex-1">{ev.committee?.name ?? '?'}</span>
				<span class="text-base-content/70 text-sm">{fmt(ev.timestamp)}</span>
			</li>
		{/snippet}
		{#snippet empty()}
			<p class="text-base-content/60 py-4 text-center text-sm">{m.noEventsYet()}</p>
		{/snippet}
	</InfiniteList>
</BasicCard>
