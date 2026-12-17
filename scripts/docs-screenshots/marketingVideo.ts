/**
 * The video munify.cloud shows of CHASE: an intro, six scenes recorded from the running app
 * against the staged dev conference, and an outro, with music. `bun run docs:screenshots
 * marketing/` records it after the screenshots into the gitignored `marketing-video/<locale>/`
 * (`video.{mp4,webm,jpg}`); the Website screenshots workflow copies it to
 * src/lib/assets/videos/chase/ in munify-website. The engine is in `video/`.
 *
 * Scenes write freely: every scene starts from a freshly staged conference (`stage()`).
 * The music is cut to its beat: 120 BPM, the first downbeat at 3.02 s, so the intro lasts until
 * the second bar and every scene is a whole number of bars (2 s).
 */
import {
	request,
	type APIRequestContext,
	type Browser,
	type BrowserContext,
	type Page
} from 'playwright';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { rm } from 'node:fs/promises';
import { eq, inArray } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '../../src/api/db/schema';
import { committeeMembersWithRepresentation } from '../../src/api/db/seedQueries';
import { composeVideo, outputBase, type Music } from './video/compose';
import { selectByName } from './marketing';
import {
	clickOn,
	now,
	pointAt,
	sceneClock,
	showPointer,
	startRecording,
	stopRecordings,
	typeSlowly
} from './video/recorder';
import {
	segmentsOf,
	viewportOf,
	type Caption,
	type SceneLayout,
	type VideoLocale
} from './video/timeline';
import type { VideoText } from './video/stagePage';
import { setActiveDraftResolution, stage } from './stage';
import type { Role, StageIds, Translate } from './types';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const OUT_DIR = join(ROOT, 'marketing-video');
const FRAMES_DIR = join(ROOT, 'marketing-video', '.frames');
const BRAND = join(ROOT, 'node_modules/@deutschemodelunitednations/munify-brand/assets');
const FONTS = join(ROOT, 'node_modules/@fontsource/outfit/files');

// DOCS_LOCALES narrows the run as for the screenshots; DOCS_VIDEO_SCENES (names, comma
// separated) records only those scenes, for a quick look while working on one
export const VIDEO_LOCALES = (['en', 'de'] as const).filter(
	(locale) => !process.env.DOCS_LOCALES || process.env.DOCS_LOCALES.split(',').includes(locale)
);
/** Scenes to record alone (`DOCS_VIDEO_SCENES=projector,status`), a preview of the video */
const SCENE_FILTER = process.env.DOCS_VIDEO_SCENES?.split(',');

const MUSIC: Music = {
	file: fileURLToPath(
		new URL('./video/music/happy-beats-business-moves-vol-1.mp3', import.meta.url)
	),
	from: 0,
	gain: -4,
	fadeOut: 3
};
const INTRO = 5.02;
const OUTRO = 6;
// The hook, fully in, just before the intro gives way to the first scene
const POSTER_AT = 4.4;

const MODAL = 'dialog.modal[open] .modal-box, .modal.modal-open .modal-box';
// The dev server's inspector and the cookie banner have no place in the video
const VIDEO_CSS = 'aside.inspect-panel, #cc-main { display: none !important; }';
const AI_OFF = { 'chase:ai:onboarded': 'true', 'chase:ai:mode': 'off' };

const chair = (path: string) => (ids: StageIds) =>
	`/app/${ids.conferenceId}/${ids.committeeId}${path ? `/${path}` : ''}`;
const participant = (ids: StageIds) => `/app/${ids.conferenceId}/participant/${ids.committeeId}`;

/** What a scene's `prepare` hands to its `record`: a page off camera, signed-in delegates */
type Prepared = {
	controls?: Page;
	delegates?: DelegateApi[];
	/** Releases what `prepare` opened outside the scene's browser contexts */
	dispose?: () => Promise<void>;
};

