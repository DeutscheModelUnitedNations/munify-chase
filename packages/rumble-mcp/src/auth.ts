import { createRemoteJWKSet, jwtVerify, type JWTPayload } from 'jose';
import {
	OAuthError,
	OAuthErrorCode,
	type AuthInfo,
	type OAuthProtectedResourceMetadata
} from '@modelcontextprotocol/server';
import { z } from 'zod';

/**
 * How an AI assistant signs in: OAuth 2.1 with the app's own OIDC provider as authorization
 * server. The MCP endpoint is a protected resource (RFC 9728): it names the provider in its
 * metadata, the client gets an access token for the API resource `resource` there (the person
 * signs in as themselves), and every request carries it as a bearer token, checked here against
 * the provider's keys.
 */

export interface OAuthOptions<Principal> {
	/** The provider's full discovery URL (`…/.well-known/openid-configuration`). */
	discoveryUrl: string;
	/** The MCP endpoint's public URL, which is the API resource tokens are issued for. */
	resource: URL;
	/** Scopes the provider defines on that resource, advertised to clients. */
	scopes?: readonly string[];
	/** The app's name, shown by clients while signing in. */
	resourceName: string;
	/**
	 * Who a verified token's holder is, for the tools; undefined refuses the token. The token is
	 * already checked for issuer, audience, signature, expiry and a `sub`. May look the account up.
	 */
	principalOf: (
		payload: JWTPayload & { sub: string }
	) => Principal | undefined | Promise<Principal | undefined>;
	/** Told why a token was refused (expired, wrong audience, …); an info, not an error. */
	onRefused?: (reason: string) => void;
	/** How long the provider's discovery may take before a request gives up. Default 10 s. */
	discoveryTimeoutMs?: number;
}

const discoverySchema = z.object({
	issuer: z.string(),
	jwks_uri: z.string().url()
});

interface Provider {
	issuer: string;
	keys: ReturnType<typeof createRemoteJWKSet>;
	/** The discovery document as the provider sent it. */
	document: Record<string, unknown>;
}

/** The token's client: `client_id` (RFC 9068) or `azp`. */
function clientIdOf(payload: JWTPayload) {
	const clientId = z.string().safeParse(payload.client_id ?? payload.azp);
	return clientId.success ? clientId.data : 'unknown';
}

function scopesOf(payload: JWTPayload) {
	const scope = z.string().safeParse(payload.scope);
	return scope.success ? scope.data.split(' ').filter(Boolean) : [];
}

export function createOAuth<Principal>(options: OAuthOptions<Principal>) {
	let provider: Promise<Provider> | undefined;

	/** The provider's discovery document and its keys, fetched once; again after a failure. */
	function oidcProvider(): Promise<Provider> {
		provider ??= (async () => {
			// The signal also ends reading the body, so a stalled provider cannot hold every request.
			const response = await fetch(options.discoveryUrl, {
				signal: AbortSignal.timeout(options.discoveryTimeoutMs ?? 10_000)
			});
			if (!response.ok) throw new Error(`OIDC discovery answered ${response.status}`);
			const document = z.record(z.string(), z.unknown()).parse(await response.json());
			const discovery = discoverySchema.parse(document);
			return {
				issuer: discovery.issuer,
				document,
				keys: createRemoteJWKSet(new URL(discovery.jwks_uri))
			};
		})();
		provider.catch(() => {
			provider = undefined;
		});
		return provider;
	}

	return {
		resource: options.resource,

		/**
		 * The resource when `path` (what follows `/.well-known/oauth-protected-resource`) asks for
		 * its metadata: its own path, or none for clients that probe the origin.
		 */
		resourceOfMetadataPath(path: string | undefined) {
			const suffix = path ? `/${path.replace(/^\/+/, '')}` : '';
			return !suffix || suffix === options.resource.pathname ? options.resource : undefined;
		},

		/** The RFC 9728 document MCP clients read to find where to sign in. */
		async protectedResourceMetadata(): Promise<OAuthProtectedResourceMetadata> {
			const { issuer } = await oidcProvider();
			return {
				resource: options.resource.href,
				authorization_servers: [issuer],
				bearer_methods_supported: ['header'],
				resource_name: options.resourceName,
				...(options.scopes?.length ? { scopes_supported: [...options.scopes] } : {})
			};
		},

		/** The provider's discovery document, for clients that read it from the resource's origin. */
		async authorizationServerMetadata() {
			return (await oidcProvider()).document;
		},

		/**
		 * Verifies a bearer token: a JWT the provider signed, for the resource, unexpired, naming a
		 * principal. Throws `invalid_token` otherwise, which the endpoint answers with a 401 challenge
		 * naming the metadata, so the client signs in (again).
		 */
		async verify(token: string): Promise<AuthInfo & { extra: { principal: Principal } }> {
			const { issuer, keys } = await oidcProvider();
			let payload: JWTPayload;
			try {
				({ payload } = await jwtVerify(token, keys, { issuer, audience: options.resource.href }));
			} catch (error) {
				options.onRefused?.(String(error));
				throw new OAuthError(
					OAuthErrorCode.InvalidToken,
					'The access token is invalid or expired.'
				);
			}
			const { sub, exp } = payload;
			if (!sub || !exp) {
				throw new OAuthError(OAuthErrorCode.InvalidToken, 'The access token names no user.');
			}
			const principal = await options.principalOf({ ...payload, sub });
			if (principal === undefined) {
				throw new OAuthError(OAuthErrorCode.InvalidToken, 'The access token names no user.');
			}
			return {
				token,
				clientId: clientIdOf(payload),
				scopes: scopesOf(payload),
				expiresAt: exp,
				resource: options.resource,
				extra: { principal }
			};
		}
	};
}
