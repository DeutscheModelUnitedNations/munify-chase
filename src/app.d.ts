// import type { applyAuth } from '#api/services/OIDC';

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { McpIdentity } from '#api/mcp/identity';

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			/**
			 * Whether the linked DELEGATOR is calling: set by `linkHandle` (`hooks.server.ts`) and the
			 * WebSocket's connect (`websocket.ts`) when its link token grants the `delegator` role.
			 */
			linkCaller?: boolean;
			/**
			 * Set for an AI assistant's call through the MCP server (`#api/mcp/server`): the account it
			 * acts with and the conference the tool call is about. Every rule then reaches only that
			 * conference (`#api/services/authHelper`).
			 */
			mcp?: McpIdentity;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

// biome-ignore lint/complexity/noUselessEmptyExport:
export {};
