/** Why an import cannot be written: its conference, or a committee of it, is here already. */
export function takenIdMessage({
	conference,
	committee
}: {
	/** The conference holding the imported id, if any. */
	conference: { managedByDelegator: boolean } | undefined;
	/** A committee holding one of the imported committees' ids, if any. */
	committee: { id: string } | undefined;
}) {
	if (conference?.managedByDelegator) {
		return 'This conference is already synced from the linked MUNify DELEGATOR';
	}
	if (conference) return 'A conference with this ID exists already';
	if (committee) return 'Committees of this file already belong to another conference';
	return undefined;
}
