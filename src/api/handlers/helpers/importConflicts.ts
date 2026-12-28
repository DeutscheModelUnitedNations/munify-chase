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

type Referencing = {
	committees: readonly { id: string }[];
	representations: readonly { id: string }[];
	conferenceMembers: readonly { id: string; representationId: string }[];
	committeeMembers: readonly { id: string; committeeId: string; representationId: string }[];
	agendaItems?: readonly { committeeId: string }[] | null;
	conferenceUsers?:
		readonly { committeeMemberId?: string | null; conferenceMemberId?: string | null }[] | null;
};

/**
 * Whether every row of an import points at rows of the same import. The database only checks that
 * they exist, so a file could otherwise write into another conference.
 */
export function refersOnlyToItself(data: Referencing) {
	const agendaItems = data.agendaItems ?? [];
	const users = data.conferenceUsers ?? [];
	const references = [
		{
			ids: [...data.committeeMembers, ...agendaItems].map((row) => row.committeeId),
			rows: data.committees
		},
		{
			ids: [...data.committeeMembers, ...data.conferenceMembers].map((row) => row.representationId),
			rows: data.representations
		},
		{ ids: users.map((user) => user.committeeMemberId), rows: data.committeeMembers },
		{ ids: users.map((user) => user.conferenceMemberId), rows: data.conferenceMembers }
	];
	return references.every(({ ids, rows }) => {
		const known = new Set(rows.map((row) => row.id));
		// an empty id is one too, which another conference's row may have
		return ids.every((id) => id === null || id === undefined || known.has(id));
	});
}
