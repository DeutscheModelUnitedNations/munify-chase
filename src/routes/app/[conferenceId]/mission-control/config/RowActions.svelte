<script lang="ts">
	import { m } from '#lib/paraglide/messages';

	interface Props {
		onEdit: () => void;
		onDelete: () => void;
		deleteLabel: string;
		/** Locks both buttons, explained in their tooltips */
		lockedReason?: string | null;
		/** Leaves a locked row's edit button usable */
		editUnlocked?: boolean;
	}
	let { onEdit, onDelete, deleteLabel, lockedReason, editUnlocked = false }: Props = $props();

	// Rows that can be locked always explain their buttons in a tooltip
	let titled = $derived(lockedReason !== undefined);
	let locked = $derived(!!lockedReason);
	let editLockedReason = $derived(editUnlocked ? null : lockedReason);
</script>

<div class="flex gap-1">
	<button
		class="btn btn-ghost btn-sm"
		onclick={onEdit}
		aria-label={m.edit()}
		disabled={!!editLockedReason}
		title={titled ? (editLockedReason ?? m.edit()) : undefined}
	>
		<i aria-hidden="true" class="ph-fill ph-pen text-sm"></i>
	</button>
	<button
		class="btn btn-ghost btn-sm"
		class:text-error={!locked}
		onclick={onDelete}
		aria-label={deleteLabel}
		disabled={locked}
		title={titled ? (lockedReason ?? deleteLabel) : undefined}
	>
		<i aria-hidden="true" class="ph-fill ph-trash text-sm"></i>
	</button>
</div>
