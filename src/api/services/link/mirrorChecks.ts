import { representationKey } from './takeOver';
import type { Mirror } from './mirror';

/** What the sync refuses to write (`reconcile.ts`), with a reason the link's card shows. */

type Committee = { id: string; name: string; abbreviation: string; managedByDelegator: boolean };
type Representation = {
	id: string;
	type: string;
	name: string | null;
	alpha2Code: string | null;
	alpha3Code: string | null;
	managedByDelegator: boolean;
};

const TEAM = new Set(['ADMIN', 'TEAM']);

/**
 * A DELEGATOR that no longer lets the link read (its role was taken away) answers with empty lists,
 * not with an error. Written, they would delete the conference with everything run in it. No real
 * conference loses its whole team or all its committees, so such an answer is not believed.
 */
export function assertPlausible({
	mirror,
	committees,
	users
}: {
	mirror: Mirror;
	committees: readonly { managedByDelegator: boolean }[];
	users: readonly { managedByDelegator: boolean; conferenceUserType: string }[];
}) {
	const losesCommittees =
		mirror.committees.length === 0 && committees.some((row) => row.managedByDelegator);
	const losesTeam =
		!mirror.conferenceUsers.some((user) => TEAM.has(user.conferenceUserType)) &&
		users.some((user) => user.managedByDelegator && TEAM.has(user.conferenceUserType));
	if (!losesCommittees && !losesTeam) return;
	throw new Error(
		`DELEGATOR sent no ${losesCommittees ? 'committees' : 'team'} for this conference any more. Nothing was deleted: check that the link may still read there.`
	);
}

/**
 * What must be unique in a conference and is not once the sync is written. Rows standing for the
 * same thing were taken over before; the ones left only share a name or an abbreviation, so
 * somebody has to decide, and learns which they are.
 */
export function assertNoCollisions({
	mirror,
	committees,
	representations,
	kept
}: {
	mirror: Mirror;
	/** The rows here, as they are before the sync. */
	committees: readonly Committee[];
	representations: readonly Representation[];
	/** Representations DELEGATOR removes that stay all the same. */
	kept: ReadonlySet<string>;
}) {
	const here = <T extends { id: string; managedByDelegator: boolean }>(
		rows: readonly T[],
		wanted: readonly { id: string }[]
	) => {
		const ids = new Set(wanted.map((row) => row.id));
		return rows.filter((row) => !ids.has(row.id) && (!row.managedByDelegator || kept.has(row.id)));
	};
	const allCommittees = [...mirror.committees, ...here(committees, mirror.committees)];
	const allRepresentations = [
		...mirror.representations,
		...here(representations, mirror.representations)
	];
	assertUnique({ rows: allCommittees, what: 'committees are called', valueOf: (c) => c.name });
	assertUnique({
		rows: allCommittees,
		what: 'committees have the abbreviation',
		valueOf: (c) => c.abbreviation
	});
	assertUnique({
		rows: allRepresentations,
		what: 'representations are called',
		valueOf: (r) => r.name
	});
	assertUnique({
		rows: allRepresentations,
		what: 'delegations stand for the country',
		valueOf: (r) => (r.alpha2Code ? representationKey(r) : null)
	});
}

function assertUnique<T extends { id: string }>({
	rows,
	what,
	valueOf
}: {
	rows: readonly T[];
	what: string;
	valueOf: (row: T) => string | null;
}) {
	const seen = new Set<string>();
	for (const row of rows) {
		const value = valueOf(row);
		if (value === null) continue;
		if (seen.has(value)) {
			throw new Error(
				`Two ${what} "${value}". Rename or delete one, in DELEGATOR or, if it was added there, in CHASE.`
			);
		}
		seen.add(value);
	}
}
