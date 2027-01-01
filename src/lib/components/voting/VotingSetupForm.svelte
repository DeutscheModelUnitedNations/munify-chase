<script lang="ts">
	import type { VotingMajority } from './votingModal';
	import { m } from '#lib/paraglide/messages';
	import Tabs from '../Tabs.svelte';
	import TemplateCombobox from '../committee/TemplateCombobox.svelte';
	import votingNameTemplates from '#lib/data/votingNameTemplates';
	import { isLocalConferenceActive } from '#lib/state/localDemo.svelte';

	interface Props {
		voteType: 'SHOW_OF_HANDS' | 'ROLL_CALL' | 'DEVICE_BASED';
		voteName: string;
		majority: VotingMajority;
		withAbstentions: boolean;
		deviceVotingWindowSeconds: number;
		/** The chair's pick, only asked when `asksSubstantive` (see votingMath). */
		substantive?: boolean;
		asksSubstantive?: boolean;
		onstart: () => void;
		/** Adds the voting page tour anchors. Off in the quick vote modal (Alt+V) */
		tourAnchors?: boolean;
	}

	let {
		voteType = $bindable(),
		voteName = $bindable(),
		majority = $bindable(),
		withAbstentions = $bindable(),
		deviceVotingWindowSeconds = $bindable(),
		substantive = $bindable(false),
		asksSubstantive = false,
		onstart,
		tourAnchors = false
	}: Props = $props();

	const tourAnchor = (name: string) => (tourAnchors ? `voting.${name}` : undefined);

	// Device-based voting has each participant vote from their own device — meaningless in
	// the offline demo, where there's only ever the one device in front of the chair.
	const voteTypeTabs: {
		id: 'SHOW_OF_HANDS' | 'ROLL_CALL' | 'DEVICE_BASED';
		label: string;
		icon: string;
	}[] = $derived(
		[
			{ id: 'SHOW_OF_HANDS' as const, label: m.showOfHandsVoting(), icon: 'hand-waving' },
			{ id: 'ROLL_CALL' as const, label: m.rollCallVoting(), icon: 'list-checks' },
			{ id: 'DEVICE_BASED' as const, label: m.deviceBasedVoting(), icon: 'device-mobile' }
		].filter((tab) => tab.id !== 'DEVICE_BASED' || !isLocalConferenceActive())
	);

	const majorityTabs: {
		id: VotingMajority;
		label: string;
	}[] = [
		{ id: 'SIMPLE', label: m.simpleMajority() },
		{ id: 'ABSOLUTE', label: m.absoluteMajority() },
		{ id: 'TWO_THIRDS', label: m.twoThirdsMajority() }
	];

	const withAbstentionsTabs = [
		{ id: false, label: m.withoutAbstentions() },
		{ id: true, label: m.withAbstentions() }
	];
</script>

<div class="flex flex-col gap-2">
	<fieldset
		class="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4"
		data-tour={tourAnchor('type')}
	>
		<legend class="fieldset-legend">{m.typeOfVoting()}</legend>
		<Tabs activeTab={voteType} tabs={voteTypeTabs} onTabChange={(tab) => (voteType = tab)} />
	</fieldset>
	<fieldset
		class="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4"
		data-tour={tourAnchor('majority')}
	>
		<legend class="fieldset-legend">{m.majoritySettings()}</legend>
		<p class="label whitespace-normal">{m.majoritySettingsDescriptions()}</p>
		<Tabs activeTab={majority} tabs={majorityTabs} onTabChange={(tab) => (majority = tab)} />
		<Tabs
			activeTab={withAbstentions}
			tabs={withAbstentionsTabs}
			onTabChange={(tab) => (withAbstentions = tab)}
		/>
	</fieldset>
	{#if asksSubstantive}
		<fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
			<legend class="fieldset-legend">{m.voteKind()}</legend>
			<label class="label cursor-pointer gap-3 whitespace-normal">
				<input type="checkbox" class="toggle" bind:checked={substantive} />
				<span>{m.substantiveVote()}</span>
			</label>
			<p class="label whitespace-normal">{m.substantiveVoteDescription()}</p>
		</fieldset>
	{/if}
	{#if voteType === 'DEVICE_BASED'}
		<fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4">
			<legend class="fieldset-legend">{m.deviceVotingWindowSeconds()}</legend>
			<input
				type="number"
				min="5"
				max="300"
				class="input w-full"
				bind:value={deviceVotingWindowSeconds}
			/>
			<p class="label whitespace-normal">{m.deviceVotingWindowSecondsDescription()}</p>
		</fieldset>
	{/if}
	<fieldset
		class="fieldset bg-base-200 border-base-300 rounded-box w-full border p-4"
		data-tour={tourAnchor('title')}
	>
		<legend class="fieldset-legend">{m.voteTitel()}</legend>
		<TemplateCombobox
			bind:value={voteName}
			templates={votingNameTemplates}
			placeholder={m.voting()}
			icon="box-arrow-down"
		/>
		<p class="label whitespace-normal">{m.voteTitleDescription()}</p>
	</fieldset>

	<button class="btn btn-primary w-full" onclick={onstart} data-tour={tourAnchor('start')}>
		<i aria-hidden="true" class="ph-fill ph-box-arrow-down"></i>
		{m.startVote()}
	</button>
</div>
