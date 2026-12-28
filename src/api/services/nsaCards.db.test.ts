import { beforeEach, describe, expect, it, vi } from 'vitest';

/** Who gets their card from CHASE in a conference synced from DELEGATOR, which prints its own. */
vi.mock('#api/db/db', async () => (await import('./link/testing/pgliteDb')).pgliteDb());
vi.mock('./signingKeys', async (original) => ({
	...(await original<object>()),
	signCode: () => Promise.resolve('MUN1.code')
}));

const { db, schema } = await import('#api/db/db');
const { ownNsaCards, reprintOwnNsaCard } = await import('./nsaCards');

beforeEach(async () => {
	await db.delete(schema.conference);
	await db.insert(schema.conference).values({
		id: 'mun',
		title: 'MUN',
		endDate: new Date('2027-01-10'),
		managedByDelegator: true
	});
	await db.insert(schema.conferenceUser).values(
		[
			{ id: 'synced', userEmail: 'synced@example.org', managedByDelegator: true },
			{ id: 'local', userEmail: 'local@example.org', managedByDelegator: false }
		].map((row) => ({
			...row,
			conferenceId: 'mun',
			conferenceUserType: 'NON_STATE_ACTOR' as const
		}))
	);
});

describe('ownNsaCards in a synced conference', () => {
	it('prints for the people added here, and leaves the others to DELEGATOR', async () => {
		const cards = await ownNsaCards({ conferenceId: 'mun' });
		expect(cards.map((card) => card.conferenceUserId)).toEqual(['local']);
	});

	it('raises the card number of a person added here, and of nobody synced', async () => {
		const [before] = await ownNsaCards({ conferenceId: 'mun' });
		const card = await reprintOwnNsaCard({ conferenceId: 'mun', conferenceUserId: 'local' });
		expect(card.cardNumber).toBe(before!.cardNumber + 1);
		await expect(
			reprintOwnNsaCard({ conferenceId: 'mun', conferenceUserId: 'synced' })
		).rejects.toThrow('NSA user not found');
	});
});
