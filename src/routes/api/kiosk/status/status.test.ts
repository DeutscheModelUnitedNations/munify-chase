import { describe, expect, test, vi } from 'vitest';

const findFirst = vi.fn();
vi.mock('#api/db/db', () => ({ db: { query: { displayDevice: { findFirst } } } }));

const { GET } = await import('./+server');
const { nanoid } = await import('#lib/helpers/nanoid');

type Event = Parameters<typeof GET>[0];

const deviceA = nanoid();
const deviceB = nanoid();

function probe(deviceId: string | null, ip = '10.0.0.1') {
	const url = new URL('http://localhost/api/kiosk/status');
	if (deviceId) url.searchParams.set('deviceId', deviceId);
	return GET({ url, getClientAddress: () => ip } as unknown as Event) as Promise<Response>;
}

describe('GET /api/kiosk/status', () => {
	test('answers 204 for an existing device, 404 for a deleted one', async () => {
		findFirst.mockResolvedValueOnce({ id: deviceA });
		expect((await probe(deviceA)).status).toBe(204);
		findFirst.mockResolvedValueOnce(undefined);
		const deleted = await probe(deviceA);
		expect(deleted.status).toBe(404);
		// What tells it from a proxy's 404 (chase-kiosk-helper.py, device_status)
		expect(deleted.headers.get('X-Chase-Display')).toBe('absent');
	});

	test('rejects a missing or malformed id without touching the database', async () => {
		findFirst.mockClear();
		expect((await probe(null)).status).toBe(400);
		expect((await probe('short')).status).toBe(400);
		expect(findFirst).not.toHaveBeenCalled();
	});

	test('one display using up its quota does not starve another on the same IP', async () => {
		findFirst.mockResolvedValue({ id: 'x' });
		const ip = '10.0.0.2';
		for (let i = 0; i < 60; i++) await probe(deviceB, ip);
		expect((await probe(deviceB, ip)).status).toBe(429);
		expect((await probe(deviceA, ip)).status).toBe(204);
	});
});
