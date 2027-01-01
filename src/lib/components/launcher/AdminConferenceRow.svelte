<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages';
	import { getLocale } from '#lib/paraglide/runtime';
	import { deriveStatus, formatDateRange } from '#lib/helpers/launcher';
	import LauncherFlag from './LauncherFlag.svelte';
	import StatusDot from './StatusDot.svelte';
	import CommitteeStack from './CommitteeStack.svelte';
	import OriginBadge from './OriginBadge.svelte';
	import type { LauncherConference } from './types';

	interface Props {
		conference: LauncherConference;
		onDelete: (c: { id: string; title: string }) => void;
	}

	let { conference, onDelete }: Props = $props();

	const status = $derived(deriveStatus(conference));
	const dateRange = $derived(formatDateRange(conference, getLocale()));

	function handleConfigure() {
		goto(resolve('/app/[conferenceId]/mission-control/config', { conferenceId: conference.id }));
	}

	function handleDelete() {
		onDelete({ id: conference.id, title: conference.title });
		(document.activeElement as HTMLElement | null)?.blur();
	}
</script>

<div
	class="border-base-content/10 hover:bg-primary/5 relative grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 border-b px-4 py-3 transition-colors"
>
	<a
		href={resolve('/app/[conferenceId]/mission-control', { conferenceId: conference.id })}
		aria-label={conference.title}
		class="focus-visible:ring-primary absolute inset-0 rounded-[inherit] focus:outline-none focus-visible:ring-2"
	></a>
	<LauncherFlag representation={conference.representation} size={32} />

	<div class="flex min-w-0 flex-col gap-1">
		<div class="flex min-w-0 flex-wrap items-baseline gap-x-2">
			<h4 class="m-0 min-w-0 truncate text-base font-bold">{conference.title}</h4>
			{#if dateRange || conference.location}
				<span class="text-base-content/60 text-xs">
					{[dateRange, conference.location].filter(Boolean).join(' · ')}
				</span>
			{/if}
			{#if conference.origin}
				<OriginBadge origin={conference.origin} />
			{/if}
		</div>
		{#if conference.committees.length > 0}
			<div class="min-w-0">
				<CommitteeStack committees={conference.committees} max={6} size="sm" />
			</div>
		{/if}
	</div>

	<StatusDot {status} />

	<div class="relative z-10 flex gap-1">
		<button
			type="button"
			class="btn btn-ghost btn-sm btn-circle"
			aria-label={m.launcherConfigure()}
			title={m.launcherConfigure()}
			onclick={handleConfigure}
		>
			<i aria-hidden="true" class="ph-duotone ph-gear"></i>
		</button>
		<div class="dropdown dropdown-end">
			<button
				type="button"
				tabindex="0"
				class="btn btn-ghost btn-sm btn-circle"
				aria-label={m.launcherMore()}
				title={m.launcherMore()}
			>
				<i aria-hidden="true" class="ph-duotone ph-dots-three"></i>
			</button>
			<ul
				tabindex="-1"
				class="dropdown-content menu bg-base-100 rounded-box z-10 mt-2 w-56 p-2 shadow-lg"
			>
				<li>
					{#if conference.origin?.managedIn === 'DELEGATOR'}
						<a href={conference.origin.url} target="_blank" rel="noopener">
							<i aria-hidden="true" class="ph-duotone ph-arrow-square-out"></i>
							{m.launcherManageInDelegator()}
						</a>
					{:else}
						<button type="button" class="text-error" onclick={handleDelete}>
							<i aria-hidden="true" class="ph-duotone ph-trash"></i>
							{m.launcherDelete()}
						</button>
					{/if}
				</li>
			</ul>
		</div>
	</div>
</div>
