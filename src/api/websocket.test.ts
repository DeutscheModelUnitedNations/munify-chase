import { createServer, type Server } from 'node:http';
import { connect, type AddressInfo, type Socket } from 'node:net';
import { afterAll, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';

const { authenticatedEvent } = vi.hoisted(() => ({ authenticatedEvent: vi.fn() }));

vi.mock('$app/env', () => ({ dev: false }));
vi.mock('#api/handlers/register', () => ({}));
vi.mock('#api/rumble', () => ({ createWs: vi.fn() }));
vi.mock('graphql-ws/use/ws', () => ({ useServer: vi.fn() }));
vi.mock('./yjs/wss', () => ({ openYjsRoom: vi.fn() }));
vi.mock('./services/auth', () => ({ authenticatedEvent, nativeToRequestEvent: vi.fn() }));
vi.mock('./services/link/linkCaller', () => ({ isLinkCall: vi.fn() }));
vi.mock('./services/link/linkAuth', () => ({ LINK_TOKEN_HEADER: 'x-link-token' }));
vi.mock('#lib/logger', () => {
	const logger = { error: vi.fn(), child: () => logger };
	return { logger };
});

await import('./websocket');
const upgrade = (globalThis as unknown as Record<string, (...args: unknown[]) => Promise<void>>)
	.__wssUpgrade;

let server: Server;
/** What the last upgrade came to: a rejection here ends the process in production */
let handled: Promise<unknown>;
let serverSocket: Socket;

beforeAll(async () => {
	server = createServer();
	// As src/server.js hands it over, except that the outcome is kept
	server.on('upgrade', (req, socket, head) => {
		serverSocket = socket as Socket;
		handled = upgrade(req, socket, head).then(
			() => 'handled',
			(error) => error
		);
	});
	await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
});
afterAll(() => {
	serverSocket?.destroy();
	server.close();
});
beforeEach(() => {
	authenticatedEvent.mockReset().mockRejectedValue(new Error('not signed in'));
});

/** Sends an upgrade for `path` and hands back the connection */
function open(path: string) {
	const client = connect((server.address() as AddressInfo).port, '127.0.0.1');
	client.on('error', () => undefined);
	client.write(
		`GET ${path} HTTP/1.1\r\nHost: localhost\r\nConnection: Upgrade\r\nUpgrade: websocket\r\n` +
			'Sec-WebSocket-Version: 13\r\nSec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==\r\n\r\n'
	);
	return client;
}

const upgraded = () => new Promise((done) => server.once('upgrade', () => setImmediate(done)));

describe('a WebSocket upgrade', () => {
	test('for the GraphQL endpoint is accepted', async () => {
		const client = open('/api/graphql?x=1');
		const answer = await new Promise((done) => client.once('data', (data) => done(String(data))));
		expect(answer).toContain('101 Switching Protocols');
		client.destroy();
	});

	test.each(['//', '/somewhere/else'])('for %s is closed', async (path) => {
		const client = open(path);
		const closed = new Promise((done) => client.once('close', () => done('closed')));
		await upgraded();
		expect(await handled).toBe('handled');
		expect(await closed).toBe('closed');
	});

	test('survives a connection that breaks while its session is checked', async () => {
		let answer: (error: Error) => void = () => undefined;
		authenticatedEvent.mockReturnValue(new Promise((_, reject) => (answer = reject)));
		const client = open('/api/graphql');
		await upgraded();
		// Without a listener, an 'error' event is thrown
		expect(() => serverSocket.emit('error', new Error('read ECONNRESET'))).not.toThrow();
		answer(new Error('not signed in'));
		expect(await handled).toBe('handled');
		client.destroy();
	});
});
