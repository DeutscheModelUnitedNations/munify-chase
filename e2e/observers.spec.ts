import { test, expect, type Browser, type Page } from '@playwright/test';

// Observer states in the offline demo: its General Assembly lets observers vote on procedure and
// seats the Holy See as one, present. Locale is German (playwright.config.ts).

const DEMO = '/app/localconference/localcommittee';

test('the voting form asks for the kind of vote while an observer state is present', async ({
	page
}) => {
	await page.goto(`${DEMO}/voting`);
	// the demo answers once hydrated; earlier clicks go nowhere
	await page.waitForLoadState('networkidle');
	const kind = page.getByRole('group', { name: 'Art der Abstimmung' });
	await expect(kind).toBeVisible();
	const toggle = kind.getByRole('checkbox', { name: 'Inhaltliche Abstimmung' });
	// procedural unless the chair says otherwise
	await expect(toggle).not.toBeChecked();
	await toggle.check();
	await expect(toggle).toBeChecked();
});

test('the observer state is told apart on the roll call, also for screen readers', async ({
	page
}) => {
	await page.goto(`${DEMO}/presence`);
	// the demo answers once hydrated; earlier clicks go nowhere
	await page.waitForLoadState('networkidle');
	await expect(page.getByText('Beobachterstaat').first()).toBeAttached();
	await expect(page.locator('.ph-eye').first()).toBeVisible();
});

// 9 delegations and the Holy See are present: a procedural roll call has 10 voters and needs 6,
// a substantive one leaves the Holy See out, 9 voters need 5.
for (const { substantive, needed } of [
	{ substantive: false, needed: '6' },
	{ substantive: true, needed: '5' }
]) {
	test(`a ${substantive ? 'substantive' : 'procedural'} roll call needs ${needed} votes`, async ({
		page
	}) => {
		await page.goto(`${DEMO}/voting`);
		// the demo answers once hydrated; earlier clicks go nowhere
		await page.waitForLoadState('networkidle');
		await page.getByRole('tab', { name: 'Mündliche Abstimmung' }).click();
		if (substantive) await page.getByRole('checkbox', { name: 'Inhaltliche Abstimmung' }).check();
		await page.getByRole('button', { name: 'Abstimmung starten' }).click();
		const vote = page.getByRole('dialog', { name: 'Mündliche Abstimmung' });
		await expect(vote).toBeVisible();
		await expect(vote.getByText(needed, { exact: true })).toBeVisible();
	});
}

test('the majority cards add the observer state and the procedural majorities', async ({
	page
}) => {
	await page.goto(`${DEMO}/voting`);
	await page.waitForLoadState('networkidle');
	// 9 delegations and the Holy See: substantive 5 and 6, procedural 6 and 7
	await expect(page.getByText('+1 Beobachter')).toBeVisible();
	await expect(page.getByText('Verfahren 6', { exact: true })).toBeVisible();
	await expect(page.getByText('Verfahren 7', { exact: true })).toBeVisible();
	// a screen reader hears both values of a card
	await expect(page.getByText(', in Verfahrensfragen 6')).toBeAttached();
});

/** Opens a demo page once it answers: clicks before hydration go nowhere */
async function open(page: Page, path: string) {
	await page.goto(path);
	await page.waitForLoadState('networkidle');
}

test('marking the observer state absent drops it from the procedural majorities', async ({
	page
}) => {
	await open(page, `${DEMO}/presence`);
	await expect(page.getByText('+1 Beobachter')).toBeVisible();
	const holySee = page
		.getByRole('heading', { name: 'Vatikanstadt' })
		.locator('xpath=ancestor::*[.//*[@role="tablist"]][1]');
	await holySee.getByRole('tab', { name: 'x' }).click();
	// recounted at once, offline too: no observer present, so no procedural line
	await expect(page.getByText('+1 Beobachter')).toHaveCount(0);
	await expect(page.getByText('Verfahren 6', { exact: true })).toHaveCount(0);
	// with no observer state in the room every vote counts the same, so nothing to choose
	await open(page, `${DEMO}/voting`);
	await expect(page.getByRole('checkbox', { name: 'Inhaltliche Abstimmung' })).toHaveCount(0);
});

