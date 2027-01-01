import { RumbleError } from '@m1212e/rumble/error';

/**
 * Structural read-only enforcement for display-kiosk (device-flow) sessions
 * — see the security note on kioskOIDCHandle and authHelper.ts's
 * isDisplayKiosk() for why this exists on its own rather than threaded
 * through per-table ability rules: a mutation resolver that writes straight
 * through `db`/`tx` without consulting the shared ability-check helpers would
 * stay exploitable from a stolen kiosk session even after every helper was
 * patched. `rumble.ts` puts this in front of every mutation's resolver as it
 * is defined, so it holds however the mutation arrives: over HTTP, a
 * WebSocket or the SSR remote functions, directly or behind a fragment.
 *
 * Keep this allowlist tiny and each entry deliberately re-scoped for a
 * device-flow caller in its own resolver (never just "the normal ability
 * rule happens to also pass") — it's the one place a kiosk session is
 * allowed to write anything at all.
 */
const KIOSK_MUTATION_ALLOWLIST = new Set([
	// Idempotent self-registration by device id, gated to isDisplayKiosk(ctx)
	// in its own resolver (displayDevice.ts).
	'registerDisplayDevice'
]);

/** Throws when a display calls a mutation it may not. */
function assertKioskMay(mutation: string, context: { isKioskSession?: boolean }) {
	if (!context.isKioskSession || KIOSK_MUTATION_ALLOWLIST.has(mutation)) return;
	throw new RumbleError(`Display kiosks are read-only: '${mutation}' is not permitted.`);
}

type Resolver<Tools, Result> = (tools: Tools) => Result;

/** The mutation's resolver behind the guard. */
export function guardedMutation<Tools extends { context: { isKioskSession?: boolean } }, Result>(
	mutation: string,
	resolve: Resolver<Tools, Result>
): Resolver<Tools, Result> {
	return (tools) => {
		assertKioskMay(mutation, tools.context);
		return resolve(tools);
	};
}
