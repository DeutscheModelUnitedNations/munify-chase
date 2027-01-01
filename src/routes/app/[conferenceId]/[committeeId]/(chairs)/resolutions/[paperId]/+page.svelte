<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import PaperPage from '#lib/components/resolutions/PaperPage.svelte';

	const conferenceId = $derived(page.params.conferenceId!);
	const committeeId = $derived(page.params.committeeId!);
	const paperId = $derived(page.params.paperId!);

	const backHref = $derived(
		resolve('/app/[conferenceId]/[committeeId]/(chairs)/resolutions', { conferenceId, committeeId })
	);
</script>

<!-- Its queries and document belong to one paper, so another one gets a page of its own -->
{#key paperId}
	<PaperPage {paperId} {backHref} />
{/key}
