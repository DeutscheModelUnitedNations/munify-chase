<script lang="ts">
	import { untrack, type Snippet } from 'svelte';
	import { latchedBallotSession, liveVoteWithBallots, type BallotSession } from './votingSession';
	import { presentationTally, type BallotPresentationProps } from './votingMath';

	interface Props extends BallotPresentationProps {
		/** The voting mode this presentation is for; it shows nothing during other votes. */
		mode: BallotSession['mode'];
		children: Snippet<[BallotSession, ReturnType<typeof presentationTally>]>;
	}

	let { committeeId, committee, mode, children }: Props = $props();

	// Its own statement: Svelte restores the component context after a top-level `await`, not
	// after one nested in a call, and the latch creates an effect (effect_orphan otherwise).
	// The live query binds to the committee once, as before
	const live = await liveVoteWithBallots(untrack(() => committeeId));
	const getSession = latchedBallotSession(live);
	let session = $derived(getSession());

	let tally = $derived(presentationTally({ committee, session }));
</script>

{#if session?.mode === mode}
	{@render children(session, tally)}
{/if}
