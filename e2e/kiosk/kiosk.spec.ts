import { AxeBuilder } from '@axe-core/playwright';
import { test, expect, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { createClient } from 'graphql-ws';
import WebSocket from 'ws';
import { KIOSK_CLIENT_ID, OIDC_AUTHORITY } from './env';

// A Pi display from pairing to mission control: the kiosk signs in as a display (the token
// audience the server trusts as one), an organizer assigns it on /app/displays, and the screen
// follows live, without a reload. Runs against the seeded "Dev Conference" (dev.yaml).

const CONFERENCE = 'Dev Conference';
/** A write any signed-in person may try; a display must be refused before it runs */
const HIJACK = 'mutation { updateConference(id: "any", title: "Hijacked") { id } }';
const READ_ONLY = /Display kiosks are read-only/;
const TV = { width: 1920, height: 1080 };

type Tokens = { access_token: string; id_token: string; expires_in: number };

/**
 * A display's tokens. A real Pi gets them through the device grant, which the mock provider
 * lacks, so this takes the code flow with the display's client id instead.
 */
async function kioskTokens(context: BrowserContext, baseURL: string): Promise<Tokens> {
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
	await page.close();

	const response = await context.request.post(discovery.token_endpoint, {
		form: {
			grant_type: 'authorization_code',
			code: code!,
			redirect_uri: redirectUri,
			client_id: KIOSK_CLIENT_ID
		}
	});
	expect(response.ok()).toBe(true);
	return response.json();
}

/** A browser signed in as a display, its tokens handed to /api/kiosk/session as the Pi does */
async function kioskContext(browser: Browser, baseURL: string): Promise<BrowserContext> {
	const context = await browser.newContext({ viewport: TV, reducedMotion: 'reduce' });
	const tokens = await kioskTokens(context, baseURL);
	const session = await context.request.post('/api/kiosk/session', {
		data: {
			accessToken: tokens.access_token,
			idToken: tokens.id_token,
			expiresIn: tokens.expires_in
		}
	});
	expect(session.status()).toBe(204);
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
	const response = await kiosk.request.post('/api/graphql', { data: { query: HIJACK } });
	const body = await response.json();
	expect(body.errors?.[0]?.message).toMatch(READ_ONLY);
});

/** The errors of a mutation sent over the GraphQL WebSocket, signed in as `bearer` */
async function wsMutationErrors(
	baseURL: string,
	bearer: string,
	via: 'connectionParams' | 'upgradeHeader'
) {
	const url = `${baseURL.replace(/^http/, 'ws')}/api/graphql`;
	const authorization = `Bearer ${bearer}`;
	const client = createClient({
		url,
		lazy: false,
		retryAttempts: 0,
		connectionParams: via === 'connectionParams' ? { Authorization: authorization } : {},
		webSocketImpl:
			via === 'upgradeHeader'
				? class extends WebSocket {
						constructor(address: string, protocols?: string | string[]) {
							super(address, protocols, { headers: { authorization } });
						}
					}
				: WebSocket
	});
	try {
		return await new Promise<string[]>((resolve, reject) => {
			client.subscribe(
				{ query: HIJACK },
				{
					next: (result) => resolve((result.errors ?? []).map((error) => error.message)),
					error: (error) => {
						if (Array.isArray(error)) resolve(error.map((e: { message: string }) => e.message));
						// A refused connection closes the socket, with the reason as its message
						else if (error && typeof error === 'object' && 'code' in error)
							resolve([`closed ${error.code}: ${(error as { reason?: string }).reason ?? ''}`]);
						else reject(error);
					},
					complete: () => resolve([])
				}
			);
		});
	} finally {
		await client.dispose();
	}
}

/**
 * What a display's token sent as a bearer token may get: refused outright (the sign in only
 * accepts tokens issued to CHASE itself: 401 over HTTP, 4403 on the WebSocket), or, should that
 * ever loosen, recognized as a display's and read-only (kioskOIDC.ts). Never a write with the
 * full rights of whoever paired the display.
 */
const REFUSED_OR_READ_ONLY = /Display kiosks are read-only|Invalid bearer token|closed 4403/;

test.describe('a display token sent as a bearer token cannot write', () => {
	test('over HTTP', async ({ browser, baseURL, playwright }) => {
		const context = await browser.newContext();
		const tokens = await kioskTokens(context, baseURL!);
		// A fresh client without the browser's cookies, only the Authorization header
		const api = await playwright.request.newContext({ baseURL });
		const response = await api.post('/api/graphql', {
			headers: { authorization: `Bearer ${tokens.access_token}` },
			data: { query: HIJACK }
		});
		expect(await response.text()).toMatch(REFUSED_OR_READ_ONLY);
		await api.dispose();
	});

	for (const via of ['connectionParams', 'upgradeHeader'] as const) {
		test(`over the WebSocket, in the ${via}`, async ({ browser, baseURL }) => {
			const context = await browser.newContext();
			const tokens = await kioskTokens(context, baseURL!);
			const errors = await wsMutationErrors(baseURL!, tokens.access_token, via);
			expect(errors.join('\n')).toMatch(REFUSED_OR_READ_ONLY);
		});
	}
});
