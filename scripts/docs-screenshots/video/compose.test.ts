import { describe, expect, it } from 'vitest';
import { encodeCommands, outputBase } from './compose';

const music = { file: '/music.mp3', from: 1.5, gain: -4, fadeOut: 3 };
const commands = encodeCommands({
	master: '/master.mkv',
	music,
	duration: 80,
	base: '/out/en/video'
});

describe('encodeCommands', () => {
	it('lays the music under the master, cut to the video and faded out at its end', () => {
		for (const args of commands) {
			expect(args.slice(0, 14)).toEqual([
				'-y',
				'-i',
				'/master.mkv',
				'-ss',
				'1.50',
				'-i',
				'/music.mp3',
				'-map',
				'0:v',
				'-map',
				'1:a',
				'-t',
				'80.000',
				'-af'
			]);
			expect(args[14]).toBe('volume=-4dB,afade=t=out:st=77.000:d=3');
		}
	});

	it('writes MP4 and WebM', () => {
		expect(commands.map((args) => args.at(-1))).toEqual([
			'/out/en/video.mp4',
			'/out/en/video.webm'
		]);
	});
});

describe('outputBase', () => {
	it('files the video by locale', () => {
		expect(outputBase({ dir: '/out', locale: 'de' })).toBe('/out/de/video');
	});
});
