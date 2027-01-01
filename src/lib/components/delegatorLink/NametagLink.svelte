<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { fetchConferenceLink } from '#lib/api/delegatorLink';
	import { delegatorUrl } from '#lib/helpers/delegatorUrl';

	/**
	 * For an NSA of a conference from the linked MUNify DELEGATOR: the way to the digital nametag
	 * there, which chairs scan to check them in.
	 */
	let { conferenceId }: { conferenceId: string } = $props();

	const { link, conference } = $derived(await fetchConferenceLink(conferenceId));
</script>

{#if link && conference?.managedByDelegator}
	<a
		class="btn btn-primary btn-sm"
		href={delegatorUrl({ remoteUrl: link.remoteUrl, conferenceId, path: '/registration-mode' })}
		target="_blank"
		rel="noopener"
	>
		<i aria-hidden="true" class="ph-fill ph-identification-badge"></i>
		{m.showMyNametag()}
	</a>
{/if}
