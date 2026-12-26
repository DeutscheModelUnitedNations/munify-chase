import { test as base, expect } from '@playwright/test';
import { startWorld, type World } from './world';

// The Pi's helper (pi-display/chase-kiosk-helper.py) running for real, in a world where the
// network, CHASE and the sign-in provider fail the way they do at a venue (world.ts).

type Options = { pi: Parameters<typeof startWorld>[0] };
const test = base.extend<Options & { world: World }>({
	pi: [{}, { option: true }],
	world: async ({ pi }, use) => {
		const world = await startWorld(pi);
		await use(world);
		await world.stop();
	}
});

/** The page that hands the session to CHASE: from there on the display shows CHASE */
const SESSION = 'action="http://chase.test/api/kiosk/session"';
const SETUP = 'Password:';

test('a signed-in display hands its session to CHASE', async ({ world }) => {
	await expect.poll(world.screen).toContain(SESSION);
	expect(world.deviceGrants).toBe(0);
});

test("a proxy's 404 does not sign a display out", async ({ world }) => {
	await expect.poll(world.screen).toContain(SESSION);

	const before = world.statusChecks;
	world.chase = (res) => void res.writeHead(404).end('404 page not found');
	await expect.poll(() => world.statusChecks).toBeGreaterThan(before + 2);
	expect(world.state().refresh_token).toBe('refresh-1');
	expect(world.deviceGrants).toBe(0);
});

test('a display deleted in CHASE is signed out', async ({ world }) => {
	await expect.poll(world.screen).toContain(SESSION);
	world.chase = (res) => void res.writeHead(404, { 'X-Chase-Display': 'absent' }).end('Not found');
	await expect.poll(() => world.deviceGrants).toBe(1);
	expect(world.state().refresh_token).toBeUndefined();
});

test.describe('while CHASE restarts', () => {
	test('the session is kept back until it answers', async ({ world }) => {
		// Before the first check: the helper needs longer to start than this takes
		let up = false;
		world.chase = (res) => void res.writeHead(up ? 204 : 502).end();
		await expect.poll(() => world.statusChecks).toBeGreaterThan(0);
		await expect.poll(world.screen).toContain('is not reachable');
		expect(world.refreshes).toBe(0);

		up = true;
		await expect.poll(world.screen, { timeout: 20_000 }).toContain(SESSION);
	});
});

test("a display returns by itself after the venue's WiFi was away", async ({ world }) => {
	await expect.poll(world.screen).toContain(SESSION);
	world.setVenue(false);
	await expect.poll(world.screen, { timeout: 20_000 }).toContain(SETUP);
	expect(world.has('saved')).toBe(true);

	world.setVenue(true);
	await expect.poll(world.screen, { timeout: 30_000 }).toContain(SESSION);
	expect(world.has('hotspot')).toBe(false);
	expect(world.deviceGrants).toBe(0);
});

test('the setup screen comes back after the saved WiFi was tried in vain', async ({
	world,
	page
}) => {
	await expect.poll(world.screen).toContain(SESSION);
	world.setVenue(false);
	await expect.poll(world.screen, { timeout: 20_000 }).toContain(SETUP);
	await page.goto(world.screenUrl);
	await expect(page.getByRole('heading', { name: 'Connecting…' })).toBeVisible({ timeout: 20_000 });
	await expect(page.getByRole('heading', { name: /needs a network connection/ })).toBeVisible({
		timeout: 20_000
	});
});

test("a display keeps its WiFi while the venue's internet is out", async ({ world }) => {
	await expect.poll(world.screen).toContain(SESSION);
	world.setUplink(false);
	await expect.poll(world.screen, { timeout: 20_000 }).toContain(SETUP);
	expect(world.has('saved')).toBe(true);

	world.setUplink(true);
	await expect.poll(world.screen, { timeout: 30_000 }).toContain(SESSION);
	expect(world.deviceGrants).toBe(0);
});

