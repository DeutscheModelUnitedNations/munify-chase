import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub, type Guarded } from '#api/rumble';
import {
	isAdminInConference,
	isDisplayKiosk,
	isGlobalAdmin,
	isGlobalAdminPerson,
	isTeamInConference,
	ownDisplay,
	staffMembership
} from '#api/services/authHelper';
import { assertFirstEntryExists } from '#api/services/rows';
import { RumbleError } from '@m1212e/rumble/error';
import { and, eq, getTableColumns, isNull, or, sql } from 'drizzle-orm';
import type { PgUpdateSetSource } from 'drizzle-orm/pg-core';
import { assertMayClaim, assignmentChanges } from './helpers/displayDeviceRules';
import { isKnownTimezone } from '#lib/helpers/timezone';

const displayDeviceLocaleEnum = enumOf(schema.displayDeviceLocale);
const displayDeviceViewEnum = enumOf(schema.displayDeviceView);

// Every column but the secret's hash, which stays on the server (displaySecret.ts)
const {
	secretHash: _secretHash,
	retiredSecretHashes: _retiredSecretHashes,
	...visibleColumns
} = getTableColumns(schema.displayDevice);
const VISIBLE_COLUMNS = Object.fromEntries(
	Object.keys(visibleColumns).map((column) => [column, true])
) as Record<keyof typeof visibleColumns, true>;

r.abilities.displayDevice
	.allow('read')
	.when(({ context: ctx }) => (isGlobalAdmin(ctx) ? { columns: VISIBLE_COLUMNS } : undefined));

r.abilities.displayDevice.allow('read').when(({ context: ctx }) => {
	// A kiosk session reads its own display, by id and secret, revoked or
	// not: a revoked device's own live query on itself is how /kiosk notices
	// `revoked` and shows the "you've been revoked" screen. Hiding revoked
	// rows made that by-id query throw (findFirst required), which surfaced
	// as an "offline" banner instead of the revoked message.
	const display = ownDisplay(ctx);
	return display ? { where: display, columns: VISIBLE_COLUMNS } : undefined;
});

