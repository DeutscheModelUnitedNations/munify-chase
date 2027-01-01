import { RumbleError } from '@m1212e/rumble/error';
import { givenFields } from './givenFields';
import { storedTileSelection } from '#lib/components/missionControl/tileKinds';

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
	if (!device) throw new RumbleError('Display device not found');
	if (device.conferenceId !== null) {
		throw new RumbleError('Only global admins can reassign or unassign a display device');
	}
	if (device.provisionedByUserId !== userId) {
		throw new RumbleError('Only the team member who provisioned this device can claim it');
	}
	if (conferenceId === null) {
		throw new RumbleError('Only global admins can unassign a display device');
	}
	return conferenceId;
}

/**
 * The columns an assignment writes: the fields given (`null` clears one). A committee always
 * belongs to a conference, so moving the device to another conference (or none) clears the
 * committee unless a new one comes with it; the caller checks that one belongs. A mission control
 * tile choice is stored cleaned up, unknown tiles and chart types left out.
 */
export function assignmentChanges<
	A extends {
		conferenceId?: string | null;
		committeeId?: string | null;
		name?: string | null;
		locale?: string | null;
		timezone?: string | null;
		view?: string | null;
		missionControlTiles?: unknown;
	}
>(args: A, currentConferenceId: string | null) {
	const given = givenFields({
		args,
		keys: ['view'],
		clearable: ['conferenceId', 'committeeId', 'name', 'locale', 'timezone', 'missionControlTiles']
	});
	const { missionControlTiles, ...rest } = given;
	const fields = {
		...rest,
		...(missionControlTiles !== undefined && {
			missionControlTiles: storedTileSelection(missionControlTiles)
		})
	};
	const moved = args.conferenceId !== undefined && args.conferenceId !== currentConferenceId;
	return args.conferenceId === null || (moved && args.committeeId === undefined)
		? { ...fields, committeeId: null }
		: fields;
}
