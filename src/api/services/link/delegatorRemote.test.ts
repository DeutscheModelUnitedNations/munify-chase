import { createServer, type ServerResponse } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/** The client against a real HTTP server: what its live queries survive. */
vi.mock('./linkAuth', () => ({ LINK_TOKEN_HEADER: 'x-munify-link-token' }));

const { createDelegatorClient } = await import('./delegatorRemote');

const streams: ServerResponse[] = [];
let tokens: (string | undefined)[] = [];
let title = 'First';

const answer = () => JSON.stringify({ data: { conferences: [{ id: 'mun', title }] } });
const server = createServer((request, response) => {
	tokens.push(request.headers['x-munify-link-token'] as string | undefined);
	request.resume();
	// urql accepts streams for its queries too, after JSON
	if (request.headers.accept?.startsWith('text/event-stream')) {
		response.writeHead(200, { 'content-type': 'text/event-stream' }).flushHeaders();
		streams.push(response);
		// one a client closed, or a test ended, is gone
		response.on('close', () => streams.splice(streams.indexOf(response), 1));
		return;
	}
	response.writeHead(200, { 'content-type': 'application/json' }).end(answer());
});
const push = (stream: ServerResponse | undefined) =>
	stream?.write(`event: next\ndata: ${answer()}\n\n`);

let client: ReturnType<typeof createDelegatorClient> | undefined;

function follow(token: () => Promise<string> = () => Promise.resolve('token')) {
	const onConnected = vi.fn<(again: boolean) => void>();
	const { port } = server.address() as AddressInfo;
	client = createDelegatorClient({ url: `http://127.0.0.1:${port}`, token, onConnected });
	const titles: string[] = [];
	const query = client.liveQuery.conferences({ title: true });
	Promise.resolve(query).catch(() => undefined);
	const stop = query.subscribe((rows) => {
		for (const row of rows ?? []) titles.push(row.title);
	});
	return { onConnected, titles, stop };
}
const eventually = (check: () => void) => vi.waitFor(check, { timeout: 8000, interval: 20 });

beforeEach(async () => {
	streams.length = 0;
	tokens = [];
	title = 'First';
	await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
});
afterEach(async () => {
	client?.dispose();
	server.closeAllConnections();
	await new Promise((resolve) => server.close(resolve));
});

describe('createDelegatorClient', () => {
	it('answers, hears changes and sends its token with every call', async () => {
		const { titles } = follow();
		await eventually(() => expect(streams).toHaveLength(1));
		await eventually(() => expect(titles).toContain('First'));
		title = 'Second';
		push(streams[0]);
		await eventually(() => expect(titles).toContain('Second'));
		expect(tokens.every((token) => token === 'token')).toBe(true);
	});

	it('keeps trying to subscribe while no token can be had', async () => {
		let failing = true;
		const { titles } = follow(() =>
			failing ? Promise.reject(new TypeError('fetch failed')) : Promise.resolve('token')
		);
		await new Promise((resolve) => setTimeout(resolve, 200));
		expect(streams).toHaveLength(0);
		failing = false;
		await eventually(() => expect(streams).toHaveLength(1));
		push(streams[0]);
		await eventually(() => expect(titles).toContain('First'));
	}, 10_000);

	it('reports a connection that broke once it is back', async () => {
		const { onConnected } = follow();
		await eventually(() => expect(streams).toHaveLength(1));
		push(streams[0]);
		streams[0]?.destroy();
		await eventually(() => expect(onConnected).toHaveBeenCalledWith(true));
	}, 10_000);

	it('reports a stream DELEGATOR ended, which nothing would open again', async () => {
		const { onConnected } = follow();
		await eventually(() => expect(streams).toHaveLength(1));
		await eventually(() => expect(onConnected).toHaveBeenCalledWith(false));
		streams[0]?.end('event: complete\ndata: \n\n');
		await eventually(() => expect(onConnected).toHaveBeenCalledWith(true));
	}, 10_000);

	it('reports nothing when it unsubscribes itself', async () => {
		const { onConnected, stop } = follow();
		await eventually(() => expect(streams).toHaveLength(1));
		stop();
		await new Promise((resolve) => setTimeout(resolve, 3500));
		expect(onConnected).not.toHaveBeenCalledWith(true);
	}, 10_000);
});
