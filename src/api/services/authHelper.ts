import type { Context } from '#api/context';
import { ADMIN_DOMAIN_WHITELIST, ADMIN_EMAIL_WHITELIST } from '$app/env/private';
import { GraphQLError } from 'graphql';
import { sql } from 'drizzle-orm';

export function isAdminEmail(email: string) {
	const whitelistEmails = ADMIN_EMAIL_WHITELIST.split(',').filter(Boolean);
	const whitelistDomains = ADMIN_DOMAIN_WHITELIST.split(',').filter(Boolean);
	const domain = email.split('@')[1];

	return whitelistEmails.includes(email) || whitelistDomains.includes(domain);
}

/** A filter no row matches, for a rule that grants nothing. */
export const NO_ROWS = { RAW: sql`false` };

/**
 * A filter every row matches, for a global admin. Not `{}`: inside an `OR` (the paper's update
 * rule) an empty filter is dropped rather than counted as true, which left global admins matching
 * nothing.
 */
const ANY_ROW = { RAW: sql`true` };

/**
 * The signed-in person's user id. The linked DELEGATOR calls without a session, so a rule that
 * needs one grants it nothing (`undefined`) rather than failing the whole query, which would also
 * fail the link's own rules; anybody else without a session gets "Must be logged in" as before.
 */
function sessionUserId(ctx: Context) {
	const user = ctx.oidc?.user;
	if (user) return user.sub;
	if (ctx.linkRequest) return undefined;
	return ctx.mustBeLoggedIn().sub;
}

/**
 * For an AI assistant's call (`ctx.mcp`), the one conference it may reach, and only while that
 * conference has switched MCP on: as its team (ADMIN or TEAM, or `types`), or as a global admin.
 * Rules about the person themselves (author, sponsor, own request) grant it nothing
 * (`ownUserId`), so their memberships elsewhere stay out of reach. Undefined outside MCP.
 */
function mcpConference(ctx: Context, types: ('ADMIN' | 'TEAM')[] = ['ADMIN', 'TEAM']) {
	const mcp = ctx.mcp;
	if (!mcp) return undefined;
	const conference = { id: mcp.conferenceId, mcpEnabled: true };
	if (mcp.isAdmin) return conference;
	return {
		...conference,
		users: { user: { id: mcp.userId }, conferenceUserType: { in: types } }
	};
}

/**
 * The signed-in person's user id for rules about themselves (their papers, sponsorships, requests,
 * comments). An AI assistant (`ctx.mcp`) acts as the team of one conference only, never as the
 * person, whose own rows may lie in other conferences: undefined there.
 */
export function ownUserId(ctx: Context) {
	if (ctx.mcp) return undefined;
	return sessionUserId(ctx);
}

/**
 * A rule about the signed-in person's own rows, `rule(userId)`. Grants an AI assistant nothing
 * (`ownUserId`); still fails without a session, as `mustBeLoggedIn` does.
 */
export function ownRows<R>(ctx: Context, rule: (userId: string) => R) {
	const userId = ctx.mustBeLoggedIn().sub;
	return ctx.mcp ? NO_ROWS : rule(userId);
}

export function isGlobalAdmin(ctx: Context) {
	// an assistant gets no role; a global admin's reach is `mcpConference`
	if (ctx.mcp) return false;
	if (ctx.hasRole('admin')) return true;
	try {
		const user = ctx.mustBeLoggedIn();
		return !!(user.email && isAdminEmail(user.email));
	} catch {
		return false;
	}
}

export function isTeamInConference(ctx: Context) {
	const team = isTeam(ctx);
	return team === ANY_ROW ? ANY_ROW : { conference: team };
}

/** A conference the caller is on the team of (admin or team member). */
function isTeam(ctx: Context) {
	return conferenceOfCaller(ctx, {
		mcpTypes: ['ADMIN', 'TEAM'],
		userType: { in: ['ADMIN', 'TEAM'] }
	});
}

/**
 * A conference filter for the caller: confined under MCP (`mcpConference`, as `mcpTypes`), every
 * conference for a global admin, else those the caller belongs to (as `userType`, if given).
 */
function conferenceOfCaller(
	ctx: Context,
	{
		mcpTypes,
		userType
	}: { mcpTypes: ('ADMIN' | 'TEAM')[]; userType?: 'ADMIN' | { in: ('ADMIN' | 'TEAM')[] } }
) {
	const confined = mcpConference(ctx, mcpTypes);
	if (confined) return confined;
	if (isGlobalAdmin(ctx)) return ANY_ROW;

	const userId = sessionUserId(ctx);
	if (!userId) return NO_ROWS;

	return { users: { user: { id: userId }, conferenceUserType: userType } };
}

export function isParticipantInConference(ctx: Context) {
	return {
		conference: isParticipant(ctx)
	};
}

export function isAdminInConference(ctx: Context) {
	return {
		conference: isAdmin(ctx)
	};
}

export function isAdmin(ctx: Context) {
	return conferenceOfCaller(ctx, { mcpTypes: ['ADMIN'], userType: 'ADMIN' });
}

export function isParticipant(ctx: Context) {
	return conferenceOfCaller(ctx, { mcpTypes: ['ADMIN', 'TEAM'] });
}

export function committeeMemberForPaper(
	ctx: Context,
	paperId: string,
	committeePredicates: Record<string, unknown> = {}
) {
	const user = ctx.mustBeLoggedIn();
	if (!user.email) throw new GraphQLError('User email required');
	if (ctx.mcp) return NO_ROWS;
	return {
		userEmail: user.email,
		committeeMember: {
			committee: {
				resolutionPapers: { id: paperId },
				...committeePredicates
			}
		}
	} as const;
}

export function isAmendmentProposer(ctx: Context) {
	const user = ctx.mustBeLoggedIn();
	if (!user.email) throw new GraphQLError('User email required');
	if (ctx.mcp) return NO_ROWS;
	return {
		proposer: {
			users: { userEmail: user.email }
		}
	} as const;
}

export function isPaperEditor(ctx: Context, paperId: string) {
	const user = ctx.mustBeLoggedIn();
	if (ctx.mcp) return NO_ROWS;
	return {
		paperId,
		conferenceUser: { user: { id: user.sub } }
	} as const;
}

export function isPaperAuthor(ctx: Context) {
	const userId = ownUserId(ctx);
	if (!userId) return NO_ROWS;
	return {
		editors: {
			conferenceUser: { user: { id: userId } }
		}
	} as const;
}

/** The linked MUNify DELEGATOR calling, with a token granting the `delegator` role (`linkAuth`). */
function isLinkedDelegator(ctx: Context) {
	return ctx.hasRole('delegator');
}

/** Conferences that came from the linked DELEGATOR: the only ones it reads back. */
export const SYNCED_CONFERENCE = { managedByDelegator: true } as const;

/**
 * For `.when(linkedDelegator(...))`: what the linked DELEGATOR reads back
 * (`docs/plans/delegator-link.md`), only of synced conferences and only these columns. Grants
 * nothing to anybody else.
 */
export function linkedDelegator<R>(grant: R) {
	return (ctx: Context) => (isLinkedDelegator(ctx) ? grant : undefined);
}
