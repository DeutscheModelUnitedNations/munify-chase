<script lang="ts">
	import { browser } from '$app/env';
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { getCurrentUser } from '#lib/state/currentUser.svelte';
	import { isTauri } from '#lib/platform/index';
	import { hasStoredSession } from '#lib/platform/oidc';
	import { isLocalConferenceActive } from '#lib/state/localDemo.svelte';
	import CommandPalette from '#lib/commands/CommandPalette.svelte';
	import { registerCommands } from '#lib/commands/registry.svelte';
	import { promptForUpdate } from '#lib/platform/updater';
	import { m } from '#lib/paraglide/messages';

	let { children } = $props();

	registerCommands(() => [
		{
			id: 'global.check-for-updates',
			title: m.appUpdateCheck,
			group: 'global',
			icon: 'arrow-circle-up',
			keywords: ['update', 'version'],
			visible: isTauri,
			run: () => promptForUpdate({ manual: true })
		}
	]);

	if (browser) {
		if (isTauri()) {
			// Without a session on this device, send the user to the sign in page. An
			// expired access token with a refresh token still counts: it is refreshed on
			// the first request, and offline the app opens with its cached data. The
			// offline demo needs no session.
			if (!hasStoredSession() && !isLocalConferenceActive()) {
				goto(resolve('/(pages)'));
			} else if (!isLocalConferenceActive()) {
				getCurrentUser().catch((e) => console.error('Failed to load user:', e));
			}
		} else {
			// Web mode: on client-side SPA navigation into /app the server's OIDC
			// handle hook never runs, so an unauthenticated visitor would see a
			// broken page. Probe the session and force a full navigation on failure
			// so the server hook can start the OIDC flow.
			(async () => {
				try {
					await getCurrentUser();
				} catch {
					window.location.assign(window.location.pathname + window.location.search);
				}
			})();
		}
	}
</script>

{@render children()}

<CommandPalette />
