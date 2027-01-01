<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { fetchConferenceLink } from '#lib/api/delegatorLink';
	import { delegatorUrl } from '#lib/helpers/delegatorUrl';

	/**
	 * Says that a conference comes from the linked MUNify DELEGATOR, where its committees, roles and
	 * people are changed, and leads there. Nothing for a conference of this instance's own.
	 */
	let { conferenceId }: { conferenceId: string } = $props();

	const { link, conference } = $derived(await fetchConferenceLink(conferenceId));
</script>

{#if link && conference?.managedByDelegator}
	<a
		class="badge badge-ghost gap-1"
		href={delegatorUrl({ remoteUrl: link.remoteUrl, conferenceId })}
		target="_blank"
		rel="noopener"
		title={m.managedByDelegatorHint()}
	>
		<i aria-hidden="true" class="ph-fill ph-link"></i>
		{m.managedByDelegator()}
	</a>
{/if}
