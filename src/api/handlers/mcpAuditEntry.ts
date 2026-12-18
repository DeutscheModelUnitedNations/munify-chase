import { abilityBuilder, object, query } from '#api/rumble';
import { isAdminInConference } from '#api/services/authHelper';

// What AI assistants did in a conference (`#api/mcp/server`), for its admins.
abilityBuilder.mcpAuditEntry.allow('read').when((ctx) => ({
	where: isAdminInConference(ctx)
}));

object({ table: 'mcpAuditEntry' });
query({ table: 'mcpAuditEntry' });
