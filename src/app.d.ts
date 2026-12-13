// import type { applyAuth } from '#api/services/OIDC';

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			/**
			 * Whether the linked DELEGATOR is calling: set by `linkHandle` (`hooks.server.ts`) and the
			 * WebSocket's connect (`websocket.ts`) when its link token grants the `delegator` role.
			 */
			linkCaller?: boolean;
			// Set by kioskOIDC.ts once it verifies a token issued to one of
			// OIDC_KIOSK_CLIENT_IDS — i.e. the request authenticated
			// through the kiosk's own OIDC application (the OAuth 2.0 Device
			// Authorization Grant), not the normal browser login flow. See
			// authHelper.ts's isDisplayKiosk() for how this gates access.
			isKioskSession?: boolean;
			/**
			 * On a kiosk session, the display its cookie names: its id and the hash of the secret it
			 * presented (`displaySecret.ts`). The read rules match it against the stored hash, so a
			 * session without the display's own secret reads nothing.
			 */
			kioskDisplay?: { id: string; secretHash: string };
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

// biome-ignore lint/complexity/noUselessEmptyExport:
export {};
