import { describe, expect, it } from 'vitest';
import { isValidNanoid, nanoid, chosenId } from './nanoid';

describe('chosenId', () => {
	it("keeps the client's id", () => {
		const id = nanoid();
		expect(chosenId(id)).toBe(id);
	});

	it('makes an id when the client sent none or an invalid one', () => {
		expect(isValidNanoid(chosenId(undefined))).toBe(true);
		expect(isValidNanoid(chosenId('not-an-id'))).toBe(true);
	});
});
