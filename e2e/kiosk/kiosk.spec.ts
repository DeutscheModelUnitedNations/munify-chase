import { AxeBuilder } from '@axe-core/playwright';
import { test, expect, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { KIOSK_CLIENT_ID, OIDC_AUTHORITY } from './env';

// A Pi display from pairing to mission control: the kiosk signs in as a display (the token
// audience the server trusts as one), an organizer assigns it on /app/displays, and the screen
// follows live, without a reload. Runs against the seeded "Dev Conference" (dev.yaml).

const CONFERENCE = 'Dev Conference';
const TV = { width: 1920, height: 1080 };

/**
 * A browser signed in as a display. A real Pi gets its tokens through the device grant, which
 * the mock provider lacks, so this takes the code flow with the display's client id instead and
 * hands the tokens to /api/kiosk/session, as the Pi's own bootstrap page does.
 */
async function kioskContext(browser: Browser, baseURL: string): Promise<BrowserContext> {
	const context = await browser.newContext({ viewport: TV, reducedMotion: 'reduce' });
	const page = await context.newPage();
	const discovery = await (
		await context.request.get(`${OIDC_AUTHORITY}/.well-known/openid-configuration`)
	).json();
	const redirectUri = `${baseURL}/e2e-kiosk-callback`;
	await page.goto(
		`${discovery.authorization_endpoint}?${new URLSearchParams({
			client_id: KIOSK_CLIENT_ID,
			redirect_uri: redirectUri,
			response_type: 'code',
			scope: 'openid profile email',
			state: 'e2e'
		})}`
	);
	// A team member of the conference, signed in on the display
	await page.locator('button[name="sub"][value="user"]').click();
	await page.waitForURL((url) => url.href.startsWith(redirectUri));
	const code = new URL(page.url()).searchParams.get('code');
	expect(code).toBeTruthy();

	const tokens = await (
		await context.request.post(discovery.token_endpoint, {
			form: {
				grant_type: 'authorization_code',
				code: code!,
				redirect_uri: redirectUri,
				client_id: KIOSK_CLIENT_ID
			}
		})
	).json();
	const session = await context.request.post('/api/kiosk/session', {
		data: {
			accessToken: tokens.access_token,
			idToken: tokens.id_token,
			expiresIn: tokens.expires_in
		}
	});
	expect(session.status()).toBe(204);
	await page.close();
	return context;
}

/** A browser signed in normally, as the global admin */
async function adminPage(browser: Browser): Promise<Page> {
	const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
	const page = await context.newPage();
	await page.goto('/app');
	await page.locator('button[name="sub"][value="admin"]').click();
	await page.waitForURL((url) => url.pathname.startsWith('/app'));
	return page;
}

/** The serious and critical WCAG 2.2 A/AA violations on the page, contrast aside */
async function violations(page: Page) {
	const { violations } = await new AxeBuilder({ page })
		.withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
		.exclude('.inspect-panel')
		.disableRules(['color-contrast'])
		.analyze();
	return violations
		.filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
		.flatMap((violation) => violation.nodes.map((node) => `${violation.id}: ${node.target}`));
}

/** Whether the page scrolls in either direction */
const scrolls = (page: Page) =>
	page.evaluate(() => {
		const root = document.scrollingElement ?? document.documentElement;
		return root.scrollHeight > window.innerHeight || root.scrollWidth > window.innerWidth;
	});

test('a display pairs, shows mission control with its own tiles, and can be revoked', async ({
	browser,
	baseURL
}) => {
	test.setTimeout(180_000);
	const deviceId = `e2e${Date.now()}`;

	// The display registers itself and asks to be paired
	const kiosk = await (await kioskContext(browser, baseURL!)).newPage();
	await kiosk.goto(`/kiosk?deviceId=${deviceId}`);
	await expect(kiosk.getByRole('heading', { name: 'Pair this display' })).toBeVisible();
	await expect(kiosk.getByText(deviceId)).toBeVisible();

	// An organizer assigns it to the conference's mission control
	const admin = await adminPage(browser);
	await admin.goto(`/app/displays?focus=${deviceId}`);
	const row = admin.locator('tr', { hasText: deviceId });
	await expect(row).toBeVisible({ timeout: 30_000 });
	await row.locator('select').first().selectOption({ label: CONFERENCE });
	await row.getByLabel('Shows').selectOption({ label: 'Mission Control' });
	await row.getByRole('button', { name: 'Save' }).click();

	// The screen follows live: committees and the default tiles, which include attendance
	await expect(kiosk.getByRole('heading', { name: 'GV', exact: true })).toBeVisible({
		timeout: 30_000
	});
	await expect(kiosk.getByRole('heading', { name: 'SC', exact: true })).toBeVisible();
	await expect(kiosk.getByText(/delegates present/)).toBeVisible();
	await expect(kiosk.getByRole('heading', { name: 'Conference at a glance' })).toHaveCount(0);
	expect(await scrolls(kiosk)).toBe(false);

	// The organizer narrows the display to one tile
	await row.getByRole('button', { name: /Choose tiles/ }).click();
	const dialog = admin.getByRole('dialog');
	for (const box of await dialog.getByRole('checkbox').all()) await box.setChecked(false);
	await dialog.getByRole('checkbox', { name: 'Conference at a glance' }).check();
	await dialog.getByRole('button', { name: 'Close' }).click();
	await expect(row.getByRole('button', { name: /Choose tiles/ })).toContainText('1');
	await row.getByRole('button', { name: 'Save' }).click();

	await expect(kiosk.getByRole('heading', { name: 'Conference at a glance' })).toBeVisible({
		timeout: 30_000
	});
	await expect(kiosk.getByText(/delegates present/)).toHaveCount(0);
	await expect(kiosk.getByRole('heading', { name: 'GV', exact: true })).toBeVisible();
	expect(await scrolls(kiosk)).toBe(false);
	expect(await violations(kiosk)).toEqual([]);

	// Revoking takes the conference off the screen
	await row.getByRole('button', { name: 'Revoke' }).click();
	await expect(kiosk.getByRole('heading', { name: 'Display revoked' })).toBeVisible({
		timeout: 30_000
	});
	await expect(kiosk.getByRole('heading', { name: 'GV', exact: true })).toHaveCount(0);
});

test('a display session cannot write', async ({ browser, baseURL }) => {
	const kiosk = await kioskContext(browser, baseURL!);
	const response = await kiosk.request.post('/api/graphql', {
		data: {
			query: 'mutation { updateConference(id: "any", title: "Hijacked") { id } }'
		}
	});
	const body = await response.json();
	expect(body.errors?.[0]?.message).toMatch(/Display kiosks are read-only/);
});
