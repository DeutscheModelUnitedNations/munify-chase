# MCP server for AI assistants

CHASE serves an [MCP](https://modelcontextprotocol.io) server at `/mcp`, so AI assistants (Claude
and others) can read a conference with the account of whoever connects them. It is built on the
workspace package `rumble-mcp` (`packages/rumble-mcp`), a reusable core for rumble APIs that is
meant to move into its own repository or into rumble later. MUNify DELEGATOR has the same server
(its `src/api/mcp/`), which the package was extracted from.

## Setup

- `MCP_RESOURCE`: the endpoint's public URL (e.g. `https://chase.example.org/mcp`). Unset, the
  server answers 404. Register it as an API resource at the OIDC provider (Logto): assistants get
  an access token for it there and send it as a bearer token.
- `MCP_SCOPES`: scopes defined on that resource, advertised to clients. Optional.
- `/.well-known/oauth-protected-resource[/mcp]` (RFC 9728) names the provider;
  `/.well-known/oauth-authorization-server` repeats its metadata for older clients.
- The OIDC handle passes `/mcp` by (`hooks.server.ts`): it checks its own tokens.

## Who reaches what

- A token's `sub` must be a CHASE user (`principalOf`, `src/api/mcp/access.ts`). A global admin
  is one by role claim or admin whitelist.
- A conference is reachable when it switched AI access on (`conference.mcpEnabled`, the **AI
  access** tab in the configuration, admins only) and the caller is its `ADMIN` or `TEAM` (chairs
  are `TEAM`); a global admin reaches every such conference.
- Every tool but `whoami` and the manual names its `conferenceId`. The GraphQL context of a call
  carries `locals.mcp` (`src/api/mcp/identity.ts`): `context()` gives the account no session and
  no OIDC role, and `authHelper` confines every rule to that conference as its team
  (`mcpConference`). Rules about the person themselves (author, sponsor, own request, own
  comment) grant nothing (`ownRows`, `ownUserId`), since their rows may lie in other conferences.
- Every call about a conference is logged in `mcp_audit_entry` (`recordMcpCall`), shown to the
  conference's admins in the AI access tab.

## What it reads

The data policy (`src/api/mcp/policy.ts`) is simple on purpose: everything is visible except
people's names and email addresses (`User`, `Conferenceuser`, a speaker's `overwriteName`), notes
on presence and share codes, which read `[redacted]`. Filtering, sorting or searching by a
redacted field is refused. Some queries are hidden altogether (`hiddenQueries`: the caller's own
stats and claims, the scanner's identity keys, `aiCall`, the log).

## Tools

- From the package: `whoami`, `graphql_schema`, `graphql_query` (read-only, checked and
  redacted), `search_manual` and `read_manual` (the user manual in `docs/<locale>/`).
- CHASE's own (`src/api/mcp/tools.ts`): `committee_overview`, `committee_debate`,
  `resolutions`, `resolution_text` (the paper's text as RES-Markup, read from its Yjs document
  after the API confirmed the caller may read the paper).
- No mutation is offered. A mutation would become a tool by opting in with
  `extensions: mcpTool({...})` (see the package's README); keep `mcpEnabled` out of reach of
  assistants (`updateConference` refuses it under MCP).
