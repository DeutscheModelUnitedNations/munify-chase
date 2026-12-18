/** Whether a path is the MCP endpoint, which the OIDC handle passes by (`hooks.server.ts`). */
export function isMcpEndpoint(pathname: string) {
	return pathname === '/mcp' || pathname === '/mcp/';
}
