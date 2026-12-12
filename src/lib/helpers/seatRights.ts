/**
 * What a seat may do, by its representation type. Observer states (rules of procedure, observer
 * status (1)-(4)) speak like delegations but never vote on substance, never author or sponsor a
 * paper, and only in the General Assembly (`observersVoteOnProcedure`) vote on procedure and file
 * the delegates-only motions. NSA and UN seats never vote but keep everything else they always had.
 */
export type SeatRights = {
	votesProcedural: boolean;
	votesSubstantive: boolean;
	filesDelegateMotions: boolean;
	authorsPapers: boolean;
	sponsors: boolean;
};

export function seatRights({
	representationType,
	observersVoteOnProcedure
}: {
	representationType: string | null | undefined;
	observersVoteOnProcedure?: boolean | null;
}): SeatRights {
	if (representationType === 'DELEGATION') {
		return {
			votesProcedural: true,
			votesSubstantive: true,
			filesDelegateMotions: true,
			authorsPapers: true,
			sponsors: true
		};
	}
	if (representationType === 'NSA' || representationType === 'UN') {
		return {
			votesProcedural: false,
			votesSubstantive: false,
			filesDelegateMotions: true,
			authorsPapers: true,
			sponsors: true
		};
	}
	const inGeneralAssembly = representationType === 'OBSERVER' && !!observersVoteOnProcedure;
	return {
		votesProcedural: inGeneralAssembly,
		votesSubstantive: false,
		filesDelegateMotions: inGeneralAssembly,
		authorsPapers: false,
		sponsors: false
	};
}

/** Whether a seat votes in a vote of this kind. */
export function votesIn(
	seat: { representationType: string | null | undefined },
	committee: { observersVoteOnProcedure: boolean | null | undefined },
	substantive: boolean
): boolean {
	const rights = seatRights({
		representationType: seat.representationType,
		observersVoteOnProcedure: committee.observersVoteOnProcedure
	});
	return substantive ? rights.votesSubstantive : rights.votesProcedural;
}

/** Whether a conference user files the delegates-only motions from their seat in this committee. */
export function filesDelegateMotions({
	conferenceUserType,
	representationType,
	observersVoteOnProcedure
}: {
	conferenceUserType: string;
	representationType: string | null | undefined;
	observersVoteOnProcedure: boolean;
}) {
	return (
		conferenceUserType === 'DELEGATE' &&
		seatRights({ representationType, observersVoteOnProcedure }).filesDelegateMotions
	);
}

/** Delegations and observer states: the states holding a seat in a committee. */
export function isSeatedState(representationType: string | null | undefined) {
	return representationType === 'DELEGATION' || representationType === 'OBSERVER';
}
