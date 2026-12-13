<script lang="ts">
	import Modal from '#lib/components/Modal.svelte';
	import { m } from '#lib/paraglide/messages';
	import { getReauthPrompt, signInAgain, signOutFromPrompt } from '#lib/platform/session.svelte';

	const prompt = $derived(getReauthPrompt());

	let phase = $state<'idle' | 'waiting' | 'error'>('idle');
	let error = $state('');
	let abort: AbortController | undefined;

	async function handleSignIn() {
		abort = new AbortController();
		phase = 'waiting';
		error = '';
		try {
			await signInAgain(abort.signal);
			phase = 'idle';
		} catch (e) {
			if (e instanceof DOMException && e.name === 'AbortError') {
				phase = 'idle';
			} else {
				error = e instanceof Error ? e.message : String(e);
				phase = 'error';
			}
		} finally {
			abort = undefined;
		}
	}

	function handleCancel() {
		abort?.abort();
	}
</script>

<!-- No Escape: the page behind can't work until this is answered -->
<Modal open={!!prompt} closeOnEsc={false}>
	<h2 class="flex items-center gap-2 text-xl font-bold">
		<i aria-hidden="true" class="ph-duotone ph-key"></i>
		{m.nativeSessionTitle()}
	</h2>
	<p class="mt-3">
		{prompt?.reason === 'rejected'
			? m.nativeSessionRejectedDescription()
			: m.nativeSessionExpiredDescription()}
	</p>
	<p class="text-base-content/70 mt-2 text-sm">{m.nativeSessionNothingLost()}</p>

	{#if phase === 'error'}
		<div class="alert alert-error mt-4" role="alert">
			<i aria-hidden="true" class="ph-fill ph-warning-circle"></i>
			<span>{m.nativeLoginFailed({ error })}</span>
		</div>
	{/if}

	{#if prompt?.detail}
		<details class="mt-4 text-sm">
			<summary class="cursor-pointer">{m.nativeSessionDetails()}</summary>
			<code class="bg-base-200 mt-2 block rounded p-2 break-all">{prompt.detail}</code>
		</details>
	{/if}

	<div class="modal-action flex-wrap">
		{#if phase === 'waiting'}
			<p class="text-base-content/70 mr-auto flex items-center gap-2 text-sm" role="status">
				<span class="loading loading-spinner loading-sm" aria-hidden="true"></span>
				{m.nativeLoginCompleteInBrowser()}
			</p>
			<button class="btn btn-ghost" onclick={handleCancel}>{m.nativeLoginCancel()}</button>
		{:else}
			<button class="btn btn-ghost" onclick={signOutFromPrompt}>{m.launcherSignOut()}</button>
			<button class="btn btn-primary" onclick={handleSignIn}>
				<i aria-hidden="true" class="ph-duotone ph-sign-in"></i>
				{m.nativeSessionSignIn()}
			</button>
		{/if}
	</div>
</Modal>
