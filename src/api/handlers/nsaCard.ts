import { db } from '#api/db/db';
import { r } from '#api/rumble';
import { isAdmin } from '#api/services/authHelper';
import { identityKeys, ownNsaCards, reprintOwnNsaCard } from '#api/services/nsaCards';
import { assertFindFirstExists } from '#api/services/rows';
import { and } from 'drizzle-orm';

/**
 * NSA cards and the keys their codes are checked with (`docs/plans/delegator-link.md`). The cards
 * here are the ones this instance prints for the people added in it.
 */

type SigningKeyShape = { kid: number; publicKey: string };

const SigningKey = r.objectType('SigningKey', {
	description: 'A public key signed codes are checked against.',
	fields: {
		kid: { type: 'Int', description: 'The key id codes name in their `kid` header.' },
		publicKey: { type: 'String', description: 'Ed25519, raw and base64url.' }
	}
});

const IdentityKeys = r.objectType('IdentityKeys', {
	description:
		'The public keys NSA nametags and cards are checked against; the scanner keeps them for offline use.',
	fields: {
		delegator: {
			type: [SigningKey],
			description: "The linked DELEGATOR's keys (its `signedCodeKeys`)."
		},
		own: { type: [SigningKey], description: "This instance's keys, for its own cards." }
	}
});

const asList = (keys: ReadonlyMap<number, string>) =>
	[...keys].map(([kid, publicKey]) => ({ kid, publicKey }));

const NsaCard = r.objectType('NsaCard', {
	fields: {
		conferenceUserId: 'ID',
		name: 'String',
		nsaName: { type: 'String', nullable: true },
		nsaIcon: { type: 'String', nullable: true },
		cardNumber: 'Int',
		code: { type: 'String', description: 'The signed card code (kind `nsaCard`), for the QR code.' }
	}
});

/** Only a conference's admins print its cards (NOT_FOUND otherwise). */
async function assertAdminOfConference({
	ctx,
	conferenceId
}: {
	ctx: Parameters<typeof isAdmin>[0];
	conferenceId: string;
}) {
	await db.query.conference
		.findFirst({ where: { id: conferenceId, ...isAdmin(ctx) }, columns: { id: true } })
		.then(assertFindFirstExists);
}

r.queryField('identityKeys', {
	type: IdentityKeys,
	resolve: async ({ context: ctx }) => {
		ctx.mustBeLoggedIn();
		const keys = await identityKeys();
		return { delegator: asList(keys.delegator), own: asList(keys.own) };
	}
});

r.mutationField('issueNsaCards', {
	description:
		"The printable cards of a conference's NSAs, all or the given ones, signed by this instance (admins). Without the people synced from DELEGATOR, which prints theirs. A mutation so no cache hands back old codes; it writes nothing.",
	type: [NsaCard],
	args: {
		conferenceId: 'ID',
		conferenceUserIds: { type: ['ID'], nullable: true }
	},
	resolve: async ({ args, context: ctx }) => {
		const conferenceId = args.conferenceId;
		await assertAdminOfConference({ ctx, conferenceId });
		return ownNsaCards({ conferenceId, conferenceUserIds: args.conferenceUserIds });
	}
});

r.mutationField('reprintNsaCard', {
	description:
		"A new card for a lost one: raises the NSA's card number, so the earlier cards stop scanning (admins).",
	type: NsaCard,
	args: {
		conferenceId: 'ID',
		conferenceUserId: 'ID'
	},
	resolve: async ({ args, context: ctx }) => {
		const conferenceId = args.conferenceId;
		await assertAdminOfConference({ ctx, conferenceId });
		return reprintOwnNsaCard({ conferenceId, conferenceUserId: args.conferenceUserId });
	}
});
