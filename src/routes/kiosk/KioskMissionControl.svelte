<script lang="ts">
	import { untrack } from 'svelte';
	import MissionControlGrid, {
		type MissionControlConference
	} from '#lib/components/missionControl/MissionControlGrid.svelte';
	import type { TileSelection } from '#lib/components/missionControl/tileKinds';
	import {
		browserTimezone,
		livePulse,
		missionControlConference
	} from '#lib/components/missionControl/missionControlData.svelte';
	import KioskFrame from './KioskFrame.svelte';
	import { knownTimezone } from '#lib/helpers/timezone';

	interface Props {
		conferenceId: string;
		selection: TileSelection;
		/** The display's timezone: the clock shows it and "today" starts at its midnight */
		timezone: string | null | undefined;
	}

	let { conferenceId, selection, timezone }: Props = $props();

	// The kiosk remounts this on another conference or timezone (see its {#key}): the live
	// query and the polling bind to them once. "Today" follows the zone the clock shows: an
	// unknown one falls back to the browser's there, so it does here too
	const { id, zone } = untrack(() => ({
		id: conferenceId,
		zone: knownTimezone(timezone) ?? browserTimezone()
	}));
	const conference = await missionControlConference(id);
	const pulse = livePulse(id, zone);
</script>

<!-- Nobody can scroll a display, so the grid takes what the bar leaves of one screen -->
<KioskFrame
	title={conference?.title}
	{timezone}
	committees={conference?.committees ?? []}
	fitScreen
>
	<main id="main-content" tabindex="-1" class="min-h-0 flex-1">
		{#if conference}
			<MissionControlGrid
				conference={conference as unknown as MissionControlConference}
				pulse={pulse.current}
				{selection}
				fill
				timezone={timezone ?? undefined}
			/>
		{/if}
	</main>
</KioskFrame>
