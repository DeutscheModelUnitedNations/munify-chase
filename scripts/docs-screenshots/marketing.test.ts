import { describe, expect, it } from 'vitest';
import {
	clipBase,
	encodeCommands,
	localesOf,
	marketingClip,
	marketingShot,
	recordingOf,
	screenshotFile,
	shotsToCapture
} from './marketing';
import type { Shot } from './types';

const page: Shot = { id: 'chair/speakers-list', role: 'admin', path: () => '/app' };
const projector: Shot = {
	...page,
	id: 'chair/presentation',
	viewport: { width: 1920, height: 1080 }
};
const dialog: Shot = { ...page, id: 'participant/device-vote', clip: '.modal-box' };

describe('marketingShot', () => {
	it('renames the shot and captures it at 1600 px', () => {
		const shot = marketingShot({ shot: page, name: 'speakers-list' });
		expect(shot).toMatchObject({
			id: 'marketing/speakers-list',
			viewport: { width: 1600, height: 1000 },
			scale: 1
		});
		expect(shot.path).toBe(page.path);
	});

	it('keeps a wider viewport', () => {
		expect(marketingShot({ shot: projector, name: 'p' }).viewport).toEqual(projector.viewport);
	});

	it('captures a clipped dialog at twice the pixels', () => {
		const shot = marketingShot({ shot: dialog, name: 'device-vote' });
		expect(shot.scale).toBe(2);
		expect(shot.clip).toBe('.modal-box');
	});
});

describe('shotsToCapture', () => {
	const shots = [page, marketingShot({ shot: page, name: 'speakers-list' })];

	it('leaves the munify.cloud shots out of a plain run', () => {
		expect(shotsToCapture({ shots }).map((s) => s.id)).toEqual(['chair/speakers-list']);
	});

	it('takes them when the filter asks for them', () => {
		expect(shotsToCapture({ shots, filter: 'marketing/' }).map((s) => s.id)).toEqual([
			'marketing/speakers-list'
		]);
	});
});

describe('localesOf', () => {
	const locales = ['en', 'de', 'pt'];

	it('captures manual shots in every locale', () => {
		expect(localesOf({ id: 'chair/x', locales })).toEqual(locales);
	});

	it('captures munify.cloud shots in German and English', () => {
		expect(localesOf({ id: 'marketing/x', locales })).toEqual(['en', 'de']);
	});
});

describe('screenshotFile', () => {
	const dirs = { manual: '/static', marketing: '/marketing' };

	it('files manual shots by id', () => {
		expect(screenshotFile({ id: 'chair/x', locale: 'de', theme: 'dark', dirs })).toBe(
			'/static/de/dark/chair/x.jpg'
		);
	});

	it('files munify.cloud shots by name', () => {
		expect(screenshotFile({ id: 'marketing/x', locale: 'en', theme: 'light', dirs })).toBe(
			'/marketing/en/light/x.jpg'
		);
	});
});

describe('marketingClip', () => {
	const record = async () => {};

	it('records the page unclipped at 1600 px', () => {
		const clip = marketingClip({ shot: dialog, name: 'vote', record });
		expect(clip).toMatchObject({
			id: 'marketing/clips/vote',
			viewport: { width: 1600, height: 1000 },
			scale: 1,
			clip: undefined,
			record
		});
	});

	it('takes its own viewport', () => {
		const viewport = { width: 430, height: 860 };
		expect(marketingClip({ shot: dialog, name: 'v', viewport, record }).viewport).toBe(viewport);
	});

	it('is captured with the munify.cloud shots, in German and English', () => {
		const clip = marketingClip({ shot: page, name: 'v', record });
		expect(shotsToCapture({ shots: [page, clip] })).toEqual([page]);
		expect(shotsToCapture({ shots: [page, clip], filter: 'marketing/' })).toEqual([clip]);
		expect(localesOf({ id: clip.id, locales: ['en', 'de', 'pt'] })).toEqual(['en', 'de']);
	});
});

describe('recordingOf', () => {
	it('records clips at their viewport', () => {
		const clip = marketingClip({ shot: page, name: 'v', record: async () => {} });
		expect(recordingOf({ shot: clip, dir: '/tmp/v' })).toEqual({
			dir: '/tmp/v',
			size: { width: 1600, height: 1000 }
		});
	});

	it('records nothing for screenshots', () => {
		expect(recordingOf({ shot: page, dir: '/tmp/v' })).toBeUndefined();
		expect(recordingOf({ dir: '/tmp/v' })).toBeUndefined();
	});
});

describe('clipBase', () => {
	it('files clips by name', () => {
		expect(
			clipBase({ id: 'marketing/clips/vote', locale: 'de', theme: 'dark', dir: '/clips' })
		).toBe('/clips/de/dark/vote');
	});
});

describe('encodeCommands', () => {
	const commands = encodeCommands({ input: '/tmp/a.webm', from: 3.456, base: '/clips/x' });

	it('cuts the page load from every output', () => {
		for (const args of commands) {
			expect(args.slice(0, 5)).toEqual(['-y', '-ss', '3.46', '-i', '/tmp/a.webm']);
		}
	});

	it('writes MP4, WebM and the poster', () => {
		expect(commands.map((args) => args.at(-1))).toEqual([
			'/clips/x.mp4',
			'/clips/x.webm',
			'/clips/x.jpg'
		]);
		expect(commands[0]).toContain('libx264');
		expect(commands[1]).toContain('libvpx-vp9');
		expect(commands[2]).toContain('-frames:v');
	});
});