test.describe('a display on a cable', () => {
	test.use({ pi: { saved: false, cable: true, identity: false } });

	test('does not ask for a WiFi when switched on while only the sign-in is down', async ({
		world
	}) => {
		await expect.poll(world.screen, { timeout: 20_000 }).toContain('the sign-in service');
		expect(world.commands()).not.toContain('device wifi hotspot');

		world.setIdentity(true);
		await expect.poll(world.screen, { timeout: 20_000 }).toContain(SESSION);
	});
});

test('the saved WiFi is not retried under someone setting up another', async ({ world, page }) => {
	await expect.poll(world.screen).toContain(SESSION);
	world.setVenue(false);
	await expect.poll(world.screen, { timeout: 20_000 }).toContain(SETUP);
	await expect.poll(() => world.has('hotspot')).toBe(true);
	await page.goto(world.portal);
	const retries = () => world.commands().split('connection up uuid uuid-venue').length;
	const before = retries();
	// A phone on the setup page keeps the setup network up well past the retry interval
	for (let i = 0; i < 6; i++) {
		await page.waitForTimeout(1_000);
		await page.reload();
	}
	expect(retries()).toBe(before);
	expect(world.has('hotspot')).toBe(true);
});

test.describe('with an ID token that expires before the access token', () => {
	test.use({ pi: { idTokenLifetime: 60 } });

	test('a display refreshes in time for it', async ({ world }) => {
		await expect.poll(world.screen).toContain(SESSION);
		expect(world.refreshes).toBe(1);
		// 30 s is the shortest the helper waits
		await expect.poll(() => world.refreshes, { timeout: 45_000 }).toBe(2);
	});
});

test.describe('while someone signs a new display in', () => {
	test.use({ pi: { signedIn: false } });

	for (const status of [429, 502]) {
		test(`the code stays when the provider answers ${status} for a moment`, async ({ world }) => {
			await expect.poll(() => world.grantPolls).toBeGreaterThan(0);
			const pending = world.grant;
			world.grant = (res) => void res.writeHead(status).end('busy');
			const before = world.grantPolls;
			await expect.poll(() => world.grantPolls, { timeout: 15_000 }).toBeGreaterThan(before + 1);
			world.grant = pending;
			await expect.poll(() => world.grantPolls, { timeout: 15_000 }).toBeGreaterThan(before + 2);
			expect(world.deviceGrants).toBe(1);
		});
	}

	test('the code stays when the clock is set', async ({ world }) => {
		await expect.poll(() => world.grantPolls).toBeGreaterThan(0);
		world.syncClock();
		const before = world.grantPolls;
		await expect.poll(() => world.grantPolls, { timeout: 15_000 }).toBeGreaterThan(before + 2);
		expect(world.deviceGrants).toBe(1);
	});

	test('a denied sign-in starts over', async ({ world }) => {
		await expect.poll(() => world.grantPolls).toBeGreaterThan(0);
		world.grant = (res) => void res.writeHead(400).end(JSON.stringify({ error: 'access_denied' }));
		await expect.poll(() => world.deviceGrants, { timeout: 20_000 }).toBeGreaterThan(1);
	});
});

test.describe('a new display', () => {
	test.use({ pi: { signedIn: false, saved: false } });

	test('joins a hidden network when it sees no others', async ({ world, page }) => {
		await expect.poll(() => world.has('hotspot')).toBe(true);
		await page.goto(world.portal);
		await expect(page.locator('#ssid')).toHaveValue('__manual__');
		await page.getByLabel('Network name (SSID)').fill('Hidden venue');
		await page.getByLabel('Password', { exact: true }).fill('correct horse');
		await page.getByRole('button', { name: 'Connect' }).click();
		// Online, so it goes on to the sign-in
		await expect.poll(() => world.deviceGrants, { timeout: 20_000 }).toBe(1);
		expect(world.commands()).toContain('device wifi connect Hidden venue');
	});
});
