<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { m } from '#lib/paraglide/messages';
	import { hasStoredSession, tauriLogin } from '#lib/platform/oidc';
	import { LOCAL_CONFERENCE_ID } from '#lib/state/localDemo.svelte';
	import { Logo } from '@deutschemodelunitednations/munify-brand';

	type LoginState = 'idle' | 'loading' | 'error';
	let loginState = $state<LoginState>('idle');
	let errorMessage = $state('');
	let online = $state(typeof navigator === 'undefined' ? true : navigator.onLine);
	let abortController: AbortController | undefined;

	onMount(() => {
		if (hasStoredSession()) {
			goto(resolve('/app/(launcher)'));
		}
	});

	async function handleSignIn() {
		abortController = new AbortController();
		loginState = 'loading';
		errorMessage = '';
		try {
			await tauriLogin(abortController.signal);
			goto(resolve('/app/(launcher)'));
		} catch (e) {
			if (e instanceof DOMException && e.name === 'AbortError') {
				loginState = 'idle';
			} else {
				errorMessage = e instanceof Error ? e.message : String(e);
				loginState = 'error';
			}
		} finally {
			abortController = undefined;
		}
	}

	function handleCancel() {
		abortController?.abort();
	}
</script>

<svelte:window ononline={() => (online = true)} onoffline={() => (online = false)} />

<div class="flex min-h-screen flex-col items-center justify-center gap-10 p-8">
	<Logo product="chase" class="h-16 w-auto" label="MUNify CHASE" />

	<p class="text-base-content/70 text-center text-lg">{m.nativeLoginTagline()}</p>

	{#if !online}
		<div class="alert alert-warning max-w-md" role="status">
			<i aria-hidden="true" class="ph-fill ph-wifi-slash"></i>
			<span>{m.nativeLoginOffline()}</span>
		</div>
	{/if}

	{#if loginState === 'loading'}
		<div class="flex flex-col items-center gap-3" role="status">
			<span class="loading loading-spinner loading-lg" aria-hidden="true"></span>
			<p class="text-base-content/70">{m.nativeLoginWaitingForBrowser()}</p>
			<p class="text-base-content/70 text-sm">{m.nativeLoginCompleteInBrowser()}</p>
			<button class="btn btn-ghost btn-sm mt-2" onclick={handleCancel}>
				{m.nativeLoginCancel()}
			</button>
		</div>
	{:else}
		<div class="flex flex-col items-center gap-4">
			{#if loginState === 'error'}
				<div class="alert alert-error max-w-md" role="alert">
					<i aria-hidden="true" class="ph-fill ph-warning-circle"></i>
					<span>{m.nativeLoginFailed({ error: errorMessage })}</span>
				</div>
			{/if}
			<button class="btn btn-primary btn-wide text-base" onclick={handleSignIn} disabled={!online}>
				<i aria-hidden="true" class="ph-duotone ph-sign-in"></i>
				{loginState === 'error' ? m.nativeLoginTryAgain() : m.nativeLoginSignIn()}
			</button>
			<a
				class="btn btn-ghost btn-sm"
				href={resolve('/app/[conferenceId]/mission-control', { conferenceId: LOCAL_CONFERENCE_ID })}
			>
				{m.homeOfflineButtonLabel()}
			</a>
		</div>
	{/if}
</div>
