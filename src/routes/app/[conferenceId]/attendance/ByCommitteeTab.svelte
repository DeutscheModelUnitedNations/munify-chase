<script lang="ts">
	import { client } from '#lib/api/rumbleClient/client';
	import { m } from '#lib/paraglide/messages';
	import CommitteePresenceCard from './CommitteePresenceCard.svelte';
	import {
		delegateTotals,
		latestEventArgs,
		latestEvents,
		presentEventsByCommittee
	} from './attendance';

	interface Props {
		conferenceId: string;
	}
	let { conferenceId }: Props = $props();

	const conference = await client.subscribe.conference({
		__args: { id: conferenceId },
		id: true,
		committees: {
			id: true,
			name: true,
			abbreviation: true,
			totalPresent: true,
			totalDelegations: true
		}
	});

	let conferenceTotals = $derived(delegateTotals(conference?.committees ?? []));

	// Everyone who was ever checked in anywhere, with the event that tells where they are now
	const visitors = await client.subscribe.conferenceUsers({
		__args: {
			where: {
				conferenceId: { eq: conferenceId },
				presenceEvents: { present: { eq: true } }
			}
		},
		id: true,
		userEmail: true,
		name: true,
		conferenceMember: {
			representation: { name: true, icon: true }
		},
		presenceEvents: {
			__args: latestEventArgs,
			id: true,
			present: true,
			committeeId: true,
			timestamp: true
		}
	});

	let byCommittee = $derived(presentEventsByCommittee(latestEvents(visitors)));
</script>

<div class="flex flex-col gap-4">
	{#if conferenceTotals.total > 0}
		<div class="text-base-content/70 flex items-center gap-2 px-1 text-sm">
			<i aria-hidden="true" class="ph-duotone ph-users-three"></i>
			<span>{m.delegatePresence()}:</span>
			<span class="font-semibold tabular-nums">
				{m.delegatesPresentOfTotal({
					present: conferenceTotals.present,
					total: conferenceTotals.total
				})}
			</span>
		</div>
	{/if}
	{#each conference?.committees ?? [] as committee (committee.id)}
		<CommitteePresenceCard
			{conferenceId}
			{committee}
			events={byCommittee.get(committee.id) ?? []}
		/>
	{/each}
</div>
