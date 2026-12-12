import { GraphQLError } from 'graphql';
import { givenFields } from './givenFields';

/**
 * Throws unless a non-admin may make this conference change: the initial claim of a still
 * unassigned device they provisioned themselves. Re-assigning or unassigning stays a global-admin
 * action. Whether the target conference is one of the caller's ADMIN/TEAM conferences is the
 * caller's check (it needs the database). Returns that conference.
 */
export function assertMayClaim({
	device,
	userId,
	conferenceId
}: {
	device: { conferenceId: string | null; provisionedByUserId: string | null } | undefined;
	userId: string;
	conferenceId: string | null;
}): string {
	if (!device) throw new GraphQLError('Display device not found');
	if (device.conferenceId !== null) {
		throw new GraphQLError('Only global admins can reassign or unassign a display device');
	}
	if (device.provisionedByUserId !== userId) {
		throw new GraphQLError('Only the team member who provisioned this device can claim it');
	}
	if (conferenceId === null) {
		throw new GraphQLError('Only global admins can unassign a display device');
	}
	return conferenceId;
}

/**
 * The columns an assignment writes: the fields given (`null` clears one). A committee always
 * belongs to a conference, so moving the device to another conference (or none) clears the
 * committee unless a new one comes with it; the caller checks that one belongs.
 */
export function assignmentChanges<
	A extends {
		conferenceId?: string | null;
		committeeId?: string | null;
		name?: string | null;
		locale?: string | null;
		timezone?: string | null;
	}
>(args: A, currentConferenceId: string | null) {
	const fields = givenFields({
		args,
		keys: [],
		clearable: ['conferenceId', 'committeeId', 'name', 'locale', 'timezone']
	});
	const moved = args.conferenceId !== undefined && args.conferenceId !== currentConferenceId;
	return args.conferenceId === null || (moved && args.committeeId === undefined)
		? { ...fields, committeeId: null }
		: fields;
}
