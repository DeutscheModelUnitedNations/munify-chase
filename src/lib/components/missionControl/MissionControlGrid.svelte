<script module lang="ts">
	import type { InsightCommittee } from './insights';

	export interface MissionControlConference {
		id: string;
		committees: InsightCommittee[];
	}
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	// Imported from its own subpath, not the package's barrel export — the
	// barrel also re-exports CodeEditor/DiffView, which pull in an optional
	// peer dep (@wooorm/starry-night) we don't have installed and don't need,
	// breaking the production build's static resolution.
	import Masonry from 'svelte-widgets/Masonry.svelte';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages';
	import IconInfoBox from '../IconInfoBox.svelte';
	import CommitteeStatusBox from '../CommitteeStatusBox.svelte';
	import MissionControlListTile from './MissionControlListTile.svelte';
	import MissionControlChartTile from './MissionControlChartTile.svelte';
	import MissionControlStatTile from './MissionControlStatTile.svelte';
	import { browserTileSelection, initTileSelection } from './tileSelection.svelte';
	import { chartTypeIn, type TileSelection } from './tileKinds';
	import { setFillLayout } from './fillLayout';
	import { fillGridShape } from './fillGrid';
	import { getServerTime } from '#lib/state/serverTime.svelte';
	import {
		buildInsightTiles,
		committeesOnBreak,
		committeesRunning,
		isChartTile,
		isListTile,
		isStatTile,
		type InsightTile,
		type InsightPulse
	} from './insights';

	interface Props {
		conference: MissionControlConference;
		pulse: InsightPulse | null;
		/** The tiles to show, this browser's own choice when left out */
		selection?: TileSelection;
		/**
		 * Fits everything on the screen without scrolling, for the display kiosk nobody can scroll
		 * or click: tiles share the height, committee cards are no links, nothing moves around.
		 */
		fill?: boolean;
		/** IANA zone deadlines are shown in, as a display's clock is; the browser's own without one */
		timezone?: string;
	}

	let { conference, pulse, selection, fill = false, timezone }: Props = $props();

	setFillLayout(() => fill);

	const running = $derived(committeesRunning(conference.committees));
	const onBreak = $derived(committeesOnBreak(conference.committees));

	const getHref = (committeeId: string) =>
		resolve('/app/[conferenceId]/[committeeId]/(chairs)/setup', {
			conferenceId: conference.id,
			committeeId
		});

	// A committee "on a break" gets a blinking warning border once its status is
	// about to run out or already has — that's the info someone walking past
	// actually needs (when to head back), independent of the insight-tile rotation.
	const WARNING_THRESHOLD_MS = 2 * 60 * 1000;
	function isDueSoon(committee: InsightCommittee) {
		const remainingMs = new Date(committee.statusUntil).getTime() - getServerTime().valueOf();
		return remainingMs <= WARNING_THRESHOLD_MS;
	}

	// ─── Insight tiles ──────────────────────────────────────────────────────
	// A tile exists only while it has data (see buildInsightTiles) and the room
	// chose to show it. The order is fixed, so a glance from across the room
	// finds each tile where it was last time.
	onMount(() => {
		if (!selection) initTileSelection();
	});
	const shown = $derived(selection ?? browserTileSelection());
	const tiles = $derived(
		buildInsightTiles(conference.committees, pulse).filter((tile) =>
			shown.tiles.includes(tile.kind)
		)
	);

	// ─── Masonry entries ────────────────────────────────────────────────────
	// Committees and insight tiles are two different shapes, so they're merged
	// into one discriminated-union list with a stable `id` per entry — Masonry
	// keys and FLIP-animates items by `id` across data refreshes. It balances
	// the columns again whenever a tile comes, goes or changes height, so
	// choosing other tiles leaves no gaps; with the order fixed, the same tiles
	// always land in the same place.
	type MasonryEntry =
		| { id: string; kind: 'committee'; committee: InsightCommittee; dueSoon: boolean }
		| { id: string; kind: 'tile'; tile: InsightTile };

	const masonryEntries = $derived.by((): MasonryEntry[] => [
		...running.map((committee): MasonryEntry => ({
			id: `committee-${committee.id}`,
			kind: 'committee',
			committee,
			dueSoon: false
		})),
		...onBreak.map((committee): MasonryEntry => ({
			id: `committee-${committee.id}`,
			kind: 'committee',
			committee,
			dueSoon: isDueSoon(committee)
		})),
		...tiles.map((tile): MasonryEntry => ({ id: `tile-${tile.key}`, kind: 'tile', tile }))
	]);

	const fillShape = $derived(fillGridShape(masonryEntries.length));
</script>

<!--
	Everything — every committee, then the conference-wide insight
	tiles — flows into a single Masonry list (see masonryEntries above) so
	varying tile heights pack without the empty gaps a CSS grid's shared
	per-row track height would leave. Committees always come first (that's
	the navigation-critical info); stats follow.
