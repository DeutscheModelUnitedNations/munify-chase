<script lang="ts">
	import { page } from '$app/state';
	import CommitteePresentation from './CommitteePresentation.svelte';

	let committeeId = $derived(page.params.committeeId!);
</script>

<!-- Force a remount on committeeId change: CommitteePresentation's live query
     binds to its committeeId prop only once at mount, so client-side
     navigation between two committees' presentation URLs (SvelteKit reuses
     the component instance across a dynamic-param-only navigation) needs a
     fresh instance rather than an in-place prop update. -->
{#key committeeId}
	<!-- Here and not in the component, as the display's page (/kiosk) has its own -->
	<main id="main-content" tabindex="-1">
		<CommitteePresentation {committeeId} />
	</main>
{/key}