r.abilities.displayDevice.allow('read').when(({ context: ctx }) => {
	if (isDisplayKiosk(ctx)) return undefined;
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

r.abilities.displayDevice.allow('update').when(({ context: ctx }) => {
	if (isGlobalAdmin(ctx)) {
		return 'allow';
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

r.abilities.displayDevice.allow('delete').when(({ context: ctx }) => {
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

const DisplayDeviceRef = r.implementObject({
	table: 'displayDevice',
	fields: (t) => ({
		/** Whether a display holds this row's secret; false until one registers, also after a reset */
		paired: t.field({
			type: 'Boolean',
			resolve: async ({ parent }) => {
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
		throw new RumbleError(`Unknown timezone: ${args.timezone}`);
	}
	if (!args.committeeId) return;
	const committee = await db.query.committee.findFirst({ where: { id: args.committeeId } });
	if (!committee) {
		throw new RumbleError('Committee not found');
	}
	const conferenceId = args.conferenceId !== undefined ? args.conferenceId : currentConferenceId;
	if (committee.conferenceId !== conferenceId) {
		throw new RumbleError('Committee does not belong to the assigned conference');
	}
}

/** Changes the device where the caller may update it, and tells its live queries */
async function updateDevice(
	guarded: Guarded,
	id: string,
	set: PgUpdateSetSource<typeof schema.displayDevice>
) {
	const mayUpdate = await guarded.displayDevice.sql('update');
	await db
		.update(schema.displayDevice)
		.set(set)
		.where(and(eq(schema.displayDevice.id, id), mayUpdate()));
	pubsub.updated(id);
}

r.implementQuery({ table: 'displayDevice' });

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
r.mutationField('registerDisplayDevice', {
	type: DisplayDeviceRef,
	args: {
		id: 'ID'
	},
	resolve: async ({ args, context: ctx }) => {
		if (!isDisplayKiosk(ctx)) {
			throw new RumbleError('Only display devices may register');
		}

		// The display proves itself with its secret, from the cookie /api/kiosk/session set
		const display = ownDisplay(ctx);
		if (!display || display.id !== args.id) {
			throw new RumbleError('This display has no pairing secret, update its image');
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
			throw new RumbleError('Only team members and admins can set up a display');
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

		return args.id;
	}
});

/**
 * Organizer assigns (or re-assigns / unassigns) a device. Passing an
 * explicit `null` clears the field; omitting it leaves it unchanged
 * (`view` can't be cleared, it always has a value).
 */
r.mutationField('assignDisplayDevice', {
	type: DisplayDeviceRef,
	args: {
		id: 'ID',
		conferenceId: { type: 'ID', nullable: true },
		committeeId: { type: 'ID', nullable: true },
		name: { type: 'String', nullable: true },
		locale: { type: displayDeviceLocaleEnum, nullable: true },
		timezone: { type: 'String', nullable: true },
		/** What the display shows while no committee is assigned */
		view: { type: displayDeviceViewEnum, nullable: true },
		/** `{ tiles, chartTypes }` for the mission control view, `null` for the defaults */
		missionControlTiles: { type: 'JSON', nullable: true }
	},
	resolve: async ({ args, context: ctx, guarded }) => {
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
		if (!device) throw new RumbleError('Display device not found');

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
				throw new RumbleError('You are not an admin or team member of that conference');
			}
		}

		await assertValidSettings(args, device.conferenceId);

		// Only while the device still sits in the conference checked above: a concurrent
		// reassignment must not leave it with a committee of its old conference.
		const { id, conferenceId } = schema.displayDevice;
		const mayUpdate = await guarded.displayDevice.sql('update');
		const updated = await db
			.update(schema.displayDevice)
			.set(assignmentChanges(args, device.conferenceId))
			.where(
				and(
					eq(id, args.id),
					device.conferenceId === null
						? isNull(conferenceId)
						: eq(conferenceId, device.conferenceId),
					mayUpdate()
				)
			)
			.returning({ id: schema.displayDevice.id });
		if (updated.length === 0) {
			throw new RumbleError('This display was changed meanwhile, or you may not change it');
		}

		pubsub.updated(args.id);
		// New to the lists of the conference's team, which `updated` doesn't reach (see above)
		pubsub.created();

		return args.id;
	}
});

/** Organizer revokes (or restores) a device. Revoked devices fall back to the pairing screen. */
r.mutationField('setDisplayDeviceRevoked', {
	type: DisplayDeviceRef,
	args: {
		id: 'ID',
		revoked: 'Boolean'
	},
	resolve: async ({ args, guarded }) => {
		await updateDevice(guarded, args.id, { revoked: args.revoked });

		return args.id;
	}
});

/**
 * Forget which display holds this row, for a Pi whose SD card was
 * re-flashed or replaced: it keeps its id (from the Pi's hardware) but
 * has a new secret. The old secret reads nothing from now on, and the
 * next display to register with this id pairs and keeps the row's name,
 * conference and settings.
 */
r.mutationField('resetDisplayDevicePairing', {
	type: DisplayDeviceRef,
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		// Retires the secret held so far: the replaced SD card can't take the row back
		const { secretHash, retiredSecretHashes: retired } = schema.displayDevice;
		await updateDevice(guarded, args.id, {
			secretHash: null,
			retiredSecretHashes: sql`case when ${secretHash} is null then ${retired}
				else ${retired} || to_jsonb(${secretHash}) end`
		});

		return args.id;
	}
});

/**
 * Permanently remove a device row. Only ever reachable for already-revoked
 * devices — enforced by the `delete` ability's `revoked: true` clause, not
 * just the UI hiding the button — so `.returning()` coming back empty
 * unambiguously means "not revoked (or not permitted)", not a fluke.
 */
r.mutationField('deleteDisplayDevice', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const deleted = await guarded.displayDevice.delete({ where: { id: args.id } });

		assertFirstEntryExists(deleted);

		pubsub.removed();

		return true;
	}
});