type SceneContext = {
	page: Page;
	phone?: Page;
	ids: StageIds;
	t: Translate;
	locale: VideoLocale;
	/** Waits until that many seconds into the scene */
	at: (seconds: number) => Promise<void>;
	/** Milliseconds left until that many seconds into the scene; throws once that has passed */
	left: (seconds: number) => number;
	/** Opens a page that is not recorded, as `role` */
	openAs: (role: Role, path: string) => Promise<Page>;
	/** What `prepare` handed over */
	prepared: Prepared;
};

type Scene = {
	name: string;
	duration: number;
	layout: SceneLayout;
	caption: Record<VideoLocale, Caption>;
	role: Role;
	path: (ids: StageIds) => string;
	storage?: Record<string, string>;
	/** Database state on top of the staged conference */
	setup?: (ids: StageIds) => Promise<void>;
	/** What delegates see on their phone, beside the window */
	phone?: { role: Role; path: (ids: StageIds) => string };
	/** Work before the recording starts; its answer reaches `record` as `prepared` */
	prepare?: (ctx: Omit<SceneContext, 'at' | 'left' | 'prepared'>) => Promise<Prepared>;
	record: (ctx: SceneContext) => Promise<void>;
};

const db = drizzle(process.env.DATABASE_URL!);

/** Only the first `count` delegations stay present, Germany (the phone's delegate) among them */
async function keepPresent({ ids, count }: { ids: StageIds; count: number }) {
	const members = await committeeMembersWithRepresentation(db, ids.committeeId);
	const germany = members.find((member) => member.alpha2?.toUpperCase() === 'DE');
	const others = members.filter((member) => member !== germany).slice(0, count - 1);
	const present = [germany, ...others].flatMap((member) => (member ? [member.id] : []));
	await db
		.update(schema.committeeMember)
		.set({ present: false })
		.where(eq(schema.committeeMember.committeeId, ids.committeeId));
	await db
		.update(schema.committeeMember)
		.set({ present: true })
		.where(inArray(schema.committeeMember.id, present));
	return others.flatMap((member) => (member.alpha2 ? [member.alpha2.toLowerCase()] : []));
}

/** A roll call left open by an earlier run would resume instead of starting */
async function endRollCalls(ids: StageIds) {
	await db
		.update(schema.committee)
		.set({ activeRollCallSessionId: null })
		.where(eq(schema.committee.id, ids.committeeId));
	await db
		.delete(schema.rollCallSession)
		.where(eq(schema.rollCallSession.committeeId, ids.committeeId));
}

/** Signs a dev delegate in through the mock provider's custom login, for API calls */
type DelegateApi = Awaited<ReturnType<typeof delegateApi>>;

async function delegateApi({ baseUrl, country }: { baseUrl: string; country: string }) {
	const api = await request.newContext({ baseURL: baseUrl });
	try {
		await signInDelegate({ api, country });
	} catch (error) {
		// A failing dispose must not hide why the login failed
		await api.dispose().catch(() => undefined);
		throw error;
	}
	return api;
}

/** Runs every cleanup, also when an earlier one fails; throws the first failure */
async function settleAll(cleanups: (() => Promise<unknown> | undefined)[]) {
	const results = await Promise.allSettled(
		cleanups.map((cleanup) => Promise.resolve().then(cleanup))
	);
	const failed = results.find(
		(result): result is PromiseRejectedResult => result.status === 'rejected'
	);
	if (failed) throw failed.reason;
}

const disposeAll = (apis: APIRequestContext[]) => settleAll(apis.map((api) => () => api.dispose()));

async function signInDelegate({ api, country }: { api: APIRequestContext; country: string }) {
	const form = await api.get('/app');
	const params = /name="params" value="([^"]*)"/.exec(await form.text())?.[1];
	if (!params) throw new Error('The mock provider showed no login form');
	await api.post(form.url(), {
		form: {
			params: params.replaceAll('&quot;', '"').replaceAll('&amp;', '&'),
			custom_sub: `gv.${country}`,
			custom_claims: JSON.stringify({ email: `gv.${country}@delegate.dev` }),
			custom: '1'
		}
	});
}

