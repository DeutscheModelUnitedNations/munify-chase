import { AxeBuilder } from '@axe-core/playwright';
import { test, expect, type Browser, type BrowserContext, type Page } from '@playwright/test';
import { createClient } from 'graphql-ws';
import WebSocket from 'ws';
import pg from 'pg';
import { randomBytes, randomInt } from 'node:crypto';
import { DATABASE_URL, KIOSK_CLIENT_ID, OIDC_AUTHORITY } from './env';

// A Pi display from pairing to mission control: the kiosk signs in as a display (the token
// audience the server trusts as one), an organizer assigns it on /app/displays, and the screen
// follows live, without a reload. Runs against the seeded "Dev Conference" (dev.yaml).

const CONFERENCE = 'Dev Conference';
/** A write any signed-in person may try; a display must be refused before it runs */
const HIJACK = 'mutation { updateConference(id: "any", title: "Hijacked") { id } }';
const READ_ONLY = /Display kiosks are read-only/;
const TV = { width: 1920, height: 1080 };

type Tokens = { access_token: string; id_token: string; expires_in: number };

/** What a Pi keeps: the id it shows on screen, and the secret that proves it is that display */
type Identity = { id: string; secret: string };

const NANOID_ALPHABET = '6789BCDFGHJKLMNPQRTWbcdfghjkmnpqrtwz';

/** A new display's identity, as chase-kiosk-helper.py makes it */
const newIdentity = (id?: string): Identity => ({
	id: id ?? Array.from({ length: 30 }, () => NANOID_ALPHABET[randomInt(36)]).join(''),
	secret: randomBytes(32).toString('base64url')
});

/**
 * A display's tokens. A real Pi gets them through the device grant, which the mock provider
 * lacks, so this takes the code flow with the display's client id instead.
 */
