import { RumbleError } from '@m1212e/rumble/error';
import { and } from 'drizzle-orm';

/** Why a delegates-only request type is refused, in the words of whoever is refused */
const DELEGATES_ONLY = {
	NSA: 'Non-state actors cannot file this request type, it is only for delegations.',
	OBSERVER:
		'Observer states file this request type only in a committee where they vote on procedure.',
	other: 'This request type is only available to delegates.'
};

/**
 * A delegates-only request type (the motions of §§ 14 and 15) is refused to a seat that may not
 * file them: an NSA's conference seat, observer states outside the General Assembly, and anybody
 * not seated as a delegate. `refused` names who asks, for the message.
 */
export function assertRequestTypeFor({
	requestType,
	filesDelegateMotions,
	refused
}: {
	requestType: { delegatesOnly: boolean };
	filesDelegateMotions: boolean;
	refused?: 'NSA' | 'OBSERVER' | string | null;
}) {
	if (requestType.delegatesOnly && !filesDelegateMotions) {
		const message = refused === 'NSA' || refused === 'OBSERVER' ? DELEGATES_ONLY[refused] : null;
		throw new RumbleError(message ?? DELEGATES_ONLY.other);
	}
}

/** The seats a conference user files requests for: their committee seat, their NSA membership. */
export function requestSeats(self: {
	committeeMemberId: string | null;
	conferenceMemberId: string | null;
}) {
	return [
		...(self.committeeMemberId ? [{ committeeMemberId: self.committeeMemberId }] : []),
		...(self.conferenceMemberId ? [{ conferenceMemberId: self.conferenceMemberId }] : [])
	];
}

/** The one seat a chair queues a request for. */
export function manualRequestSeat(args: {
	committeeMemberId?: string | null;
	conferenceMemberId?: string | null;
}): { committeeMemberId: string } | { conferenceMemberId: string } {
	if (args.committeeMemberId && !args.conferenceMemberId) {
		return { committeeMemberId: args.committeeMemberId };
	}
	if (args.conferenceMemberId && !args.committeeMemberId) {
		return { conferenceMemberId: args.conferenceMemberId };
	}
	throw new RumbleError('Set exactly one of committeeMemberId and conferenceMemberId.');
}

/** Whether a database error is the unique violation of a second pending request. */
export function isUniqueViolation(err: unknown) {
	return (err as { code?: string } | null)?.code === '23505';
}

/** Only pending requests can still be resolved or withdrawn. */
export function assertPending({
	request,
	message
}: {
	request: { status: string };
	message: string;
}) {
	if (request.status !== 'PENDING') throw new RumbleError(message);
}
