<script lang="ts">
	import QRCode from 'qrcode';
	import CommitteeGrid, { type ConferenceData } from '#lib/components/CommitteeGrid.svelte';
	import CommitteePresentation from '../app/[conferenceId]/[committeeId]/(presentation)/CommitteePresentation.svelte';
	import KioskMissionControl from './KioskMissionControl.svelte';
	import KioskFrame from './KioskFrame.svelte';
	import { tileSelectionOf } from '#lib/components/missionControl/tileKinds';
	import { m } from '#lib/paraglide/messages';
	import { client } from '#lib/api/rumbleClient/client';
	import { page } from '$app/state';
	import { browser } from '$app/env';
	import { getLocale, setLocale, locales } from '#lib/paraglide/runtime';

	// The Pi helper navigates Chromium to /kiosk?deviceId=<id>. There is no
	// human input on the appliance; the id is never typed.
	const deviceId = page.url.searchParams.get('deviceId');

	// Ensure the row exists. Idempotent; only a device-flow (kiosk) session is
	// allowed to register. The live query below drives the on-screen state.
	// A failed attempt is retried until it lands: the Pi helper reads a row
	// still missing REGISTER_GRACE after the hand-off as a deleted device and
	// drops its refresh token, so one lost request must not leave it missing.
	//
	// Client-only: `client.mutate.*` is a SvelteKit remote-function `command`,
	// which throws if invoked during SSR of a GET request (this page load).
	//
	// Not once the live query below has shown the row: it only does when the
	// row holds this display's secret, so registration landed (only its
	// read-back failed). Retrying then would recreate a row an organizer
	// deleted meanwhile. A flag, not a read of `devices`: that const only
	// exists once its query resolved, and the timer may fire before.
	let registrationConfirmed = false;
	async function register(id: string) {
		try {
			await client.mutate.registerDisplayDevice({ __args: { id }, id: true });
		} catch {
			setTimeout(() => {
				if (!registrationConfirmed) register(id);
			}, 15_000);
		}
	}
	if (browser && deviceId) await register(deviceId);

	// The filtered *plural* query, not the by-id singular field: the singular
	// field is non-nullable and throws "not found" when the row doesn't exist
	// — true both for a brand-new device before registration (registration
	// above only runs client-side, so the very first SSR pass always predates
	// it) and for a device an admin deletes from /app/displays later. That
	// second case matters for a *live* push, not just the initial load: a
	// GraphQL error on a subscription push gets thrown inside the client's
	// map() transform and never reaches Svelte's update() callback (nothing
	// downstream catches it), so the page would keep showing whatever it last
	// rendered forever instead of reacting to the deletion. A list result has
	// no such failure mode — deletion just makes it resolve to `[]`, same as
	// "not registered yet" — so both cases fall out of one unexceptional query.
	//
	// A single never-reassigned `const` matters here: `client.liveQuery.*`
	// returns a Proxy wired to Svelte's createSubscriber — reading a property
	// on it (e.g. in the $deriveds below) subscribes to live updates pushed
	// via the server's pubsub. Reassigning a separate $state variable instead
	// broke that — the page stopped picking up admin changes (committee,
	// locale, timezone) without a manual reload.
	const devices = deviceId
		? await client.liveQuery.displayDevices({
				__args: { where: { id: { eq: deviceId } } },
				id: true,
				name: true,
				revoked: true,
				conferenceId: true,
				committeeId: true,
				locale: true,
				timezone: true,
				view: true,
				missionControlTiles: true,
				conference: {
					id: true,
					title: true,
					committees: {
						id: true,
						name: true,
						abbreviation: true,
						activeAgendaItem: {
							id: true,
							title: true
						},
						status: true,
						statusHeadline: true,
						statusUntil: true,
						stateOfDebate: true,
						lastResolutionAdoptionDate: true
					}
				}
			})
		: [];

	// Reading `devices[0]` inside $derived still goes through the Proxy's
	// getter (indexed access included), so this stays reactive to live
	// pushes exactly like reading a property directly would.
	let device = $derived(devices[0] ?? null);
	$effect(() => {
		if (device) registrationConfirmed = true;
	});

	// Kiosk has no UI to pick a language — apply whatever the organizer
	// assigned in /app/displays. setLocale() writes the paraglide cookie and
	// reloads, so this self-corrects within one extra reload; $effect only
	// runs client-side (never during SSR), so no `browser` guard is needed.
	$effect(() => {
		const deviceLocale = device?.locale;
		if (
			deviceLocale &&
			(locales as readonly string[]).includes(deviceLocale) &&
			deviceLocale !== getLocale()
		) {
			setLocale(deviceLocale as (typeof locales)[number]);
		}
	});

	// Where an organizer assigns this device. Route groups like (launcher) do
	// not appear in the URL, so the path is /app/displays. The QR encodes
	// ?focus=<deviceId> so a scan lands highlighted on the right row; the
	// plain-text fallback below drops that query param — nobody is going to
	// type it by hand, and the Device ID box further down already covers
	// finding the row manually once they're on the page.
	const pairUrlBase = deviceId ? `${page.url.origin}/app/displays` : '';
	const pairUrl = deviceId ? `${pairUrlBase}?focus=${encodeURIComponent(deviceId)}` : '';
	const qrDataUrl = deviceId
		? await QRCode.toDataURL(pairUrl, { width: 480, margin: 1, errorCorrectionLevel: 'M' })
		: null;

	let assignedConference = $derived(
		device && !device.revoked && device.conference ? device.conference : null
	);

	// A single assigned committee switches the kiosk to that committee's full
	// CommitteePresentation view (the same one a chair would open on a
	// projector) instead of the multi-committee overview grid below.
	let presentationCommitteeId = $derived(
		assignedConference && device?.committeeId ? device.committeeId : null
	);

	// Without a committee the organizer picks between the committee overview and mission control
	let missionControlConferenceId = $derived(
		assignedConference && !presentationCommitteeId && device?.view === 'MISSION_CONTROL'
			? assignedConference.id
			: null
	);
	let missionControlSelection = $derived(tileSelectionOf(device?.missionControlTiles));