// A show of hands counts hands against everyone entitled to vote: the observer state raises
// one on procedure only
for (const { substantive, entitled } of [
	{ substantive: false, entitled: 10 },
	{ substantive: true, entitled: 9 }
]) {
	test(`a ${substantive ? 'substantive' : 'procedural'} show of hands counts ${entitled} hands`, async ({
		page
	}) => {
		await open(page, `${DEMO}/voting`);
		if (substantive) await page.getByRole('checkbox', { name: 'Inhaltliche Abstimmung' }).check();
		await page.getByRole('button', { name: 'Abstimmung starten' }).click();
		const vote = page
			.getByRole('dialog')
			.filter({ has: page.getByRole('heading', { name: 'Abstimmung per Handzeichen' }) });
		await expect(vote).toContainText(`0 / ${entitled}`);
	});
}

test('the majority badge stays on top when the votes in favour reach it', async ({ page }) => {
	await open(page, `${DEMO}/voting`);
	await page.getByRole('tab', { name: 'Mündliche Abstimmung' }).click();
	await page.getByRole('button', { name: 'Abstimmung starten' }).click();
	const vote = page.getByRole('dialog', { name: 'Mündliche Abstimmung' });
	await expect(vote).toBeVisible();
	// 6 of 10 in favour: exactly the procedural majority
	for (const key of 'lllllljjjj') await page.keyboard.press(key);
	const badge = vote.locator('.badge-neutral');
	await expect(badge).toHaveText('6');
	const onTop = await badge.evaluate((el) => {
		const box = el.getBoundingClientRect();
		const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
		return hit === el || el.contains(hit);
	});
	expect(onTop).toBe(true);
});

test('the projector shows the observer state and procedural majorities', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));
	page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
	await open(page, DEMO);
	await expect(page.getByText('General Assembly')).toBeVisible();
	await expect(page.getByText('+1 Beobachter')).toBeVisible();
	await expect(page.getByText('Verfahren 6', { exact: true })).toBeVisible();
	expect(errors.filter((error) => error.includes('effect_orphan'))).toEqual([]);
});

test.describe('Mission Control', () => {
	const CONFIG = '/app/localconference/mission-control/config';

	test('switching off "observers vote on procedure" makes every vote substantive', async ({
		page
	}) => {
		await open(page, CONFIG);
		await page.getByRole('tab', { name: 'Gremien' }).click();
		const toggle = page.getByRole('checkbox', {
			name: 'Beobachter stimmen über Verfahren ab: General Assembly'
		});
		await expect(toggle).toBeChecked();
		await toggle.uncheck();
		await expect(toggle).not.toBeChecked();

		await open(page, `${DEMO}/voting`);
		await expect(page.getByRole('checkbox', { name: 'Inhaltliche Abstimmung' })).toHaveCount(0);
		await expect(page.getByText('Verfahren 6', { exact: true })).toHaveCount(0);
		// still present, still told apart from the delegations
		await expect(page.getByText('+1 Beobachter')).toBeVisible();
	});

	test('observer states are listed apart and added as such', async ({ page }) => {
		await open(page, CONFIG);
		await page.getByRole('tab', { name: 'Delegationen' }).click();
		await expect(page.getByRole('row', { name: /Vatikanstadt/ })).toContainText('Beobachterstaat');

		await page.getByRole('button', { name: 'Beobachterstaaten hinzufügen' }).click();
		const dialog = page.getByRole('dialog', { name: 'Beobachterstaaten hinzufügen' });
		await dialog.getByRole('textbox').fill('PS');
		await dialog.getByRole('button', { name: /Länder hinzufügen/ }).click();
		await expect(page.getByRole('row', { name: /PSE/ })).toContainText('Beobachterstaat');
	});

	test('a non-state actor can be turned into an observer state', async ({ page }) => {
		await open(page, CONFIG);
		await page.getByRole('tab', { name: 'Nichtstaatliche Akteure' }).click();
		await page.getByRole('button', { name: 'In Beobachterstaat umwandeln' }).click();
		const dialog = page.getByRole('dialog', { name: 'In Beobachterstaat umwandeln: ICRC' });
		const convert = dialog.getByRole('button', { name: 'In Beobachterstaat umwandeln' });
		// a state has to be chosen first
		await expect(convert).toBeDisabled();
		await dialog.getByRole('textbox').fill('PS');
		await expect(convert).toBeEnabled();
	});
});