-->
{#snippet committeeCard(committee: InsightCommittee, dueSoon: boolean)}
	{#if fill}
		<!-- On the kiosk nobody clicks, so the card is no link and keeps still -->
		<div
			class="fill-card card bg-base-100 border-primary/40 flex h-full min-h-0 w-full flex-col border-2 shadow-sm {dueSoon
				? 'mission-control-due-soon'
				: ''}"
		>
			{@render committeeBody(committee, false)}
		</div>
	{:else}
		<!-- A primary border and an explicit Open button mark the card as the way into the
		     committee, the hover lift alone was too subtle -->
		<a
			class="card bg-base-100 border-primary/40 hover:border-primary group relative flex w-full cursor-pointer flex-col border-2 shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg {dueSoon
				? 'mission-control-due-soon'
				: ''}"
			href={getHref(committee.id)}
		>
			<span
				class="btn btn-primary btn-sm pointer-events-none absolute top-4 right-4 gap-2 transition-transform group-hover:scale-105"
				aria-hidden="true"
			>
				{m.open()}
				<i aria-hidden="true" class="ph-fill ph-sign-in"></i>
			</span>
			{@render committeeBody(committee, true)}
		</a>
	{/if}
{/snippet}

{#snippet committeeBody(committee: InsightCommittee, roomForButton: boolean)}
	<div class="card-body flex min-h-0 flex-1 flex-col gap-3 overflow-hidden p-5">
		<div class="mb-1 flex w-full min-w-0 shrink-0 flex-col gap-1 {roomForButton ? 'pr-24' : ''}">
			<h2 class="card-title text-5xl" style="view-transition-name: committee-abbr-{committee.id};">
				{committee.abbreviation}
			</h2>
			<div class="text-base-content/60 committee-name truncate text-xl">
				{committee.name}
			</div>
		</div>
		<div class="committee-boxes flex min-h-0 flex-1 flex-col justify-end gap-3">
			<IconInfoBox
				text={committee.activeAgendaItem?.title ?? '—'}
				icon="lectern"
				textClass="text-2xl"
			/>
			<IconInfoBox text={committee.stateOfDebate || '—'} icon="steps" textClass="text-2xl" />
			<!-- Same as the presentation view: the chairs' own headline when set -->
			<CommitteeStatusBox
				{committee}
				timeZone={timezone}
				textClass="text-2xl"
				subTextClass="text-base"
			/>
		</div>
	</div>
{/snippet}

{#snippet tileCard(tile: InsightTile)}
	{#if isListTile(tile)}
		<MissionControlListTile {tile} />
	{:else if isChartTile(tile)}
		<MissionControlChartTile {tile} kind={chartTypeIn(shown.chartTypes, tile.kind)} />
	{:else if isStatTile(tile)}
		<MissionControlStatTile {tile} />
	{/if}
{/snippet}

{#snippet entry(item: MasonryEntry)}
	{#if item.kind === 'committee'}
		{@render committeeCard(item.committee, item.dueSoon)}
	{:else}
		{@render tileCard(item.tile)}
	{/if}
{/snippet}

{#if fill}
	<!-- Every entry gets an equal cell, so the whole set always fits the screen -->
	<div
		class="grid h-full min-h-0 gap-3 p-3"
		style="grid-template-columns: repeat({fillShape.columns}, minmax(0, 1fr)); grid-template-rows: repeat({fillShape.rows}, minmax(0, 1fr));"
	>
		{#each masonryEntries as item (item.id)}
			<div class="fill-cell min-h-0 min-w-0 overflow-hidden">
				{@render entry(item)}
			</div>
		{/each}
	</div>
{:else}
	<Masonry
		items={masonryEntries}
		gap={16}
		min_col_width={320}
		max_col_width={420}
		order="balanced"
		class="p-4"
		column_props={{ style: 'grid-template-columns: minmax(0, 1fr);' }}
	>
		{#snippet children({ item })}
			{@render entry(item)}
		{/snippet}
	</Masonry>
{/if}

<style>
	/* On a display the cells share one screen, so with many entries a card shrinks its text to its
	   cell (cqh: a hundredth of its height) instead of running the boxes over the name */
	.fill-cell {
		container-type: size;
	}
	.fill-card :global {
		.card-body {
			padding: min(1.25rem, 4cqh);
			gap: min(0.75rem, 2cqh);
		}
		.card-title {
			font-size: min(3rem, 13cqh);
			line-height: 1;
		}
		.committee-name {
			font-size: min(1.25rem, 7cqh);
			line-height: 1.4;
		}
		.committee-boxes {
			gap: min(0.75rem, 2cqh);
		}
		.alert {
			font-size: min(1.5rem, 7cqh);
			line-height: 1.33;
		}
		.alert > div {
			padding-block: min(0.5rem, 2cqh);
		}
		.alert h3 ~ p {
			font-size: min(1rem, 5cqh);
			line-height: 1.5;
		}
	}
	@keyframes mission-control-blink {
		0%,
		100% {
			box-shadow: 0 0 0 3px var(--color-error);
		}
		50% {
			box-shadow: 0 0 0 3px transparent;
		}
	}
	.mission-control-due-soon {
		animation: mission-control-blink 1.2s ease-in-out infinite;
	}
	@media (prefers-reduced-motion: reduce) {
		.mission-control-due-soon {
			animation: none;
			box-shadow: 0 0 0 3px var(--color-error);
		}
	}
</style>