/** Signs every delegate in; when one fails, the others are released before the error */
async function delegateApis({ baseUrl, countries }: { baseUrl: string; countries: string[] }) {
	const settled = await Promise.allSettled(
		countries.map((country) => delegateApi({ baseUrl, country }))
	);
	const delegates = settled.flatMap((result) =>
		result.status === 'fulfilled' ? [result.value] : []
	);
	const failed = settled.find((result) => result.status === 'rejected');
	if (failed) {
		await disposeAll(delegates).catch(() => undefined);
		throw failed.reason;
	}
	return delegates;
}

const CAST_VOTE = `mutation ($sessionId: ID!, $vote: VotechoiceEnum!) {
	castDeviceVote(sessionId: $sessionId, vote: $vote) { id }
}`;

/** The committee's running vote, once the chair's start has reached the server */
async function activeVoteId(ids: StageIds) {
	const deadline = Date.now() + 10_000;
	while (Date.now() < deadline) {
		const [committee] = await db
			.select({ id: schema.committee.activeVotingSessionId })
			.from(schema.committee)
			.where(eq(schema.committee.id, ids.committeeId));
		if (committee?.id) return committee.id;
		await new Promise((resolve) => setTimeout(resolve, 100));
	}
	throw new Error('No vote running');
}

// Most in favour, some against, in a fixed order (the vote the chair starts has no abstentions)
const voteOf = (index: number) => (index % 4 === 2 ? 'CON' : 'PRO');

/** Calls the next speaker, confirming that the comments on the speech lapse when asked */
async function nextSpeech({ page, t }: { page: Page; t: Translate }) {
	await clickOn({ page, target: page.getByRole('button', { name: t('nextSpeaker') }).first() });
	const confirm = page
		.locator('[data-alert-dialog-content]')
		.getByRole('button', { name: t('nextSpeaker') });
	if (await confirm.isVisible({ timeout: 1500 }).catch(() => false))
		await clickOn({ page, target: confirm });
}

