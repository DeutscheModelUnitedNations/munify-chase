import { spawnSync } from 'node:child_process';
import { mkdir, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, type Browser, type BrowserContext, type Page } from 'playwright';
import { SCREENSHOT_THEMES } from '../../src/lib/docs/screenshots';
import {
	clipBase,
	encodeCommands,
	localesOf,
	recordingOf,
	screenshotFile,
	shotsToCapture
} from './marketing';
import { MARKETING_CLIPS, MARKETING_SHOTS, SHOTS } from './shots';
import { stage } from './stage';
import {
	ROLE_LOGINS,
	type MessageKey,
	type PrepareContext,
	type Role,
	type Shot,
	type Translate
} from './types';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const OUT_DIR = join(ROOT, 'static/docs-assets/screenshots');
// Shots for munify.cloud, gitignored: the Website screenshots workflow copies them over
const MARKETING_DIR = join(ROOT, 'marketing-screenshots');
const CLIPS_DIR = join(ROOT, 'marketing-clips');
// Raw recordings of this run; Playwright creates the folder with the first one
const VIDEO_DIR = join(tmpdir(), `chase-clips-${process.pid}`);
// DOCS_LOCALES / DOCS_THEMES (comma separated) narrow a run while working on a shot
const LOCALES = process.env.DOCS_LOCALES?.split(',') ?? ['en', 'de', 'pt'];
const THEMES = process.env.DOCS_THEMES?.split(',') ?? SCREENSHOT_THEMES;
const DEFAULT_VIEWPORT = { width: 1280, height: 800 };
const SETTLE_MS = 2000;

// Animations and transitions would otherwise be captured halfway
const FREEZE_CSS = `*, *::before, *::after {
	animation-duration: 0s !important;
	animation-delay: 0s !important;
	transition-duration: 0s !important;
	transition-delay: 0s !important;
	caret-color: transparent !important;
}
#cc-main {
	display: none !important;
}`;
const HIDE_BANNER_CSS = '#cc-main { display: none !important; }';

const MESSAGES_DIR = join(ROOT, 'messages');

async function translator(locale: string): Promise<Translate> {
	const messages: Record<string, string> = JSON.parse(
		await readFile(join(MESSAGES_DIR, `${locale}.json`), 'utf8')
	);
	return (key: MessageKey) => {
		const message = messages[key];
		if (message === undefined) throw new Error(`Unknown message ${key}`);
		return message;
	};
}

type StorageState = Awaited<ReturnType<BrowserContext['storageState']>>;

async function login(browser: Browser, baseUrl: string, role: Role): Promise<StorageState> {
	const context = await browser.newContext();
	const page = await context.newPage();
	await page.goto(`${baseUrl}/app`);
	await page.locator(`button[name="sub"][value="${ROLE_LOGINS[role]}"]`).click();
	await page.waitForURL((url) => url.href.startsWith(`${baseUrl}/app`), { timeout: 30_000 });
	const state = await context.storageState();
	await context.close();
	return state;
}

type CaptureOptions = {
	browser: Browser;
	baseUrl: string;
	states: Partial<Record<Role, StorageState>>;
	locale: string;
	theme: string;
	t: Translate;
};

const colorScheme = (theme: string) => (theme === 'dark' ? 'dark' : 'light');

async function newContext(
	{ browser, baseUrl, states, locale, theme }: CaptureOptions,
	role: Role,
	shot?: Shot
) {
	const { viewport = DEFAULT_VIEWPORT, scale = 1, storage } = shot ?? {};
	const context = await browser.newContext({
		storageState: states[role],
		viewport,
		deviceScaleFactor: scale,
		recordVideo: recordingOf({ shot, dir: VIDEO_DIR }),
		colorScheme: colorScheme(theme),
		reducedMotion: 'reduce',
		locale
	});
	await context.addCookies([{ name: 'PARAGLIDE_LOCALE', value: locale, url: baseUrl }]);
	await context.addInitScript(
		(entries) => {
			for (const [key, value] of Object.entries(entries)) localStorage.setItem(key, value);
		},
		{ theme, ...storage }
	);
	return context;
}

async function saveScreenshot(page: Page, shot: Shot, options: CaptureOptions) {
	const path = screenshotFile({
		id: shot.id,
		locale: options.locale,
		theme: options.theme,
		dirs: { manual: OUT_DIR, marketing: MARKETING_DIR }
	});
	await mkdir(dirname(path), { recursive: true });
	const screenshot = { path, type: 'jpeg', quality: 82 } as const;
	if (typeof shot.clip === 'function') await shot.clip(page, options.t).screenshot(screenshot);
	else if (shot.clip) await page.locator(shot.clip).first().screenshot(screenshot);
	else await page.screenshot({ ...screenshot, fullPage: shot.fullPage });
}

