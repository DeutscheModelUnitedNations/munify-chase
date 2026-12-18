# rumble-mcp

An [MCP](https://modelcontextprotocol.io) server for AI assistants over a
[rumble](https://github.com/m1212e/rumble) GraphQL API. The assistant acts with the account of
whoever connects it, with exactly that person's abilities, and sees only what the app's data policy
lets through.

Extracted from MUNify DELEGATOR's `/mcp`; lives in MUNify CHASE until it moves to a repository of
its own (or into rumble). It has no app code in it: everything about the app comes in as options.

## What it gives

- **Sign-in**: OAuth 2.1 with the app's own OIDC provider. The endpoint is a protected resource
  (RFC 9728); clients find the provider in its metadata, the person signs in as themselves, every
  request carries a bearer token for the resource, checked against the provider's keys.
- **Core tools**: `whoami`, `graphql_schema` (the API, redacted fields marked), `graphql_query`
  (one read-only query, checked and redacted).
- **Mutation tools**: every mutation whose field carries `extensions: mcpTool({ … })` becomes a
  tool. Arguments that could carry personal data are left out; free text only where declared
  (`textArguments`); changes that reach people outside the team (`outward`) answer with a preview
  until called again with `confirm: true`.
- **App tools**: `toolsFor<Principal>().defineTool({ name, description, input, run })`, with
  `query` (checked and redacted) and `queryUnredacted` (for aggregating first) in their context.
- **Manual tools** (`rumble-mcp/manual`): `search_manual` and `read_manual` over the app's
  Markdown manual (sections at `##`/`###`, BM25 search, links pointing into the app).
- **Scope** (optional): a conference, a tenant. Every tool but `whoami` and unscoped ones names
  it; the app refuses scopes the caller may not work in (`assertAllowed`), builds the GraphQL
  context for the scope (`graphqlContext`), and gets every call for the scope's log (`onCall`).

## Data policy

`policy` decides, per leaf field, `visible`, `aggregate` (counts of 1–4 read `<5`) or `redacted`
(`[redacted]`, `null` stays `null`). Filtering, sorting or searching by a field that is not visible
is refused before anything runs, and free-form query arguments pass only where
`freeArgumentAllowed` says so. `classificationTable({ types, fallback })` builds `classify` from a
table: `fallback: 'redacted'` fails closed (DELEGATOR), `fallback: 'visible'` redacts only what is
listed (CHASE). Without a policy everything is visible: only for APIs holding nothing about people.

## Use

```ts
import { createRumbleMcp, toolsFor, McpRefusal, dataPolicy, classificationTable } from 'rumble-mcp';
import { manualTools } from 'rumble-mcp/manual';

export const mcp = createRumbleMcp<Principal, InitialContext>({
	name: 'my-app',
	version: '1.0.0',
	instructions: 'What the app is and how to work with it.',
	yoga, // rumble's createYoga(...)
	graphqlContext: ({ request, principal, scopeId }) => ({
		request,
		locals: { mcp: { ...principal, scopeId } }
	}),
	auth: {
		discoveryUrl: PUBLIC_OIDC_AUTHORITY,
		resource: MCP_RESOURCE, // e.g. https://app.example.org/mcp; undefined switches the server off
		resourceName: 'My App',
		principalOf: (payload) => ({ userId: payload.sub })
	},
	whoami: async (principal) => ({ conferences: await reachable(principal) }),
	scope: {
		argument: 'conferenceId',
		description: 'The conference (see whoami).',
		assertAllowed: async ({ principal, scopeId }) => {
			if (!(await mayUse(principal, scopeId))) throw new McpRefusal('Not available.');
		}
	},
	policy: dataPolicy({ classify: classificationTable({ types, fallback: 'redacted' }).classify }),
	tools: [
		...myTools,
		...manualTools({ appName: 'My App', locales: ['en'], defaultLocale: 'en', indexOf })
	],
	onCall: (record) => db.insert(mcpLog).values(record),
	reportError: (message, error) => logger.error(message, error)
});

// Routes: POST/GET/DELETE /mcp → mcp.handle(request), OPTIONS → mcp.preflight(),
// /.well-known/oauth-protected-resource/[...path] → mcp.protectedResourceMetadata(path),
// /.well-known/oauth-authorization-server → mcp.authorizationServerMetadata().
// The app's session handling must let mcp.path through: it carries bearer tokens of its own.
```

The app's GraphQL context has to give the principal exactly their rights, confined to the scope
(rules see the scope and grant nothing beyond it). That part stays in the app: the package cannot
know its abilities.

## Tests

`bun run test` in the app picks up `packages/*/src/**/*.test.ts`. `src/testing/fixture.ts` is a
small rumble-shaped API the tests run against.
