<script lang="ts">
	import { untrack } from 'svelte';
	import { modalFocus } from '#lib/helpers/modalFocus';
	import { client } from '#lib/api/rumbleClient/client';
	import { m } from '#lib/paraglide/messages';
	import toast from 'svelte-french-toast';
	import WhiteboardEditor from './WhiteboardEditor.svelte';
	import { promiseToastStrings } from '#lib/utils/toast';

	interface Props {
		open: boolean;
		committeeId?: string | null;
		whiteboardContent?: string | null;
		close: () => void;
	}

	let { open = $bindable(), committeeId, whiteboardContent, close }: Props = $props();

	// The editor reads it once, when it mounts. A change by somebody else meanwhile must not replace
	// what is being typed here, so it is not followed.
	let newWhiteboardContent = $state(untrack(() => whiteboardContent));

	const publishChanges = async () => {
		if (!committeeId) {
			return;
		}

		await toast.promise(
			client.mutate.updateCommittee({
				__args: { id: committeeId, whiteboardContent: newWhiteboardContent ?? '' },
				id: true,
				whiteboardContent: true
			}),
			promiseToastStrings(m.whiteboard(), 'update')
		);
		close();
	};
</script>

<dialog class="modal" {open} aria-modal="true" {@attach open ? modalFocus() : undefined}>
	<div class="modal-box bg-base-200 max-h-[95vh] min-h-[75vh] w-full max-w-2xl">
		<h3 class="mb-4 text-lg font-bold">{m.whiteboard()}</h3>
		<div class="bg-base-100 card h-full flex-1 p-4 shadow-sm">
			<WhiteboardEditor bind:whiteboardContent={newWhiteboardContent} />
		</div>
		<div class="modal-action sticky bottom-0 justify-between">
			<button class="btn btn-error" onclick={() => close()}>
				<i aria-hidden="true" class="ph-fill ph-x"></i>{m.abort()}
			</button>
			<button class="btn btn-primary" onclick={publishChanges}>
				<i aria-hidden="true" class="ph-fill ph-paper-plane-tilt"></i>{m.publishChanges()}
			</button>
		</div>
	</div>
</dialog>
