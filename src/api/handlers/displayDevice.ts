import { db, schema } from '#api/db/db';
import {
	abilityBuilder,
	enum_,
	object,
	query,
	schemaBuilder,
	pubsub as rumblePubsub
} from '#api/rumble';
import {
	isAdminInConference,
	isDisplayKiosk,
	isGlobalAdmin,
	isGlobalAdminPerson,
	isTeamInConference,
	ownDisplay,
	staffMembership
} from '#api/services/authHelper';
import { assertFindFirstExists, assertFirstEntryExists } from '@m1212e/rumble';
import { GraphQLError } from 'graphql';
import { and, eq, getTableColumns, isNull, or, sql } from 'drizzle-orm';
import type { PgUpdateSetSource } from 'drizzle-orm/pg-core';
import { assertMayClaim, assignmentChanges } from './helpers/displayDeviceRules';
import { isKnownTimezone } from '#lib/helpers/timezone';

const displayDeviceLocaleEnum = enum_({
	tsName: 'displayDeviceLocale'
});
const displayDeviceViewEnum = enum_({
	tsName: 'displayDeviceView'
});

// Every column but the secret's hash, which stays on the server (displaySecret.ts)
const {
	secretHash: _secretHash,
	retiredSecretHashes: _retiredSecretHashes,
	...visibleColumns
} = getTableColumns(schema.displayDevice);
const VISIBLE_COLUMNS = Object.fromEntries(
	Object.keys(visibleColumns).map((column) => [column, true])
) as Record<keyof typeof visibleColumns, true>;

abilityBuilder.displayDevice.allow('read').when((ctx) => {
	if (isGlobalAdmin(ctx)) {
		return { where: {}, columns: VISIBLE_COLUMNS };
	}
	// A kiosk session reads its own display, by id and secret, revoked or
	// not: a revoked device's own live query on itself is how /kiosk notices
	// `revoked` and shows the "you've been revoked" screen. Hiding revoked
	// rows made that by-id query throw (findFirst required), which surfaced
	// as an "offline" banner instead of the revoked message.
	if (isDisplayKiosk(ctx)) {
		const display = ownDisplay(ctx);
		return display ? { where: display, columns: VISIBLE_COLUMNS } : undefined;
	}
	// Conference admins and team members see devices assigned to one of
	// their conferences only. Unassigned devices are explicitly excluded
	// via `conferenceId: { isNotNull: true }` rather than relying on the
	// relational filter alone to fail closed on a null FK — claiming a
	// freshly-paired Pi is a global-admin action, and a not-yet-claimed
	// device must never be shown to (or claimable by) a conference
	// organizer who happens to be admin/team somewhere else.
	//
	// The one exception is whoever actually paired the device: they need to
	// see their own still-unassigned row to know pairing succeeded and to
	// exercise the matching self-claim carve-out on `update` below —
	// otherwise a freshly-paired Pi is invisible to the person who just
	// paired it until a global admin assigns it a conference.
	return {
		where: {
			OR: [
				{ conferenceId: { isNotNull: true }, ...isTeamInConference(ctx) },
				{ conferenceId: { isNull: true }, provisionedByUserId: ctx.mustBeLoggedIn().sub }
			]
		},
		columns: VISIBLE_COLUMNS
	};
});

abilityBuilder.displayDevice.allow('update').when((ctx) => {
	if (isGlobalAdmin(ctx)) {
		return { where: {} };
	}
	return {
		where: {
			OR: [
				// See note on `read` above — conference admins/team members can
				// only mutate devices already assigned to one of their
				// conferences, not unassigned ones. Same predicate as `read` so
				// nobody can ever see an entry they aren't also allowed to edit.
				{ conferenceId: { isNotNull: true }, ...isTeamInConference(ctx) },
				// Lets whoever provisioned a still-unassigned device claim it —
				// see assignDisplayDevice's resolver for the actual "which
				// conference" check, which this filter can't express (it only
				// sees the row's *current* state, not the proposed new value).
				{ conferenceId: { isNull: true }, provisionedByUserId: ctx.mustBeLoggedIn().sub }
			]
		}
	};
});

