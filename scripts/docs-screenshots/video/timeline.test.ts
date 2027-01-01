import { describe, expect, it } from 'vitest';
import {
	FPS,
	LAYOUTS,
	frameCount,
	frameState,
	hookWords,
	recordedFrameAt,
	segmentAt,
	segmentsOf,
	totalDuration,
	viewportOf
} from './timeline';

const segments = segmentsOf({
	intro: 5,
	scenes: [
		{ name: 'a', duration: 10, layout: 'window' },
		{ name: 'b', duration: 8, layout: 'window+phone' }
	],
	outro: 6
});

const frames = (...times: number[]) => times.map((time) => ({ file: `f${time}.jpg`, time }));
const recordings = [{ window: frames(0, 1, 2) }, { window: frames(0, 3), phone: frames(0.5, 4) }];

describe('segmentsOf', () => {
	it('puts the parts one after another', () => {
		expect(segments.map((segment) => [segment.kind, segment.start, segment.duration])).toEqual([
			['intro', 0, 5],
			['scene', 5, 10],
			['scene', 15, 8],
			['outro', 23, 6]
		]);
		expect(totalDuration(segments)).toBe(29);
		expect(frameCount(segments)).toBe(29 * FPS);
	});
});

describe('segmentAt', () => {
	it('answers the part playing, and the last one after the end', () => {
		expect(segmentAt({ segments, time: 0 }).kind).toBe('intro');
		expect(segmentAt({ segments, time: 5 })).toMatchObject({ kind: 'scene', index: 0 });
		expect(segmentAt({ segments, time: 22.9 })).toMatchObject({ kind: 'scene', index: 1 });
		expect(segmentAt({ segments, time: 100 }).kind).toBe('outro');
	});
});

describe('recordedFrameAt', () => {
	const list = frames(0.2, 1, 1.5, 3);

	it('answers the last frame drawn by then', () => {
		expect(recordedFrameAt({ frames: list, time: 1.2 }).time).toBe(1);
		expect(recordedFrameAt({ frames: list, time: 1.5 }).time).toBe(1.5);
		expect(recordedFrameAt({ frames: list, time: 9 }).time).toBe(3);
	});

	it('answers the first frame before anything was drawn', () => {
		expect(recordedFrameAt({ frames: list, time: 0 }).time).toBe(0.2);
	});

	it('refuses a recording without frames', () => {
		expect(() => recordedFrameAt({ frames: [], time: 0 })).toThrow();
	});
});

describe('viewportOf', () => {
	it('answers the size a recording fills on the frame', () => {
		expect(viewportOf({ layout: 'window', device: 'window' })).toEqual({
			width: 1536,
			height: 864
		});
		expect(viewportOf({ layout: 'window+phone', device: 'phone' })).toEqual({
			width: LAYOUTS['window+phone'].phone?.width,
			height: LAYOUTS['window+phone'].phone?.height
		});
	});

	it('refuses a phone where the layout has none', () => {
		expect(() => viewportOf({ layout: 'window', device: 'phone' })).toThrow();
	});
});

describe('frameState', () => {
	const state = (time: number) =>
		frameState({ segments, time, hook: 'The room, digital.', outroLines: 2, recordings });

	it('shows the logo and the hook word by word on navy', () => {
		expect(hookWords('The room,  digital.')).toEqual(['The', 'room,', 'digital.']);
		const start = state(0);
		expect(start.ground).toBe('navy');
		expect(start.elements['intro-logo'].opacity).toBe(0);
		const settled = state(3);
		expect(Object.keys(settled.elements)).toEqual([
			'intro-logo',
			'intro-word-0',
			'intro-word-1',
			'intro-word-2'
		]);
		expect(settled.elements['intro-word-2']).toEqual({ opacity: 1, dy: 0 });
	});

	it('fades the intro out before the first scene', () => {
		expect(state(4.9).elements['intro-logo'].opacity).toBeLessThan(1);
	});

	it('shows a scene with its caption and the recording drawn by then', () => {
		const scene = state(5 + 1.5);
		expect(scene.ground).toBe('paper');
		expect(scene.elements['scene-0-window']).toMatchObject({ opacity: 1, src: 'f1.jpg' });
		expect(scene.elements['scene-0-title'].opacity).toBe(1);
		expect(scene.elements['scene-0-phone']).toBeUndefined();
	});

	it('shows the phone beside the window where the layout has one', () => {
		const scene = state(15 + 4);
		expect(scene.elements['scene-1-window'].src).toBe('f3.jpg');
		expect(scene.elements['scene-1-phone'].src).toBe('f4.jpg');
	});

	it('holds the outro after the end', () => {
		const outro = state(40);
		expect(outro.ground).toBe('navy');
		expect(outro.elements['outro-line-1']).toEqual({ opacity: 1, dy: 0 });
	});

	it('refuses a scene that was not recorded', () => {
		expect(() =>
			frameState({ segments, time: 6, hook: '', outroLines: 0, recordings: [] })
		).toThrow();
	});
});
