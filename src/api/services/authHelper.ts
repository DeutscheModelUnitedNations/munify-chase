import type { Context } from '#api/context';
import { ADMIN_DOMAIN_WHITELIST, ADMIN_EMAIL_WHITELIST } from '$app/env/private';
import { RumbleError } from '@m1212e/rumble/error';

function isAdminEmail(email: string) {
	const whitelistEmails = ADMIN_EMAIL_WHITELIST.split(',').filter(Boolean);
	const whitelistDomains = ADMIN_DOMAIN_WHITELIST.split(',').filter(Boolean);
	const domain = email.split('@')[1];

	return whitelistEmails.includes(email) || whitelistDomains.includes(domain);
}

/** A filter no row matches, for a rule that grants nothing. */
const NO_ROWS = { id: { isNull: true as const } };

/**
 * A filter every row matches, for a global admin. Not `{}`: inside an `OR` (the paper's update
 * rule) an empty filter is dropped rather than counted as true, which left global admins matching
 * nothing.
 */
const ANY_ROW = { id: { isNotNull: true as const } };

/**
 * The signed-in person's user id. The linked DELEGATOR calls without a session, so a rule that
 * needs one grants it nothing (`undefined`) rather than failing the whole query, which would also
 * fail the link's own rules; anybody else without a session gets "Must be logged in" as before.
 */
export function sessionUserId(ctx: Context) {
	const user = ctx.oidc?.user;
	if (user) return user.sub;
	if (ctx.linkRequest) return undefined;
	return ctx.mustBeLoggedIn().sub;
}

/**
 * A display reads only what its screens show (`readableConference`), whoever signed it in, so
 * every grant that comes from the person, their role or their memberships grants it nothing:
 * a stolen Pi paired by a global admin must not read every conference, nor the people in them.
 * New read rules built on these helpers stay closed to displays without anyone thinking of it.
 */
export function isGlobalAdmin(ctx: Context) {
	return !isDisplayKiosk(ctx) && isGlobalAdminPerson(ctx);
}

/**
 * Whether the signed-in person is a global admin, also on a display, where they get none of an
 * admin's rights (`isGlobalAdmin`). Only for checking who set a display up.
 */
export function isGlobalAdminPerson(ctx: Context) {
	if (ctx.hasRole('admin')) return true;
	try {
		const user = ctx.mustBeLoggedIn();
		return !!(user.email && isAdminEmail(user.email));
	} catch {
		return false;
	}
}

/**
 * True for any request that authenticated through the Pi display kiosk's
 * device flow (see kioskOIDC.ts) — any staff member can sign a kiosk in with
 * their own credentials, there's no separate shared "display" account or
 * role to grant. What matters is *how* the request authenticated, not *who*
 * it is.
 *
 * This is used two ways, deliberately kept separate:
 *  - Here, in per-table `read` ability rules, to grant the same
 *    device-scoped read access a kiosk has always had (unchanged in shape —
 *    only the underlying signal moved from a shared account's role to the
 *    session type).
 *  - As the read-only enforcement boundary itself: `kioskWriteGuard.ts`
 *    rejects every GraphQL *mutation* for a device-flow session except a
 *    short explicit allowlist, in front of every mutation's resolver
 *    (`rumble.ts`), before it or any ability rule runs. That's deliberately a single, structural choke
 *    point rather than something threaded through every write-side ability
 *    helper (isGlobalAdmin, isTeamInConference, isAdminInConference, isAdmin,
 *    …) — a mutation resolver that writes straight through `db`/`tx` without
 *    consulting those helpers at all (this codebase has had at least one:
 *    see the setVoteForMember fix) would otherwise stay silently exploitable
 *    from a stolen kiosk's session even after every helper was patched.
 */
export function isDisplayKiosk(ctx: Context) {
	return ctx.isKioskSession === true;
}

export function isTeamInConference(ctx: Context) {
	if (isDisplayKiosk(ctx)) return NO_ROWS;
	if (isGlobalAdmin(ctx)) {
		return ANY_ROW;
	}

	const userId = sessionUserId(ctx);
	if (!userId) return NO_ROWS;

	return {
		conference: {
			OR: [
				{
					users: {
						user: {
							id: userId
						},
						conferenceUserType: 'ADMIN' as const
					}
				},
				{
					users: {
						user: {
							id: userId
						},
						conferenceUserType: 'TEAM' as const
					}
				}
			]
		}
	};
}

