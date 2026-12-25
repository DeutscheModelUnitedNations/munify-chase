<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { client } from '#lib/api/rumbleClient/client';
	import { page } from '$app/state';
	import { getCurrentUser } from '#lib/state/currentUser.svelte';
	import { locales } from '#lib/paraglide/runtime';
	import toast from 'svelte-french-toast';
	import { promiseToastStrings } from '#lib/utils/toast';
	import {
		assignArgs,
		canClaim as canClaimFor,
		conferenceOptionsFor as optionsFor,
		followLive,
		type Draft,
		type Viewer
	} from './displays';
	import DisplayShows from './DisplayShows.svelte';
	import DisplayStatus from './DisplayStatus.svelte';
	import { storedTileSelection } from '#lib/components/missionControl/tileKinds';
	import { untrack } from 'svelte';

	const user = await getCurrentUser();
	// Any staff member — including a global/conference admin — can end up
	// here through a kiosk (device-flow) session rather than their normal
	// browser login, e.g. testing the device grant flow themselves. Checked
	// first and treated as an absolute veto below: the underlying account
	// may well be a real admin, but several ability rules (conference.ts,
	// committee.ts) check isDisplayKiosk() before checking admin status, so
	// a ctx that's both ends up with an inconsistent, half-kiosk-scoped read
	// filter if this page tries to treat it as an admin. Kiosk *session*
	// always wins here regardless of the person behind it — this page must
	// never run the admin queries below for it, full stop.
	const isKioskUser = (await client.query.isDisplayKiosk()) as unknown as boolean;
	const isGlobalAdminUser = isKioskUser
		? false
		: ((await client.query.isGlobalAdmin()) as unknown as boolean);

	// This page manages every conference's displays from one place, so
	// "can see a row" (ability-filtered on the query below) isn't enough —
	// someone with no admin/team role anywhere shouldn't land on the page
	// shell at all. The device list itself is still ability-filtered
	// server-side regardless, this just avoids exposing the management UI
	// to plain participants.
	//
	// Filtered client-side rather than via a `where: { OR: [...] } }` arg:
	// unlike the server-side ability-builder DSL (Drizzle relational
	// filters), the GraphQL `where` input generated for conferenceUser has
	// no AND/OR/NOT combinators and no `in` on the enum field — only exact
	// per-field equality. Same approach as the launcher page.
	const myConferenceRoles =
		isGlobalAdminUser || isKioskUser
			? []
			: await client.liveQuery.conferenceUsers({
					__args: { where: { user: { id: { eq: user.id } } } },
					id: true,
					conferenceId: true,
					conferenceUserType: true
				});
	const authorized =
		!isKioskUser &&
		(isGlobalAdminUser ||
			(myConferenceRoles ?? []).some(
				(cu) => cu.conferenceUserType === 'ADMIN' || cu.conferenceUserType === 'TEAM'
			));

	// Deletion is admin-only (global or conference), unlike read/update which
	// team members also get — mirrors the `delete` ability in displayDevice.ts.
	const myAdminConferenceIds = new Set(
		(myConferenceRoles ?? [])
			.filter((cu) => cu.conferenceUserType === 'ADMIN')
			.map((cu) => cu.conferenceId)
	);
	function canDelete(d: { conferenceId: string | null }): boolean {
		return isGlobalAdminUser || (!!d.conferenceId && myAdminConferenceIds.has(d.conferenceId));
	}

	// Conferences this user could claim an unassigned device into — mirrors
	// the server-side ADMIN/TEAM membership check in assignDisplayDevice's
	// resolver. `conferences` itself (below) is only scoped to *some*
	// participation (isParticipant), which includes plain delegates/
	// spectators, so this is a stricter subset of it.
	const myAdminOrTeamConferenceIds = new Set(
		(myConferenceRoles ?? [])
			.filter((cu) => cu.conferenceUserType === 'ADMIN' || cu.conferenceUserType === 'TEAM')
			.map((cu) => cu.conferenceId)
	);
	const viewer: Viewer = {
		isGlobalAdmin: isGlobalAdminUser,
		userId: user.id,
		adminOrTeamConferenceIds: myAdminOrTeamConferenceIds
	};
	const canClaim = (d: Parameters<typeof canClaimFor>[1]) => canClaimFor(viewer, d);

	const focusId = page.url.searchParams.get('focus');

	const localeLabels: Record<string, string> = { de: 'Deutsch', en: 'English', pt: 'Português' };

	// Native, always-current IANA zone list — no hardcoded list to maintain.
	// Not supported in some very old browsers; the select just shows the
	// current/empty option then, since staff use this page on their own
	// up-to-date browser, not the kiosk appliance.
	// Chromium leaves UTC out of the list, though it formats with it; Safari and Firefox have it.
	const supportedTimezones: string[] = (() => {
		try {
			return [...new Set(['UTC', ...Intl.supportedValuesOf('timeZone')])];
		} catch {
			return ['UTC'];
		}
	})();
	/**
	 * After picking a display's conference: the committee was the old one's, and a display without
	 * a timezone takes the organizer's, as its own system doesn't know where it hangs.
	 */
	function conferencePicked(draft: Draft<(typeof locales)[number]>) {
		draft.committeeId = '';
		if (draft.conferenceId && !draft.timezone) {
			draft.timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
		}
	}
	/** The zones to offer for a display: also one it has that this browser doesn't list */
	function timezonesFor(current: string): string[] {
		return current && !supportedTimezones.includes(current)
			? [current, ...supportedTimezones]
			: supportedTimezones;
	}

	// Only ever queried for an authorized (admin/team) ctx — never for the
	// kiosk account, whose ability filters take a different, kiosk-scoped
	// priority branch in conference.ts/committee.ts and shouldn't be
	// exercised from this admin-facing page at all.
	const devices = authorized
		? await client.liveQuery.displayDevices({
				// Without an explicit orderBy, Postgres makes no row-order
				// guarantee at all — it was drifting on every revoke/restore
				// because that UPDATE moves the row to a new physical version.
				// createdAt is stable (never touched by revoke/restore) and
				// keeps devices in registration order regardless.
				__args: { orderBy: { createdAt: 'asc' } },
				id: true,
				name: true,
				revoked: true,
				conferenceId: true,
				committeeId: true,
				lastSeenAt: true,
				locale: true,
				timezone: true,
				view: true,
				missionControlTiles: true,
				paired: true,
				provisionedByUserId: true,
				provisionedBy: { id: true, givenName: true, familyName: true, preferredUsername: true },
				conference: { id: true, title: true },
				committee: { id: true, abbreviation: true }
			})
		: null;

	const conferences = authorized
		? await client.liveQuery.conferences({
				id: true,
				title: true,
				committees: { id: true, name: true, abbreviation: true }
			})
		: null;

	let drafts = $state<Record<string, Draft<(typeof locales)[number]>>>({});
	// What each draft was seeded with, so a save sends only the fields edited since.
	const seeded = $state<Record<string, Draft<(typeof locales)[number]>>>({});

	// Seed an editable draft for every device id once it appears, and keep the
	// fields nobody edited in step with what others save (followLive). Done in
	// an effect (not during render) so we never mutate $state while deriving;
	// only the live rows are tracked, not the forms being typed into.
	$effect(() => {
		for (const d of devices ?? []) {
			const live = {
				name: d.name ?? '',
				conferenceId: d.conferenceId ?? '',
				committeeId: d.committeeId ?? '',
				locale: (d.locale ?? '') as Draft<(typeof locales)[number]>['locale'],
				timezone: d.timezone ?? '',
				view: d.view,
				missionControlTiles: storedTileSelection(d.missionControlTiles)
			};
			untrack(() => {
				if (!drafts[d.id]) {
					seeded[d.id] = live;
					drafts[d.id] = { ...live };
				} else {
					followLive(drafts[d.id], seeded[d.id], live);
				}
			});
		}
	});

	function committeesFor(conferenceId: string) {
		return (conferences ?? []).find((c) => c.id === conferenceId)?.committees ?? [];
	}

	function conferenceOptionsFor(d: Parameters<typeof optionsFor>[1]) {
		return optionsFor(viewer, d, conferences ?? []);
	}

	// Devices with a request in flight: each stays locked until its own request settles.
	const busy = $state<Record<string, boolean>>({});

	function argsFor(
		id: string,
		d: Draft<(typeof locales)[number]>,
		device: Parameters<typeof assignArgs>[1]
	) {
		return assignArgs(viewer, device, id, d, seeded[id] ?? d);
	}

	// Nothing edited means nothing to send: an update without fields would fail on the server.
	function canSave(
		device: Parameters<typeof assignArgs>[1] & { id: string },
		d: Draft<(typeof locales)[number]>
	) {
		return !busy[device.id] && Object.keys(argsFor(device.id, d, device)).length > 1;
	}

	async function save(id: string) {
		const device = (devices ?? []).find((x) => x.id === id);
		if (!drafts[id] || !device) return;
		// The inputs stay editable while the request runs: send and seed from this copy, so an edit
		// typed meanwhile still differs from the seed and goes out with the next save.
		const d = { ...drafts[id] };
		busy[id] = true;
		const targetName = d.name.trim() || id;
		try {
			await toast.promise(
				client.mutate.assignDisplayDevice({
					__args: argsFor(id, d, device),
					id: true
				}),
				promiseToastStrings(targetName, 'update')
			);
			seeded[id] = { ...d };
		} finally {
			delete busy[id];
		}
	}

	async function setRevoked(id: string, revoked: boolean) {
		busy[id] = true;
		const targetName = drafts[id]?.name.trim() || id;
		try {
			await toast.promise(
				client.mutate.setDisplayDeviceRevoked({
					__args: { id, revoked },
					id: true,
					revoked: true
				}),
				promiseToastStrings(targetName, 'update')
			);
		} finally {
			delete busy[id];
		}
	}

	async function resetPairing(id: string) {
		if (!confirm(m.confirmResetDisplayPairing())) return;
		busy[id] = true;
		const targetName = drafts[id]?.name.trim() || id;
		try {
			await toast.promise(
				client.mutate.resetDisplayDevicePairing({ __args: { id }, id: true, paired: true }),
				promiseToastStrings(targetName, 'update')
			);
		} finally {
			delete busy[id];
		}
	}

	async function deleteDevice(id: string) {
		if (!confirm(m.confirmDeleteDisplayDevice())) return;
		const targetName = drafts[id]?.name.trim() || id;
		busy[id] = true;
		try {
			await toast.promise(
				// eslint-disable-next-line @typescript-eslint/no-explicit-any -- rumble generator types delete mutations as plain `Boolean` instead of callable functions
				(client.mutate.deleteDisplayDevice as any)({ __args: { id } } as any),
				promiseToastStrings(targetName, 'delete')
			);
			delete drafts[id];
			delete seeded[id];
		} finally {
			delete busy[id];
		}
	}

	function fmtLastSeen(d: Date | string | null | undefined): string {
		if (!d) return m.displaysNeverSeen();
		const date = typeof d === 'string' ? new Date(d) : d;
		return date.toLocaleString();
	}

	// `provisionedBy` can resolve to null even when `provisionedByUserId` is
	// set — the user ability's non-admin branches only allow reading someone
	// who shares a conference with the viewer (see user.ts) — so this always
	// has a graceful "unknown" fallback rather than assuming the relation
	// resolved.
	function fmtProvisionedBy(d: {
		provisionedByUserId: string | null;
		provisionedBy?: {
			givenName: string;
			familyName: string;
			preferredUsername: string;
		} | null;
	}): string | null {
		if (!d.provisionedByUserId) return null;
		const p = d.provisionedBy;
		if (!p) return m.displaysProvisionedByUnknown();
		const fullName = [p.givenName, p.familyName].filter(Boolean).join(' ').trim();
		return fullName || p.preferredUsername;
	}
