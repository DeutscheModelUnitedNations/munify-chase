/**
 * Draws the video frame by frame on the stage page and encodes it with its music: H.264 MP4
 * (AAC) and VP9 WebM (Opus) for munify.cloud, and the poster, which is also the first frame so
 * every player shows it before playing. Kept identical in munify-chase and munify-delegator.
 */
import { spawn, spawnSync } from 'node:child_process';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import type { Writable } from 'node:stream';
import type { Browser } from 'playwright';
import { stageHtml, type VideoText } from './stagePage';
import {
	FPS,
	FRAME,
	frameCount,
	frameState,
	totalDuration,
	type Recordings,
	type Segment,
	type SceneLayout
} from './timeline';

export type Music = {
	file: string;
	/** Where in the track the video starts, in seconds */
	from: number;
	/** Gain in dB */
	gain: number;
	/** The fade at the end, in seconds */
	fadeOut: number;
};

const STAGE_ORIGIN = 'https://stage.invalid';

/** The ffmpeg runs that turn the silent master into the published files */
export function encodeCommands({
	master,
	music,
	duration,
	base
}: {
	master: string;
	music: Music;
	duration: number;
	base: string;
}): string[][] {
	const input = [
		'-y',
		'-i',
		master,
		'-ss',
		music.from.toFixed(2),
		'-i',
		music.file,
		'-map',
		'0:v',
		'-map',
		'1:a',
		'-t',
		duration.toFixed(3),
		'-af',
		`volume=${music.gain}dB,afade=t=out:st=${(duration - music.fadeOut).toFixed(3)}:d=${music.fadeOut}`
	];
	return [
		[
			...input,
			'-c:v',
			'libx264',
			'-preset',
			'slow',
			'-crf',
			'21',
			'-pix_fmt',
			'yuv420p',
			'-c:a',
			'aac',
			'-b:a',
			'160k',
			'-movflags',
			'+faststart',
			`${base}.mp4`
		],
		[
			...input,
			'-c:v',
			'libvpx-vp9',
			'-crf',
			'33',
			'-b:v',
			'0',
			'-row-mt',
			'1',
			'-c:a',
			'libopus',
			'-b:a',
			'128k',
			`${base}.webm`
		]
	];
}

/** Writes `chunk` to ffmpeg's stdin, waiting while its buffer is full */
function feed({ stdin, chunk }: { stdin: Writable; chunk: Buffer }) {
	return new Promise<void>((resolve, reject) => {
		stdin.write(chunk, (error) => (error ? reject(error) : resolve()));
	});
}

type StageInput = {
	browser: Browser;
	segments: Segment[];
	layouts: SceneLayout[];
	text: VideoText;
	recordings: Recordings;
	logo: string;
	fonts: { light: string; regular: string; semibold: string };
	posterAt: number;
};

/** Opens the stage page; the caller closes it */
async function openStage({
	browser,
	layouts,
	text,
	logo,
	fonts
}: Pick<StageInput, 'browser' | 'layouts' | 'text' | 'logo' | 'fonts'>) {
	const page = await browser.newPage({ viewport: FRAME, deviceScaleFactor: 1 });
	try {
		const html = stageHtml({ text, layouts, logo, fonts });
		await page.route(`${STAGE_ORIGIN}/**`, async (route) => {
			const url = new URL(route.request().url());
			if (url.pathname === '/') return route.fulfill({ body: html, contentType: 'text/html' });
			const file = url.searchParams.get('file');
			if (url.pathname !== '/asset' || !file) return route.abort();
			const type = file.endsWith('.svg')
				? 'image/svg+xml'
				: file.endsWith('.woff2')
					? 'font/woff2'
					: 'image/jpeg';
			return route.fulfill({ body: await readFile(file), contentType: type });
		});
		await page.goto(`${STAGE_ORIGIN}/`);
		await page.evaluate(() => document.fonts.ready);
		return page;
	} catch (error) {
		await page.close().catch(() => undefined);
		throw error;
	}
}