/** Opens `path` as `role` in a context of its own, which joins `contexts` to be closed later */
async function openPage(
	options: CaptureOptions,
	contexts: BrowserContext[],
	{ role, path, shot }: { role: Role; path: string; shot?: Shot }
) {
	const context = await newContext(options, role, shot);
	contexts.push(context);
	const page = await context.newPage();
	await page.goto(`${options.baseUrl}${path}`, { waitUntil: 'load' });
	// The first visit of a cold dev server renders late; a fixed settle time alone caught it blank
	await page
		.waitForFunction(
			() => (document.querySelector('main')?.textContent?.trim().length ?? 0) > 0,
			null,
			{
				timeout: 20_000
			}
		)
		.catch(() => console.warn(`${path}: <main> stayed empty`));
	return page;
}

async function captureShot(shot: Shot, options: CaptureOptions) {
	const ids = await stage(options.t);
	await shot.setup?.(ids);

	const contexts: BrowserContext[] = [];
	const opened = Date.now();
	try {
		const page = await openPage(options, contexts, {
			role: shot.role,
			path: shot.path(ids),
			shot
		});
		// A clip keeps its motion; only the cookie banner goes
		await page.addStyleTag({ content: shot.record ? HIDE_BANNER_CSS : FREEZE_CSS });
		// Live queries keep connections open, so there is no network idle to wait for
		await page.waitForTimeout(SETTLE_MS);

		const ctx = {
			page,
			ids,
			t: options.t,
			openAs: async (role: Role, path: string) => {
				const otherPage = await openPage(options, contexts, { role, path });
				await otherPage.waitForTimeout(SETTLE_MS);
				return otherPage;
			}
		};
		await shot.prepare?.(ctx);
		await page.evaluate(() => document.fonts.ready);
		await page.waitForTimeout(400);
		if (shot.record) return await recordClip({ shot, ctx, options, contexts, opened });
		await saveScreenshot(page, shot, options);
	} finally {
		for (const context of contexts) await context.close();
	}
}

/** Runs the clip's actions on the recorded page, then encodes the part after the page load */
async function recordClip({
	shot,
	ctx,
	options,
	contexts,
	opened
}: {
	shot: Shot;
	ctx: PrepareContext;
	options: CaptureOptions;
	contexts: BrowserContext[];
	opened: number;
}) {
	const from = (Date.now() - opened) / 1000;
	await shot.record?.(ctx);
	await ctx.page.waitForTimeout(1000);
	const video = ctx.page.video();
	for (const context of contexts.splice(0)) await context.close();
	if (!video) throw new Error(`${shot.id} was not recorded`);
	const base = clipBase({
		id: shot.id,
		locale: options.locale,
		theme: options.theme,
		dir: CLIPS_DIR
	});
	await mkdir(dirname(base), { recursive: true });
	for (const args of encodeCommands({ input: await video.path(), from, base })) {
		const result = spawnSync('ffmpeg', args, { stdio: 'ignore' });
		if (result.status !== 0) throw new Error(`ffmpeg failed for ${base}`);
	}
}

/**
 * Captures every shot in every locale and theme. `filter` limits the run to ids
 * starting with it, e.g. `chair/`; the shots for munify.cloud run only when it asks
 * for them (`marketing/`).
 */
export async function capture(baseUrl: string, filter?: string) {
	const shots = shotsToCapture({
		shots: [...SHOTS, ...MARKETING_SHOTS, ...MARKETING_CLIPS],
		filter
	});
	const failures: string[] = [];
	try {
		const browser = await chromium.launch();
		try {
			const states = await loginAll(browser, baseUrl);
			for (const shot of shots) {
				failures.push(...(await captureVariants(shot, { browser, baseUrl, states })));
				console.info(`captured ${shot.id}`);
			}
		} finally {
			await browser.close();
		}
	} finally {
		// The raw recordings, also after a failed launch or shutdown; the encoded clips are in CLIPS_DIR
		await rm(VIDEO_DIR, { recursive: true, force: true });
	}
	return failures;
}

async function loginAll(browser: Browser, baseUrl: string) {
	const states: CaptureOptions['states'] = {};
	for (const role of Object.keys(ROLE_LOGINS) as Role[]) {
		states[role] = await login(browser, baseUrl, role);
	}
	return states;
}

/** Captures `shot` in every locale and theme, answering what failed */
async function captureVariants(
	shot: Shot,
	base: Pick<CaptureOptions, 'browser' | 'baseUrl' | 'states'>
) {
	const failures: string[] = [];
	const locales = localesOf({ id: shot.id, locales: LOCALES });
	for (const locale of locales) {
		const t = await translator(locale);
		for (const theme of THEMES) {
			const options = { ...base, locale, theme, t };
			try {
				await captureShot(shot, options).catch(() =>
					// Vite occasionally reloads a page while optimizing dependencies
					captureShot(shot, options)
				);
			} catch (error) {
				failures.push(`${shot.id} (${locale}, ${theme}): ${(error as Error).message}`);
			}
		}
	}
	return failures;
}
