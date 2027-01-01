import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { LinkConfig } from './linkAuth';

/** What starting with, without and with another DELEGATOR leaves behind. */
vi.mock('#api/db/db', async () => (await import('./testing/pgliteDb')).pgliteDb());
const announced = vi.hoisted(() => ({ created: vi.fn(), removed: vi.fn() }));
vi.mock('./linkPubsub', () => ({ instanceLinkPubsub: announced }));
let config: LinkConfig | undefined;
vi.mock('./linkAuth', () => ({ linkConfig: () => config }));

const { db, schema } = await import('#api/db/db');
const { syncLinkRow } = await import('./linkState');

const pointAt = (remoteUrl: string) => {
	config = { remoteUrl } as LinkConfig;
};
const managed = async () =>
	(await db.query.conference.findMany({ orderBy: { id: 'asc' } })).map(
		(row) => row.managedByDelegator
	);
const links = async () => (await db.query.instanceLink.findMany()).map((row) => row.remoteUrl);

beforeEach(async () => {
	vi.clearAllMocks();
	config = undefined;
	await db.delete(schema.instanceLink);
	await db.delete(schema.conference);
	await db.insert(schema.conference).values([
		{ id: 'own', title: 'Own' },
		{ id: 'synced', title: 'Synced', managedByDelegator: true }
	]);
});

describe('syncLinkRow', () => {
	it('leaves everything alone when it starts again with the same DELEGATOR', async () => {
		pointAt('https://delegator.example');
		await db.insert(schema.instanceLink).values({ remoteUrl: 'https://delegator.example' });
		await syncLinkRow();
		expect(await managed()).toEqual([false, true]);
		expect(announced.created).not.toHaveBeenCalled();
	});

	it("releases another DELEGATOR's rows, and follows the new one", async () => {
		pointAt('https://new.example');
		await db.insert(schema.instanceLink).values({ remoteUrl: 'https://old.example' });
		await syncLinkRow();
		expect(await managed()).toEqual([false, false]);
		expect(await links()).toEqual(['https://new.example']);
		expect(announced.created).toHaveBeenCalledOnce();
	});

	it('releases everything once unlinked, keeping the row whose keys the printed cards need', async () => {
		await db.insert(schema.instanceLink).values({ remoteUrl: 'https://delegator.example' });
		await syncLinkRow();
		expect(await managed()).toEqual([false, false]);
		expect(await links()).toEqual(['https://delegator.example']);

		announced.removed.mockClear();
		await syncLinkRow();
		expect(announced.removed).not.toHaveBeenCalled();
	});
});
