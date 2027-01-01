import { NOT_MANAGED_BY_DELEGATOR } from './link/managedRows';
import { db, schema } from '#api/db/db';
import { and, eq, lt, sql } from 'drizzle-orm';
import { RumbleError } from '@m1212e/rumble/error';
import { identifyNsa, type IdentityKeys, type NsaScanFailure } from '#lib/helpers/nsaScan';
import { signCode, signedCodeKeys } from './signingKeys';

/** The largest card number a card carries; a reprint past it is refused. */
const MAX_CARD_NUMBER = 0xffff;

/** When a card for a conference ending on `endDate` stops counting: the end of the day after (Unix seconds). */
function cardExpiry(endDate: Date) {
	const end = new Date(endDate);
	end.setUTCHours(0, 0, 0, 0);
	return Math.floor(end.getTime() / 1000) + 2 * 24 * 60 * 60;
}

/**
 * NSA attendance by signed codes (`docs/plans/delegator-link.md`): DELEGATOR's digital nametags,
 * the NSA cards DELEGATOR prints for its conferences, and the cards this instance prints for its own.
 */

/**
 * The keys codes are checked against. DELEGATOR's stays after unlinking, so the cards it printed
 * keep scanning at the conference they were printed for.
 */
export async function identityKeys(): Promise<IdentityKeys> {
	const link = await db.query.instanceLink.findFirst({ columns: { remoteSigningKeys: true } });
	const delegator = new Map(
		(link?.remoteSigningKeys ?? []).map(({ kid, publicKey }) => [kid, publicKey])
	);
	return { delegator, own: await signedCodeKeys() };
}

const SCAN_FAILURES: Record<NsaScanFailure, string> = {
	unsigned: 'This is no MUNify nametag or NSA card',
	wrongKind: 'This code is no nametag or NSA card',
	forged: 'This code was not issued for this conference',
	expired: 'This code has expired',
	otherConference: 'This card is for another conference',
	outdatedCard: 'This card was replaced by a newer one',
	notNsa: 'No non-state actor of this conference has this code',
	noKey: 'Codes cannot be checked yet: the linked DELEGATOR has not shared its key'
};

/** Only the given ids, when there are any. */
function onlyIds(ids: readonly string[] | null | undefined) {
	return ids ? { id: { in: [...ids] } } : {};
}

/** The NSA a verified code names among `nsas`. */
async function scannedNsa<T extends { id: string; userId: string | null; cardNumber: number }>({
	code,
	conferenceId,
	nsas
}: {
	code: string;
	conferenceId: string;
	nsas: readonly T[];
}) {
	const scan = await identifyNsa({ code, keys: await identityKeys(), conferenceId, nsas });
	if (!scan.found) throw new RumbleError(SCAN_FAILURES[scan.reason]);
	return scan.nsa;
}

/**
 * The NSA a scan or a pick from the name search names, in the conference of the committee. A
 * scanned code is verified here again, whatever the scanner made of it.
 */
export async function resolveNsaTarget({
	conferenceId,
	code,
	conferenceUserId
}: {
	conferenceId: string;
	code?: string | null;
	conferenceUserId?: string | null;
}) {
	const rows = await db.query.conferenceUser.findMany({
		where: {
			conferenceId,
			conferenceUserType: 'NON_STATE_ACTOR',
			...onlyIds(conferenceUserId ? [conferenceUserId] : null)
		},
		columns: { id: true, cardNumber: true },
		with: { user: { columns: { id: true } } }
	});
	const nsas = rows.map((row) => ({
		id: row.id,
		userId: row.user?.id ?? null,
		cardNumber: row.cardNumber
	}));
	if (code) return scannedNsa({ code, conferenceId, nsas });
	return pickedNsa({ nsas, conferenceUserId });
}

/** The NSA picked by name: the one row asked for by its id. */
function pickedNsa<T>({
	nsas,
	conferenceUserId
}: {
	nsas: readonly T[];
	conferenceUserId?: string | null;
}) {
	const [nsa] = conferenceUserId ? nsas : [];
	if (!nsa) throw new RumbleError('NSA user not found for this conference');
	return nsa;
}

/**
 * The cards of a conference's NSAs, signed by this instance, or those of the given people. Without
 * the people synced from DELEGATOR, which prints their cards.
 */
export async function ownNsaCards({
	conferenceId,
	conferenceUserIds
}: {
	conferenceId: string;
	conferenceUserIds?: readonly string[] | null;
}) {
	const users = await db.query.conferenceUser.findMany({
		where: {
			conferenceId,
			conferenceUserType: 'NON_STATE_ACTOR',
			...NOT_MANAGED_BY_DELEGATOR,
			...onlyIds(conferenceUserIds)
		},
		columns: { id: true, name: true, userEmail: true, cardNumber: true },
		with: {
			conferenceMember: { with: { representation: { columns: { name: true, icon: true } } } }
		}
	});
	if (users.length === 0) return [];
	const expiresAt = cardExpiry(await conferenceEnd(conferenceId));
	return Promise.all(
		users.map(async (user) => {
			const code = await signCode({
				kind: 'nsaCard',
				userId: user.id,
				conferenceId,
				issuedAt: Math.floor(Date.now() / 1000),
				expiresAt,
				cardNumber: user.cardNumber
			});
			if (!code)
				throw new RumbleError('SIGNED_CODE_SECRET is not set, so this instance cannot sign cards');
			const nsa = { name: null, icon: null, ...user.conferenceMember?.representation };
			return {
				conferenceUserId: user.id,
				name: user.name ?? user.userEmail,
				nsaName: nsa.name,
				nsaIcon: nsa.icon,
				cardNumber: user.cardNumber,
				code
			};
		})
	);
}

/** The end date of a conference, which its NSA cards count until. */
async function conferenceEnd(conferenceId: string) {
	const conference = await db.query.conference.findFirst({
		where: { id: conferenceId },
		columns: { endDate: true }
	});
	if (!conference) throw new RumbleError('Conference not found');
	if (!conference.endDate) {
		throw new RumbleError("Set the conference's end date first: the cards count until then");
	}
	return conference.endDate;
}

/** A new card for a lost one: raises the number, so the earlier cards stop scanning. */
export async function reprintOwnNsaCard({
	conferenceId,
	conferenceUserId
}: {
	conferenceId: string;
	conferenceUserId: string;
}) {
	const [current] = await ownNsaCards({ conferenceId, conferenceUserIds: [conferenceUserId] });
	if (!current) throw new RumbleError('NSA user not found for this conference');
	const raised = await db
		.update(schema.conferenceUser)
		.set({ cardNumber: sql`${schema.conferenceUser.cardNumber} + 1` })
		.where(
			and(
				eq(schema.conferenceUser.id, conferenceUserId),
				lt(schema.conferenceUser.cardNumber, MAX_CARD_NUMBER)
			)
		)
		.returning({ id: schema.conferenceUser.id });
	if (raised.length === 0) throw new RumbleError('No further cards can be printed for this person');
	const [card] = await ownNsaCards({ conferenceId, conferenceUserIds: [conferenceUserId] });
	if (!card) throw new RumbleError('NSA user not found for this conference');
	return card;
}