const SCENES: Scene[] = [
	{
		name: 'speakers-list',
		duration: 12,
		layout: 'window',
		caption: {
			en: {
				title: 'Speakers lists with timing',
				text: 'Add delegations as their placards go up, call the next speech, time it to the second.'
			},
			de: {
				title: 'Redelisten mit Zeitmessung',
				text: 'Delegationen aufnehmen, sobald das Schild hochgeht, nächste Rede aufrufen, sekundengenau stoppen.'
			}
		},
		role: 'admin',
		path: chair('speakers-list'),
		record: async ({ page, at, t, locale }) => {
			await at(0.6);
			await page.keyboard.press('Alt+a');
			await pointAt({ page, target: page.locator('input:focus') });
			// Enter adds the delegation whose name matches exactly, and names are translated
			await typeSlowly({ page, text: locale === 'de' ? 'Kenia' : 'Kenya' });
			await at(2.6);
			await page.keyboard.press('Enter');
			await at(4.4);
			await nextSpeech({ page, t });
			await at(6.4);
			await clickOn({ page, target: page.getByRole('button', { name: t('timer') }).first() });
		}
	},
	{
		name: 'projector',
		duration: 8,
		layout: 'window',
		caption: {
			en: {
				title: 'Presentation view for the projector',
				text: 'Whatever the chair does is on the big screen at once.'
			},
			de: {
				title: 'Präsentationsansicht für den Beamer',
				text: 'Was der Vorsitz tut, steht sofort auf der Leinwand.'
			}
		},
		role: 'admin',
		path: chair(''),
		prepare: async ({ ids, openAs }) => ({
			controls: await openAs('admin', chair('speakers-list')(ids))
		}),
		record: async ({ at, t, prepared }) => {
			const { controls } = prepared;
			if (!controls) throw new Error('The projector scene has no controls page');
			await at(1.5);
			await controls
				.getByRole('button', { name: t('timer') })
				.first()
				.click();
			await at(4.0);
			await nextSpeech({ page: controls, t });
			await at(5.6);
			await controls
				.getByRole('button', { name: t('timer') })
				.first()
				.click();
		}
	},
	{
		name: 'device-vote',
		duration: 16,
		layout: 'window+phone',
		caption: {
			en: {
				title: 'Digital voting',
				text: 'Delegates vote on their own device, the chair watches the result come in.'
			},
			de: {
				title: 'Digitale Abstimmungen',
				text: 'Delegierte stimmen am eigenen Gerät ab, der Vorsitz sieht das Ergebnis entstehen.'
			}
		},
		role: 'admin',
		path: chair('voting'),
		phone: { role: 'delegate', path: participant },
		prepare: async ({ ids, page }) => {
			const countries = await keepPresent({ ids, count: 36 });
			// Signed in before the recording: a login takes longer than a vote
			const baseUrl = new URL(page.url()).origin;
			const delegates = await delegateApis({ baseUrl, countries });
			return {
				delegates,
				dispose: () => disposeAll(delegates)
			};
		},
		// fallow-ignore-next-line complexity -- drives a running app in a browser; only a recording run (docs:screenshots marketing/) exercises it
		record: async ({ page, phone, at, left, t, ids, prepared }) => {
			const delegates = prepared.delegates ?? [];
			await at(0.6);
			await clickOn({ page, target: page.getByText(t('deviceBasedVoting')).first() });
			await at(2.0);
			await clickOn({ page, target: page.getByRole('button', { name: t('startVote') }).first() });
			const sessionId = await activeVoteId(ids);
			if (!phone) throw new Error('The vote scene needs the phone');
			await at(4.5);
			await clickOn({
				page: phone,
				target: phone.locator(MODAL).getByRole('button', { name: t('pro') })
			});
			// Each vote goes out on its own mark, so a slow answer holds up none of the others
			await Promise.all(
				delegates.map(async (api, index) => {
					await at(5 + index * 0.2);
					const response = await api.post('/api/graphql', {
						data: { query: CAST_VOTE, variables: { sessionId, vote: voteOf(index) } }
					});
					const body: { errors?: { message: string }[] } = await response.json();
					if (body.errors) throw new Error(`A vote failed: ${body.errors[0].message}`);
				})
			);
			// The chair's result must be complete on screen before the cut, else record again
			await page.waitForTimeout(500);
			left(15);
		}
	},
	{
		name: 'roll-call',
		duration: 10,
		layout: 'window',
		caption: {
			en: {
				title: 'Attendance and roll call',
				text: 'Country by country, with two keys. The majorities follow on their own.'
			},
			de: {
				title: 'Anwesenheit und Namensaufruf',
				text: 'Land für Land, mit zwei Tasten. Die Mehrheiten rechnen sich selbst.'
			}
		},
		role: 'admin',
		path: chair('presence'),
		record: async ({ page, at, t }) => {
			await at(0.6);
			await clickOn({ page, target: page.getByRole('button', { name: t('rollCall') }).first() });
			const keys = 'LLLJLLLLJLLLL';
			for (const [index, key] of [...keys].entries()) {
				await at(2.5 + index * 0.5);
				await page.keyboard.press(key);
			}
		}
	},
	{
		name: 'status',
		duration: 8,
		layout: 'window+phone',
		caption: {
			en: {
				title: 'Agenda and session status',
				text: 'Formal debate, caucus or coffee break: everyone knows what is on and until when.'
			},
			de: {
				title: 'Tagesordnung und Sitzungsstatus',
				text: 'Formelle Debatte, Caucus oder Kaffeepause: alle wissen, was gerade läuft und bis wann.'
			}
		},
		role: 'admin',
		path: chair('setup'),
		phone: { role: 'delegate', path: participant },
		record: async ({ page, at, t }) => {
			await at(0.8);
			await clickOn({ page, target: page.locator('button[role="tab"]:has(i.ph-coffee)') });
			await at(2.0);
			// The second row: minutes from now
			await clickOn({ page, target: page.getByRole('button', { name: '15', exact: true }).last() });
			await at(3.5);
			await clickOn({ page, target: page.getByRole('button', { name: t('submitStatus') }) });
		}
	},
	{
		name: 'amendments',
		duration: 14,
		layout: 'window',
		caption: {
			en: {
				title: 'Resolutions with amendments',
				text: 'Delegations propose changes, the chair puts them to the vote or takes them in.'
			},
			de: {
				title: 'Resolutionen mit Änderungsanträgen',
				text: 'Delegationen beantragen Änderungen, der Vorsitz lässt abstimmen oder übernimmt sie.'
			}
		},
		role: 'admin',
		path: (ids) => chair(`resolutions/${ids.amendmentPhasePaperId}`)(ids),
		storage: AI_OFF,
		setup: (ids) => setActiveDraftResolution(ids, ids.amendmentPhasePaperId),
		record: async ({ page, at, t }) => {
			await at(0.6);
			await clickOn({ page, target: page.getByRole('tab', { name: t('amendments') }).first() });
			await at(3.0);
			await clickOn({
				page,
				target: page.getByRole('button', { name: t('decideManually') }).first()
			});
			await at(4.6);
			// Every amendment has its menu; only the opened one is visible
			await clickOn({
				page,
				target: page
					.getByRole('button', { name: t('accept'), exact: true })
					.filter({ visible: true })
					.first()
			});
			await at(6.4);
			await clickOn({
				page,
				target: page.getByRole('button', { name: t('confirm'), exact: true }).last()
			});
		}
	}
];

