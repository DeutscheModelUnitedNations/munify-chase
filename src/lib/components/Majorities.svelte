<script lang="ts">
	import { m } from '#lib/paraglide/messages';

	interface Props {
		totalPresent: number | null;
		simpleMajority: number | null;
		twoThirdsMajority: number | null;
		minAmendmentSponsors?: number | null;
		/** Present observer states, shown under the delegations they do not count among */
		observersPresent?: number | null;
		/** The majorities of a procedural vote, shown where they differ (General Assembly) */
		proceduralSimpleMajority?: number | null;
		proceduralTwoThirdsMajority?: number | null;
		/** Tighter spacing, for the projector tile whose height is fixed */
		compact?: boolean;
	}

	let {
		totalPresent,
		simpleMajority,
		twoThirdsMajority,
		minAmendmentSponsors = null,
		observersPresent = null,
		proceduralSimpleMajority = null,
		proceduralTwoThirdsMajority = null,
		compact = false
	}: Props = $props();

	/** The procedural value, only where it differs from the substantive one */
	const differing = (procedural: number | null, substantive: number | null) =>
		procedural != null && procedural !== substantive ? procedural : null;
	const proceduralNote = (procedural: number | null, substantive: number | null) => {
		const count = differing(procedural, substantive);
		return count == null
			? undefined
			: { text: m.proceduralMajorityShort({ count }), sr: m.proceduralMajoritySr({ count }) };
	};
</script>

{#snippet Card(cardData: {
	number: number | null | undefined;
	text?: string;
	icon?: string;
	showZero?: boolean;
	tooltip?: string;
	note?: { text: string; sr: string };
})}
	{@const { number, text, icon, showZero = false, tooltip, note } = cardData}
	<div
		class="card bg-base-200 tooltip tooltip-bottom h-full flex-1 flex-col items-center justify-center px-2 shadow-sm {compact
			? 'gap-0.5 py-1'
			: 'gap-1 py-4'}"
		data-tip={tooltip}
	>
		<div class="flex items-center text-lg {compact ? 'h-5' : 'h-7'}">
			{#if text}
				<!-- eslint-disable-next-line svelte/no-at-html-tags -- card text is internal formatted content -->
				<p class="whitespace-nowrap">{@html text}</p>
			{:else if icon}
				<i aria-hidden="true" class="ph-duotone ph-{icon}"></i>
			{/if}
		</div>
		<p class="font-mono text-3xl leading-none font-bold">
			<!-- The tooltip only shows on hover; this is what the number means to a screen reader -->
			{#if tooltip}<span class="sr-only">{tooltip}:</span>{/if}
			{(!totalPresent || totalPresent === 0) && !showZero ? '—' : number}
			{#if note}<span class="sr-only">, {note.sr}</span>{/if}
		</p>
		{#if note}
			<p class="text-xs leading-tight whitespace-nowrap opacity-70" aria-hidden="true">
				{note.text}
			</p>
		{/if}
	</div>
{/snippet}

<div class="flex h-full gap-2">
	{@render Card({
		number: totalPresent ?? 0,
		icon: 'flag',
		showZero: true,
		tooltip: m.totalCountriesPresent(),
		note: observersPresent
			? {
					text: m.observersPresentShort({ count: observersPresent }),
					sr: m.observersPresentSr({ count: observersPresent })
				}
			: undefined
	})}
	{@render Card({
		number: simpleMajority ?? 0,
		icon: 'circle-half',
		tooltip: m.simpleMajorityTooltip(),
		note: proceduralNote(proceduralSimpleMajority, simpleMajority)
	})}
	{@render Card({
		number: twoThirdsMajority ?? 0,
		icon: 'caret-circle-up',
		tooltip: m.twoThirdsMajorityTooltip(),
		note: proceduralNote(proceduralTwoThirdsMajority, twoThirdsMajority)
	})}
	{#if minAmendmentSponsors !== null}
		{@render Card({
			number: minAmendmentSponsors ?? 0,
			icon: 'file-plus',
			tooltip: m.paperSupportThresholdTooltip()
		})}
	{/if}
</div>