async function kioskTokens(
	context: BrowserContext,
	baseURL: string,
	sub = 'user'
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
	await page.locator(`button[name="sub"][value="${sub}"]`).click();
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
async function kioskContext(
	browser: Browser,
	baseURL: string,
	{ sub, display }: { sub?: string; display?: Identity } = {}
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

/** A display's page, open on /kiosk as the Pi opens it */
async function openDisplay(browser: Browser, baseURL: string, display: Identity) {
	const kiosk = await (await kioskContext(browser, baseURL, { display })).newPage();
	await kiosk.goto(`/kiosk?deviceId=${display.id}`);
	return kiosk;
}

/**
 * A new display, paired: it registers itself and asks to be paired, then an organizer assigns it
 * to the conference to show `shows` (an option of the Shows select). Its page, identity, and the
 * organizer's row of it on /app/displays.
 */
async function pairDisplay(browser: Browser, baseURL: string, shows: string) {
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
	const db = new pg.Client({ connectionString: DATABASE_URL });
	await db.connect();
	try {
		const { rowCount } = await db.query(
			'select 1 from display_device where id = $1 and secret_hash is not null',
			[id]
		);
		return rowCount === 1;
	} finally {
		await db.end();
	}
}

/** The titles of the conferences the page's session reads */
async function conferenceTitles(page: Page) {
	const data = await graphql(page, '{ conferences { title } }');
	return data.conferences.map((conference: { title: string }) => conference.title);
}

/** The data of a GraphQL query sent with the page's session */
async function graphql(page: Page, query: string) {
	const body = await (await page.request.post('/api/graphql', { data: { query } })).json();
	expect(body.errors).toBeUndefined();
	return body.data;
}

test('a display pairs, shows mission control with its own tiles, and can be revoked', async ({
	browser,
	baseURL
}) => {
	test.setTimeout(180_000);
	const { kiosk, admin, row } = await pairDisplay(browser, baseURL!, 'Mission Control');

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

test("a display reads what its committee's screen shows, and nobody's account", async ({
	browser,
	baseURL
}) => {
	test.setTimeout(120_000);
	// A delegate's pending request in the General Assembly, which the presentation shows
	const requestId = `e2erequest${Date.now()}`;
	const db = new pg.Client({ connectionString: DATABASE_URL });
	await db.connect();
	try {
		await db.query(
			`insert into request_type (id, conference_id, name, priority)
			 select $1, c.conference_id, 'Point of order', 1 from committee c where c.abbreviation = 'GV'
			 on conflict do nothing`,
			[`e2etype${requestId}`]
		);
		await db.query(
			`insert into request (id, committee_id, request_type_id, committee_member_id)
			 select $1, c.id, $2, (select id from committee_member where committee_id = c.id limit 1)
			 from committee c where c.abbreviation = 'GV'`,
			[requestId, `e2etype${requestId}`]
		);
		// And one the delegate filed themselves, which names only their conference user
		await db.query(
			`insert into request (id, committee_id, request_type_id, conference_user_id)
			 select $1, c.id, $2, (
			   select cu.id from conference_user cu
			   join committee_member cm on cm.id = cu.committee_member_id
			   where cm.committee_id = c.id
			     and cm.id <> (select id from committee_member where committee_id = c.id limit 1)
			   limit 1)
			 from committee c where c.abbreviation = 'GV'`,
			[`${requestId}self`, `e2etype${requestId}`]
		);
		// The display's own user is on the team of another conference as well, which has no display
		await db.query(
			`insert into conference (id, title) values ($1, 'Other Conference') on conflict do nothing`,
			['e2eotherconference']
		);
		await db.query(
			`insert into conference_user (id, conference_id, user_email, conference_user_type)
			 values ($1, $2, 'user@dmun.de', 'TEAM') on conflict do nothing`,
			['e2eotherteam', 'e2eotherconference']
		);
	} finally {
		await db.end();
	}

	const { kiosk } = await pairDisplay(browser, baseURL!, 'GV — General Assembly');
	await expect(kiosk.getByText('Boosting climate adaptation financing').first()).toBeVisible({
		timeout: 30_000
	});

	const data = await graphql(
		kiosk,
		`
			{
				requests {
					id
					committeeMember {
						id
					}
					conferenceUser {
						committeeMember {
							id
						}
					}
				}
				conferences {
					title
				}
			}
		`
	);
	type Seated = { id: string; committeeMember?: { id: string } | null };
	const requests: (Seated & { conferenceUser?: { committeeMember?: { id: string } | null } })[] =
		data.requests;
	const seatOf = (id: string) => {
		const request = requests.find((candidate) => candidate.id === id);
		return request?.committeeMember?.id ?? request?.conferenceUser?.committeeMember?.id;
	};
	// Both requests show under their seat, the delegate's own through their conference user
	expect(seatOf(requestId)).toBeTruthy();
	expect(seatOf(`${requestId}self`)).toBeTruthy();
	expect(data.conferences.map((conference: { title: string }) => conference.title)).toEqual([
		CONFERENCE
	]);

	// The people of the conference stay off a display: it reads their seat links...
	const seats = await graphql(kiosk, '{ conferenceUsers { id committeeMemberId } }');
	expect(seats.conferenceUsers.length).toBeGreaterThan(0);
	// ...but no email or name: withheld columns read as null, or fail where they can't be null
	for (const field of ['userEmail', 'name']) {
		const people = await kiosk.request.post('/api/graphql', {
			data: { query: `{ conferenceUsers { id ${field} } }` }
		});
		const body: { data: { conferenceUsers: Record<string, unknown>[] } | null } =
			await people.json();
		for (const person of body.data?.conferenceUsers ?? []) expect(person[field]).toBeNull();
		expect(JSON.stringify(body)).not.toContain('@');
	}
});

test('a delegate cannot set up a display', async ({ browser, baseURL }) => {
	const display = newIdentity();
	const delegate = await (
		await kioskContext(browser, baseURL!, { sub: 'gv.de', display })
	).newPage();
	const response = await delegate.request.post('/api/graphql', {
		data: { query: `mutation { registerDisplayDevice(id: "${display.id}") { id } }` }
	});
	expect(await response.text()).toContain('Only team members and admins can set up a display');
});

test('the id on screen does not take a display over', async ({ browser, baseURL }) => {
	test.setTimeout(120_000);
	const { kiosk, admin, display } = await pairDisplay(browser, baseURL!, 'Mission Control');
	await expect.poll(() => conferenceTitles(kiosk)).toEqual([CONFERENCE]);

	// Not even a global admin learns anything of the secret's hash, by reading or by filtering
	const own = `where: { id: { eq: "${display.id}" } }`;
	const read = await graphql(admin, `{ displayDevices(${own}) { id secretHash paired } }`);
	expect(read.displayDevices).toEqual([{ id: display.id, secretHash: null, paired: true }]);
	const filtered = await graphql(
		admin,
		`{ a: displayDevices(where: { id: { eq: "${display.id}" }, secretHash: { isNotNull: true } }) { id }
		   b: displayDevices(where: { id: { eq: "${display.id}" }, secretHash: { like: "%" } }) { id } }`
	);
	expect(filtered).toEqual({ a: [], b: [] });

	// Someone who saw the id signs in a display of their own with it, even a team member
	const intruder = await (
		await kioskContext(browser, baseURL!, { display: newIdentity(display.id) })
	).newPage();
	const response = await intruder.request.post('/api/graphql', {
		data: { query: `mutation { registerDisplayDevice(id: "${display.id}") { id } }` }
	});
	expect((await response.json()).errors?.length).toBeGreaterThan(0);
	expect(await conferenceTitles(intruder)).toEqual([]);
	// The real display goes on as before
	expect(await conferenceTitles(kiosk)).toEqual([CONFERENCE]);
});

test("revoking a display cuts that display off, not its person's others", async ({
	browser,
	baseURL
}) => {
	test.setTimeout(180_000);
	const first = await pairDisplay(browser, baseURL!, 'Mission Control');
	const second = await pairDisplay(browser, baseURL!, 'Mission Control');
	await expect.poll(() => conferenceTitles(first.kiosk)).toEqual([CONFERENCE]);

	await first.row.getByRole('button', { name: 'Revoke' }).click();
	await expect.poll(() => conferenceTitles(first.kiosk)).toEqual([]);
	expect(await conferenceTitles(second.kiosk)).toEqual([CONFERENCE]);
});

test('reset pairing hands a display to its re-flashed Pi, settings and all', async ({
	browser,
	baseURL
}) => {
	test.setTimeout(180_000);
	const { kiosk, admin, row, display } = await pairDisplay(browser, baseURL!, 'Mission Control');
	await expect(kiosk.getByRole('heading', { name: 'GV', exact: true })).toBeVisible({
		timeout: 30_000
	});

	// The SD card is re-flashed: same id from the board's serial, a new secret
	const reflashed = { id: display.id, secret: newIdentity().secret };
	const before = await openDisplay(browser, baseURL!, reflashed);
	await expect(before.getByRole('heading', { name: 'Pair this display' })).toBeVisible();
	// Its registration was refused: the row keeps the old SD card's secret
	await before.waitForLoadState('networkidle');
	expect(await conferenceTitles(before)).toEqual([]);
	await expect(row).not.toContainText('Waiting to pair');

	admin.once('dialog', (dialog) => dialog.accept());
	await row.getByRole('button', { name: 'Reset pairing' }).click();
	await expect(row).toContainText('Waiting to pair');
	// The old SD card's secret reads nothing any more
	await expect.poll(() => conferenceTitles(kiosk)).toEqual([]);

	// The re-flashed Pi, still on its pairing screen, retries (every 15 s) and shows what the
	// display showed before, without a restart
	await expect(before.getByRole('heading', { name: 'GV', exact: true })).toBeVisible({
		timeout: 30_000
	});
	expect(await conferenceTitles(before)).toEqual([CONFERENCE]);
	await expect(row).not.toContainText('Waiting to pair');
});

test('the SD card a reset replaced never pairs again', async ({ browser, baseURL }) => {
	test.setTimeout(120_000);
	const { kiosk, admin, row, display } = await pairDisplay(browser, baseURL!, 'Mission Control');
	await expect.poll(() => conferenceTitles(kiosk)).toEqual([CONFERENCE]);

	admin.once('dialog', (dialog) => dialog.accept());
	await row.getByRole('button', { name: 'Reset pairing' }).click();
	await expect(row).toContainText('Waiting to pair');

	// The old card, still signed in by staff, tries to take the waiting row back
	const register = `mutation { registerDisplayDevice(id: "${display.id}") { id } }`;
	const old = await (
		await kiosk.request.post('/api/graphql', { data: { query: register } })
	).json();
	expect(old.errors?.length).toBeGreaterThan(0);
	expect(await conferenceTitles(kiosk)).toEqual([]);
	await expect(row).toContainText('Waiting to pair');

	// Its replacement pairs
	const replacement = await openDisplay(browser, baseURL!, newIdentity(display.id));
	await expect.poll(() => conferenceTitles(replacement), { timeout: 30_000 }).toEqual([CONFERENCE]);
	await expect(row).not.toContainText('Waiting to pair');
});

/** Every committee in a suspension until two hours from now; that time, as `timeZone` shows it */
async function suspendCommittees(timeZone: string) {
	const until = new Date(Date.now() + 2 * 60 * 60 * 1000);
	const db = new pg.Client({ connectionString: DATABASE_URL });
	await db.connect();
	try {
		// The column has no zone and holds UTC: pg would send a Date in the machine's own zone
		await db.query("update committee set status = 'SUSPENSION', status_until = $1", [
			until.toISOString()
		]);
	} finally {
		await db.end();
	}
	return until.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit', timeZone });
}

/** As the organizer, sets the display's timezone */
async function setTimezone(admin: Page, id: string, timezone: string) {
	return (
		await admin.request.post('/api/graphql', {
			data: {
				query: `mutation { assignDisplayDevice(id: "${id}", timezone: "${timezone}") { id } }`
			}
		})
	).json();
}

// A far away zone, neither the browser's nor UTC: its times stand out
const ZONE = 'Pacific/Kiritimati';

for (const shows of ['GV — General Assembly', 'Mission Control']) {
	test(`a display set to ${shows} shows deadlines in its own timezone`, async ({
		browser,
		baseURL
	}) => {
		test.setTimeout(120_000);
		const until = await suspendCommittees(ZONE);
		const { kiosk, admin, display } = await pairDisplay(browser, baseURL!, shows);
		expect((await setTimezone(admin, display.id, ZONE)).errors).toBeUndefined();
		await expect(kiosk.getByText(until).first()).toBeVisible({ timeout: 30_000 });
	});
}

test('an unknown timezone is refused, and one stored anyway does not take a display down', async ({
	browser,
	baseURL
}) => {
	test.setTimeout(120_000);
	const { kiosk, admin, display } = await pairDisplay(browser, baseURL!, 'All committees');
	const refused = await setTimezone(admin, display.id, 'Europe/Berln');
	expect(refused.errors?.[0]?.message).toMatch(/Unknown timezone/);

	// As from before the check, or a name only another browser knows
	const db = new pg.Client({ connectionString: DATABASE_URL });
	await db.connect();
	try {
		await db.query("update display_device set timezone = 'Europe/Berln' where id = $1", [
			display.id
		]);
	} finally {
		await db.end();
	}
	await kiosk.reload();
	await expect(kiosk.getByRole('heading', { name: 'GV', exact: true })).toBeVisible({
		timeout: 30_000
	});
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
