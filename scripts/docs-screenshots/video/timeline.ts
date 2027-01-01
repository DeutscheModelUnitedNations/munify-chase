/**
 * The video for munify.cloud as a pure function of time: which part plays when (intro, scenes,
 * outro), where everything sits on the 1920×1080 frame and how each element moves. The stage
 * page (`stagePage.ts`) only applies what `frameState` answers, so every frame is reproducible.
 * Kept identical in munify-chase and munify-delegator (`scripts/docs-screenshots/video/`).
 */

export const FPS = 30;
export const FRAME = { width: 1920, height: 1080 } as const;

export type VideoLocale = 'de' | 'en';
type Rect = { x: number; y: number; width: number; height: number };
export type SceneLayout = 'window' | 'window+phone';
export type Caption = { title: string; text: string };

/** Where the recordings sit: the app's window, and a phone beside it for what delegates see */
export const LAYOUTS: Record<SceneLayout, { window: Rect; phone?: Rect }> = {
	window: { window: { x: 192, y: 176, width: 1536, height: 864 } },
	'window+phone': {
		window: { x: 96, y: 176, width: 1280, height: 864 },
		phone: { x: 1448, y: 190, width: 378, height: 818 }
	}
};

/** The app's viewport for a recording: the size it fills on the frame, at one pixel each */
export function viewportOf({
	layout,
	device
}: {
	layout: SceneLayout;
	device: 'window' | 'phone';
}) {
	const rect = LAYOUTS[layout][device];
	if (!rect) throw new Error(`The ${layout} layout has no ${device}`);
	return { width: rect.width, height: rect.height };
}

type SceneSpec = { name: string; duration: number; layout: SceneLayout };

export type Segment =
	| { kind: 'intro'; start: number; duration: number }
	| { kind: 'scene'; index: number; start: number; duration: number; layout: SceneLayout }
	| { kind: 'outro'; start: number; duration: number };

/** The parts in order, each starting where the one before ended */
export function segmentsOf({
	intro,
	scenes,
	outro
}: {
	intro: number;
	scenes: SceneSpec[];
	outro: number;
}): Segment[] {
	const segments: Segment[] = [{ kind: 'intro', start: 0, duration: intro }];
	let start = intro;
	scenes.forEach((scene, index) => {
		segments.push({ kind: 'scene', index, start, duration: scene.duration, layout: scene.layout });
		start += scene.duration;
	});
	segments.push({ kind: 'outro', start, duration: outro });
	return segments;
}

export const totalDuration = (segments: Segment[]) => {
	const last = segments[segments.length - 1];
	return last.start + last.duration;
};

export const frameCount = (segments: Segment[]) => Math.round(totalDuration(segments) * FPS);

/** The part playing at `time`; the last one holds after the end */
export function segmentAt({ segments, time }: { segments: Segment[]; time: number }) {
	for (const segment of segments) {
		if (time < segment.start + segment.duration) return segment;
	}
	return segments[segments.length - 1];
}

/** A recorded frame and when it was drawn, in seconds from the scene's start */
export type RecordedFrame = { file: string; time: number };

/** The frame shown at `time`: the last one drawn by then, else the first */
export function recordedFrameAt({ frames, time }: { frames: RecordedFrame[]; time: number }) {
	if (frames.length === 0) throw new Error('A recording without frames');
	let low = 0;
	let high = frames.length - 1;
	if (frames[0].time > time) return frames[0];
	while (low < high) {
		const middle = Math.ceil((low + high) / 2);
		if (frames[middle].time <= time) low = middle;
		else high = middle - 1;
	}
	return frames[low];
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (value: number) => 1 - (1 - value) ** 3;

/** An element's look in one frame: how visible, how far below its place, which image */
type ElementState = { opacity: number; dy: number; src?: string };
type FrameState = {
	ground: 'navy' | 'paper';
	/** Every element shown in this frame, by id; every other is hidden */
	elements: Record<string, ElementState>;
};

/** Fades in from `at` over `duration`, rising by `rise` px, and out over the part's last `out` s */
function motion({
	time,
	at,
	duration = 0.5,
	rise = 24,
	end,
	out = 0
}: {
	time: number;
	at: number;
	duration?: number;
	rise?: number;
	end: number;
	out?: number;
}): ElementState {
	const shown = easeOut(clamp((time - at) / duration));
	const leaving = out > 0 ? clamp((end - time) / out) : 1;
	return { opacity: Math.round(shown * leaving * 1000) / 1000, dy: Math.round((1 - shown) * rise) };
}

const OUT = 0.35;

/** The words of the intro's hook, as the stage page sets them */
export const hookWords = (hook: string) => hook.split(/\s+/).filter(Boolean);

export type Recordings = { window: RecordedFrame[]; phone?: RecordedFrame[] }[];

/** Everything the stage page shows at `time` */
export function frameState({
	segments,
	time,
	hook,
	outroLines,
	recordings
}: {
	segments: Segment[];
	time: number;
	hook: string;
	outroLines: number;
	recordings: Recordings;
}): FrameState {
	const segment = segmentAt({ segments, time });
	const local = time - segment.start;
	const end = segment.duration;
	const elements: Record<string, ElementState> = {};

	if (segment.kind === 'intro') {
		elements['intro-logo'] = motion({ time: local, at: 0.2, rise: 16, end, out: OUT });
		hookWords(hook).forEach((_, index) => {
			elements[`intro-word-${index}`] = motion({
				time: local,
				at: 0.7 + index * 0.14,
				duration: 0.45,
				rise: 32,
				end,
				out: OUT
			});
		});
		return { ground: 'navy', elements };
	}

	if (segment.kind === 'outro') {
		elements['outro-logo'] = motion({ time: local, at: 0.15, rise: 16, end });
		for (let index = 0; index < outroLines; index++) {
			elements[`outro-line-${index}`] = motion({ time: local, at: 0.5 + index * 0.2, end });
		}
		return { ground: 'navy', elements };
	}

	const id = `scene-${segment.index}`;
	const recording = recordings[segment.index];
	if (!recording) throw new Error(`Scene ${segment.index} was not recorded`);
	elements[`${id}-number`] = motion({ time: local, at: 0, duration: 0.4, rise: 12, end, out: OUT });
	elements[`${id}-title`] = motion({
		time: local,
		at: 0.05,
		duration: 0.45,
		rise: 18,
		end,
		out: OUT
	});
	elements[`${id}-text`] = motion({
		time: local,
		at: 0.2,
		duration: 0.45,
		rise: 18,
		end,
		out: OUT
	});
	elements[`${id}-window`] = {
		...motion({ time: local, at: 0.1, duration: 0.55, rise: 36, end, out: OUT }),
		src: recordedFrameAt({ frames: recording.window, time: local }).file
	};
	if (segment.layout === 'window+phone') {
		if (!recording.phone) throw new Error(`Scene ${segment.index} has no phone recording`);
		elements[`${id}-phone`] = {
			...motion({ time: local, at: 0.3, duration: 0.55, rise: 48, end, out: OUT }),
			src: recordedFrameAt({ frames: recording.phone, time: local }).file
		};
	}
	return { ground: 'paper', elements };
}
