/**
 * Keeps a conference's mirroring and its release out of each other's way (`linkWorker.ts`). Side by
 * side, one would mark rows as DELEGATOR's while the other hands them over to CHASE, and the rows
 * left marked would stay locked in a conference nobody syncs any more.
 */
export function createReleaseTurns() {
	let releasing: Promise<void> = Promise.resolve();
	const mirroring = new Set<Promise<unknown>>();

	return {
		/** Runs once the mirrors under way are done; later mirrors wait for it. */
		release(run: () => Promise<void>) {
			const released = releasing.then(async () => {
				await Promise.allSettled(mirroring);
				await run();
			});
			// one that failed, which the caller hears of, does not hold up what comes after it
			releasing = released.catch(() => undefined);
			return released;
		},
		/** Mirrors after the releases asked for so far; false if it is not `wanted` any more by then. */
		async mirror({ wanted, run }: { wanted: () => boolean; run: () => Promise<unknown> }) {
			await releasing;
			if (!wanted()) return false;
			const mirrored = run();
			mirroring.add(mirrored);
			try {
				await mirrored;
			} finally {
				mirroring.delete(mirrored);
			}
			return true;
		}
	};
}
