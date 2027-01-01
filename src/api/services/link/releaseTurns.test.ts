import { describe, expect, it } from 'vitest';
import { createReleaseTurns } from './releaseTurns';

const settle = () => new Promise((resolve) => setTimeout(resolve));

function setup() {
	const turns = createReleaseTurns();
	const log: string[] = [];
	const step = (name: string) => {
		const { promise, resolve } = Promise.withResolvers<void>();
		const run = async () => {
			log.push(`${name} starts`);
			await promise;
			log.push(`${name} ends`);
		};
		return { run, finish: resolve };
	};
	return { turns, log, step };
}

describe('createReleaseTurns', () => {
	it('releases only after the mirror under way', async () => {
		const { turns, log, step } = setup();
		const mirror = step('mirror');
		const release = step('release');
		void turns.mirror({ wanted: () => true, run: mirror.run });
		await settle();
		const released = turns.release(release.run);
		await settle();
		expect(log).toEqual(['mirror starts']);

		mirror.finish();
		release.finish();
		await released;
		expect(log).toEqual(['mirror starts', 'mirror ends', 'release starts', 'release ends']);
	});

	it('leaves out a mirror whose conference was released while it waited', async () => {
		const { turns, log, step } = setup();
		const release = step('release');
		const released = turns.release(release.run);
		let wanted = true;
		const mirrored = turns.mirror({ wanted: () => wanted, run: step('mirror').run });
		await settle();
		wanted = false;
		release.finish();
		await released;
		expect(await mirrored).toBe(false);
		expect(log).toEqual(['release starts', 'release ends']);
	});

	it('goes on after a mirror that failed', async () => {
		const { turns, log, step } = setup();
		const failing = turns.mirror({
			wanted: () => true,
			run: () => Promise.reject(new Error('no'))
		});
		await expect(failing).rejects.toThrow('no');
		const release = step('release');
		release.finish();
		await turns.release(release.run);
		expect(log).toEqual(['release starts', 'release ends']);
	});
});
