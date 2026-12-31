import { db, schema } from '#api/db/db';
import { r, enumOf, pubsub as rumblePubsub, type Guarded } from '#api/rumble';
import { isParticipantInConference, isTeamInConference } from '#api/services/authHelper';
import { assertFindFirstExists } from '#api/services/rows';
import { chosenId } from '#lib/helpers/nanoid';
import { RumbleError } from '@m1212e/rumble/error';
import { paperWithAbility } from './helpers/paperAccess';
import { assertMayCommentWith } from './helpers/paperRules';

r.abilities.resolutionComment.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			OR: [
				{
					visibility: 'PUBLIC',
					paper: { committee: isParticipantInConference(ctx) }
				},
				{
					visibility: 'TEAM_ONLY',
					paper: { committee: isTeamInConference(ctx) }
				}
			]
		}
	};
});

r.abilities.resolutionComment.allow(['update', 'delete']).when(({ context: ctx }) => {
	const user = ctx.mustBeLoggedIn();
	return {
		where: {
			OR: [
				{ paper: { committee: isTeamInConference(ctx) } },
				{ author: { user: { id: user.sub } } }
			]
		}
	};
});

const ref = r.implementObject({ table: 'resolutionComment' });
r.implementQuery({ table: 'resolutionComment' });
const pubsub = rumblePubsub({ table: 'resolutionComment' });

const visibilityEnum = enumOf(schema.commentVisibility);

/**
 * A reply goes to a comment on the same paper that the caller may read. Comments take one reply
 * level: a reply to a reply is refused.
 */
async function assertMayReplyTo({
	guarded,
	parentCommentId,
	paperId
}: {
	guarded: Guarded;
	parentCommentId: string;
	paperId: string;
}) {
	const parent = await guarded.resolutionComment.findFirstOrThrow({
		where: { id: parentCommentId, paperId }
	});
	if (parent.parentCommentId) {
		throw new RumbleError('Comments are limited to a single reply level');
	}
}

r.mutationField('createResolutionComment', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		paperId: 'ID',
		content: 'String',
		clauseId: { type: 'String', nullable: true },
		parentCommentId: { type: 'ID', nullable: true },
		visibility: { type: visibilityEnum, nullable: true }
	},
	resolve: async ({ args, context: ctx, guarded }) => {
		const id = chosenId(args.id);
		const user = ctx.mustBeLoggedIn();

		const paper = await paperWithAbility({ guarded, paperId: args.paperId, action: 'read' });

		const author = await db.query.conferenceUser
			.findFirst({
				where: {
					user: { id: user.sub },
					conference: { committees: { id: paper.committeeId } }
				}
			})
			.then(assertFindFirstExists);

		const visibility = args.visibility ?? 'PUBLIC';
		assertMayCommentWith({ visibility, authorType: author.conferenceUserType });
		if (args.parentCommentId) {
			await assertMayReplyTo({
				guarded,
				parentCommentId: args.parentCommentId,
				paperId: args.paperId
			});
		}

		await db.insert(schema.resolutionComment).values({
			id,
			paperId: args.paperId,
			clauseId: args.clauseId ?? null,
			authorConferenceUserId: author.id,
			content: args.content,
			visibility,
			parentCommentId: args.parentCommentId ?? null
		});

		pubsub.created();

		return id;
	}
});

r.mutationField('updateResolutionComment', {
	type: ref,
	args: {
		id: 'ID',
		content: 'String'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.resolutionComment.update({
			where: { id: args.id },
			set: { content: args.content },
			returning: false
		});
		pubsub.updated(args.id);

		return args.id;
	}
});

r.mutationField('deleteResolutionComment', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.resolutionComment.delete({ where: { id: args.id }, returning: false });
		pubsub.removed();
		return true;
	}
});
