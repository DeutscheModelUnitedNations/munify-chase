import { db } from '#api/db/db';
import { isAdminEmail } from '#api/services/authHelper';
import { rolesOfClaim } from '#api/services/oidcRoles';
import { OIDC_ROLE_CLAIM } from '$app/env/private';
import { McpRefusal } from 'rumble-mcp';

/** Who connected an AI assistant: a CHASE account, and whether it is a global admin. */
export type McpPrincipal = {
	userId: string;
	email: string;
	isAdmin: boolean;
};

/**
 * The account a verified token names (its `sub`), once it signed in to CHASE; undefined refuses
 * the token. A global admin by role claim or by the admin whitelists, as in the app.
 */
export async function principalOf(payload: Record<string, unknown> & { sub: string }) {
	const user = await db.query.user.findFirst({
		where: { id: payload.sub },
		columns: { id: true, email: true }
	});
	if (!user) return undefined;
	const roles = OIDC_ROLE_CLAIM ? rolesOfClaim(payload[OIDC_ROLE_CLAIM]) : [];
	return {
		userId: user.id,
		email: user.email,
		isAdmin: roles.includes('admin') || isAdminEmail(user.email)
	} satisfies McpPrincipal;
}

/** A conference an assistant can work in, with the caller's part in it. */
type ReachableConference = {
	id: string;
	title: string;
	role: 'ADMIN' | 'TEAM' | 'GLOBAL_ADMIN';
};

/**
 * The conferences that switched AI access on (`mcpEnabled`) and whose team (ADMIN or TEAM, chairs
 * included) the caller is on; every such conference for a global admin.
 */
export async function reachableConferences(
	principal: McpPrincipal
): Promise<ReachableConference[]> {
	const conferences = await db.query.conference.findMany({
		where: { mcpEnabled: true },
		columns: { id: true, title: true },
		with: {
			users: {
				where: {
					userEmail: principal.email,
					conferenceUserType: { in: ['ADMIN', 'TEAM'] }
				},
				columns: { conferenceUserType: true }
			}
		},
		orderBy: { startDate: 'desc' }
	});
	return conferences.flatMap((conference): ReachableConference[] => {
		const membership = conference.users[0]?.conferenceUserType;
		const role =
			membership === 'ADMIN' || membership === 'TEAM'
				? membership
				: principal.isAdmin
					? 'GLOBAL_ADMIN'
					: undefined;
		return role ? [{ id: conference.id, title: conference.title, role }] : [];
	});
}

/** Refuses a conference the caller may not work in through MCP. */
export async function assertCanUseMcpIn({
	principal,
	scopeId
}: {
	principal: McpPrincipal;
	scopeId: string;
}) {
	const reachable = await reachableConferences(principal);
	if (reachable.some((conference) => conference.id === scopeId)) return;
	throw new McpRefusal(
		'This conference is not open to AI assistants for you: its admins have not switched AI access on, or you are not on its team. whoami lists the conferences you can work in.'
	);
}
