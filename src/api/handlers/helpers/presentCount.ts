/** A committee's seats as a query may have loaded them, with or without their representation. */
type LoadedSeat = { present?: boolean; representation?: { type?: string } | null };

/**
 * How many delegations are present, counted from the seats the query already loaded; undefined
 * when it did not load what that needs (presence and the representation's type), so the caller
 * counts in the database. A query may select `members { present }` alone.
 */
export function presentDelegationsOfLoaded(seats: readonly LoadedSeat[] | undefined) {
	const first = seats?.at(0);
	if (!seats || typeof first?.present !== 'boolean' || !first.representation?.type)
		return undefined;
	return seats.filter((seat) => seat.present && seat.representation?.type === 'DELEGATION').length;
}
