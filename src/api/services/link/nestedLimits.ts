/**
 * The limits of the lists the link asks for within a list. DELEGATOR counts before it answers how
 * many rows a request could return, a list without a limit as 1000 for each row around it, and
 * refuses more than 250,000. So every such list names its own, well above what there is.
 */

/** The roles seated in a committee: every nation there is, and then some. */
export const ROLES_LIMIT = 240;
/** The accepted versions of a paper. */
export const VERSIONS_LIMIT = 50;
