import { test, expect, type Page } from '@playwright/test';
import { drizzle } from 'drizzle-orm/node-postgres';
import { eq } from 'drizzle-orm';
import * as schema from '../src/api/db/schema';
import { relations } from '../src/api/db/relations';

// A conference synced from DELEGATOR, which knows observer states only as NSAs: the global admin
// turns its Holy See NSA into an observer state in Mission Control, seats its people and turns it
// back. The rows are written here as the sync writes them (no DELEGATOR runs in the tests); that
// the sync keeps the conversion is `src/api/services/link/reconcile.db.test.ts`. Needs a migrated
// database (`DATABASE_URL`, CI's e2e job). Locale is German (playwright.config.ts).

const db = drizzle(
	process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/postgres',
	{ relations }
);

const run = Date.now().toString(36);
const id = (name: string) => `e2e-${run}-${name}`;
const CONFERENCE = id('conf');
const VATICAN = id('role-vatican');
const GA = id('ga');
const HRC = id('hrc');
const CONFIG = `/app/${CONFERENCE}/mission-control/config`;

const managed = { managedByDelegator: true };

test.describe('an observer state made of a DELEGATOR NSA', () => {
	// one conference, converted, seated and turned back in turn
	test.describe.configure({ mode: 'serial' });

	test.beforeAll(async () => {
		await db.insert(schema.conference).values({
			id: CONFERENCE,
			title: `Linked observers ${run}`,
			startDate: new Date('2027-03-01'),
			endDate: new Date('2027-03-04'),
			...managed
		});
		await db.insert(schema.committee).values([
			{
				id: GA,
				conferenceId: CONFERENCE,
				name: 'General Assembly',
				abbreviation: 'GA',
				...managed
			},
			{
				id: HRC,
				conferenceId: CONFERENCE,
				name: 'Human Rights Council',
				abbreviation: 'HRC',
				...managed
			}
		]);
		await db.insert(schema.representation).values({
			id: VATICAN,
			conferenceId: CONFERENCE,
			type: 'NSA',
			name: 'Holy See',
			icon: 'church',
			...managed
		});
		await db.insert(schema.conferenceMember).values({
			id: id('del-vatican'),
			conferenceId: CONFERENCE,
			representationId: VATICAN,
			...managed
		});
		await db.insert(schema.conferenceUser).values(
			['Anna', 'Ben'].map((name) => ({
				id: id(`dm-${name}`),
				conferenceId: CONFERENCE,
				conferenceUserType: 'NON_STATE_ACTOR' as const,
				userEmail: `${run}-${name.toLowerCase()}@example.org`,
				name: `${name} Doe`,
				conferenceMemberId: id('del-vatican'),
				...managed
			}))
		);
	});

	test.afterAll(async () => {
		await db.delete(schema.conference).where(eq(schema.conference.id, CONFERENCE));
		await db.$client.end();
	});

	/** Mission Control of the linked conference, signed in as the global admin, on a tab */
	async function openTab(page: Page, tab: string) {
		await page.goto('/app');
		await page.getByRole('button', { name: 'Global Admin John Doe' }).click();
		await page.waitForLoadState('networkidle');
		await page.goto(CONFIG);
		await page.waitForLoadState('networkidle');
		await page.getByRole('tab', { name: tab }).click();
	}

	const user = (name: string) =>
		db.query.conferenceUser.findFirst({ where: { id: id(`dm-${name}`) } });

	test('converts the NSA, keeping the conversion for the sync', async ({ page }) => {
		await openTab(page, 'Nichtstaatliche Akteure');
		await page.getByRole('button', { name: 'In Beobachterstaat umwandeln' }).click();
		const dialog = page.getByRole('dialog', { name: 'In Beobachterstaat umwandeln: Holy See' });
		// the admin learns why CHASE converts what DELEGATOR has as an NSA
		await expect(dialog.getByText(/Dieser NSA kommt aus dem DELEGATOR/)).toBeVisible();

		await dialog.getByRole('textbox').fill('VA');
		await dialog.getByRole('combobox').nth(0).selectOption({ label: 'GA: General Assembly' });
		await dialog.getByRole('combobox').nth(1).selectOption({ label: 'HRC: Human Rights Council' });
		page.once('dialog', (confirm) => void confirm.accept());
		await dialog.getByRole('button', { name: 'In Beobachterstaat umwandeln' }).click();
		await expect(dialog).toBeHidden();

		await page.getByRole('tab', { name: 'Delegationen' }).click();
		const row = page.getByRole('row', { name: /Vatikanstadt/ });
		await expect(row).toContainText('Beobachterstaat');
		await expect(row).toContainText('NSA im DELEGATOR');

		// kept for every later sync, with the seats under the ids the sync gives them
		await expect
			.poll(() => db.query.observerConversion.findFirst({ where: { id: VATICAN } }))
			.toMatchObject({ alpha2Code: 'va', alpha3Code: 'vat' });
		expect(await user('Anna')).toMatchObject({
			conferenceUserType: 'DELEGATE',
			conferenceMemberId: null,
			committeeMemberId: `${VATICAN}_${GA}`
		});
		expect((await user('Ben'))?.committeeMemberId).toBe(`${VATICAN}_${HRC}`);
	});

	test('seats its people where the admin picks, or nowhere', async ({ page }) => {
		await openTab(page, 'Delegationen');
		const row = page.getByRole('row', { name: /Vatikanstadt/ });
		await row.getByRole('button', { name: 'Gremien des Beobachterstaats' }).click();
		const dialog = page.getByRole('dialog', { name: /Gremien des Beobachterstaats/ });

		const anna = dialog.locator('label', { hasText: 'Anna Doe' }).getByRole('combobox');
		await expect(anna).toHaveValue(GA);
		await anna.selectOption({ label: 'Kein Gremium' });
		await expect(row).toContainText('1 ohne Gremium');
		await expect.poll(async () => (await user('Anna'))?.conferenceUserType).toBe('SPECTATOR');

		await anna.selectOption({ label: 'HRC: Human Rights Council' });
		await expect(row).not.toContainText('ohne Gremium');
		await expect
			.poll(async () => (await user('Anna'))?.committeeMemberId)
			.toBe(`${VATICAN}_${HRC}`);
		// nobody sits in the GA any more, so the observer state has no seat there
		await expect
			.poll(() => db.query.committeeMember.findFirst({ where: { id: `${VATICAN}_${GA}` } }))
			.toBeUndefined();
	});

	test('turns back into the NSA DELEGATOR has', async ({ page }) => {
		await openTab(page, 'Delegationen');
		const row = page.getByRole('row', { name: /Vatikanstadt/ });
		page.once('dialog', (confirm) => void confirm.accept());
		await row
			.getByRole('button', { name: 'Zurück in einen nichtstaatlichen Akteur verwandeln' })
			.click();
		// the next sync brings the NSA back; until then the row is an observer state of CHASE's own
		await expect(row).not.toContainText('NSA im DELEGATOR');
		await expect
			.poll(() => db.query.observerConversion.findFirst({ where: { id: VATICAN } }))
			.toBeUndefined();
		expect(await db.query.observerSeat.findMany({ where: { conversionId: VATICAN } })).toEqual([]);
	});
});