const TEXT: Record<VideoLocale, Omit<VideoText, 'captions'>> = {
	en: {
		hook: 'The committee room, digital.',
		outro: [
			'chase.munify.cloud',
			'Free for any MUN, open source by Deutsche Model United Nations e.V.',
			'Music: Sascha Ende, ende.app (CC BY 4.0)'
		]
	},
	de: {
		hook: 'Der Sitzungssaal, digital.',
		outro: [
			'chase.munify.cloud',
			'Frei nutzbar für jede MUN, quelloffen von Deutsche Model United Nations e.V.',
			'Musik: Sascha Ende, ende.app (CC BY 4.0)'
		]
	}
};

type RecordOptions = {
	browser: Browser;
	baseUrl: string;
	states: Partial<Record<Role, Awaited<ReturnType<BrowserContext['storageState']>>>>;
	locale: VideoLocale;
	t: Translate;
};

/** A signed-in context for a recording: the scene's viewport, light, in the video's language */
async function videoContext({
	options,
	role,
	viewport,
	storage
}: {
	options: RecordOptions;
	role: Role;
	viewport: { width: number; height: number };
	storage?: Record<string, string>;
}) {
	const context = await options.browser.newContext({
		storageState: options.states[role],
		viewport,
		colorScheme: 'light',
		locale: options.locale
	});
	await context.addCookies([
		{ name: 'PARAGLIDE_LOCALE', value: options.locale, url: options.baseUrl }
	]);
	await context.addInitScript(
		(entries) => {
			for (const [key, value] of Object.entries(entries)) localStorage.setItem(key, value);
		},
		{ theme: 'light', ...storage }
	);
	await showPointer(context);
	return context;
}

async function openRecorded({ context, url }: { context: BrowserContext; url: string }) {
	const page = await context.newPage();
	await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 120_000 });
	await page.addStyleTag({ content: VIDEO_CSS });
	// The first visit of a cold dev server renders late
	await page.waitForFunction(
		() => (document.querySelector('main')?.textContent?.trim().length ?? 0) > 0,
		null,
		{ timeout: 60_000 }
	);
	return page;
}

const SETTLE_MS = 2500;