abilityBuilder.displayDevice.allow('delete').when((ctx) => {
	// Deletion is a stronger, irreversible action than editing settings, so
	// — unlike read/update — team members don't get it, only admins. Baking
	// `revoked: true` into the ability itself (rather than only checking it
	// in the resolver) means an attempt to delete a still-active device is
	// rejected at the same layer as every other permission check, for
	// anyone, including global admins.
	if (isGlobalAdmin(ctx)) {
		return { where: { revoked: true } };
	}
	return {
		where: { revoked: true, conferenceId: { isNotNull: true }, ...isAdminInConference(ctx) }
	};
});

const DisplayDeviceRef = object({
	table: 'displayDevice',
	adjust: (t) => ({
		/** Whether a display holds this row's secret; false until one registers, also after a reset */
		paired: t.boolean({
			resolve: async (parent) => {
				const row = await db.query.displayDevice.findFirst({
					where: { id: parent.id },
					columns: { secretHash: true }
				});
				return !!row?.secretHash;
			}
		}),
		// Masked like secretHash (VISIBLE_COLUMNS), so nullable: the column's JSON! would throw
		retiredSecretHashes: t.field({ type: 'JSON', nullable: true, resolve: () => null })
	})
});

const pubsub = rumblePubsub({ table: 'displayDevice' });

/* global PothosSchemaTypes -- Pothos's ambient type namespace */
/** A resolver's context, abilities included */
/**
 * Throws unless the settings fit: a timezone the runtime knows (a display formats its times with
 * it, and one its browser doesn't know throws), and a committee of the conference the display ends
 * up in.
 */
async function assertValidSettings(
	args: { timezone?: string | null; committeeId?: string | null; conferenceId?: string | null },
	currentConferenceId: string | null
) {
	if (args.timezone && !isKnownTimezone(args.timezone)) {
		throw new GraphQLError(`Unknown timezone: ${args.timezone}`);
	}
	if (!args.committeeId) return;
	const committee = await db.query.committee.findFirst({ where: { id: args.committeeId } });
	if (!committee) {
		throw new GraphQLError('Committee not found');
	}
	const conferenceId = args.conferenceId !== undefined ? args.conferenceId : currentConferenceId;
	if (committee.conferenceId !== conferenceId) {
		throw new GraphQLError('Committee does not belong to the assigned conference');
	}
}

type Ctx =
	typeof schemaBuilder extends PothosSchemaTypes.SchemaBuilder<infer T> ? T['Context'] : never;

/** The device as `ctx` may read it: the filter a field's `query` takes */
async function readable(ctx: Ctx, id: string) {
	return (await ctx.abilities.displayDevice.filter('read')).merge({ where: { id } }).query.single;
}

/** Changes the device where `ctx` may update it, and tells its live queries */
async function updateDevice(
	ctx: Ctx,
	id: string,
	set: PgUpdateSetSource<typeof schema.displayDevice>
) {
	await db
		.update(schema.displayDevice)
		.set(set)
		.where((await ctx.abilities.displayDevice.filter('update')).merge({ where: { id } }).sql.where);
	pubsub.updated(id);
}
query({
	table: 'displayDevice'
});

