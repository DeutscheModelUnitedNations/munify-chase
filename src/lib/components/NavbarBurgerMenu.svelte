<script lang="ts">
	import { fade, fly } from 'svelte/transition';
	import { resolve } from '$app/paths';
	import ThemeSwitcher from './ThemeSwitcher.svelte';
	import ContrastToggle from './ContrastToggle.svelte';
	import LanguageSwitcher from './LanguageSwitcher.svelte';
	import HelpButton from '#lib/tours/HelpButton.svelte';
	import { m } from '#lib/paraglide/messages';
	import type { Snippet } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { registerCommands } from '#lib/commands/registry.svelte';
	import { isTauri } from '#lib/platform/index';
	import { signOut as signOutNative } from '#lib/platform/oidc';
	import { getLocale, locales, setLocale } from '#lib/paraglide/runtime';
	import { toggleTheme } from '#lib/utils/theme.svelte';
	import { userInitials } from './initials';

	interface CommitteeLink {
		id: string;
		abbreviation: string;
		name: string;
	}

	interface Item {
		key?: string;
		icon: string;
		title: string;
		href: string;
		active?: boolean;
	}

	interface Props {
		items: Item[];
		tools?: Snippet;
		CustomListItems?: Snippet;
		user?: { name?: string; email?: string; givenName?: string; familyName?: string } | null;
		roleLabel?: string;
		roleBadgeClass?: string;
		conferenceTitle?: string | null;
		signOutHref?: string;
		dashboardHref?: string;
		conferenceId?: string;
		committees?: CommitteeLink[];
	}

	let {
		items,
		tools,
		CustomListItems,
		user,
		roleLabel,
		roleBadgeClass = 'badge-ghost',
		conferenceTitle,
		signOutHref,
		dashboardHref,
		conferenceId,
		committees = []
	}: Props = $props();

	const sortedCommittees = $derived(
		[...committees].sort((a, b) => a.abbreviation.localeCompare(b.abbreviation))
	);

	let menuVisible = $state(false);

	const toolsSnippet = $derived(tools ?? CustomListItems);
	const displayName = $derived(user?.name?.trim() || user?.email?.trim() || '');

	const initials = $derived(userInitials(user ?? {}));

	// The menu's links and switches, also reachable from the command palette. The theme and
	// language switchers only mount while the menu is open, so their commands live here.
	const localeLabels: Record<string, () => string> = {
		en: () => m.commandSwitchToEnglish(),
		de: () => m.commandSwitchToGerman(),
		pt: () => m.commandSwitchToPortuguese()
	};

	registerCommands(() => [
		...items.map((item) => ({
			id: `navigation.${item.key ?? item.href}`,
			title: () => item.title,
			group: 'navigation' as const,
			icon: item.icon,
			visible: () => !item.active,
			// eslint-disable-next-line svelte/no-navigation-without-resolve -- hrefs come resolved from buildConferenceNavItems
			run: () => goto(item.href)
		})),
		...sortedCommittees.map((committee) => ({
			id: `navigation.committee.${committee.id}`,
			title: () => m.commandOpenCommittee({ committee: committee.abbreviation }),
			keywords: [committee.name],
			group: 'navigation' as const,
			icon: 'gavel',
			visible: () => page.params.committeeId !== committee.id,
			run: () =>
				goto(
					resolve('/app/[conferenceId]/[committeeId]/(chairs)/setup', {
						conferenceId: conferenceId!,
						committeeId: committee.id
					})
				)
		})),
		{
			id: 'navigation.dashboard',
			title: m.dashboard,
			group: 'navigation',
			icon: 'squares-four',
			visible: () => !!dashboardHref,
			// eslint-disable-next-line svelte/no-navigation-without-resolve -- fixed app-level route
			run: () => goto(dashboardHref!)
		},
		{
			id: 'global.theme',
			title: m.commandToggleTheme,
			group: 'global',
			icon: 'circle-half',
			run: toggleTheme
		},
		...locales.map((locale) => ({
			id: `global.language.${locale}`,
			title: localeLabels[locale] ?? (() => locale),
			group: 'global' as const,
			icon: 'translate',
			visible: () => getLocale() !== locale,
			run: () => setLocale(locale)
		})),
		{
			id: 'global.my-account',
			title: m.myDelegatorAccount,
			group: 'global',
			icon: 'user',
			run: () => window.open('https://delegator.munify.cloud/my-account', '_blank', 'noopener')
		},
		{
			id: 'global.sign-out',
			title: m.launcherSignOut,
			group: 'global',
			icon: 'sign-out',
			visible: () => !!signOutHref,
			run: handleSignOut
		}
	]);

	/** The native client has no server-side /logout, it signs out in the app */
	function handleSignOut() {
		if (isTauri()) void signOutNative();
		else window.location.href = signOutHref!;
	}
</script>