interface PairedDisplays {
	displayDevices: {
		id: string;
		secretHash: string;
		revoked: boolean;
		provisionedByUserId: string;
	};
}

/** Spelled out, as the inferred type would hold undefined keys, which rumble refuses in a filter. */
type ConferenceFilter =
	| ReturnType<typeof isParticipant>
	| PairedDisplays
	| (PairedDisplays & { users: ReturnType<typeof staffMembership> });

/**
 * Who may read a conference: its participants, or a kiosk session (read-only, see
 * `isDisplayKiosk`). A kiosk reads only the conference of its own display (`ownDisplay`), paired
 * by the signed-in person, so neither a stolen Pi nor a device-flow token reads anything else.
 */
export function readableConference(ctx: Context): ConferenceFilter {
	if (!isDisplayKiosk(ctx)) return isParticipant(ctx);
	const userId = sessionUserId(ctx);
	const display = ownDisplay(ctx);
	if (!userId || !display) return NO_ROWS;
	// This one display, while it holds its secret and isn't revoked: revoking a display or resetting
	// its pairing cuts it off at once, also on live queries, as the filter runs on every query
	const paired: PairedDisplays = {
		displayDevices: { ...display, revoked: false, provisionedByUserId: userId }
	};
	// Displays are set up by staff, never by delegates: a global admin, or the conference's team.
	// Checked on every read, so a person who is no longer on the team takes their displays along
	return isGlobalAdminPerson(ctx) ? paired : { ...paired, users: staffMembership(userId) };
}

/**
 * The display row a kiosk session is, by its id and the hash of the secret it presented, or none
 * without its cookie. Matches no row once the secret differs or the pairing was reset.
 */
export function ownDisplay(ctx: Context) {
	const display = ctx.kioskDisplay;
	if (!isDisplayKiosk(ctx) || !display) return undefined;
	return { id: display.id, secretHash: display.secretHash };
}

/** A conference user row of `userId` on a conference's team (ADMIN or TEAM) */
export function staffMembership(userId: string) {
	return {
		user: { id: userId },
		conferenceUserType: { in: ['ADMIN' as const, 'TEAM' as const] }
	};
}

/** `readableConference` for a row that belongs to a conference. */
export function readableInConference(ctx: Context) {
	return { conference: readableConference(ctx) };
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
	return withMembership(ctx, (userId) => ({
		user: { id: userId },
		conferenceUserType: 'ADMIN' as const
	}));
}

function isParticipant(ctx: Context) {
	return withMembership(ctx, (userId) => ({ user: { id: userId } }));
}

/**
 * Conferences where the session's person has the membership `membership` describes: every one
 * for a global admin, none for a display (its person's memberships grant it nothing) or without
 * a session.
 */
function withMembership<M>(ctx: Context, membership: (userId: string) => M) {
	if (isDisplayKiosk(ctx)) return NO_ROWS;
	if (isGlobalAdmin(ctx)) return ANY_ROW;

	const userId = sessionUserId(ctx);
	if (!userId) return NO_ROWS;

	return { users: membership(userId) };
}

export function committeeMemberForPaper(
	ctx: Context,
	paperId: string,
	committeePredicates: Record<string, unknown> = {}
) {
	const user = ctx.mustBeLoggedIn();
	if (!user.email) throw new RumbleError('User email required');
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
	if (!user.email) throw new RumbleError('User email required');
	return {
		proposer: {
			users: { userEmail: user.email }
		}
	} as const;
}

export function isPaperEditor(ctx: Context, paperId: string) {
	const user = ctx.mustBeLoggedIn();
	return {
		paperId,
		conferenceUser: { user: { id: user.sub } }
	} as const;
}

export function isPaperAuthor(ctx: Context) {
	if (isDisplayKiosk(ctx)) return NO_ROWS;
	const userId = sessionUserId(ctx);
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
	return ({ context }: { context: Context }) => (isLinkedDelegator(context) ? grant : undefined);
}