schemaBuilder.mutationFields((t) => ({
	/**
	 * Called by a Pi on first contact. Idempotent upsert by the Pi-generated
	 * id. Only a device-flow (kiosk) session may register — see
	 * isDisplayKiosk() and kioskWriteGuard.ts, which this mutation is
	 * allowlisted in. Creates the row unassigned; it stays inert (kiosk
	 * shows a pairing QR) until an organizer assigns it.
	 *
	 * The display proves itself with its secret (displaySecret.ts): the first
	 * registration stores the secret's hash, later ones must present the same
	 * secret, so a display can't be taken over with the id it shows on screen.
	 * Each registration (re)stamps `provisionedByUserId` with whoever is
	 * signed into the display now, the person its reads are checked against
	 * (readableConference) and who assignDisplayDevice lets do the initial
	 * conference claim below.
	 */
	registerDisplayDevice: t.drizzleField({
		type: DisplayDeviceRef,
		args: {
			id: t.arg.id({ required: true })
		},
		resolve: async (query, root, args, ctx) => {
			if (!isDisplayKiosk(ctx)) {
				throw new GraphQLError('Only display devices may register');
			}

			// The display proves itself with its secret, from the cookie /api/kiosk/session set
			const display = ownDisplay(ctx);
			if (!display || display.id !== args.id) {
				throw new GraphQLError('This display has no pairing secret, update its image');
			}

			const provisionedByUserId = ctx.mustBeLoggedIn().sub;
			// Staff set displays up, never delegates: a global admin or a conference's team
			const staff =
				isGlobalAdminPerson(ctx) ||
				!!(await db.query.conferenceUser.findFirst({
					where: staffMembership(provisionedByUserId),
					columns: { id: true }
				}));
			if (!staff) {
				throw new GraphQLError('Only team members and admins can set up a display');
			}

			const { secretHash } = display;
			await db
				.insert(schema.displayDevice)
				.values({ id: args.id, lastSeenAt: new Date(), provisionedByUserId, secretHash })
				.onConflictDoUpdate({
					target: schema.displayDevice.id,
					set: { lastSeenAt: new Date(), provisionedByUserId, secretHash },
					// The id is on screen as the pairing QR, so it proves nothing: only the display
					// holding the row's secret refreshes it, or any display while it has none (a new
					// row, or after "Reset pairing") unless "Reset pairing" retired its secret, the
					// replaced SD card's. Anyone else gets "not found" below.
					setWhere: or(
						eq(schema.displayDevice.secretHash, secretHash),
						and(
							isNull(schema.displayDevice.secretHash),
							sql`not (${schema.displayDevice.retiredSecretHashes} ? ${secretHash})`
						)
					)
				});

			pubsub.updated(args.id);
			// `updated` reaches only the queries the row is already in. The display's own live
			// query on /kiosk is empty while it waits for a reset pairing, and only `created`
			// refreshes an empty list, so the display shows up there without a restart.
			pubsub.created();

			return db.query.displayDevice
				.findFirst(query(await readable(ctx, args.id)))
				.then(assertFindFirstExists);
		}
	}),
	/**
	 * Organizer assigns (or re-assigns / unassigns) a device. Passing an
	 * explicit `null` clears the field; omitting it leaves it unchanged
	 * (`view` can't be cleared, it always has a value).
	 */
	assignDisplayDevice: t.drizzleField({
		type: DisplayDeviceRef,
		args: {
			id: t.arg.id({ required: true }),
			conferenceId: t.arg.id(),
			committeeId: t.arg.id(),
			name: t.arg.string(),
			locale: t.arg({ type: displayDeviceLocaleEnum }),
			timezone: t.arg.string(),
			/** What the display shows while no committee is assigned */
			view: t.arg({ type: displayDeviceViewEnum }),
			/** `{ tiles, chartTypes }` for the mission control view, `null` for the defaults */
			missionControlTiles: t.arg({ type: 'JSON' })
		},
		resolve: async (query, root, args, ctx) => {
			// Re-assigning or unassigning an *already-claimed* device stays a
			// global-admin action. The one exception: whoever most recently
			// provisioned a device (registerDisplayDevice) may perform its
			// *initial* claim — set conferenceId on a still-unassigned row —
			// for one of their own ADMIN/TEAM conferences. This is checked here
			// against the row's current state and the proposed new value
			// together, which the declarative `update` ability can't do (it
			// only ever sees the row as it exists right now, never the args) —
			// that ability just makes sure the write below can even touch this
			// row, this is "and only into a conference you're allowed to add
			// devices to".
			const device = await db.query.displayDevice.findFirst({ where: { id: args.id } });
			if (!device) throw new GraphQLError('Display device not found');

			if (args.conferenceId !== undefined && !isGlobalAdmin(ctx)) {
				const userId = ctx.mustBeLoggedIn().sub;
				const conferenceId = assertMayClaim({ device, userId, conferenceId: args.conferenceId });
				const membership = await db.query.conferenceUser.findFirst({
					where: {
						conferenceId,
						conferenceUserType: { in: ['ADMIN', 'TEAM'] },
						user: { id: userId }
					}
				});
				if (!membership) {
					throw new GraphQLError('You are not an admin or team member of that conference');
				}
			}

			await assertValidSettings(args, device.conferenceId);

			// Only while the device still sits in the conference checked above: a concurrent
			// reassignment must not leave it with a committee of its old conference.
			const updated = await db
				.update(schema.displayDevice)
				.set(assignmentChanges(args, device.conferenceId))
				.where(
					(await ctx.abilities.displayDevice.filter('update')).merge({
						where: { id: args.id, conferenceId: device.conferenceId ?? { isNull: true } }
					}).sql.where
				)
				.returning({ id: schema.displayDevice.id });
			if (updated.length === 0) {
				throw new GraphQLError('This display was changed meanwhile, or you may not change it');
			}

			pubsub.updated(args.id);
			// New to the lists of the conference's team, which `updated` doesn't reach (see above)
			pubsub.created();

			return db.query.displayDevice
				.findFirst(query(await readable(ctx, args.id)))
				.then(assertFindFirstExists);
		}
	}),
	/** Organizer revokes (or restores) a device. Revoked devices fall back to the pairing screen. */
	setDisplayDeviceRevoked: t.drizzleField({
		type: DisplayDeviceRef,
		args: {
			id: t.arg.id({ required: true }),
			revoked: t.arg.boolean({ required: true })
		},
		resolve: async (query, root, args, ctx) => {
			await updateDevice(ctx, args.id, { revoked: args.revoked });

			return db.query.displayDevice
				.findFirst(query(await readable(ctx, args.id)))
				.then(assertFindFirstExists);
		}
	}),
	/**
	 * Forget which display holds this row, for a Pi whose SD card was
	 * re-flashed or replaced: it keeps its id (from the Pi's hardware) but
	 * has a new secret. The old secret reads nothing from now on, and the
	 * next display to register with this id pairs and keeps the row's name,
	 * conference and settings.
	 */
	resetDisplayDevicePairing: t.drizzleField({
		type: DisplayDeviceRef,
		args: {
			id: t.arg.id({ required: true })
		},
		resolve: async (query, root, args, ctx) => {
			// Retires the secret held so far: the replaced SD card can't take the row back
			const { secretHash, retiredSecretHashes: retired } = schema.displayDevice;
			await updateDevice(ctx, args.id, {
				secretHash: null,
				retiredSecretHashes: sql`case when ${secretHash} is null then ${retired}
					else ${retired} || to_jsonb(${secretHash}) end`
			});

			return db.query.displayDevice
				.findFirst(query(await readable(ctx, args.id)))
				.then(assertFindFirstExists);
		}
	}),
	/**
	 * Permanently remove a device row. Only ever reachable for already-revoked
	 * devices — enforced by the `delete` ability's `revoked: true` clause, not
	 * just the UI hiding the button — so `.returning()` coming back empty
	 * unambiguously means "not revoked (or not permitted)", not a fluke.
	 */
	deleteDisplayDevice: t.field({
		type: 'Boolean',
		args: {
			id: t.arg.id({ required: true })
		},
		resolve: async (root, args, ctx) => {
			const deleted = await db
				.delete(schema.displayDevice)
				.where(
					(await ctx.abilities.displayDevice.filter('delete')).merge({ where: { id: args.id } }).sql
						.where
				)
				.returning({ id: schema.displayDevice.id });

			assertFirstEntryExists(deleted);

			pubsub.removed();

			return true;
		}
	})
}));
