/**
 * The rows of a list's pages, each once: a row that moved to another page between two answers is
 * in both. The first one counts, rows without an id all stay.
 */
export function uniqueRows<Row>(rows: readonly Row[]): Row[] {
	const seen = new Set<unknown>();
	return rows.filter((row) => {
		const id = (row as { id?: unknown } | null)?.id;
		if (id === undefined) return true;
		if (seen.has(id)) return false;
		seen.add(id);
		return true;
	});
}
