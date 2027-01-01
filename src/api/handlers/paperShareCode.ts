import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub } from '#api/rumble';
import { assertFindFirstExists } from '#api/services/rows';
import { nanoid, chosenId } from '#lib/helpers/nanoid';
import { seatRights } from '#lib/helpers/seatRights';
import { RumbleError } from '@m1212e/rumble/error';
import { customAlphabet } from 'nanoid';
import { limitRate } from '#api/services/rateLimit';
import { paperCreator, paperTeam, paperWithAbility } from './helpers/paperAccess';

const SHARE_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const shareCodeGenerator = customAlphabet(SHARE_CODE_ALPHABET, 8);

/** Enough for typos, far too few to guess a code. */
const REDEEM_LIMIT = { max: 20, windowMs: 10 * 60_000 };

// the paper's team, creator and editors
r.abilities.paperShareCode.allow('read').when(paperTeam);
r.abilities.paperShareCode.allow('read').when(paperCreator);
r.abilities.paperShareCode.allow('read').when(({ context: ctx }) => ({
	where: { paper: { editors: { conferenceUser: { user: { id: ctx.mustBeLoggedIn().sub } } } } }
}));

r.abilities.paperShareCode.allow('delete').when(paperTeam);

const ref = r.implementObject({ table: 'paperShareCode' });
r.implementQuery({ table: 'paperShareCode' });
const pubsub = rumblePubsub({ table: 'paperShareCode' });
const editorPubsub = rumblePubsub({ table: 'paperEditor' });
const sponsorPubsub = rumblePubsub({ table: 'paperSponsor' });

const permissionEnum = enumOf(schema.shareCodePermission);

async function generateUniqueShareCode(): Promise<string> {
	for (let i = 0; i < 8; i++) {
		const code = shareCodeGenerator();
		const existing = await db.query.paperShareCode.findFirst({ where: { code } });
		if (!existing) return code;
	}
	throw new RumbleError('Could not generate a unique share code');
}

r.mutationField('createPaperShareCode', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		paperId: 'ID',
		permission: permissionEnum
	},
	resolve: async ({ args, guarded }) => {
		const id = chosenId(args.id);
		await paperWithAbility({ guarded, paperId: args.paperId, action: 'update' });

		const code = await generateUniqueShareCode();

		await db.insert(schema.paperShareCode).values({
			id,
			paperId: args.paperId,
			code,
			permission: args.permission
		});

		pubsub.created();

		return id;
	}
});

r.mutationField('deletePaperShareCode', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.paperShareCode.delete({ where: { id: args.id }, returning: false });
		pubsub.removed();
		return true;
	}
});

r.mutationField('redeemPaperShareCode', {
	type: 'Boolean',
	args: {
		code: 'String'
	},
	resolve: async ({ args, context: ctx }) => {
		const user = ctx.mustBeLoggedIn();
		await limitRate({
			key: `share-code:${user.sub}`,
			...REDEEM_LIMIT,
			message: 'Too many share codes tried. Wait a few minutes and try again.'
		});
		const shareCode = await db.query.paperShareCode
			.findFirst({
				where: { code: args.code },
				with: { paper: true }
			})
			.then(assertFindFirstExists);

		const conferenceUser = await db.query.conferenceUser
			.findFirst({
				where: {
					user: { id: user.sub },
					conference: { committees: { id: shareCode.paper.committeeId } }
				},
				with: { committeeMember: { with: { representation: true } } }
			})
			.then(assertFindFirstExists);

		// a paper is sponsored by the delegations of its own committee
		const seat = conferenceUser.committeeMember;
		const seatHere = seat?.committeeId === shareCode.paper.committeeId ? seat : undefined;
		// Observer states may edit with a code, but never count as sponsors
		const sponsors =
			!!seatHere && seatRights({ representationType: seatHere.representation.type }).sponsors;
		const sponsorSeat = sponsors ? seatHere : undefined;
		if (shareCode.permission === 'SPONSOR' && !sponsorSeat) {
			throw new RumbleError(
				seatHere
					? 'Observer states cannot sponsor papers'
					: 'Only delegations of the committee can sponsor this paper'
			);
		}

		await db.transaction(async (tx) => {
			if (shareCode.permission === 'EDIT') {
				await tx
					.insert(schema.paperEditor)
					.values({
						id: nanoid(),
						paperId: shareCode.paperId,
						conferenceUserId: conferenceUser.id
					})
					.onConflictDoNothing();
				editorPubsub.created();
			}
			if (sponsorSeat) {
				await tx
					.insert(schema.paperSponsor)
					.values({
						id: nanoid(),
						paperId: shareCode.paperId,
						committeeMemberId: sponsorSeat.id
					})
					.onConflictDoNothing();
				sponsorPubsub.created();
			}
		});

		return true;
	}
});
