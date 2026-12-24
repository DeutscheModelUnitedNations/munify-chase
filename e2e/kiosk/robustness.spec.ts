import { test, expect, type Page } from '@playwright/test';
import { HocuspocusProvider, HocuspocusProviderWebsocket } from '@hocuspocus/provider';
import { rmSync, writeFileSync } from 'node:fs';
import WebSocket from 'ws';
import {
	adminPage,
	CONFERENCE,
	conferenceTitles,
	graphql,
	kioskContext,
	newIdentity,
	pairDisplay,
	sql
} from './helpers';
import { OUTAGE_FILE } from './env';

// What went wrong around a display once, kept from coming back: outages it has to survive on its
// own, browsers and organizers other than the ones it was built with, and what it may read.

/** A display waiting for an organizer, as if it had just registered */
async function waitingDisplay() {
	const { id } = newIdentity();
	await sql('insert into display_device (id) values ($1)', [id]);
	return id;
}

const rowOf = (admin: Page, id: string) => admin.locator('tr', { hasText: id });

test('displays are listed in a browser that counts UTC among its timezones', async ({
	browser
}) => {
	const id = await waitingDisplay();
	const admin = await adminPage(browser);
	// Safari and Firefox do, Chromium leaves it out
	await admin.addInitScript(() => {
		const supported = Intl.supportedValuesOf.bind(Intl);
		Intl.supportedValuesOf = (key) =>
			key === 'timeZone'
				? [...supported(key).filter((zone) => zone !== 'UTC'), 'UTC']
				: supported(key);
	});
	await admin.goto('/app/displays');
	await expect(rowOf(admin, id)).toBeVisible({ timeout: 30_000 });
	await expect(rowOf(admin, id).locator('option[value="UTC"]')).toHaveCount(1);
});

test("assigning a display gives it the organizer's timezone unless one is chosen", async ({
	browser
}) => {
	const id = await waitingDisplay();
	const admin = await adminPage(browser, { timezoneId: 'America/Bogota' });
	await admin.goto('/app/displays');
	const row = rowOf(admin, id);
	const conference = row.locator('select').first();
	const timezone = row.locator('select').last();
	await conference.selectOption({ label: CONFERENCE });
	await expect(timezone).toHaveValue('America/Bogota');

	// Another choice stays, also when the conference changes
	await timezone.selectOption('Europe/Lisbon');
	await conference.selectOption('');
	await conference.selectOption({ label: CONFERENCE });
	await expect(timezone).toHaveValue('Europe/Lisbon');

	await row.getByRole('button', { name: 'Save' }).click();
	await expect(row.getByRole('button', { name: 'Save' })).toBeDisabled();
	const { rows } = await sql('select timezone from display_device where id = $1', [id]);
	expect(rows).toEqual([{ timezone: 'Europe/Lisbon' }]);
});

/** Whether the live document of a paper opens with the page's session */
async function opensPaper(page: Page, baseURL: string, paperId: string) {
	const cookie = (await page.context().cookies(baseURL))
		.map(({ name, value }) => `${name}=${value}`)
		.join('; ');
	const socket = new HocuspocusProviderWebsocket({
		url: `${baseURL.replace(/^http/, 'ws')}/api/docs`,
		WebSocketPolyfill: class extends WebSocket {
			constructor(address: string) {
				super(address, { headers: { cookie } });
			}
		}
	});
	try {
		return await new Promise<boolean>((resolve) => {
			const provider = new HocuspocusProvider({
				websocketProvider: socket,
				name: paperId,
				token: 'cookie',
				onSynced: () => resolve(true),
				onAuthenticationFailed: () => resolve(false)
			});
			provider.attach();
		});
	} finally {
		socket.destroy();
	}
}

