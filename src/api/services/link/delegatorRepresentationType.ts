/**
 * The representation types the linked DELEGATOR knows (its `chasePresenceSchema`). It reads every
 * representation of a conference at once and refuses the whole answer for a type it does not
 * know, so an observer state goes across as the delegation of its country: DELEGATOR only shows
 * the country's code for it.
 */
export function representationTypeForDelegator<T extends string>(type: T) {
	return type === 'OBSERVER' ? 'DELEGATION' : type;
}
