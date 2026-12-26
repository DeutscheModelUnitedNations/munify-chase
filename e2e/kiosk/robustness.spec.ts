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
	// Nobody in the room can do anything about it, and the figures stay on screen
	await expect(kiosk.getByText("You're offline")).toHaveCount(0);
	away = false;

	await row.getByRole('button', { name: 'Revoke' }).click();
	await expect(kiosk.getByRole('heading', { name: 'Display revoked' })).toBeVisible({
		timeout: 30_000
	});
});

test("a display assigned to a conference appears on its team's open page", async ({ browser }) => {
	const id = await waitingDisplay();
	const team = await adminPage(browser, { sub: 'user' });
	await team.goto('/app/displays');
	await expect(team.getByRole('heading', { level: 1 })).toBeVisible({ timeout: 30_000 });
	const admin = await adminPage(browser);
	await admin.goto('/app/displays');
	const row = rowOf(admin, id);
	await expect(row).toBeVisible({ timeout: 30_000 });
	await expect(rowOf(team, id)).toHaveCount(0);

	await row.locator('select').first().selectOption({ label: CONFERENCE });
	await row.getByRole('button', { name: 'Save' }).click();
	await expect(rowOf(team, id)).toBeVisible({ timeout: 15_000 });
});

test("a display shows the chairs' headline, one main landmark, and fills its screen", async ({
	browser,
	baseURL
}) => {
	test.setTimeout(120_000);
	const { kiosk, row } = await pairDisplay(browser, baseURL!, 'All committees');
	await sql(
		`update committee set status_headline = 'Back at the fountain' where abbreviation = 'GV'`
	);
	try {
		await kiosk.reload();
		await expect(kiosk.getByText('Back at the fountain').first()).toBeVisible({ timeout: 30_000 });
	} finally {
		await sql(`update committee set status_headline = '' where abbreviation = 'GV'`);
	}

	await row.getByLabel('Shows').selectOption({ label: 'GV — General Assembly' });
	await row.getByRole('button', { name: 'Save' }).click();
	const tile = kiosk.locator('.svelte-grid-extended > *').first();
	await expect(tile).toBeVisible({ timeout: 30_000 });
	await expect(kiosk.getByRole('main')).toHaveCount(1);

	// The rows follow the window's height, as when it goes fullscreen
	const height = async () => (await tile.boundingBox())!.height;
	const before = await height();
	await kiosk.setViewportSize({ width: 1920, height: 540 });
	await expect.poll(height).toBeLessThan(before * 0.6);
});

test('mission control keeps every name readable with many committees', async ({
	browser,
	baseURL
}) => {
	test.setTimeout(120_000);
	const { kiosk, display } = await pairDisplay(browser, baseURL!, 'Mission Control');
	// The person who signed the display in is on that conference's team too
	await sql(
		`insert into conference (id, title) values ('e2ecrowded', 'Crowded Conference')
		 on conflict do nothing`
	);
	await sql(
		`insert into conference_user (id, conference_id, user_email, conference_user_type)
		 values ('e2ecrowded', 'e2ecrowded', 'user@dmun.de', 'TEAM') on conflict do nothing`
	);
	await sql(
		`insert into committee (id, conference_id, abbreviation, name)
		 select 'e2ecrowded' || n, 'e2ecrowded', 'C' || n, 'Committee number ' || n
		 from generate_series(1, 30) n on conflict do nothing`
	);
	await sql(`update display_device set conference_id = 'e2ecrowded' where id = $1`, [display.id]);
	await kiosk.reload();
	const cards = kiosk.locator('.card', { hasText: 'Committee number' });
	await expect(cards).toHaveCount(30, { timeout: 30_000 });

	const covered = await cards.evaluateAll((all) =>
		all.flatMap((card) => {
			const name = [...card.querySelectorAll('div')].find(
				(div) => !div.children.length && div.textContent?.includes('Committee number')
			)!;
			const boxes = [...card.querySelectorAll('.alert')].map((box) => box.getBoundingClientRect());
			const bottom = card.getBoundingClientRect().bottom;
			const fits =
				name.getBoundingClientRect().bottom <= Math.min(...boxes.map((box) => box.top)) + 1 &&
				Math.max(...boxes.map((box) => box.bottom)) <= bottom + 1;
			return fits ? [] : [name.textContent!.trim()];
		})
	);
	expect(covered).toEqual([]);
});

test('every view celebrates an adoption at once, with no more confetti than a Pi can move', async ({
	browser,
	baseURL
}) => {
	test.setTimeout(150_000);
	const { kiosk, admin, row } = await pairDisplay(browser, baseURL!, 'GV — General Assembly');
	const pieces = kiosk.locator('.confetti');
	const { rows } = await sql(
		`select id from committee where abbreviation = 'GV'
		 and conference_id = (select id from conference where title = $1)`,
		[CONFERENCE]
	);
	const adopt = async (at: Date | null) => {
		await sql('update committee set last_resolution_adoption_date = $1 where id = $2', [
			at,
			rows[0].id
		]);
		// Publishes the committee like an adoption does
		await graphql(
			admin,
			`mutation { updateCommittee(id: "${rows[0].id}", name: "General Assembly") { id } }`
		);
	};

	const ready = {
		'GV — General Assembly': kiosk.locator('.svelte-grid-extended'),
		'All committees': kiosk.getByRole('heading', { name: CONFERENCE }),
		'Mission Control': kiosk.getByRole('heading', { name: CONFERENCE })
	};
	for (const [view, content] of Object.entries(ready)) {
		await row.getByLabel('Shows').selectOption({ label: view });
		const save = row.getByRole('button', { name: 'Save' });
		if (await save.isEnabled()) await save.click();
		await expect(content).toBeVisible({ timeout: 30_000 });
		await expect(pieces).toHaveCount(0, { timeout: 15_000 });

		await adopt(new Date());
		await expect(pieces.first()).toBeAttached({ timeout: 5_000 });
		// Bursts come and go through the celebration
		const counts: number[] = [];
		for (let i = 0; i < 8; i++) {
			counts.push(await pieces.count());
			await kiosk.waitForTimeout(1_000);
		}
		expect(Math.max(...counts)).toBeGreaterThan(100);
		expect(Math.max(...counts)).toBeLessThan(1_000);
		await adopt(null);
	}
});
