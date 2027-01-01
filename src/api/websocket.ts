// make sure we register all handlers before generating the schema later
import '#api/handlers/register';

import { WebSocketServer, type WebSocket } from 'ws';
import type { Socket } from 'node:net';
import { RumbleError } from '@m1212e/rumble/error';
import type { RequestEvent } from '@sveltejs/kit';
import { r } from '#api/rumble';
import type { IncomingMessage } from 'node:http';
import { openYjsRoom } from './yjs/wss';
import { storeOpenPapers } from './yjs/server';
import {
	authenticatedEvent,
	getRequestOrigin,
	nativeToRequestEvent,
	responseCookies
} from './services/auth';
import { isOwnOrigin } from './services/nodeHeaders';
import { TAURI_ORIGINS } from './services/tauriCors';
import type { Context } from './context';
import { isLinkCall } from './services/link/linkCaller';
import { LINK_TOKEN_HEADER } from './services/link/linkAuth';
import { setSocketEvent } from './services/socketEvents';
import { logger } from '#lib/logger';

const wsLogger = logger.child({ name: 'wss' });

const gqlWSS = new WebSocketServer({ noServer: true });
const yjsWSS = new WebSocketServer({ noServer: true });

/** Where an upgrade's IncomingMessage keeps the event it authenticated as. */
const SYNTHETIC_EVENT_FIELD = '__syntheticSvelteRequestEvent';

// Stash the raw TCP socket on the upgrade IncomingMessage so that deferred
// (connection_init) auth can reach it.
const UPGRADE_SOCKET_FIELD = '__upgradeSocket';

type UpgradeRequest = IncomingMessage & Record<string, unknown>;

gqlWSS.on('connection', (ws: WebSocket, req: UpgradeRequest) => {
	const { request } = nativeToRequestEvent(req);
	setSocketEvent({ request, readEvent: (params) => connectionEvent(req, params ?? {}) });

	const peer = {
		request,
		send: (data: string) => ws.send(data),
		close: (code?: number, reason?: string) => ws.close(code, reason),
		get bufferedAmount() {
			return ws.bufferedAmount;
		}
	};
	ws.on('message', (data) => r.websocketHooks.message(peer, { text: () => String(data) }));
	ws.on('close', () => r.websocketHooks.close(peer));
	ws.on('error', (err) => wsLogger.warn('A GraphQL WebSocket failed', err));
	r.websocketHooks.open(peer);
});

/**
 * The connection's event. rumble asks for it on `connection_init` and again before every run of a
 * subscription, so what the connection authenticated with is kept.
 */
async function connectionEvent(req: UpgradeRequest, params: Record<string, unknown>) {
	// Upgrade-time auth (cookie / Authorization header) may have stored it already
	if (!req[SYNTHETIC_EVENT_FIELD]) {
		// The linked DELEGATOR's link worker sends its link token instead of a session.
		const linkToken = params[LINK_TOKEN_HEADER];
		if (typeof linkToken === 'string') await acceptLinkToken(req, linkToken);
		// Clients that cannot set HTTP headers (e.g. native/Tauri) send their
		// token as connectionParams.Authorization in the connection_init message.
		else await acceptBearerToken(req, bearerParam(params));
	}
	return req[SYNTHETIC_EVENT_FIELD] as RequestEvent;
}

async function acceptLinkToken(req: UpgradeRequest, linkToken: string) {
	if (!(await isLinkCall(linkToken))) throw new RumbleError('Forbidden', { code: 'FORBIDDEN' });
	const linkReq = Object.create(req) as IncomingMessage;
	linkReq.headers = { ...req.headers, [LINK_TOKEN_HEADER]: linkToken };
	const linkEvent = nativeToRequestEvent(linkReq);
	// checked once, here: the token may expire while the connection stays open
	linkEvent.locals.linkCaller = true;
	req[SYNTHETIC_EVENT_FIELD] = linkEvent;
}

/** The `Bearer …` value of the connection params' (first string) Authorization entry. */
function bearerParam(params: Record<string, unknown>): string | undefined {
	const value = [params.Authorization, params.authorization].find((v) => typeof v === 'string');
	return typeof value === 'string' && value.startsWith('Bearer ') ? value : undefined;
}

async function acceptBearerToken(req: UpgradeRequest, authHeader: string | undefined) {
	if (!authHeader) throw new RumbleError('Must be logged in', { code: 'UNAUTHENTICATED' });

	// Inject the Bearer token into a synthetic request event and run OIDC.
	const fakeReq = Object.create(req) as IncomingMessage;
	fakeReq.headers = { ...req.headers, authorization: authHeader };
	try {
		const { event, ctx } = await authenticatedEvent(fakeReq);
		req[SYNTHETIC_EVENT_FIELD] = event;
		startWSValidityChecker(ctx, req[UPGRADE_SOCKET_FIELD] as Socket);
	} catch (err) {
		wsLogger.error('Validating the connection_init Bearer token failed', err);
		throw new RumbleError('Must be logged in', { code: 'UNAUTHENTICATED', cause: err });
	}
}

