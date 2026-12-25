<script lang="ts">
	import type { Snippet } from 'svelte';
	import AdoptionConfetti from '#lib/components/AdoptionConfetti.svelte';
	import CurrentTime from '#lib/components/CurrentTime.svelte';
	import { adoptingCommitteeOf } from '#lib/components/missionControl/insights';

	interface Props {
		title: string | undefined;
		/** The display's timezone, which the clock shows */
		timezone: string | null | undefined;
		/** Every committee of the conference, the one that adopted last gets the confetti */
		committees: readonly {
			name: string;
			abbreviation: string;
			lastResolutionAdoptionDate?: Date | string | null;
			activeAgendaItem?: { title: string } | null;
		}[];
		/** Exactly one screen high, for content that fits it rather than growing */
		fitScreen?: boolean;
		children: Snippet;
	}

	let { title, timezone, committees, fitScreen = false, children }: Props = $props();

	// The conference-wide screens have no single committee's presentation to attach the
	// celebration to, so the latest adoption of any committee gets it
	const adopting = $derived(adoptingCommitteeOf(committees));
</script>

<div class="bg-base-200 flex flex-col {fitScreen ? 'h-screen overflow-hidden' : 'min-h-screen'}">
	<div class="navbar bg-base-100 shrink-0 shadow-sm">
		<h1 class="ml-4 flex-1 truncate text-3xl font-bold">{title}</h1>
		<div class="flex-none pr-4">
			<CurrentTime {timezone} />
		</div>
	</div>
	<AdoptionConfetti
		lastAdoptionDate={adopting?.lastResolutionAdoptionDate
			? new Date(adopting.lastResolutionAdoptionDate)
			: null}
		confettiDurationSec={45}
		showBanner
		committeeName={adopting?.name ?? adopting?.abbreviation ?? ''}
		agendaItem={adopting?.activeAgendaItem?.title ?? ''}
		playSound
	/>
	{@render children()}
</div>
