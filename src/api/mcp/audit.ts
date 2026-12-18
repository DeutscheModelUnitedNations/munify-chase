import { db, schema } from '#api/db/db';
import type { McpCallRecord } from 'rumble-mcp';
import type { McpPrincipal } from './access';

/** Writes one tool call into its conference's log (`mcp_audit_entry`). */
export async function recordMcpCall(record: McpCallRecord<McpPrincipal>) {
	await db.insert(schema.mcpAuditEntry).values({
		conferenceId: record.scopeId,
		userId: record.principal.userId,
		clientId: record.clientId,
		tool: record.tool,
		arguments: record.arguments,
		outcome: record.outcome,
		message: record.message,
		durationMs: record.durationMs
	});
}
