<script module lang="ts">
	export type ConfigTab =
		'general' | 'users' | 'committees' | 'delegations' | 'nsa' | 'requestTypes';
</script>

<script lang="ts">
	import type { ComponentProps } from 'svelte';
	import { m } from '#lib/paraglide/messages';
	import ManagedNotice from '#lib/components/delegatorLink/ManagedNotice.svelte';
	import GeneralTab from './GeneralTab.svelte';
	import UsersTab from './UsersTab.svelte';
	import CommitteesTab from './CommitteesTab.svelte';
	import DelegationsTab from './DelegationsTab.svelte';
	import NsaTab from './NsaTab.svelte';
	import RequestTypesTab from './RequestTypesTab.svelte';

	interface Props {
		/** The tab to show, none when it is not available */
		tab: ConfigTab | undefined;
		conference: ComponentProps<typeof GeneralTab>['conference'] &
			ComponentProps<typeof UsersTab>['conference'] & {
				committees: ComponentProps<typeof CommitteesTab>['committees'] &
					ComponentProps<typeof DelegationsTab>['committees'];
				representations: ComponentProps<typeof DelegationsTab>['representations'] | null;
				requestTypes: ComponentProps<typeof RequestTypesTab>['requestTypes'] | null;
			};
		currentUserEmail: string | undefined;
	}
	let { tab, conference, currentUserEmail }: Props = $props();

	/** The tabs showing what a linked DELEGATOR owns; the users tab has a notice of its own. */
	const MANAGED_TABS: readonly (ConfigTab | undefined)[] = [
		'general',
		'committees',
		'delegations',
		'nsa'
	];
</script>

{#if MANAGED_TABS.includes(tab)}
	<ManagedNotice conferenceId={conference.id} text={m.delegatorLinkConferenceNotice()} />
{/if}

{#if tab === 'general'}
	<GeneralTab {conference} />
{:else if tab === 'users'}
	<UsersTab {conference} {currentUserEmail} />
{:else if tab === 'committees'}
	<CommitteesTab conferenceId={conference.id} committees={conference.committees ?? []} />
{:else if tab === 'delegations'}
	<DelegationsTab
		conferenceId={conference.id}
		representations={conference.representations ?? []}
		committees={conference.committees ?? []}
	/>
{:else if tab === 'nsa'}
	<NsaTab
		conferenceId={conference.id}
		representations={conference.representations ?? []}
		committees={conference.committees ?? []}
	/>
{:else if tab === 'requestTypes'}
	<RequestTypesTab conferenceId={conference.id} requestTypes={conference.requestTypes ?? []} />
{/if}