/** Records one scene in one locale: its window, and its phone if it has one */
// fallow-ignore-next-line complexity -- drives a running app in a browser; only a recording run (docs:screenshots marketing/) exercises it
async function recordScene({ scene, options }: { scene: Scene; options: RecordOptions }) {
	const ids = await stage(options.t);
	// A roll call an earlier scene started would cover every page
	await endRollCalls(ids);
	await scene.setup?.(ids);
	const contexts: BrowserContext[] = [];
	let prepared: Prepared = {};
	const open = async ({
		role,
		path,
		device
	}: {
		role: Role;
		path: string;
		device: 'window' | 'phone';
	}) => {
		const context = await videoContext({
			options,
			role,
			viewport: viewportOf({ layout: scene.layout, device }),
			storage: scene.storage
		});
		contexts.push(context);
		return openRecorded({ context, url: `${options.baseUrl}${path}` });
	};
	let recording: Awaited<ReturnType<typeof stopRecordings>>;
	// Every cleanup runs, also when one fails; none hides the scene's own error
	const cleanUp = () =>
		settleAll([() => prepared.dispose?.(), ...contexts.map((context) => () => context.close())]);
	try {
		const page = await open({ role: scene.role, path: scene.path(ids), device: 'window' });
		const phone = scene.phone
			? await open({ role: scene.phone.role, path: scene.phone.path(ids), device: 'phone' })
			: undefined;
		const openAs = (role: Role, path: string) => open({ role, path, device: 'window' });
		prepared =
			(await scene.prepare?.({ page, phone, ids, t: options.t, locale: options.locale, openAs })) ??
			{};
		await page.waitForTimeout(SETTLE_MS);

		const dir = join(FRAMES_DIR, options.locale, scene.name);
		await rm(dir, { recursive: true, force: true });
		const window = await startRecording({ page, dir: join(dir, 'window') });
		let phoneRecorder: Awaited<ReturnType<typeof startRecording>> | undefined;
		let startedAt = now();
		try {
			phoneRecorder = phone
				? await startRecording({ page: phone, dir: join(dir, 'phone') })
				: undefined;
			startedAt = now();
			const { at } = sceneClock({ page, startedAt });
			const left = (seconds: number) => {
				const ms = (startedAt + seconds - now()) * 1000;
				if (ms <= 0) throw new Error(`${scene.name} missed its mark at ${seconds} s`);
				return ms;
			};
			await scene.record({
				page,
				phone,
				ids,
				t: options.t,
				locale: options.locale,
				at,
				left,
				openAs,
				prepared
			});
			await at(scene.duration + 0.3);
		} catch (error) {
			// Every recorder stops, its writes done, before the error reaches the retry
			await stopRecordings({ window, phone: phoneRecorder, from: startedAt }).catch(
				() => undefined
			);
			throw error;
		}
		recording = await stopRecordings({ window, phone: phoneRecorder, from: startedAt });
	} catch (error) {
		await cleanUp().catch(() => undefined);
		throw error;
	}
	await cleanUp();
	return recording;
}

/**
 * Records every scene in `locale` and composes the video. A scene that fails is tried once
 * more (Vite occasionally reloads a page while optimizing dependencies).
 */
export async function recordVideo(options: RecordOptions) {
	try {
		await recordAndCompose(options);
	} finally {
		// The raw frames go either way; a failing cleanup must not hide the recording's own error
		await rm(join(FRAMES_DIR, options.locale), { recursive: true, force: true }).catch(
			() => undefined
		);
	}
	console.info(`composed the video (${options.locale})`);
}

async function recordAndCompose(options: RecordOptions) {
	const scenes = selectByName({ items: SCENES, names: SCENE_FILTER });
	const recordings = [];
	for (const scene of scenes) {
		const recording = await recordScene({ scene, options }).catch(() =>
			recordScene({ scene, options })
		);
		recordings.push(recording);
		console.info(`recorded video scene ${scene.name} (${options.locale})`);
	}
	const segments = segmentsOf({ intro: INTRO, scenes, outro: OUTRO });
	await composeVideo({
		browser: options.browser,
		segments,
		layouts: scenes.map((scene) => scene.layout),
		text: {
			...TEXT[options.locale],
			captions: scenes.map((scene) => scene.caption[options.locale])
		},
		recordings,
		logo: join(BRAND, 'chase/horizontal-white.svg'),
		fonts: {
			light: join(FONTS, 'outfit-latin-300-normal.woff2'),
			regular: join(FONTS, 'outfit-latin-400-normal.woff2'),
			semibold: join(FONTS, 'outfit-latin-600-normal.woff2')
		},
		music: MUSIC,
		posterAt: POSTER_AT,
		// A preview never replaces the video the website workflow copies
		base: outputBase({
			dir: SCENE_FILTER ? join(OUT_DIR, 'preview') : OUT_DIR,
			locale: options.locale
		})
	});
}