</script>

<svelte:head>
	<title>{m.displaysManage()} - MUNify CHASE</title>
</svelte:head>

{#if authorized}
	<main id="main-content" tabindex="-1" class="bg-base-200 min-h-screen p-4 sm:p-8">
		<div class="mx-auto w-full max-w-5xl">
			<h1 class="mb-2 text-3xl font-bold tracking-tight">{m.displaysManage()}</h1>
			<p class="text-base-content/60 mb-6 text-sm">{m.displaysAdminOnlyHint()}</p>

			{#if (devices ?? []).length === 0}
				<div class="card bg-base-100 p-10 text-center shadow-sm">
					<i aria-hidden="true" class="ph-duotone ph-monitor text-base-content/30 mb-3 text-5xl"
					></i>
					<p class="text-base-content/70 m-0">{m.displaysEmpty()}</p>
				</div>
			{:else}
				<div class="card bg-base-100 overflow-x-auto p-0 shadow-sm">
					<table class="table">
						<thead>
							<tr>
								<th>{m.displaysColDevice()}</th>
								<th>{m.displaysColAssignment()}</th>
								<th>{m.displaysColLastSeen()}</th>
								<th class="text-right">{m.displaysColStatus()}</th>
							</tr>
						</thead>
						<tbody>
							{#each devices ?? [] as d (d.id)}
								{@const draft = drafts[d.id]}
								{#if draft}
									<!-- The display whose QR code was scanned -->
									<tr
										class={d.id === focusId ? 'bg-warning/10 border-l-warning border-l-4' : ''}
										aria-current={d.id === focusId ? 'true' : undefined}
									>
										<td class="align-top">
											<input
												class="input input-sm input-bordered w-44"
												aria-label={m.displaysNamePlaceholder()}
												placeholder={m.displaysNamePlaceholder()}
												bind:value={draft.name}
											/>
											<div class="text-base-content/50 mt-1 font-mono text-xs">{d.id}</div>
											{#if fmtProvisionedBy(d)}
												<div class="text-base-content/50 mt-1 text-xs">
													{m.displaysProvisionedBy({ name: fmtProvisionedBy(d)! })}
												</div>
											{/if}
										</td>
										<td class="align-top">
											<div class="flex flex-col gap-2">
												<select
													class="select select-sm select-bordered w-56"
													aria-label={m.displaysSelectConference()}
													bind:value={draft.conferenceId}
													onchange={() => conferencePicked(draft)}
													disabled={!isGlobalAdminUser && !canClaim(d)}
													title={isGlobalAdminUser || canClaim(d)
														? ''
														: m.displaysConferenceAdminOnly()}
												>
													<option value="">{m.displaysSelectConference()}</option>
													{#each conferenceOptionsFor(d) as c (c.id)}
														<option value={c.id}>{c.title}</option>
													{/each}
												</select>
												<DisplayShows
													bind:draft={drafts[d.id]}
													committees={committeesFor(draft.conferenceId)}
												/>
												<select
													class="select select-sm select-bordered w-56"
													aria-label={m.language()}
													bind:value={draft.locale}
												>
													<option value="">{m.displaysDefaultLanguage()}</option>
													{#each locales as l (l)}
														<option value={l}>{localeLabels[l] ?? l}</option>
													{/each}
												</select>
												<select
													class="select select-sm select-bordered w-56"
													aria-label={m.displaysTimezone()}
													bind:value={draft.timezone}
												>
													<option value="">{m.displaysDefaultTimezone()}</option>
													{#each timezonesFor(draft.timezone) as tz (tz)}
														<option value={tz}>{tz}</option>
													{/each}
												</select>
												<button
													class="btn btn-sm btn-primary w-28"
													disabled={!canSave(d, draft)}
													onclick={() => save(d.id)}
												>
													{m.displaysSave()}
												</button>
											</div>
										</td>
										<td class="align-top text-sm">{fmtLastSeen(d.lastSeenAt)}</td>
										<td class="align-top text-right">
											<DisplayStatus
												device={d}
												busy={!!busy[d.id]}
												canDelete={canDelete(d)}
												onSetRevoked={(revoked) => setRevoked(d.id, revoked)}
												onDelete={() => deleteDevice(d.id)}
												onResetPairing={() => resetPairing(d.id)}
											/>
										</td>
									</tr>
								{/if}
							{/each}
						</tbody>
					</table>
				</div>
			{/if}
		</div>
	</main>
{:else if isKioskUser}
	<main
		id="main-content"
		tabindex="-1"
		class="bg-base-200 flex min-h-screen flex-col items-center justify-center gap-4 p-8"
	>
		<i aria-hidden="true" class="ph-duotone ph-monitor text-base-content/40 text-7xl"></i>
		<h1 class="m-0 text-3xl font-bold">{m.displaysKioskAccountHeadline()}</h1>
		<p class="text-base-content/70 m-0 max-w-md text-center">{m.displaysKioskAccountBody()}</p>
	</main>
{:else}
	<main
		id="main-content"
		tabindex="-1"
		class="bg-base-200 flex min-h-screen flex-col items-center justify-center gap-4 p-8"
	>
		<i aria-hidden="true" class="ph-duotone ph-lock text-base-content/40 text-7xl"></i>
		<h1 class="m-0 text-3xl font-bold">{m.displaysPermissionDeniedHeadline()}</h1>
		<p class="text-base-content/70 m-0 max-w-md text-center">{m.displaysPermissionDeniedBody()}</p>
	</main>
{/if}