// The import wizard runs in the browser until it is applied, so a sign in is all it needs
test.describe('import wizard', () => {
	async function startFresh(page: Page) {
		await page.goto('/app/import');
		await page.getByRole('button', { name: 'Global Admin John Doe' }).click();
		await page.waitForLoadState('networkidle');
		await page.getByRole('button', { name: /Neu beginnen/ }).click();
		await page.getByRole('button', { name: 'Gremien', exact: true }).click();
		await page.getByRole('button', { name: 'Erstes Gremium anlegen' }).click();
		await page.getByRole('textbox', { name: 'Kürzel' }).last().fill('GV');
		await page.getByRole('button', { name: 'Weiteres Gremium' }).click();
		await page.getByRole('textbox', { name: 'Kürzel' }).last().fill('SR');
		await page.getByRole('button', { name: 'Delegationen', exact: true }).click();
	}

	/** Adds countries to the committee at `index` through the country code dialog */
	async function add(page: Page, button: string, index: number, codes: string) {
		await page.getByRole('button', { name: button }).nth(index).click();
		const dialog = page.getByRole('dialog', { name: button });
		await dialog.getByRole('textbox').fill(codes);
		await dialog.getByRole('button', { name: /Länder hinzufügen/ }).click();
		await expect(dialog).toHaveCount(0);
	}

	test('seats observer states and marks the General Assembly', async ({ page }) => {
		await startFresh(page);
		await add(page, 'Beobachterstaaten hinzufügen', 0, 'VA');
		await add(page, 'Land hinzufügen', 0, 'DE FR');
		await expect(page.getByTitle('Beobachterstaat')).toHaveCount(1);

		const generalAssembly = page.getByRole('checkbox', {
			name: /Beobachter stimmen über Verfahren ab/
		});
		await generalAssembly.first().check();
		await expect(generalAssembly.first()).toBeChecked();

		await page.getByRole('button', { name: 'Bearbeiten', exact: true }).click();
		// two delegations, one observer state, counted apart
		await expect(page.getByText('Beobachterstaaten', { exact: true })).toBeVisible();
	});

	test('keeps a state either a delegation or an observer state', async ({ page }) => {
		await startFresh(page);
		await add(page, 'Beobachterstaaten hinzufügen', 0, 'VA');
		await add(page, 'Land hinzufügen', 1, 'VA DE');
		await expect(page.getByText(/Ausgelassen, schon als andere Art eingetragen: VA/)).toBeVisible();
		// Germany went in, the Holy See stayed an observer state in the General Assembly only
		await expect(page.getByTitle('Beobachterstaat')).toHaveCount(1);
	});
});

