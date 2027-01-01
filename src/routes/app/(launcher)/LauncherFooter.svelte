<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { resolve } from '$app/paths';

	interface Props {
		/** The linked DELEGATOR, whose conferences come by themselves */
		delegatorUrl: string | null | undefined;
		isGlobalAdmin: boolean;
	}

	let { delegatorUrl, isGlobalAdmin }: Props = $props();
</script>

{#if delegatorUrl}
	<div class="mt-8 flex flex-col items-center gap-2 pt-6 text-center">
		<p class="text-base-content/70 m-0 max-w-prose text-sm">
			{m.delegatorLinkConferencesFromDelegator()}
		</p>
		{#if !isGlobalAdmin}
			<!-- admins have it on the link card -->
			<a class="btn btn-ghost btn-sm" href={delegatorUrl} target="_blank" rel="noopener">
				<i aria-hidden="true" class="ph-duotone ph-arrow-square-out"></i>
				{m.delegatorLinkOpen()}
			</a>
		{/if}
	</div>
{/if}

{#if isGlobalAdmin}
	<footer
		class="from-base-100 sticky bottom-0 flex flex-col gap-2 bg-gradient-to-b from-35% to-transparent py-4 [&>.btn]:w-full"
		class:mt-8={!delegatorUrl}
		style="background: linear-gradient(180deg, transparent 0%, var(--color-base-100) 35%);"
	>
		<a class="btn btn-primary btn-lg" href={resolve('/app/(launcher)/import')}>
			<i aria-hidden="true" class="ph-fill ph-plus"></i>
			{m.createConference()}
		</a>
		<a class="btn btn-ghost btn-sm" href={resolve('/app/(launcher)/import')}>
			<i aria-hidden="true" class="ph-duotone ph-file-arrow-up"></i>
			{m.launcherImportDelegator()}
		</a>
	</footer>
{:else}
	<footer class="flex justify-center" class:mt-8={!delegatorUrl} class:pt-6={!delegatorUrl}>
		<a class="btn btn-ghost btn-sm" href={resolve('/app/(launcher)/import')}>
			<i aria-hidden="true" class="ph-fill ph-plus"></i>
			{m.createConference()}
		</a>
	</footer>
{/if}
