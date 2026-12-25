<script lang="ts">
	import { m } from '#lib/paraglide/messages';

	interface Props {
		/** Whether a display holds the row's secret, and whether the row is revoked */
		device: { paired: boolean; revoked: boolean };
		/** A request for this display is in flight */
		busy: boolean;
		/** The viewer may delete the display (admins, once it is revoked) */
		canDelete: boolean;
		onSetRevoked: (revoked: boolean) => void;
		onDelete: () => void;
		onResetPairing: () => void;
	}

	let { device, busy, canDelete, onSetRevoked, onDelete, onResetPairing }: Props = $props();
</script>

{#if !device.paired}
	<span class="badge badge-warning mb-2">{m.displaysStatusUnpaired()}</span>
	<br />
{/if}
{#if device.revoked}
	<span class="badge badge-error mb-2">{m.displaysStatusRevoked()}</span>
	<br />
	<button
		class="btn btn-xs btn-ghost tooltip tooltip-left"
		data-tip={m.displaysRestoreHint()}
		disabled={busy}
		onclick={() => onSetRevoked(false)}
	>
		{m.displaysRestore()}<span class="sr-only">: {m.displaysRestoreHint()}</span>
	</button>
	{#if canDelete}
		<button
			class="btn btn-xs btn-ghost text-error tooltip tooltip-left"
			data-tip={m.displaysDeleteHint()}
			disabled={busy}
			onclick={onDelete}
		>
			{m.displaysDelete()}<span class="sr-only">: {m.displaysDeleteHint()}</span>
		</button>
	{/if}
{:else}
	<span class="badge badge-success mb-2">{m.displaysStatusActive()}</span>
	<br />
	<button
		class="btn btn-xs btn-ghost text-error tooltip tooltip-left"
		data-tip={m.displaysRevokeHint()}
		disabled={busy}
		onclick={() => onSetRevoked(true)}
	>
		{m.displaysRevoke()}<span class="sr-only">: {m.displaysRevokeHint()}</span>
	</button>
{/if}
{#if device.paired}
	<!-- For a Pi whose SD card was re-flashed: same id, new secret -->
	<button
		class="btn btn-xs btn-ghost tooltip tooltip-left"
		data-tip={m.displaysResetPairingHint()}
		disabled={busy}
		onclick={onResetPairing}
	>
		{m.displaysResetPairing()}<span class="sr-only">: {m.displaysResetPairingHint()}</span>
	</button>
{/if}
