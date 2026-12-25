<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import type { CommitteestatusEnum } from '#lib/api/rumbleClient/client';
	import IconInfoBox from './IconInfoBox.svelte';
	import { getCommitteeStatusIcon, getCommitteeStatusText } from '#lib/utils/committeeStatus';

	type BoxProps = ComponentProps<typeof IconInfoBox>;

	interface Props extends Omit<BoxProps, 'text' | 'icon' | 'committeeStatus' | 'until'> {
		committee: {
			status: CommitteestatusEnum;
			statusHeadline?: string | null;
			statusUntil: Date | string;
		};
	}

	let { committee, ...box }: Props = $props();
</script>

<!-- The chairs' own headline when set, else the status's name, with its icon and deadline -->
<IconInfoBox
	text={committee.statusHeadline || getCommitteeStatusText(committee.status)}
	icon={getCommitteeStatusIcon(committee.status)}
	committeeStatus={committee.status}
	until={new Date(committee.statusUntil)}
	{...box}
/>
