import {
	expect,
	type Browser,
	type BrowserContext,
	type BrowserContextOptions,
	type Page
} from '@playwright/test';
import pg from 'pg';
import { randomBytes, randomInt } from 'node:crypto';
import { DATABASE_URL, KIOSK_CLIENT_ID, OIDC_AUTHORITY } from './env';

// What the kiosk specs share: signing in as a display or an organizer, pairing, and the database

export const CONFERENCE = 'Dev Conference';
const TV = { width: 1920, height: 1080 };

/** Runs one statement on the suite's database */
export async function sql(query: string, values: unknown[] = []) {
	const db = new pg.Client({ connectionString: DATABASE_URL });
	await db.connect();
	try {
		return await db.query(query, values);
	} finally {
		await db.end();
	}
}

type Tokens = { access_token: string; id_token: string; expires_in: number };

/** What a Pi keeps: the id it shows on screen, and the secret that proves it is that display */
type Identity = { id: string; secret: string };

const NANOID_ALPHABET = '6789BCDFGHJKLMNPQRTWbcdfghjkmnpqrtwz';

/** A new display's identity, as chase-kiosk-helper.py makes it */
export const newIdentity = (id?: string): Identity => ({
	id: id ?? Array.from({ length: 30 }, () => NANOID_ALPHABET[randomInt(36)]).join(''),
	secret: randomBytes(32).toString('base64url')
});

/** A user of oidc-mock.yaml by `sub`, or anyone else by their claims */
type Person = string | { sub: string; [claim: string]: unknown };

/** Signs in on the mock provider's login page */
async function signInAs(page: Page, person: Person) {
	if (typeof person === 'string') {
		await page.locator(`button[name="sub"][value="${person}"]`).click();
		return;
	}
	const { sub, ...claims } = person;
	await page.getByText('Sign in with custom claims').click();
	await page.locator('#custom_sub').fill(sub);
	await page.locator('#custom_claims').fill(JSON.stringify(claims));
	await page.locator('button[name="custom"]').click();
}

/**
 * A display's tokens. A real Pi gets them through the device grant, which the mock provider
 * lacks, so this takes the code flow with the display's client id instead.
 */
export async function kioskTokens(
	context: BrowserContext,
	baseURL: string,
	sub: Person = 'user'
): Promise<Tokens> {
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
	// By default a team member of the conference, signed in on the display
	await signInAs(page, sub);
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

/**
 * A browser signed in as a display, its tokens and its identity handed to /api/kiosk/session as
 * the Pi does. Without an identity it is a display session that is no display in particular.
 */
export async function kioskContext(
	browser: Browser,
	baseURL: string,
	{ sub, display }: { sub?: Person; display?: Identity } = {}
): Promise<BrowserContext> {
	const context = await browser.newContext({ viewport: TV, reducedMotion: 'reduce' });
	const tokens = await kioskTokens(context, baseURL, sub);
	const session = await context.request.post('/api/kiosk/session', {
		data: {
			accessToken: tokens.access_token,
			idToken: tokens.id_token,
			expiresIn: tokens.expires_in,
			...(display && { deviceId: display.id, deviceSecret: display.secret })
		}
	});
	expect(session.status()).toBe(204);
	return context;
}

/** A browser signed in normally, by default as the global admin */
export async function adminPage(
	browser: Browser,
	{ sub = 'admin', ...options }: { sub?: Person } & BrowserContextOptions = {}
): Promise<Page> {
	const context = await browser.newContext({
		viewport: { width: 1440, height: 1000 },
		...options
	});
	const page = await context.newPage();
	await page.goto('/app');
	await signInAs(page, sub);
	await page.waitForURL((url) => url.pathname.startsWith('/app'));
	return page;
}

/** A display's page, open on /kiosk as the Pi opens it */
export async function openDisplay(browser: Browser, baseURL: string, display: Identity) {
	const kiosk = await (await kioskContext(browser, baseURL, { display })).newPage();
	await kiosk.goto(`/kiosk?deviceId=${display.id}`);
	return kiosk;
}

/**
 * A new display, paired: it registers itself and asks to be paired, then an organizer assigns it
 * to the conference to show `shows` (an option of the Shows select). Its page, identity, and the
 * organizer's row of it on /app/displays.
 */
export async function pairDisplay(browser: Browser, baseURL: string, shows: string) {
	const display = newIdentity();
	const kiosk = await openDisplay(browser, baseURL, display);
	await expect(kiosk.getByRole('heading', { name: 'Pair this display' })).toBeVisible();
	await expect(kiosk.getByText(display.id)).toBeVisible();
	// The organizer scans the QR once the display registered, as on a real one: a list loaded
	// before can miss the registration
	await expect.poll(() => registered(display.id), { timeout: 30_000 }).toBe(true);

	const admin = await adminPage(browser);
	await admin.goto(`/app/displays?focus=${display.id}`);
	const row = admin.locator('tr', { hasText: display.id });
	await expect(row).toBeVisible({ timeout: 30_000 });
	await row.locator('select').first().selectOption({ label: CONFERENCE });
	await row.getByLabel('Shows').selectOption({ label: shows });
	await row.getByRole('button', { name: 'Save' }).click();
	await expect(row.getByRole('button', { name: 'Save' })).toBeDisabled();
	return { kiosk, admin, row, display };
}

/** Whether a display with this id registered and holds its row */
async function registered(id: string) {
	const { rowCount } = await sql(
		'select 1 from display_device where id = $1 and secret_hash is not null',
		[id]
	);
	return rowCount === 1;
}

/** The titles of the conferences the page's session reads */
export async function conferenceTitles(page: Page) {
	const data = await graphql(page, '{ conferences { title } }');
	return data.conferences.map((conference: { title: string }) => conference.title);
}

/** The data of a GraphQL query sent with the page's session */
export async function graphql(page: Page, query: string) {
	const body = await (await page.request.post('/api/graphql', { data: { query } })).json();
	expect(body.errors).toBeUndefined();
	return body.data;
}
