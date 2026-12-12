import { asksSubstantive, voteIsSubstantive, type VotingCommittee } from './votingMath';

/**
 * Whether a vote is substantive: fixed by the caller (paper votes, a resumed vote), else the
 * chair's pick when the committee asks for one (see `asksSubstantive`), else substantive.
 */
export class VoteKind {
	chosen = $state(false);
	fixed = $state<boolean | undefined>(undefined);
	#committee: () => VotingCommittee | null | undefined;

	constructor(committee: () => VotingCommittee | null | undefined) {
		this.#committee = committee;
	}

	get asked() {
		return asksSubstantive(this.#committee());
	}

	get substantive() {
		return voteIsSubstantive({ fixed: this.fixed, chosen: this.chosen, asked: this.asked });
	}

	/**
	 * Fixes the kind as it is now, when a vote starts: an observer marked present meanwhile must
	 * not turn a running substantive vote into a procedural one.
	 */
	freeze() {
		this.fixed = this.substantive;
	}
}
