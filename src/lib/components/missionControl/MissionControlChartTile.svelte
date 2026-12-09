<script lang="ts">
	import { m } from '#lib/paraglide/messages';
	import { translateRegionalGroupEnum } from '#lib/utils/enumTranslationHelper';
	import type { RegionalgroupEnum } from '#lib/api/rumbleClient/client';
	import MissionControlTile from './MissionControlTile.svelte';
	import MissionControlChart from './MissionControlChart.svelte';
	import type { ChartTile } from './insights';
	import { chartTypeOf } from './tileSelection.svelte';
	import {
		amendmentStatusLabel,
		fmtDuration,
		paperStatusLabel,
		percentOf,
		representationTypeLabel
	} from './missionControlFormat';

	let { tile }: { tile: ChartTile } = $props();

	interface Slice {
		key: string;
		label: string;
		value: number;
		valueLabel: string;
	}
	interface Chart {
		title: string;
		slices: Slice[];
		formatValue?: (value: number) => string;
	}

	const countSlices = (
		entries: { status: string; count: number }[],
		label: (s: string) => string
	): Slice[] =>
		entries.map((entry) => ({
			key: entry.status,
			label: label(entry.status),
			value: entry.count,
			valueLabel: String(entry.count)
		}));
	const timeSlice = (key: string, label: string, seconds: number): Slice => ({
		key,
		label,
		value: seconds,
		valueLabel: fmtDuration(seconds)
	});
	/** A chart of speaking time, its bars measured in hours and minutes */
	const speakingChart = (title: string, slices: Slice[]): Chart => ({
		title,
		slices,
		formatValue: fmtDuration
	});

	/** The chart a tile draws, none for the vote outcomes' proportion bar */
	function chartOf(tile: ChartTile): Chart | null {
		switch (tile.kind) {
			case 'speakingByRegion':
				return speakingChart(
					m.missionControlSpeakingByRegion(),
					tile.entries
						.slice(0, 5)
						.map((e) =>
							timeSlice(
								e.group,
								translateRegionalGroupEnum(e.group as RegionalgroupEnum) || m.unknown(),
								e.totalSeconds
							)
						)
				);
			case 'speakingByRepresentationType':
				return speakingChart(
					m.missionControlSpeakingByType(),
					tile.entries.map((e) =>
						timeSlice(
							e.representationType,
							representationTypeLabel(e.representationType),
							e.totalSeconds
						)
					)
				);
			case 'speakingByListType':
				return speakingChart(
					m.missionControlSpeakingByListType(),
					tile.entries.map((e) =>
						timeSlice(
							e.listType,
							e.listType === 'COMMENT_LIST'
								? m.missionControlListComments()
								: m.missionControlListSpeeches(),
							e.totalSeconds
						)
					)
				);
			case 'resolutionFunnel':
				return {
					title: m.missionControlResolutionFunnel(),
					slices: countSlices(tile.entries, paperStatusLabel)
				};
			case 'amendmentActivity':
				return {
					title: m.missionControlAmendmentActivity(),
					slices: countSlices(tile.entries, amendmentStatusLabel)
				};
			default:
				return null;
		}
	}

	const kind = $derived(chartTypeOf(tile.kind));
	const chart = $derived(chartOf(tile));
</script>

{#if chart}
	<MissionControlTile title={chart.title}>
		<MissionControlChart {kind} slices={chart.slices} formatValue={chart.formatValue} />
	</MissionControlTile>
{:else if tile.kind === 'voteOutcomesToday'}
	{@const total = tile.entries.reduce((acc, entry) => acc + entry.count, 0)}
	<MissionControlTile title={m.missionControlVoteOutcomesToday()}>
		<div class="flex min-h-0 flex-1 flex-col justify-center gap-5">
			<div class="bg-base-200 flex h-4 w-full overflow-hidden rounded-full">
				{#each tile.entries as entry (entry.outcome)}
					{@const adopted = entry.outcome === 'ADOPTED'}
					<div
						class:bg-success={adopted}
						class:bg-error={!adopted}
						style="width: {percentOf(entry.count, total)}%"
					></div>
				{/each}
			</div>
			<div class="flex flex-wrap items-center gap-x-6 gap-y-2 text-2xl">
				{#each tile.entries as entry (entry.outcome)}
					{@const adopted = entry.outcome === 'ADOPTED'}
					<div class="flex items-center gap-2">
						<span
							class="h-3 w-3 flex-none rounded-full"
							class:bg-success={adopted}
							class:bg-error={!adopted}
						></span>
						<span class="font-bold">{adopted ? m.adopted() : m.rejected()}</span>
						<span class="text-base-content/70">{entry.count}</span>
					</div>
				{/each}
			</div>
		</div>
	</MissionControlTile>
{/if}
