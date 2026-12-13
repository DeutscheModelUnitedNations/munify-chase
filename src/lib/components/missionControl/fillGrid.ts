/**
 * Columns and rows for `count` equal cells on a landscape screen (16:9), chosen so the cells
 * come out as square as they can (wide cells waste a chart's height, tall ones its legend) while
 * leaving few cells empty, which would only shrink the others.
 */
export function fillGridShape(count: number, aspect = 16 / 9): { columns: number; rows: number } {
	if (count <= 1) return { columns: 1, rows: 1 };
	let best = { columns: count, rows: 1 };
	let bestSkew = Infinity;
	for (let columns = 1; columns <= count; columns++) {
		const rows = Math.ceil(count / columns);
		// how far a cell is from square, either way round, plus the share of cells left empty
		const skew = Math.abs(Math.log((aspect * rows) / columns)) + (columns * rows - count) / count;
		if (skew < bestSkew) {
			best = { columns, rows };
			bestSkew = skew;
		}
	}
	return best;
}
