import { describe, expect, it } from 'vitest';
import { fillGridShape } from './fillGrid';

describe('fillGridShape', () => {
	it('fits every entry and keeps cells close to square on a wide screen', () => {
		for (let count = 1; count <= 30; count++) {
			const { columns, rows } = fillGridShape(count);
			expect(columns * rows).toBeGreaterThanOrEqual(count);
			expect(columns).toBeGreaterThanOrEqual(rows);
		}
		expect(fillGridShape(0)).toEqual({ columns: 1, rows: 1 });
		expect(fillGridShape(1)).toEqual({ columns: 1, rows: 1 });
		expect(fillGridShape(6)).toEqual({ columns: 3, rows: 2 });
		expect(fillGridShape(12)).toEqual({ columns: 4, rows: 3 });
	});
});