/** Refreshed tokens go back with the upgrade's answer: the provider no longer takes the old ones. */
const setHeaders = (headers: string[], req: IncomingMessage) => {
	const event = (req as UpgradeRequest)[SYNTHETIC_EVENT_FIELD] as RequestEvent | undefined;
	const cookies = event && responseCookies.get(event);
	for (const cookie of cookies ?? []) headers.push(`Set-Cookie: ${cookie}`);
};
gqlWSS.on('headers', setHeaders);
yjsWSS.on('headers', setHeaders);

/** Which of our WebSocket endpoints an upgrade is for, if any. */
function upgradeEndpoint(url: string | undefined): 'graphql' | 'yjs' | undefined {
	const { pathname } = new URL(url ?? '/', 'http://localhost');
	if (pathname === '/api/graphql') return 'graphql';
	return pathname.startsWith('/api/docs') ? 'yjs' : undefined;
}

/**
 * The upgrade's session, from its cookie or Authorization header. Without one, both endpoints
 * still let the upgrade through: `connectionEvent` validates connectionParams (a Bearer token
 * in the connection_init message), Hocuspocus's onAuthenticate the in-band Bearer token the
 * client sends after the upgrade.
 */
async function upgradeContext(req: UpgradeRequest, socket: Socket): Promise<Context | undefined> {
	try {
		const { event, ctx } = await authenticatedEvent(req);
		req[SYNTHETIC_EVENT_FIELD] = event;
		startWSValidityChecker(ctx, socket);
		return ctx;
	} catch {
		return undefined;
	}
}

/** Turns down document connections of other sites' pages; rumble does so on its own endpoint. */
function refuseForeignOrigin({ headers }: UpgradeRequest, socket: Socket): boolean {
	const { origin } = headers;
	const own = getRequestOrigin(headers);
	if (isOwnOrigin({ origin, own, trusted: TAURI_ORIGINS })) return false;
	wsLogger.warn('Refused a document connection from another origin', { origin });
	socket.end('HTTP/1.1 403 Forbidden\r\nConnection: close\r\nContent-Length: 0\r\n\r\n');
	return true;
}

async function upgrade(req: UpgradeRequest, socket: Socket, head: Buffer) {
	const endpoint = upgradeEndpoint(req.url);

	// In dev, vite.config.ts's wsPlugin forwards EVERY upgrade on this HTTP server here —
	// including Vite's own unrelated HMR websocket, which shares the same server/port.
	// Leave anything that isn't one of our own endpoints alone entirely: falling through
	// to the auth check below would (for an unauthenticated dev session) throw and
	// `socket.destroy()` a connection that Vite's own listener may have already upgraded,
	// racing it into a permanent connect/disconnect loop.
	if (!endpoint) return;

	if (endpoint === 'yjs' && refuseForeignOrigin(req, socket)) return;

	// Store the raw socket early so that `connectionEvent` can reach
	// it when deferred (connection_init) authentication is needed.
	if (endpoint === 'graphql') req[UPGRADE_SOCKET_FIELD] = socket;

	const ctx = await upgradeContext(req, socket);

	if (endpoint === 'graphql') {
		gqlWSS.handleUpgrade(req, socket, head, (ws) => {
			gqlWSS.emit('connection', ws, req);
		});
	} else {
		// ctx may be undefined here when upgrade-time auth found no credentials;
		// openYjsRoom accepts undefined and Hocuspocus's onAuthenticate hook will
		// validate the in-band Bearer token before allowing document access.
		yjsWSS.handleUpgrade(req, socket, head, (ws) => {
			openYjsRoom(ws, req, Promise.resolve(ctx));
		});
	}
}

// Nobody awaits this, and an unhandled rejection would end the server: a request that cannot be read
// (a malformed Host header) only loses its own connection.
(globalThis as Record<string, unknown>).__wssUpgrade = (
	req: UpgradeRequest,
	socket: Socket,
	head: Buffer
) =>
	upgrade(req, socket, head).catch((err) => {
		wsLogger.warn('Upgrading to a WebSocket failed', err);
		socket.destroy();
	});

/**
 * The server is stopping (src/server.js): sends every client away, which reconnects to the next
 * server, and waits for the open papers to be stored.
 */
(globalThis as Record<string, unknown>).__wssShutdown = async () => {
	const clients = [...gqlWSS.clients, ...yjsWSS.clients];
	for (const ws of clients) ws.close(1012, 'Service restart');
	await storeOpenPapers();
	for (const ws of clients) ws.terminate();
};

const SESSION_LIVENESS_CHECK_INTERVAL_MS = 5 * 60_000;

function startWSValidityChecker(ctx: Context, socket: Socket) {
	const interval = setInterval(async () => {
		try {
			if (!(await ctx.isSessionLive())) {
				clearInterval(interval);
				socket.destroy();
			}
		} catch (err) {
			// A transient failure (e.g. the introspection call itself erroring
			// out) fails open — only a definitive "not live" result disconnects.
			wsLogger.error('Checking the session liveness failed', err);
		}
	}, SESSION_LIVENESS_CHECK_INTERVAL_MS);
	socket.once('close', () => clearInterval(interval));
}
