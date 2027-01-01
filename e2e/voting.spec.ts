import { test, expect, type Page } from '@playwright/test';

// The chair's voting dialogs, in the offline demo conference

test.use({ actionTimeout: 8_000 });

const VOTING = '/app/localconference/localcommittee/voting';

async function startRollCallVote(page: Page) {
	await page.goto(VOTING);
	await page.waitForLoadState('networkidle');
	await page.getByText('Mündliche Abstimmung').first().click();
	await page.getByRole('button', { name: 'Abstimmung starten' }).click();
	await expect(page.getByRole('dialog')).toBeVisible();
}

test('opening the voting page again leaves a running vote alone', async ({ page }) => {
	await startRollCallVote(page);
	await page.reload();
	await page.waitForLoadState('networkidle');
	const resume = page.getByRole('button', { name: 'Abstimmung fortsetzen' });
	await expect(resume).toBeVisible();
	// Whatever would end it has run by now
	await page.waitForTimeout(500);
	await expect(resume).toBeVisible();
});

test('holding a key casts one vote', async ({ page }) => {
	await startRollCallVote(page);
	const dialog = page.getByRole('dialog');
	const cast = dialog.locator('.ph-plus-circle.text-success');
	await page.keyboard.down('l');
	await page.keyboard.down('l');
	await page.keyboard.down('l');
	await page.keyboard.up('l');
	await expect(cast).toHaveCount(1);
});

test('somebody arriving during the roll call skips nobody', async ({ page, context }) => {
	await startRollCallVote(page);
	const dialog = page.getByRole('dialog');
	const current = dialog.locator('.card-active');
	await page.keyboard.press('l');
	await expect(current).toContainText('Brasilien');

	// Egypt comes before Brazil, and is only marked present now
	const presence = await context.newPage();
	await presence.goto('/app/localconference/localcommittee/presence');
	await presence.waitForLoadState('networkidle');
	await presence
		.locator('div')
		.filter({ has: presence.getByRole('heading', { name: 'Ägypten', exact: true }) })
		.last()
		.getByRole('tab', { name: 'check' })
		.click();
	await expect(dialog.getByRole('heading', { name: 'Ägypten' })).toHaveCount(1);
	await expect(current).toContainText('Brasilien');

	// Called once the others voted
	const delegations = await dialog.getByRole('heading', { level: 3 }).count();
	for (let voted = 1; voted < delegations - 1; voted++) await page.keyboard.press('l');
	await expect(current).toContainText('Ägypten');
	await page.keyboard.press('l');
	await expect(current).toHaveCount(0);
});
