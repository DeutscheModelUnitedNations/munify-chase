/** The wait before a lost stream is reported, doubling with every further loss up to the maximum. */
const FIRST_MS = 1_000;
const MAX_MS = 60_000;

type Sink = {
	next: (value: never) => void;
	error: (error: unknown) => void;
	complete: () => void;
};

/**
 * Notices subscriptions the other side ended: completed (a server shutting down in good order) or
 * failed for another reason than the network, both of which graphql-sse does not retry. Their live
 * queries would go on showing the last rows and never hear of a change again, so they are reported
 * like a reconnect, and the worker asks for every table again.
 */
export function lostStreams(reconnected: (again: true) => void) {
	let losses = 0;
	let lastLossAt = -Infinity;
	let timer: ReturnType<typeof setTimeout> | undefined;
	let disposed = false;

	const lost = () => {
		if (disposed || timer) return;
		// one lost again soon after is refused rather than interrupted: ask less and less often
		losses = Date.now() - lastLossAt > 2 * MAX_MS ? 0 : losses + 1;
		lastLossAt = Date.now();
		timer = setTimeout(
			() => {
				timer = undefined;
				reconnected(true);
			},
			Math.min(MAX_MS, FIRST_MS * 2 ** losses)
		);
	};

	return {
		/** The sink to subscribe with; `stop` before unsubscribing, which completes it as well. */
		watch<T extends Sink>(sink: T) {
			let stopped = false;
			const ended = () => {
				if (!stopped) lost();
				stopped = true;
			};
			// noted before the sink hears of it: urql unsubscribes in response, which calls `stop`
			return {
				sink: {
					next: sink.next.bind(sink) as T['next'],
					error: (error: unknown) => {
						ended();
						sink.error(error);
					},
					complete: () => {
						ended();
						sink.complete();
					}
				},
				stop: () => {
					stopped = true;
				}
			};
		},
		dispose: () => {
			disposed = true;
			clearTimeout(timer);
		}
	};
}
