import { MCP_RESOURCE, MCP_SCOPES } from '$app/env/private';
import { PUBLIC_OIDC_AUTHORITY, PUBLIC_VERSION } from '$app/env/public';
import { GET as yoga } from '../../routes/api/graphql/+server';
import { logger } from '#lib/logger';
import type { RequestEvent } from '@sveltejs/kit';
import { createRumbleMcp } from 'rumble-mcp';
import { assertCanUseMcpIn, principalOf, reachableConferences, type McpPrincipal } from './access';
import { recordMcpCall } from './audit';
import { manual } from './manual';
import { mcpPolicy } from './policy';
import { chaseTools } from './tools';

const INSTRUCTIONS = `MUNify CHASE runs the sessions of Model United Nations conferences: committees and their agenda items, speakers lists, roll calls and presence, votes, and the working papers, draft resolutions and amendments delegates write.

You act with the account of the person who connected you, as the team (admin or chair) of conferences whose admins switched AI access on, and you only read.

Start with whoami: it lists the conferences you can work in and the person's role there. Every other tool, except the manual, takes the conferenceId it is about.

Names and email addresses of people read "[redacted]"; delegations, committees and texts do not. You cannot filter, sort or search by redacted fields. Give the user the links the tools answer, so they open what you mean in CHASE.

How CHASE works, what a page or button does and where something is done is in the user manual: search it with search_manual and read a page or section with read_manual before answering such questions, and give the user the links.

For reading, prefer committee_overview, committee_debate, resolutions and resolution_text. graphql_query runs any read-only query; graphql_schema describes the types and marks what is redacted.`;

/**
 * The SvelteKit event of each MCP request, so a tool call's GraphQL context is that request's,
 * with the account and conference of the call (`locals.mcp`) and nothing of a session.
 */
const events = new WeakMap<Request, RequestEvent>();

/** Serves an MCP request of `event`. */
export function handleMcpRequest(event: RequestEvent) {
	events.set(event.request, event);
	return mcp.handle(event.request);
}

/**
 * The MCP server AI assistants use (`/mcp`, `docs/mcp.md`), built on the `rumble-mcp` package. Off
 * while `MCP_RESOURCE` is unset.
 */
export const mcp = createRumbleMcp<McpPrincipal, RequestEvent>({
	name: 'MUNify CHASE',
	version: PUBLIC_VERSION ?? 'dev',
	instructions: INSTRUCTIONS,
	yoga,
	graphqlContext: ({ request, principal, scopeId }) => {
		const event = events.get(request);
		if (!event) throw new Error('An MCP call without its request event');
		return {
			...event,
			locals: {
				mcp: {
					userId: principal.userId,
					email: principal.email,
					isAdmin: principal.isAdmin,
					// a tool about no conference reaches none
					conferenceId: scopeId ?? ''
				}
			}
		};
	},
	auth: {
		resource: MCP_RESOURCE,
		discoveryUrl: PUBLIC_OIDC_AUTHORITY,
		scopes: MCP_SCOPES?.split(' ').filter(Boolean),
		resourceName: 'MUNify CHASE',
		principalOf,
		onRefused: (reason) => logger.info('An MCP access token was refused', { reason })
	},
	whoami: async (principal) => ({
		userId: principal.userId,
		conferences: await reachableConferences(principal)
	}),
	scope: {
		argument: 'conferenceId',
		description: 'The conference the call is about (see whoami).',
		assertAllowed: assertCanUseMcpIn
	},
	policy: mcpPolicy,
	tools: [...chaseTools, ...manual],
	onCall: recordMcpCall,
	reportError: (message, error) => logger.error(message, error)
});
