/**
 * Records a page for the video through Chrome's screencast: every frame Chrome draws, as a
 * sharp JPEG with the time it was drawn (Playwright's own recording encodes at a low bitrate).
 * Also draws a pointer into the page, so the viewer sees where a scene clicks.
 * Kept identical in munify-chase and munify-delegator.
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { BrowserContext, Locator, Page } from 'playwright';
import type { RecordedFrame } from './timeline';

/** Seconds since the epoch, the clock Chrome stamps screencast frames with */
export const now = () => Date.now() / 1000;

/** Starts recording `page` into `dir`; `stop` answers the frames, timed from `from` */
export async function startRecording({ page, dir }: { page: Page; dir: string }) {
	await mkdir(dir, { recursive: true });
	const session = await page.context().newCDPSession(page);
	const frames: { file: string; drawn: number }[] = [];
	const writes: Promise<void>[] = [];
	// A failed write is kept for `stop`, which reports it; unhandled, it would end the process
	let writeError: unknown;
	// Set once `stop` begins: a frame still on its way then is dropped, so every frame `stop`
	// answers has its write awaited
	let stopping = false;
	session.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
		if (stopping) return;
		const file = join(dir, `${String(frames.length).padStart(5, '0')}.jpg`);
		frames.push({ file, drawn: metadata.timestamp ?? now() });
		writes.push(
			writeFile(file, Buffer.from(data, 'base64')).catch((error: unknown) => {
				writeError ??= error;
			})
		);
		// Unacknowledged, Chrome stops sending frames; the page may close before the answer
		session.send('Page.screencastFrameAck', { sessionId }).catch(() => undefined);
	});
	await session.send('Page.startScreencast', { format: 'jpeg', quality: 92 });
	return {
		async stop({ from }: { from: number }): Promise<RecordedFrame[]> {
			stopping = true;
			await session.send('Page.stopScreencast').catch(() => undefined);
			await session.detach().catch(() => undefined);
			await Promise.all(writes);
			if (writeError) throw new Error(`Writing a frame failed: ${String(writeError)}`);
			// Composition cannot use it; failing here lets the scene be recorded again
			if (frames.length === 0) throw new Error(`No frame was recorded into ${dir}`);
			return frames.map(({ file, drawn }) => ({ file, time: drawn - from }));
		}
	};
}

type Recording = Awaited<ReturnType<typeof startRecording>>;

/**
 * Stops a scene's recorders, every one also when another fails, so no frame write is pending
 * once it returns (a retry may reuse the directory); throws the first failure
 */
export async function stopRecordings({
	window,
	phone,
	from
}: {
	window: Recording;
	phone?: Recording;
	from: number;
}) {
	const [windowFrames, phoneFrames] = await Promise.allSettled([
		window.stop({ from }),
		phone?.stop({ from })
	]);
	if (windowFrames.status === 'rejected') throw windowFrames.reason;
	if (phoneFrames.status === 'rejected') throw phoneFrames.reason;
	return { window: windowFrames.value, phone: phoneFrames.value };
}

// A pointer drawn by the page itself, so it is in the recording; it glides to where the mouse
// goes and rings on a click
const POINTER_SCRIPT = `(() => {
	const add = () => {
		if (document.getElementById('video-pointer')) return;
		const style = document.createElement('style');
		style.textContent = '#video-pointer { position: fixed; left: 0; top: 0; z-index: 2147483647; pointer-events: none; width: 28px; height: 28px; transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); transform: translate(-60px, -60px); }' +
			'#video-pointer svg { position: absolute; left: 0; top: 0; }' +
			'#video-pointer .ring { position: absolute; left: -18px; top: -18px; width: 36px; height: 36px; border: 3px solid #01548F; border-radius: 50%; opacity: 0; }' +
			'#video-pointer.down .ring { animation: video-ring 0.45s ease-out; }' +
			'@keyframes video-ring { from { opacity: 0.9; transform: scale(0.4); } to { opacity: 0; transform: scale(1.3); } }';
		document.head.append(style);
		const pointer = document.createElement('div');
		pointer.id = 'video-pointer';
		pointer.innerHTML = '<span class="ring"></span><svg width="28" height="28" viewBox="0 0 28 28"><path d="M3 2 L3 22 L8.5 17 L12.5 26 L16 24.5 L12 15.5 L19.5 15.5 Z" fill="#fff" stroke="#1B1837" stroke-width="1.8" stroke-linejoin="round"/></svg>';
		document.body.append(pointer);
		addEventListener('mousemove', (e) => { pointer.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)'; }, true);
		addEventListener('mousedown', () => { pointer.classList.remove('down'); void pointer.offsetWidth; pointer.classList.add('down'); }, true);
	};
	if (document.body) add(); else addEventListener('DOMContentLoaded', add);
})();`;

/** Draws the pointer in every page `context` opens */
export const showPointer = (context: BrowserContext) => context.addInitScript(POINTER_SCRIPT);

/** How long the pointer glides; a click waits for it to arrive */
const GLIDE_MS = 550;

/** Moves the pointer to the middle of `target`, visibly */
export async function pointAt({ page, target }: { page: Page; target: Locator }) {
	const box = await target.boundingBox();
	if (!box) throw new Error(`Nothing to point at: ${target}`);
	await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
	await page.waitForTimeout(GLIDE_MS);
}

/** Glides to `target` and clicks it */
export async function clickOn({ page, target }: { page: Page; target: Locator }) {
	await target.scrollIntoViewIfNeeded();
	await pointAt({ page, target });
	await target.click();
}

/** Types like a person, one key at a time */
export const typeSlowly = ({ page, text }: { page: Page; text: string }) =>
	page.keyboard.type(text, { delay: 90 });

/**
 * The scene's clock: `at(seconds)` waits until that long after the scene started, so actions
 * land where the storyboard (and the music's beat) puts them
 */
export function sceneClock({ page, startedAt }: { page: Page; startedAt: number }) {
	return {
		startedAt,
		async at(seconds: number) {
			const wait = (startedAt + seconds - now()) * 1000;
			if (wait > 0) await page.waitForTimeout(wait);
		}
	};
}
