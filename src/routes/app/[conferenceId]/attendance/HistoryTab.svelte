<script lang="ts">
	import { client } from '#lib/api/rumbleClient/client';
	import { m } from '#lib/paraglide/messages';
	import { loadFeed } from '#lib/api/feed.svelte';
	import InfiniteList from '#lib/components/InfiniteList.svelte';
	import BasicCard from '#lib/components/BasicCard.svelte';
	import EditPresenceEventModal from './EditPresenceEventModal.svelte';
	import HistoryEventRow from './HistoryEventRow.svelte';

	interface Props {
		conferenceId: string;
	}
	let { conferenceId }: Props = $props();

	let nsaScanOnly = $state(false);
	let hideCheckOut = $state(true);

	function loadEvents(filters: { nsaScanOnly: boolean; hideCheckOut: boolean }) {
		const where = {
			committee: { conference: { id: { eq: conferenceId } } },
			...(filters.nsaScanOnly && { type: { eq: 'NSA_SCAN' as const } }),
			...(filters.hideCheckOut && { present: { eq: true } })
		};
		return loadFeed({
			page: (paging) =>
				client.subscribe.presenceEvents({
					__args: { where, orderBy: { timestamp: 'desc' }, ...paging },
					id: true,
					present: true,
					type: true,
					timestamp: true,
					committeeId: true,
					conferenceUserId: true,
					note: true,
					conferenceUser: {
						id: true,
						userEmail: true,
						name: true,
						conferenceMember: { representation: { name: true } }
					},
					committee: { id: true, name: true, abbreviation: true }
				}),
			count: () => client.query.presenceEventsCount({ __args: { where } })
		});
	}

	const events = $derived(await loadEvents({ nsaScanOnly, hideCheckOut }));

	type PresenceEvent = (typeof events)['rows'][number];
	type EditTarget = {
		id: string;
		present: boolean;
		committeeId: string;
		conferenceUserId: string;
		timestamp: string | Date;
		note?: string | null;
	};

	let editorOpen = $state(false);
	let editTarget = $state<EditTarget | null>(null);

	function openInsert() {
		editTarget = null;
		editorOpen = true;
	}

	function openEdit(ev: PresenceEvent) {
		editTarget = {
			id: ev.id,
			present: ev.present,
			committeeId: ev.committeeId,
			conferenceUserId: ev.conferenceUserId,
			timestamp: ev.timestamp,
			note: ev.note
		};
		editorOpen = true;
	}

	function closeEditor() {
		editorOpen = false;
		editTarget = null;
	}
</script>

<BasicCard>
	<div class="mb-3 flex items-center justify-between gap-2">
		<h2 class="text-xl font-bold">{m.nsaAttendanceTabHistory()}</h2>
		<div class="flex items-center gap-2">
			<label class="label cursor-pointer gap-1 text-sm">
				<input type="checkbox" class="toggle toggle-sm" bind:checked={nsaScanOnly} />
				{m.nsaScanOnly()}
			</label>
			<label class="label cursor-pointer gap-1 text-sm">
				<input type="checkbox" class="toggle toggle-sm" bind:checked={hideCheckOut} />
				{m.hideCheckOut()}
			</label>
			<button class="btn btn-primary btn-sm" onclick={openInsert}>
				<i aria-hidden="true" class="ph-fill ph-plus mr-1"></i>{m.insertPresenceEvent()}
			</button>
		</div>
	</div>

	<InfiniteList feed={events}>
		{#snippet row(event)}
			<HistoryEventRow {event} onEdit={() => openEdit(event)} />
		{/snippet}
		{#snippet empty()}
			<p class="text-base-content/60 py-4 text-center text-sm">{m.noEventsYet()}</p>
		{/snippet}
	</InfiniteList>
</BasicCard>

{#if editorOpen}
	<EditPresenceEventModal
		bind:open={editorOpen}
		{conferenceId}
		event={editTarget}
		onClose={closeEditor}
	/>
{/if}
