<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { getLocale } from '#lib/paraglide/runtime';
	import BasicCard from '#lib/components/BasicCard.svelte';
	import { client } from '#lib/api/rumbleClient/client';
	import { page } from '$app/state';
	import toast from 'svelte-french-toast';
	import { promiseToastStrings } from '#lib/utils/toast';
	import { outcomeBadge } from './aiAccess';

	interface Props {
		conferenceId: string;
	}

	let { conferenceId }: Props = $props();

	const [conference, entries] = $derived(
		await Promise.all([
			client.liveQuery.conference({ __args: { id: conferenceId }, id: true, mcpEnabled: true }),
			client.liveQuery.mcpAuditEntries({
				__args: {
					where: { conferenceId: { eq: conferenceId } },
					orderBy: { createdAt: 'desc' },
					limit: 100
				},
				id: true,
				createdAt: true,
				tool: true,
				outcome: true,
				message: true,
				durationMs: true,
				clientId: true
			})
		])
	);

	const endpoint = $derived(`${page.url.origin}/mcp`);
	let saving = $state(false);

	async function setEnabled(mcpEnabled: boolean) {
		saving = true;
		try {
			await toast.promise(
				client.mutate.updateConference({ __args: { id: conferenceId, mcpEnabled }, id: true }),
				promiseToastStrings(m.aiAccess(), 'update')
			);
		} catch {
			// the toast told it
		} finally {
			saving = false;
		}
	}

	const formatTime = (date: Date) =>
		new Intl.DateTimeFormat(getLocale(), { dateStyle: 'short', timeStyle: 'medium' }).format(
			new Date(date)
		);
</script>

<div class="flex flex-col gap-6">
	<BasicCard title={m.aiAccess()}>
		<div class="flex flex-col gap-4">
			<p>{m.aiAccessDescription()}</p>
			<label class="label cursor-pointer justify-start gap-4" for="mcp-enabled">
				<input
					id="mcp-enabled"
					type="checkbox"
					class="toggle toggle-primary"
					checked={conference?.mcpEnabled ?? false}
					disabled={saving}
					onchange={(event) => setEnabled(event.currentTarget.checked)}
				/>
				<span class="flex flex-col">
					<span class="label-text font-semibold">{m.aiAccessEnabled()}</span>
					<span class="label-text-alt">{m.aiAccessEnabledDescription()}</span>
				</span>
			</label>
			<div class="flex flex-col gap-1">
				<span class="text-sm font-semibold">{m.aiAccessEndpoint()}</span>
				<code class="bg-base-200 rounded-box px-3 py-2 text-sm break-all">{endpoint}</code>
				<span class="text-sm opacity-80">{m.aiAccessEndpointHint()}</span>
			</div>
		</div>
	</BasicCard>

	<BasicCard title={m.aiAccessLog()}>
		{#if !entries || entries.length === 0}
			<p class="opacity-80">{m.aiAccessLogEmpty()}</p>
		{:else}
			<div class="overflow-x-auto">
				<table class="table-sm table">
					<caption class="sr-only">{m.aiAccessLog()}</caption>
					<thead>
						<tr>
							<th scope="col">{m.aiAccessLogTime()}</th>
							<th scope="col">{m.aiAccessLogTool()}</th>
							<th scope="col">{m.aiAccessLogOutcome()}</th>
							<th scope="col">{m.aiAccessLogClient()}</th>
						</tr>
					</thead>
					<tbody>
						{#each entries as entry (entry.id)}
							{@const badge = outcomeBadge(entry.outcome)}
							<tr>
								<td class="whitespace-nowrap">{formatTime(entry.createdAt)}</td>
								<td><code>{entry.tool}</code></td>
								<td>
									<span class="badge badge-sm {badge.className}">{badge.label()}</span>
									{#if entry.message}
										<span class="block text-xs opacity-80">{entry.message}</span>
									{/if}
								</td>
								<td class="text-xs break-all opacity-80">{entry.clientId ?? '—'}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	</BasicCard>
</div>
