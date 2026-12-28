<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { fetchConferenceLink } from '#lib/api/delegatorLink';
	import { delegatorUrl } from '#lib/helpers/delegatorUrl';
	import { getIsGlobalAdmin } from '#lib/state/currentUser.svelte';
	import LinkSyncButton from './LinkSyncButton.svelte';

	/**
	 * Above a synced conference's people or settings: they come from the linked MUNify DELEGATOR and
	 * are changed there, as `text` says. Nothing for a conference of this instance's own. Global
	 * admins can ask for a sync right here, where missing rows are noticed.
	 */
	let { conferenceId, text }: { conferenceId: string; text: string } = $props();

	const [{ link, conference }, isGlobalAdmin] = $derived(
		await Promise.all([fetchConferenceLink(conferenceId), getIsGlobalAdmin()])
	);
</script>

{#if link && conference?.managedByDelegator}
	<div class="alert alert-info mb-4 flex flex-wrap items-center gap-3 text-sm" role="note">
		<i aria-hidden="true" class="ph-duotone ph-link"></i>
		<span class="flex-1">{text}</span>
		<div class="flex flex-wrap gap-2">
			<a
				class="btn btn-sm btn-ghost"
				href={delegatorUrl({ remoteUrl: link.remoteUrl, conferenceId })}
				target="_blank"
				rel="noopener"
			>
				<i aria-hidden="true" class="ph-duotone ph-arrow-square-out"></i>
				{m.delegatorLinkOpen()}
			</a>
			{#if isGlobalAdmin}
				<LinkSyncButton />
			{/if}
		</div>
	</div>
{/if}