/** Starts the ffmpeg that writes the silent master from JPEG frames on its stdin */
function startMasterEncoder(master: string) {
	const encoder = spawn(
		'ffmpeg',
		[
			'-y',
			'-f',
			'image2pipe',
			'-framerate',
			String(FPS),
			'-c:v',
			'mjpeg',
			'-i',
			'-',
			'-c:v',
			'libx264',
			'-preset',
			'veryfast',
			'-crf',
			'10',
			'-pix_fmt',
			'yuv420p',
			master
		],
		{ stdio: ['pipe', 'ignore', 'inherit'] }
	);
	const encoded = new Promise<void>((resolve, reject) => {
		encoder.on('error', reject);
		encoder.on('exit', (code) => (code === 0 ? resolve() : reject(new Error('ffmpeg failed'))));
	});
	// Rejects at once when ffmpeg cannot start; awaited by the caller, or with the render's own error
	encoded.catch(() => undefined);
	// A write to an ffmpeg that went away fails its callback, which `feed` reports; unhandled, the
	// stream's own error event would end the process
	encoder.stdin.on('error', () => undefined);
	// Why ffmpeg went away, when a write fails because of it (ENOENT, a crash); waits a moment
	// for it to exit, and answers nothing for an ffmpeg that is still running
	const failure = () =>
		Promise.race([
			encoded.then(
				() => undefined,
				(error: unknown) => error
			),
			new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), 5000))
		]);
	return { stdin: encoder.stdin, encoded, failure };
}

/** Draws every frame on the stage page into the silent master, and the poster */
async function renderMaster({
	poster: posterFile,
	master,
	...input
}: StageInput & { poster: string; master: string }) {
	const { segments, text, recordings, posterAt } = input;
	const page = await openStage(input);
	try {
		const encoder = startMasterEncoder(master);
		const hook = text.hook;
		const outroLines = text.outro.length;
		const draw = async (time: number) => {
			const state = frameState({ segments, time, hook, outroLines, recordings });
			await page.evaluate((s) => window.__apply?.(s), state);
			return page.screenshot({ type: 'jpeg', quality: 94 });
		};
		try {
			const poster = await draw(posterAt);
			await writeFile(posterFile, poster);
			const frames = frameCount(segments);
			for (let index = 0; index < frames; index++) {
				// The poster is the first frame, so players show it before they start
				const chunk = index === 0 ? poster : await draw(index / FPS);
				await feed({ stdin: encoder.stdin, chunk }).catch(async (error: unknown) => {
					throw (await encoder.failure()) ?? error;
				});
			}
		} catch (error) {
			// Let the encoder finish before the next locale starts
			encoder.stdin.end();
			await encoder.encoded.catch(() => undefined);
			throw error;
		}
		encoder.stdin.end();
		await encoder.encoded;
	} finally {
		await page.close().catch(() => undefined);
	}
}

const OUTPUTS = ['jpg', 'mp4', 'webm'];

/**
 * Renders the video into `<base>.{mp4,webm,jpg}`. `posterAt` is the moment shown as the poster
 * and as the first frame. The three files are written beside the published set and replace it
 * only once both encodes succeeded, so a failed run leaves the previous set as it was.
 */
export async function composeVideo({
	music,
	base,
	...input
}: StageInput & { music: Music; base: string }) {
	await mkdir(dirname(base), { recursive: true });
	const master = `${base}.master.mkv`;
	const staged = `${base}.next`;
	try {
		await renderMaster({ ...input, poster: `${staged}.jpg`, master });
		const duration = totalDuration(input.segments);
		for (const args of encodeCommands({ master, music, duration, base: staged })) {
			const result = spawnSync('ffmpeg', args, { stdio: ['ignore', 'ignore', 'inherit'] });
			if (result.status !== 0) throw new Error(`ffmpeg failed for ${base}`);
		}
		for (const extension of OUTPUTS) {
			await rename(`${staged}.${extension}`, `${base}.${extension}`);
		}
	} finally {
		// Temporary files only; a failing cleanup must not hide the run's own error
		const leftovers = [master, ...OUTPUTS.map((extension) => `${staged}.${extension}`)];
		await Promise.all(leftovers.map((file) => rm(file, { force: true }).catch(() => undefined)));
	}
}

declare global {
	interface Window {
		/** Set by the stage page (`stagePage.ts`): shows one frame's state */
		__apply?: (state: ReturnType<typeof frameState>) => Promise<void>;
	}
}

export const outputBase = ({ dir, locale }: { dir: string; locale: string }) =>
	join(dir, locale, 'video');
