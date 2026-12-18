import { mcp } from '#api/mcp/server';
import type { RequestHandler } from './$types';

/** The OIDC provider's metadata, for MCP clients that look for it on this origin. */
export const GET: RequestHandler = () => mcp.authorizationServerMetadata();
