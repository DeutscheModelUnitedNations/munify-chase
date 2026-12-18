import { defineEnvVars } from '@sveltejs/kit/env';
import { building } from '$app/env';
import { z } from 'zod';

/**
 * A variable that must be set when the app runs, but not while SvelteKit analyses it during
 * `vite build`, which happens without the deployment's environment.
 */
const requiredAtRuntime = <T extends z.ZodType<unknown, string | undefined>>(
	schema: T,
	placeholder: string
) =>
	z
		.string()
		.optional()
		.transform((value) => (building && value === undefined ? placeholder : value))
		.pipe(schema);

/**
 * Every environment variable the app reads, validated when it starts (or builds). Import them by
 * name from `$app/env/private` (server only) or `$app/env/public` (also the browser).
 */
export const variables = defineEnvVars({
	// --- Private ---
	DATABASE_URL: {
		description:
			'Postgres connection string, e.g. postgres://postgres:postgres@localhost:5432/postgres',
		schema: requiredAtRuntime(z.string(), '')
	},
	NODE_ENV: {
		description:
			'Runtime mode, set by the dev server and the Docker image. Read by libraries, not by the app',
		schema: requiredAtRuntime(
			z.union([z.literal('development'), z.literal('production'), z.literal('test')]),
			'production'
		)
	},
	OIDC_CLIENT_SECRET: {
		description: 'OAuth2 client secret, required for confidential clients such as Logto',
		schema: z.string().optional()
	},
	OIDC_SCOPES: {
		description: 'Space-separated scopes requested from the OIDC provider',
		schema: z
			.string()
			.default('openid profile offline_access email phone identity role custom_data')
	},
	OIDC_ROLE_CLAIM: {
		description: 'Path of the JWT claim that holds the user roles, e.g. `roles` for Logto',
		schema: z.string().optional()
	},
	OTEL_SERVICE_NAME: {
		description:
			'OpenTelemetry service name of the traces (the Dokploy appName, to match the logs)',
		schema: z.string().default('MUNIFY-CHASE')
	},
	OTEL_SERVICE_VERSION: {
		description: 'OpenTelemetry service version of the traces',
		schema: z.string().optional()
	},
	OTEL_ENDPOINT_URL: {
		description:
			'OTLP/HTTP trace endpoint, the full URL, e.g. http://otel-collector:4318/v1/traces. Unset, tracing is off',
		schema: z.string().optional()
	},
	OTEL_AUTHORIZATION_HEADER: {
		description: 'Authorization header sent to the OpenTelemetry collector',
		schema: z.string().optional()
	},
	OTEL_TRACES_SAMPLER_ARG: {
		description: 'Share of traces kept, 0 to 1 (default 1, every trace)',
		schema: z
			.string()
			.optional()
			.transform((value) => (value === undefined || value === '' ? 1 : Number(value)))
			.pipe(z.number().min(0).max(1))
	},
	LOG_LEVEL: {
		description:
			'debug, info, warn, error or silent (default: debug in development, warn otherwise)',
		schema: z.enum(['debug', 'info', 'warn', 'error', 'silent']).optional()
	},
	ADMIN_EMAIL_WHITELIST: {
		description: 'Comma-separated emails that are global admins',
		schema: z.string().default('')
	},
	ADMIN_DOMAIN_WHITELIST: {
		description: 'Comma-separated email domains whose users are global admins',
		schema: z.string().default('')
	},
	SIGNED_CODE_SECRET: {
		description:
			'Secret the key this instance signs its own NSA cards with is derived from (`#api/services/signingKeys`), at least 32 characters. Without it no cards are printed here; a linked DELEGATOR prints its own.',
		schema: z.string().min(32).optional()
	},
	OIDC_M2M_CLIENT_ID: {
		description:
			'The machine-to-machine client this instance gets tokens with (client credentials), to call a linked MUNify DELEGATOR. Logto allows that grant only for M2M apps.',
		schema: z.string().optional()
	},
	OIDC_M2M_CLIENT_SECRET: {
		description: 'Secret of OIDC_M2M_CLIENT_ID',
		schema: z.string().optional()
	},
	LINK_REMOTE_URL: {
		description:
			'Origin of the MUNify DELEGATOR to link with (`docs/plans/delegator-link.md`). The link is on while LINK_REMOTE_URL, LINK_REMOTE_RESOURCE and LINK_RESOURCE are set, with OIDC_M2M_CLIENT_ID and OIDC_M2M_CLIENT_SECRET. A call is from DELEGATOR when its token grants the `delegator` role (OIDC_ROLE_CLAIM, or the `delegator` scope).',
		schema: z.url().optional()
	},
	LINK_REMOTE_RESOURCE: {
		description:
			"The resource indicator of DELEGATOR's API, which this instance asks its tokens for",
		schema: z.url().optional()
	},
	LINK_RESOURCE: {
		description:
			"The resource indicator of this instance's API, which DELEGATOR's tokens have to be issued for",
		schema: z.url().optional()
	},
	MCP_RESOURCE: {
		description:
			'Public URL of the MCP server for AI assistants (`/mcp`, `docs/mcp.md`). Set it to switch the server on; it is also the API resource the OIDC provider issues their tokens for',
		schema: z
			.string()
			.optional()
			.transform((value) => value || undefined)
			.pipe(z.url().optional())
	},
	MCP_SCOPES: {
		description:
			'Space-separated scopes the OIDC provider defines on the MCP API resource, advertised to MCP clients. Optional',
		schema: z
			.string()
			.optional()
			.transform((value) => value || undefined)
	},
	REDIS_URL: {
		description:
			'Redis connection string. When set, GraphQL subscriptions are shared across instances via Redis pub/sub',
		schema: z.string().optional()
	},
	// same semantics as the node adapter: forwarded headers are only trusted
	// when explicitly configured
	ORIGIN: {
		description:
			'Public origin of the app (e.g. https://chase.munify.cloud), used to authenticate WebSocket connections. Takes precedence over the forwarded headers below there. The HTTP server (adapter-node 6) ignores it and derives the origin from the headers instead',
		schema: z.string().optional()
	},
	PROTOCOL_HEADER: {
		description:
			'Header holding the original protocol behind a reverse proxy, e.g. x-forwarded-proto. Only trusted when set',
		schema: z.string().optional()
	},
	HOST_HEADER: {
		description:
			'Header holding the original host behind a reverse proxy, e.g. x-forwarded-host. Only trusted when set',
		schema: z.string().optional()
	},
	PORT_HEADER: {
		description:
			'Header holding the original port behind a reverse proxy, e.g. x-forwarded-port. Only trusted when set',
		schema: z.string().optional()
	},
	AI_PROVIDERS: {
		description:
			'JSON array of server-side AI providers, `[{ "model": "<provider>/<model>", "apiKey"?, "baseURL"? }]`, used in round-robin with failover. Without it chairs only get local in-browser AI. See .env.example',
		schema: z
			.string()
			.optional()
			.transform((value) => (value ? JSON.parse(value) : undefined))
			.pipe(
				z
					.array(
						z.object({
							model: z.string(),
							apiKey: z.string().optional(),
							baseURL: z.string().optional()
						})
					)
					.optional()
			)
	},

	GITHUB_TOKEN: {
		description:
			'GitHub token without scopes for looking up the latest desktop app release on the landing page. Raises the API rate limit, the 15 minute cache stays well below the 60 requests per hour allowed without one',
		schema: z.string().optional()
	},

	// --- Public ---
	PUBLIC_VERSION: {
		description: 'App version shown in the UI, set by the Docker build',
		public: true,
		schema: z.string().optional()
	},
	PUBLIC_SHA: {
		description: 'Git commit shown in the UI, set by the Docker build',
		public: true,
		schema: z.string().optional()
	},
	PUBLIC_OIDC_AUTHORITY: {
		description:
			'Full OIDC discovery URL (\u2026/.well-known/openid-configuration). Locally the mock at http://127.0.0.1:8090/oidc/.well-known/openid-configuration',
		public: true,
		schema: requiredAtRuntime(z.string(), '')
	},
	PUBLIC_OIDC_CLIENT_ID: {
		description: 'OAuth2 client ID registered with the OIDC provider',
		public: true,
		schema: requiredAtRuntime(z.string(), '')
	},
	PUBLIC_DEFAULT_LOCALE: {
		description: 'Locale for users whose OIDC profile has none',
		public: true,
		schema: z.string().default('de')
	},
	PUBLIC_OIDC_LOGIN_CALLBACK_ROUTE: {
		description: 'Overrides the route the OIDC provider redirects to after login',
		public: true,
		schema: z.string().optional()
	},
	PUBLIC_OIDC_LOGOUT_CALLBACK_ROUTE: {
		description: 'Overrides the route the OIDC provider redirects to after logout',
		public: true,
		schema: z.string().optional()
	},
	PUBLIC_CONTACT_EMAIL: {
		description: 'Contact email shown on the landing page for conference organizers',
		public: true,
		schema: z.string().default('vorstand@dmun.de')
	}
});
