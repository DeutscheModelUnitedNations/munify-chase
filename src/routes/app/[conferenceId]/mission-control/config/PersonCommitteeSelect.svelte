<script lang="ts">
	interface Props {
		/** Who sits there: shown as the label */
		person: string;
		value?: string;
		committees: { id: string; name: string; abbreviation: string }[];
		/** The option for no committee: a prompt to pick one, or a choice of its own (warned of) */
		none: { label: string; selectable: boolean };
		onpick?: (committeeId: string) => void;
	}

	let { person, value = $bindable(), committees, none, onpick }: Props = $props();
</script>

<label class="flex items-center justify-between gap-4">
	<span>{person}</span>
	<select
		class={['select select-bordered select-sm', { 'select-warning': none.selectable && !value }]}
		bind:value
		onchange={(e) => onpick?.(e.currentTarget.value)}
	>
		<option value={none.selectable ? '' : undefined} disabled={!none.selectable}
			>{none.label}</option
		>
		{#each committees as committee (committee.id)}
			<option value={committee.id}>{committee.abbreviation}: {committee.name}</option>
		{/each}
	</select>
</label>
