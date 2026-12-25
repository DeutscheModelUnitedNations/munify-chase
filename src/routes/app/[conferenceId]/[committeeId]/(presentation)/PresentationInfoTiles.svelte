<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { CommitteestatusEnum } from '#lib/api/rumbleClient/client';
	import { GridItem } from 'svelte-grid-extended';
	import IconInfoBox from '#lib/components/IconInfoBox.svelte';
	import CommitteeStatusBox from '#lib/components/CommitteeStatusBox.svelte';
	import AbbreviationInfoBox from '#lib/components/AbbreviationInfoBox.svelte';
	import Majorities from '#lib/components/Majorities.svelte';
	import WhiteboardViewer from '#lib/components/whiteboard/WhiteboardViewer.svelte';

	type Tile = ComponentProps<GridItem> | undefined;

	interface Props {
		layout: {
			committeeTitle?: Tile;
			committeeStatus?: Tile;
			agendaItem?: Tile;
			majorities?: Tile;
			whiteboard?: Tile;
		};
		committee: {
			name: string;
			abbreviation: string;
			status: CommitteestatusEnum;
			statusHeadline: string;
			statusUntil: Date | string;
			totalPresent: number;
			simpleMajority: number;
			twoThirdsMajority: number;
			whiteboardContent?: string | null;
		};
		agendaItemTitle: string | null | undefined;
		minAmendmentSponsors: number;
		/** IANA zone the "until" time is shown in, the browser's own without one */
		timezone?: string;
	}
	let { layout, committee, agendaItemTitle, minAmendmentSponsors, timezone }: Props = $props();

	const tileClass = 'card bg-base-100 gap-2 overflow-hidden p-4';
</script>

{#if layout.committeeTitle}
	<GridItem {...layout.committeeTitle} class={tileClass} id="committee-title">
		<AbbreviationInfoBox text={committee.name || '—'} abbreviation={committee.abbreviation} />
	</GridItem>
{/if}
{#if layout.committeeStatus}
	<GridItem {...layout.committeeStatus} class={tileClass} id="committee-status">
		<CommitteeStatusBox
			{committee}
			timeZone={timezone}
			fullHeight
			hideCountdown={committee.status === 'FORMAL'}
		/>
	</GridItem>
{/if}
{#if layout.agendaItem}
	<GridItem {...layout.agendaItem} class={tileClass} id="agenda-item">
		<IconInfoBox text={agendaItemTitle || '—'} icon="lectern" fullHeight />
	</GridItem>
{/if}
{#if layout.majorities}
	<GridItem {...layout.majorities} class={tileClass} id="majorities">
		<Majorities
			totalPresent={committee.totalPresent}
			simpleMajority={committee.simpleMajority}
			twoThirdsMajority={committee.twoThirdsMajority}
			{minAmendmentSponsors}
		/>
	</GridItem>
{/if}
{#if layout.whiteboard}
	<GridItem {...layout.whiteboard} class={tileClass} id="whiteboard">
		<WhiteboardViewer data={committee.whiteboardContent} />
	</GridItem>
{/if}
