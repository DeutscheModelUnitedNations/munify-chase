import { describe, expect, test } from 'vitest';
import { assertMayClaim, assignmentChanges } from './displayDeviceRules';

const unassigned = { conferenceId: null, provisionedByUserId: 'me' };

describe('assertMayClaim', () => {
	test('the provisioner may claim an unassigned device into a conference', () => {
		expect(assertMayClaim({ device: unassigned, userId: 'me', conferenceId: 'conf' })).toBe('conf');
	});

	test('a missing device is not found', () => {
		expect(() => assertMayClaim({ device: undefined, userId: 'me', conferenceId: 'conf' })).toThrow(
			'not found'
		);
	});

	test('an assigned device can only be reassigned by a global admin', () => {
		expect(() =>
			assertMayClaim({
				device: { ...unassigned, conferenceId: 'other' },
				userId: 'me',
				conferenceId: 'conf'
			})
		).toThrow('Only global admins can reassign');
	});

	test('someone else than the provisioner may not claim it', () => {
		expect(() =>
			assertMayClaim({ device: unassigned, userId: 'you', conferenceId: 'conf' })
		).toThrow('provisioned this device');
	});

	test('a non-admin may not unassign', () => {
		expect(() => assertMayClaim({ device: unassigned, userId: 'me', conferenceId: null })).toThrow(
			'Only global admins can unassign'
		);
	});
});

describe('assignmentChanges', () => {
	test('writes only the fields given, null clears one', () => {
		expect(assignmentChanges({ name: 'Room 1', timezone: null })).toEqual({
			name: 'Room 1',
			timezone: null
		});
	});

	test('clearing the conference clears the committee too', () => {
		expect(assignmentChanges({ conferenceId: null, committeeId: 'c1' })).toEqual({
			conferenceId: null,
			committeeId: null
		});
	});

	test('a new conference keeps the committee given with it', () => {
		expect(assignmentChanges({ conferenceId: 'conf', committeeId: 'c1' })).toEqual({
			conferenceId: 'conf',
			committeeId: 'c1'
		});
	});
});
