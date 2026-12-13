<script lang="ts">
	import Flag from '#lib/components/Flag.svelte';
	import { m } from '#lib/paraglide/messages';
	import { getTranslatedCountryNameFromAlpha3Code } from '#lib/utils/nationTranslationHelper.svelte';

	interface Props {
		representation?: {
			name?: string | null;
			alpha2Code?: string | null;
			alpha3Code?: string | null;
			type?: 'DELEGATION' | 'NSA' | 'UN' | 'OBSERVER';
			icon?: string | null;
		} | null;
	}

	let { representation }: Props = $props();

	let displayName = $derived(
		representation?.name || getTranslatedCountryNameFromAlpha3Code(representation?.alpha3Code)
	);
</script>

<div class="card bg-base-100 shadow-sm">
	<div class="card-body flex-row items-center gap-4 p-4">
		{#if representation}
			<Flag {representation} size="xs" />
		{:else}
			<Flag size="xs" placeholder />
		{/if}
		<div class="flex flex-col">
			<span class="font-semibold">{displayName}</span>
			{#if representation?.type === 'OBSERVER'}
				<span class="text-sm">{m.observerState()}</span>
				<span class="text-base-content/70 text-xs">{m.observerRightsNotice()}</span>
			{/if}
		</div>
	</div>
</div>
