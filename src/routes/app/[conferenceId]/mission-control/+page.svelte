<script lang="ts">
	import MissionControlGrid, {
		type MissionControlConference
	} from '#lib/components/missionControl/MissionControlGrid.svelte';
	import CurrentTime from '#lib/components/CurrentTime.svelte';
	import MissionControlTileSettings from '#lib/components/missionControl/MissionControlTileSettings.svelte';
	import * as m from '#lib/paraglide/messages';
	import ConferenceNavbar from '../ConferenceNavbar.svelte';
	import { client } from '#lib/api/rumbleClient/client';
	import { page } from '$app/state';
	import AdoptionConfetti from '#lib/components/AdoptionConfetti.svelte';
	import { adoptingCommitteeOf } from '#lib/components/missionControl/insights';
	import {
		browserTimezone,
		livePulse,
		missionControlConference
	} from '#lib/components/missionControl/missionControlData.svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';

	import { getCurrentUser, getIsGlobalAdmin } from '#lib/state/currentUser.svelte';

	const currentUser = await getCurrentUser();
	const userId = currentUser.id ?? '';

	// Role check first — redirect participants before making the heavy conference query.
	const [conferenceUsersEarly, isGlobalAdmin] = await Promise.all([
		client.query.conferenceUsers({
			__args: {
				where: {
					conference: { id: { eq: page.params.conferenceId } },
					user: { id: { eq: userId } }
				}
			},
			id: true,
			conferenceUserType: true
		}),
		getIsGlobalAdmin()
	]);
	const earlyRole = conferenceUsersEarly?.[0]?.conferenceUserType;
	if (!isGlobalAdmin && earlyRole !== 'ADMIN' && earlyRole !== 'TEAM') {
		goto(
			resolve('/app/[conferenceId]/participant', {
				conferenceId: page.params.conferenceId!
			}),
			{ replaceState: true }
		);
	}

	const conference = await missionControlConference(page.params.conferenceId!);

	const pulse = livePulse(page.params.conferenceId!, browserTimezone());
	const adoptingCommittee = $derived(adoptingCommitteeOf(conference?.committees ?? []));

	const conferenceUsers = await client.liveQuery.conferenceUsers({
		__args: {
			where: {
				conference: { id: { eq: page.params.conferenceId } },
				user: { id: { eq: userId } }
			}
		},
		id: true,
		conferenceUserType: true
	});

	let currentUserRole = $derived(conferenceUsers?.[0]);
	let role = $derived(currentUserRole?.conferenceUserType);
</script>

<svelte:head>
	<title>{m.missionControl()} - MUNify CHASE</title>
</svelte:head>

<ConferenceNavbar
	title={m.missionControl()}
	{role}
	conferenceId={page.params.conferenceId!}
	conferenceTitle={conference?.title}
	committees={conference?.committees}
	isGlobalAdmin={!!isGlobalAdmin}
	user={currentUser}
>
	<div class="flex items-center">
		<CurrentTime />
		<MissionControlTileSettings />
	</div>
</ConferenceNavbar>

<AdoptionConfetti
	lastAdoptionDate={adoptingCommittee?.lastResolutionAdoptionDate ?? null}
	confettiDurationSec={45}
	showBanner
	committeeName={adoptingCommittee?.name ?? adoptingCommittee?.abbreviation ?? ''}
	agendaItem={adoptingCommittee?.activeAgendaItem?.title ?? ''}
/>

<main id="main-content" tabindex="-1">
	{#if conference}
		<MissionControlGrid
			conference={conference as unknown as MissionControlConference}
			pulse={pulse.current}
		/>
	{/if}
</main>
