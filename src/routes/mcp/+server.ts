import { handleMcpRequest, mcp } from '#api/mcp/server';
import type { RequestHandler } from './$types';

// The MCP server for AI assistants (`docs/mcp.md`). It checks its own bearer tokens, so the OIDC
// handle passes it by (`hooks.server.ts`).
const handle: RequestHandler = (event) => handleMcpRequest(event);

export const GET = handle;
export const POST = handle;
export const DELETE = handle;
export const OPTIONS: RequestHandler = () => mcp.preflight();
