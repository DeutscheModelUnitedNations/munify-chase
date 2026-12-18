/**
 * Who an AI assistant acts for over the MCP server: the account that connected it and the
 * conference the tool call is about. `isAdmin` stands for the global admin role, which reaches no
 * further than that conference there.
 */
export type McpIdentity = {
	userId: string;
	email: string;
	isAdmin: boolean;
	conferenceId: string;
};
