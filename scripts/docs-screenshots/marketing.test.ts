import { describe, expect, it } from 'vitest';
import {
	localesOf,
	marketingShot,
	screenshotFile,
	selectByName,
	shotsToCapture,
	wantsVideo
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

describe('wantsVideo', () => {
	it("records the video with all of munify.cloud's media", () => {
		expect(wantsVideo('marketing/')).toBe(true);
		expect(wantsVideo('marketing')).toBe(true);
	});

	it('records it alone when asked for', () => {
		expect(wantsVideo('marketing/video')).toBe(true);
	});

	it('leaves it out of manual runs and single marketing shots', () => {
		expect(wantsVideo()).toBe(false);
		expect(wantsVideo('chair/')).toBe(false);
		expect(wantsVideo('marketing/speakers-list')).toBe(false);
	});

	it('takes only the exact name', () => {
		expect(wantsVideo('marketing/videography')).toBe(false);
	});
});

describe('selectByName', () => {
	const items = [{ name: 'speakers-list' }, { name: 'projector' }, { name: 'status' }];

	it('keeps every item without names', () => {
		expect(selectByName({ items })).toBe(items);
	});

	it('keeps the named items in their order', () => {
		expect(selectByName({ items, names: ['status', 'projector'] })).toEqual([
			{ name: 'projector' },
			{ name: 'status' }
		]);
	});

	it('refuses a name it does not know', () => {
		expect(() => selectByName({ items, names: ['projetor'] })).toThrow('Unknown names: projetor');
	});
});