{#snippet userHeader()}
	<div class="flex flex-col gap-1 px-4 pt-4 pb-3">
		<span class="sr-only">{m.signedInAs()}</span>
		<span class="text-base font-semibold leading-tight">{displayName}</span>
		<div class="flex flex-wrap items-center gap-2">
			{#if roleLabel}
				<span class="badge badge-sm {roleBadgeClass}">{roleLabel}</span>
			{/if}
			{#if conferenceTitle}
				<span class="text-base-content/70 truncate text-xs">{conferenceTitle}</span>
			{/if}
		</div>
	</div>
	<div class="divider my-0"></div>
{/snippet}

{#snippet navItem(item: Item)}
	<li>
		<!-- eslint-disable svelte/no-navigation-without-resolve -->
		<a
			href={item.href}
			class={item.active ? 'menu-active font-semibold' : ''}
			aria-current={item.active ? 'page' : undefined}
		>
			<i
				aria-hidden="true"
				class="{item.active ? 'ph-fill' : 'ph-duotone'} w-6 text-center ph-{item.icon}"
			></i>
			<span class="flex-1">{item.title}</span>
			{#if item.active}
				<i class="ph-fill ph-circle text-primary text-[0.5rem]" aria-hidden="true"></i>
			{/if}
		</a>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	</li>
{/snippet}

{#snippet committeeLinks(conferenceId: string)}
	<li class="menu-title mt-2">{m.committees()}</li>
	<li>
		<div class="flex flex-wrap gap-1 p-0 hover:bg-transparent justify-center">
			{#each sortedCommittees as committee (committee.id)}
				<a
					href={resolve('/app/[conferenceId]/[committeeId]/(chairs)/setup', {
						conferenceId,
						committeeId: committee.id
					})}
					class="btn btn-sm btn-soft"
					title={committee.name}
				>
					{committee.abbreviation}
				</a>
			{/each}
		</div>
	</li>
{/snippet}

{#snippet dashboardLink(href: string)}
	{#if items.length > 0 || toolsSnippet}
		<div class="divider my-2"></div>
	{/if}
	<li>
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- fixed app-level route -->
		<a {href}>
			<i aria-hidden="true" class="ph-duotone ph-squares-four w-6 text-center"></i>
			<span class="flex-1">{m.dashboard()}</span>
			<i class="ph-duotone ph-arrow-up-right text-base-content/50" aria-hidden="true"></i>
		</a>
	</li>
{/snippet}

{#snippet signOut(href: string)}
	<div class="divider my-0"></div>
	<ul class="menu w-full p-2">
		<li>
			{#if isTauri()}
				<button class="btn btn-sm btn-soft btn-error justify-start" onclick={handleSignOut}>
					<i aria-hidden="true" class="ph-fill ph-sign-out w-6 text-center"></i>
					{m.launcherSignOut()}
				</button>
			{:else}
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- fixed app-level route -->
				<a {href} class="btn btn-sm btn-soft btn-error justify-start">
					<i aria-hidden="true" class="ph-fill ph-sign-out w-6 text-center"></i>
					{m.launcherSignOut()}
				</a>
			{/if}
		</li>
	</ul>
{/snippet}

{#snippet menuContent()}
	{#if displayName}
		{@render userHeader()}
	{/if}

	<ul class="menu w-full p-2">
		{#if items.length > 0}
			<li class="menu-title">{m.navigation()}</li>
			{#each items as item (item.key ?? item.href)}
				{@render navItem(item)}
			{/each}
		{/if}

		{#if conferenceId && sortedCommittees.length > 0}
			{@render committeeLinks(conferenceId)}
		{/if}

		{#if toolsSnippet}
			<li class="menu-title mt-2">{m.tools()}</li>
			{@render toolsSnippet()}
		{/if}

		{#if dashboardHref}
			{@render dashboardLink(dashboardHref)}
		{/if}

		<li>
			<a href="https://delegator.munify.cloud/my-account" target="_blank" rel="noopener noreferrer">
				<i aria-hidden="true" class="ph-duotone ph-user w-6 text-center"></i>
				<span class="flex-1">{m.myDelegatorAccount()}</span>
				<i class="ph-fill ph-arrow-up-right text-base-content/50 text-xs" aria-hidden="true"></i>
			</a>
		</li>
	</ul>

	<div class="divider my-0"></div>

	<div class="flex w-full gap-1 px-2 py-2">
		<ThemeSwitcher />
		<ContrastToggle />
		<LanguageSwitcher />
	</div>

	{#if signOutHref}
		{@render signOut(signOutHref)}
	{/if}
{/snippet}

<div class="flex items-center gap-2">
	<HelpButton />
	{#if user}
		<button
			class="from-primary to-primary/70 grid size-8 cursor-pointer place-items-center rounded-full bg-gradient-to-br text-xs font-bold tracking-wide text-white"
			aria-label={displayName || 'Open menu'}
			title={displayName || undefined}
			aria-haspopup="menu"
			aria-expanded={menuVisible}
			type="button"
			onclick={() => (menuVisible = true)}
		>
			{initials}
		</button>
	{:else}
		<button
			class="btn btn-circle btn-ghost"
			aria-label="Open menu"
			aria-haspopup="menu"
			aria-expanded={menuVisible}
			type="button"
			onclick={() => (menuVisible = true)}
		>
			<i aria-hidden="true" class="ph-duotone ph-list"></i>
		</button>
	{/if}
</div>

{#if menuVisible}
	<div
		class="bg-base-100 rounded-box absolute top-5 right-5 z-50 flex w-64 flex-col shadow-md"
		in:fly={{ y: -10 }}
		out:fly={{ y: -10 }}
	>
		{@render menuContent()}
	</div>
{/if}

{#if menuVisible}
	<button
		in:fade={{ duration: 200 }}
		out:fade={{ duration: 200 }}
		type="button"
		class="fixed top-0 right-0 bottom-0 left-0 z-40 backdrop-brightness-50"
		aria-label="Close menu"
		onclick={() => (menuVisible = false)}
	></button>
{/if}
