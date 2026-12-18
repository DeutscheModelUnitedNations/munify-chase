import { mcp } from '#api/mcp/server';
import type { RequestHandler } from './$types';

/** The MCP server's OAuth protected resource metadata (RFC 9728), naming the OIDC provider. */
export const GET: RequestHandler = ({ params }) =>
	mcp.protectedResourceMetadata(params.path || undefined);
