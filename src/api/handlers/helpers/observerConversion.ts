import { RumbleError } from '@m1212e/rumble/error';

/**
 * The committees an NSA converted into an observer state sits in: one per person, as the admin
 * picked them. Refuses a person left out, a pick for someone who is not with the NSA, and anyone
 * who already holds a committee seat.
 */
export function observerSeatPlan({
	users,
	seats
}: {
	users: readonly { id: string; committeeMemberId: string | null }[];
	seats: readonly { conferenceUserId: string; committeeId: string }[];
}) {
	const committeeOf = new Map(seats.map((s) => [s.conferenceUserId, s.committeeId]));
	const userIds = new Set(users.map((u) => u.id));
	if (seats.some((s) => !userIds.has(s.conferenceUserId))) {
		throw new RumbleError('A committee was picked for someone who is not with this NSA');
	}
	return users.map((user) => {
		const committeeId = committeeOf.get(user.id);
		if (!committeeId) throw new RumbleError('Pick a committee for every person of the NSA');
		if (user.committeeMemberId) throw new RumbleError('This person already has a committee seat');
		return { conferenceUserId: user.id, committeeId };
	});
}