// The seeded Holy See in the dev conference's General Assembly, signed in as its delegate
// (oidc-mock.yaml). Needs the dev seed (CI runs it before the browser tests).
test.describe('signed in as an observer state', () => {
	// The device votes share the committee, one at a time
	test.describe.configure({ mode: 'serial' });

	async function signIn(page: Page, who: string) {
		await page.goto('/app');
		await page.getByRole('button', { name: who }).click();
		await page.waitForLoadState('networkidle');
	}

	/** Opens the signed-in observer's committee, returning its ids for the chair */
	async function openCommittee(page: Page) {
		const href = await page.getByRole('link', { name: 'Konferenz öffnen' }).getAttribute('href');
		await open(page, href!);
		const [, , conferenceId, , committeeId] = href!.split('/');
		return { href: href!, conferenceId, committeeId };
	}

	/** A second browser, signed in as the global admin, on the committee's voting page */
	async function chairOn(browser: Browser, conferenceId: string, committeeId: string) {
		const chair = await (await browser.newContext(test.info().project.use)).newPage();
		await signIn(chair, 'Global Admin John Doe');
		// the Holy See has to be present to vote
		await open(chair, `/app/${conferenceId}/${committeeId}/presence`);
		await chair
			.getByRole('heading', { name: 'Vatikanstadt' })
			.locator('xpath=ancestor::*[.//*[@role="tablist"]][1]')
			.getByRole('tab', { name: 'check' })
			.click();
		await open(chair, `/app/${conferenceId}/${committeeId}/voting`);
		// the dev seed leaves a roll call running: resume it and close it first
		const setup = chair.getByRole('tab', { name: 'Geräte-basierte Abstimmung' });
		const resume = chair.getByRole('button', { name: 'Abstimmung fortsetzen' });
		await expect(setup.or(resume)).toBeVisible();
		if (await resume.isVisible()) {
			await resume.click();
			await chair.getByRole('button', { name: 'Close modal' }).click();
		}
		return chair;
	}

	async function startDeviceVote(chair: Page, { substantive }: { substantive: boolean }) {
		await chair.getByRole('tab', { name: 'Geräte-basierte Abstimmung' }).click();
		const kind = chair.getByRole('checkbox', { name: 'Inhaltliche Abstimmung' });
		if (substantive) await kind.check();
		else await expect(kind).not.toBeChecked();
		await chair.getByRole('button', { name: 'Abstimmung starten' }).click();
		// named after the vote's title, which the seed's earlier vote may have left behind
		const vote = chair.getByRole('dialog');
		await expect(vote).toBeVisible();
		return vote;
	}

	test('the launcher and the committee page name the observer state and its rights', async ({
		page
	}) => {
		await signIn(page, 'Observer – Holy See General Assembly');
		await expect(page.getByRole('article')).toContainText('Beobachterstaat · GV');

		const { href } = await openCommittee(page);
		await expect(page.getByText('Vatikanstadt').first()).toBeVisible();
		await expect(
			page.getByText('Du sprichst wie eine Delegation, stimmst aber nicht inhaltlich ab')
		).toBeVisible();

		await open(page, `${href}/papers`);
		await expect(
			page.getByText(/Als Beobachterstaat kannst du keine Arbeitspapiere/)
		).toBeVisible();
		await expect(page.getByRole('button', { name: 'Neues Arbeitspapier' })).toHaveCount(0);
	});

	test('votes on its device in a procedural vote', async ({ page, browser }) => {
		await signIn(page, 'Observer – Holy See General Assembly');
		const { conferenceId, committeeId } = await openCommittee(page);
		const chair = await chairOn(browser, conferenceId, committeeId);
		const vote = await startDeviceVote(chair, { substantive: false });
		try {
			// the chair waits for the Holy See among the others
			await expect(vote.getByText('Beobachterstaat')).toBeVisible();

			const ballot = page.getByRole('dialog');
			await ballot.getByRole('button', { name: 'Dafür' }).click();
			// accepted by the server: the chair no longer waits for it
			await expect(vote.getByText('Beobachterstaat')).toHaveCount(0);
		} finally {
			await vote.getByRole('button', { name: 'Close modal' }).click();
		}
	});

	test('gets no ballot in a substantive vote', async ({ page, browser }) => {
		await signIn(page, 'Observer – Holy See General Assembly');
		const { conferenceId, committeeId } = await openCommittee(page);
		const chair = await chairOn(browser, conferenceId, committeeId);
		const vote = await startDeviceVote(chair, { substantive: true });
		try {
			// the chair does not wait for the Holy See: it has no vote here
			await expect(vote.getByText(/haben noch nicht abgestimmt/)).toBeVisible();
			await expect(vote.getByText('Beobachterstaat')).toHaveCount(0);
			// the ballot showed up within this time in the procedural vote; nothing may show here
			await page.waitForTimeout(2000);
			await expect(page.getByRole('dialog')).toHaveCount(0);
		} finally {
			await vote.getByRole('button', { name: 'Close modal' }).click();
		}
	});
});
