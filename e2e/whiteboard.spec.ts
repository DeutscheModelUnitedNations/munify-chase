import { test, expect } from '@playwright/test';

test.use({ actionTimeout: 8_000 });

test('the whiteboard editor opens with what is on the whiteboard', async ({ page }) => {
	await page.goto('/app/localconference/localcommittee/setup');
	await page.waitForLoadState('networkidle');
	const editor = page.getByRole('dialog').locator('[contenteditable="true"]');
	const open = page.locator('[data-tour="setup.whiteboard"]').getByRole('button').first();

	await open.click();
	await editor.fill('Lunch at noon');
	await page.getByRole('button', { name: 'Änderungen Veröffentlichen' }).click();
	await expect(editor).toBeHidden();

	await open.click();
	await expect(editor).toHaveText('Lunch at noon');
});
