import type { IncomingMessage } from 'node:http';

type NodeHeaders = IncomingMessage['headers'];

/** A Node request header's (first) value; no header name, no value. */
function headerValue({
	headers,
	name
}: {
	headers: NodeHeaders;
	name: string | undefined;
}): string | undefined {
	if (!name) return undefined;
	const value = headers[name.toLowerCase()];
	return Array.isArray(value) ? value[0] : value;
}

/**
 * Whether a WebSocket upgrade comes from a page of ours: the host it reached us under, or one of
 * the `trusted` origins. Browsers always name the page's origin, and cookies come along from any page
 * of the same site; what sends none is no browser. Only hosts are compared, as the protocol is a
 * guess behind a proxy that does not name it.
 */
export function isOwnOrigin({
	origin,
	own,
	trusted
}: {
	origin: string | undefined;
	own: string;
	trusted: readonly string[];
}): boolean {
	if (origin === undefined || trusted.includes(origin)) return true;
	// `own` can be unreadable too, as it may come from the request's Host header
	if (!URL.canParse(origin) || !URL.canParse(own)) return false;
	return new URL(origin).host === new URL(own).host;
}

/** A Node request's headers as WHATWG `Headers`, repeated ones joined. */
export function toHeaders(source: NodeHeaders): Headers {
	const headers = new Headers();
	for (const [key, value] of Object.entries(source)) {
		if (typeof value === 'string') {
			headers.set(key, value);
		} else if (Array.isArray(value)) {
			headers.set(key, value.join(', '));
		}
	}
	return headers;
}

/**
 * The origin a request reached us under: `ORIGIN` when set, else the headers adapter-node reads it
 * from behind a proxy (`PROTOCOL_HEADER`, `HOST_HEADER`, `PORT_HEADER`).
 */
export function requestOrigin({
	headers,
	origin,
	protocolHeader,
	hostHeader,
	portHeader
}: {
	headers: NodeHeaders;
	origin?: string;
	protocolHeader?: string;
	hostHeader?: string;
	portHeader?: string;
}): string {
	if (origin) return origin;
	const proto = headerValue({ headers, name: protocolHeader }) ?? 'https';
	const host =
		headerValue({ headers, name: hostHeader }) ??
		headerValue({ headers, name: 'host' }) ??
		'localhost';
	const port = headerValue({ headers, name: portHeader });
	return `${proto}://${host}${port ? `:${port}` : ''}`;
}
