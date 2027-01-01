/** The wait before a failed conference is written again, doubling up to the maximum. */
const FIRST_MS = 5_000;
const MAX_MS = 5 * 60_000;

/**
 * Tries a conference again whose sync failed. DELEGATOR says nothing more until something changes
 * there, so a database that was away for a moment, or a collision resolved in CHASE, would leave
 * the conference behind for good.
 */
export function createRetries(run: (conferenceId: string) => void) {
	const failures = new Map<string, { count: number; timer: ReturnType<typeof setTimeout> }>();
	const clear = (conferenceId: string) => {
		clearTimeout(failures.get(conferenceId)?.timer);
		failures.delete(conferenceId);
	};
	return {
		failed(conferenceId: string) {
			const count = failures.get(conferenceId)?.count ?? 0;
			clearTimeout(failures.get(conferenceId)?.timer);
			const timer = setTimeout(() => run(conferenceId), Math.min(MAX_MS, FIRST_MS * 2 ** count));
			failures.set(conferenceId, { count: count + 1, timer });
		},
		/** Written, or not followed any more. */
		done: clear,
		stop: () => {
			for (const conferenceId of [...failures.keys()]) clear(conferenceId);
		}
	};
}
