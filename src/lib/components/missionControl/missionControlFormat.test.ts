import { describe, expect, it } from 'vitest';
import {
	amendmentStatusLabel,
	chartTypeFor,
	fmtDuration,
	paperStatusLabel,
	percentOf,
	representationTypeLabel
} from './missionControlFormat';

describe('fmtDuration', () => {
	it('shows minutes, and hours once there are some', () => {
		expect(fmtDuration(59)).toBe('0m');
		expect(fmtDuration(125)).toBe('2m');
		expect(fmtDuration(3600 + 5 * 60)).toBe('1h 05m');
	});
});

describe('percentOf', () => {
	it('is 0 for an empty total', () => {
		expect(percentOf(3, 0)).toBe(0);
		expect(percentOf(1, 4)).toBe(25);
	});
});

describe('labels', () => {
	it('translates known values and passes unknown ones through', () => {
		expect(paperStatusLabel('FINAL')).not.toBe('FINAL');
		expect(paperStatusLabel('ODD')).toBe('ODD');
		expect(representationTypeLabel('NSA')).not.toBe('NSA');
		expect(representationTypeLabel('toString')).toBe('toString');
		expect(amendmentStatusLabel('WITHDRAWN')).not.toBe('WITHDRAWN');
		expect(amendmentStatusLabel('ODD')).toBe('ODD');
	});
});

describe('chartTypeFor', () => {
	it('keeps one chart type per tile kind', () => {
		expect(chartTypeFor('resolutionFunnel')).toBe('bar');
		expect(chartTypeFor('other')).toBe('doughnut');
	});
});
