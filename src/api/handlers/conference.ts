import { logoSvgUpdate } from './helpers/conferenceLogo';
import { db } from '#api/db/db';
import { r, pubsub as rumblePubsub, whereInputOf } from '#api/rumble';
import { ConferenceMemberRef } from './conferenceMember';
import {
	isAdmin,
	isGlobalAdmin,
	isParticipant,
	linkedDelegator,
	SYNCED_CONFERENCE
} from '#api/services/authHelper';
import { mapNullFieldsToUndefined } from '#api/services/rows';
import { RumbleError } from '@m1212e/rumble/error';
import {
	NOT_MANAGED_BY_DELEGATOR,
	assertNotManagedByDelegator
} from '#api/services/link/managedRows';

// The linked DELEGATOR reads back the presence of its conferences (`docs/plans/delegator-link.md`).
r.abilities.conference
	.allow('read')
	.when(
		linkedDelegator({ where: SYNCED_CONFERENCE, columns: { id: true, managedByDelegator: true } })
	);

r.abilities.conference.allow('read').when(({ context: ctx }) => {
	return { where: isParticipant(ctx) };
});

r.abilities.conference.allow('update').when(({ context: ctx }) => {
	return { where: isAdmin(ctx) };
});

r.abilities.conference.allow('delete').when(({ context: ctx }) => {
	if (!isGlobalAdmin(ctx)) {
		throw new RumbleError('Only global admins can delete conferences');
	}
	return 'allow';
});

export const ConferenceRef = r.implementObject({
	table: 'conference',
	fields: (t) => ({
		uniqueConferenceMembers: t.field({
			type: [ConferenceMemberRef],
			description:
				'Returns a conference member for each existent representation. Useful to display a non duplicated list of non state actors.',
			args: {
				where: { type: whereInputOf('conferenceMember'), nullable: true }
			},
			resolve: async ({ parent, args, guarded }) => {
				const where = { ...args.where, conferenceId: parent.id };
				const members = await guarded.conferenceMember.findMany({
					where,
					// All of them, not only the first `defaultLimit`
					limit: await guarded.conferenceMember.count({ where })
				});
				const seen = new Set<string>();
				return members.filter(({ representationId }) => {
					if (seen.has(representationId)) return false;
					seen.add(representationId);
					return true;
				});
			}
		})
	})
});

const pubsub = rumblePubsub({ table: 'conference' });
r.implementQuery({
	table: 'conference'
});
r.implementCount({ table: 'conference' });

r.mutationField('updateConference', {
	type: ConferenceRef,
	args: {
		id: 'ID',
		title: { type: 'String', nullable: true },
		pressWebsite: { type: 'String', nullable: true },
		location: { type: 'String', nullable: true },
		startDate: { type: 'Date', nullable: true },
		endDate: { type: 'Date', nullable: true },
		hasModeratedCaucus: { type: 'Boolean', nullable: true },
		logoSvg: { type: 'String', nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		// title, place and dates of a conference from DELEGATOR are changed there
		const row = await db.query.conference.findFirst({
			where: { id: args.id },
			columns: { managedByDelegator: true }
		});
		assertNotManagedByDelegator({
			managed: row?.managedByDelegator,
			touchesDelegatorFields: [args.title, args.location, args.startDate, args.endDate].some(
				(value) => value != null
			)
		});
		const mappedArgs = mapNullFieldsToUndefined(args);

		await guarded.conference.update({
			where: { id: args.id },
			set: {
				title: mappedArgs.title,
				pressWebsite: mappedArgs.pressWebsite,
				location: mappedArgs.location,
				startDate: mappedArgs.startDate ? new Date(mappedArgs.startDate) : undefined,
				endDate: mappedArgs.endDate ? new Date(mappedArgs.endDate) : undefined,
				hasModeratedCaucus: mappedArgs.hasModeratedCaucus,
				...logoSvgUpdate(args.logoSvg)
			},
			returning: false
		});

		pubsub.updated(args.id);

		return args.id;
	}
});

r.mutationField('deleteConference', {
	type: 'Boolean',
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		// The next sync would bring a conference from DELEGATOR back, without what was run here. Part
		// of the delete itself, so one the sync takes over meanwhile is not deleted either.
		const deleted = await guarded.conference.delete({
			where: { id: args.id, ...NOT_MANAGED_BY_DELEGATOR }
		});
		if (deleted.length === 0) {
			const row = await db.query.conference.findFirst({
				where: { id: args.id },
				columns: { managedByDelegator: true }
			});
			assertNotManagedByDelegator({ managed: row?.managedByDelegator });
		}

		pubsub.removed();

		return true;
	}
});