test('a display reads submitted papers, never an unfinished one', async ({ browser, baseURL }) => {
	test.setTimeout(120_000);
	const { kiosk } = await pairDisplay(browser, baseURL!, 'All committees');
	await expect.poll(() => conferenceTitles(kiosk)).toEqual([CONFERENCE]);

	const { rows } = await sql(
		`select status, min(id) as id from resolution_paper
		 where status in ('WORKING_PAPER', 'SUBMITTED') group by status`
	);
	const ids = Object.fromEntries(rows.map(({ status, id }) => [status, id]));
	expect(ids.WORKING_PAPER && ids.SUBMITTED).toBeTruthy();

	const { resolutionPapers } = await graphql(kiosk, '{ resolutionPapers { id status } }');
	const statuses = resolutionPapers.map((paper: { status: string }) => paper.status);
	expect(statuses).toContain('SUBMITTED');
	expect(statuses).not.toContain('WORKING_PAPER');

	expect(await opensPaper(kiosk, baseURL!, ids.SUBMITTED)).toBe(true);
	expect(await opensPaper(kiosk, baseURL!, ids.WORKING_PAPER)).toBe(false);
});

test('signing in a display keeps the access of someone whose address has capitals', async ({
	browser,
	baseURL
}) => {
	// The provider hands out the address as the person typed it, CHASE knows it in lower case
	const person = {
		sub: 'capitals',
		email: 'Max.Muster@Example.org',
		given_name: 'Max',
		family_name: 'Muster'
	};
	await sql(
		`insert into conference_user (id, conference_id, user_email, conference_user_type)
		 select 'e2ecapitals', id, 'max.muster@example.org', 'TEAM' from conference where title = $1
		 on conflict do nothing`,
		[CONFERENCE]
	);
	const web = await adminPage(browser, { sub: person });
	expect(await conferenceTitles(web)).toEqual([CONFERENCE]);

	const display = await kioskContext(browser, baseURL!, { sub: person, display: newIdentity() });
	await display.request.get('/api/keepalive');
	expect(await conferenceTitles(web)).toEqual([CONFERENCE]);
});

test("a display stays connected while the sign-in provider's keys are unavailable", async ({
	browser,
	baseURL
}) => {
	test.setTimeout(120_000);
	const { kiosk } = await pairDisplay(browser, baseURL!, 'All committees');
	await expect(kiosk.getByRole('heading', { name: 'GV', exact: true })).toBeVisible({
		timeout: 30_000
	});
	const opened = kiosk.waitForEvent('websocket', (ws) => ws.url().endsWith('/api/graphql'));
	await kiosk.reload();
	const socket = await opened;
	await expect(kiosk.getByRole('heading', { name: 'GV', exact: true })).toBeVisible();

	writeFileSync(OUTAGE_FILE, '');
	try {
		// Several of the server's checks (every second in this suite) find the keys unavailable
		await kiosk.waitForTimeout(4_000);
		expect(socket.isClosed()).toBe(false);
	} finally {
		rmSync(OUTAGE_FILE);
	}
});

test('a display follows live again after CHASE was away for a minute', async ({
	browser,
	baseURL
}) => {
	test.setTimeout(180_000);
	const { kiosk, row } = await pairDisplay(browser, baseURL!, 'All committees');

	let away = false;
	const open = new Set<{ close: () => Promise<void> }>();
	await kiosk.routeWebSocket('**/api/graphql', (ws) => {
		if (away) return void ws.close({ code: 1012 });
		ws.connectToServer();
		open.add(ws);
	});
	await kiosk.reload();
	await expect(kiosk.getByRole('heading', { name: 'GV', exact: true })).toBeVisible({
		timeout: 30_000
	});

	away = true;
	for (const ws of open) await ws.close();
	// The default of five attempts is spent within 46 s
	await kiosk.waitForTimeout(50_000);
	away = false;

	await row.getByRole('button', { name: 'Revoke' }).click();
	await expect(kiosk.getByRole('heading', { name: 'Display revoked' })).toBeVisible({
		timeout: 30_000
	});
});
