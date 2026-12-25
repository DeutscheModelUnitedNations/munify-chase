import { expect, test, vi } from 'vitest';

// A live result is a stand-in for the list: an entry read from it later is the current one
const live = vi.hoisted(() => {
	const state = { entries: [{ committeeMember: { present: false } }] };
	return { state, list: new Proxy([], { get: (_, key) => Reflect.get(state.entries, key) }) };
});
vi.mock('#lib/api/rumbleClient/client', () => ({
	client: { liveQuery: { conferenceUsers: () => Promise.resolve(live.list) } }
}));
vi.mock('#lib/state/currentUser.svelte', () => ({
	getCurrentUser: () => Promise.resolve({ id: 'me' })
}));

const { loadParticipantUsers } = await import('./participantUser');

test('a delegate marked present later is present without a reload', async () => {
	const users = await loadParticipantUsers('conference');
	live.state.entries = [{ committeeMember: { present: true } }];
	expect(users?.[0]?.committeeMember?.present).toBe(true);
});