</script>

<svelte:head>
	<title>{m.displayKioskTitle()} - MUNify CHASE</title>
</svelte:head>

<main id="main-content" tabindex="-1">
	{#if !deviceId}
		<div class="bg-base-200 flex min-h-screen flex-col items-center justify-center gap-4 p-8">
			<i aria-hidden="true" class="ph-duotone ph-monitor text-base-content/40 text-7xl"></i>
			<h1 class="m-0 text-3xl font-bold">{m.displayKioskNotConfigured()}</h1>
		</div>
	{:else if presentationCommitteeId}
		<!-- Force a remount on committee change: CommitteePresentation's live query
	     binds to its committeeId prop only once at mount (a single, never-
	     reassigned `client.liveQuery.*` const — see the note on `device`
	     above), so switching the assignment to a different committee needs a
	     fresh instance rather than an in-place prop update. -->
		{#key presentationCommitteeId}
			<CommitteePresentation
				committeeId={presentationCommitteeId}
				playAdoptionSound
				timezone={device?.timezone ?? undefined}
			/>
		{/key}
	{:else if missionControlConferenceId}
		<!-- Remount for another conference or timezone: the live query and the "today" of the
	     figures bind to them once, as with CommitteePresentation above -->
		{#key `${missionControlConferenceId}:${device?.timezone ?? ''}`}
			<KioskMissionControl
				conferenceId={missionControlConferenceId}
				selection={missionControlSelection}
				timezone={device?.timezone}
			/>
		{/key}
	{:else if assignedConference}
		<KioskFrame
			title={assignedConference.title}
			timezone={device?.timezone}
			committees={assignedConference.committees ?? []}
		>
			<CommitteeGrid
				conference={assignedConference as unknown as ConferenceData}
				environment="SPECTATOR"
				timezone={device?.timezone ?? undefined}
			/>
		</KioskFrame>
	{:else}
		<div class="bg-base-200 flex min-h-screen flex-col items-center justify-center gap-6 p-8">
			{#if device?.revoked}
				<i aria-hidden="true" class="ph-duotone ph-prohibit text-error text-7xl"></i>
				<h1 class="m-0 text-3xl font-bold">{m.displayRevokedHeadline()}</h1>
				<p class="text-base-content/70 m-0 max-w-md text-center">{m.displayRevokedBody()}</p>
			{:else}
				<h1 class="m-0 text-3xl font-bold">{m.displayPairHeadline()}</h1>
				<p class="text-base-content/70 m-0 max-w-md text-center">{m.displayPairBody()}</p>
				{#if qrDataUrl}
					<img
						src={qrDataUrl}
						alt="QR"
						class="bg-base-100 size-[480px] rounded-2xl p-4 shadow-sm"
					/>
				{/if}
				{#if pairUrlBase}
					<div class="flex flex-col items-center gap-1">
						<span class="text-base-content/50 text-xs font-bold uppercase tracking-widest">
							{m.displayPairUrl()}
						</span>
						<code class="text-base-content/80 text-sm break-all">{pairUrlBase}</code>
					</div>
				{/if}
			{/if}
			<div class="bg-base-100 rounded-box flex flex-col items-center gap-1 px-6 py-4 shadow-sm">
				<span class="text-base-content/50 text-xs font-bold uppercase tracking-widest">
					{m.displayDeviceId()}
				</span>
				<code class="text-2xl font-bold tracking-wider">{deviceId}</code>
			</div>
		</div>
	{/if}
</main>

<style>
	/* The kiosk appliance has no pointer input at all (module.nix disables
	   every libinput device), but the cage/wlroots compositor still renders
	   a default cursor sprite regardless — that's a compositor-level
	   limitation with no reliable fix at that layer (see the open cage
	   issues on this), so it's suppressed here instead, the one place we
	   have full control over every pixel shown. :global so it reaches
	   <html>/<body>, outside this component's own markup; scoped to this
	   route only (removed automatically when it unmounts) so a normal
	   browser session elsewhere in the app keeps its cursor. The Pi's own
	   generated pages (loading/reconnecting/pairing screens shown before
	   Chromium ever reaches this route) set the same `cursor:none` inline
	   — see chase-kiosk-helper.py. */
	:global(html),
	:global(body) {
		cursor: none;
	}
</style>
