/// <reference types="vitest/config" />
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-node';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, type ViteDevServer } from 'vite';
import { oidcMock } from 'oidc-mock/vite';
import { munifyBrand } from '@deutschemodelunitednations/munify-brand/vite';
import type { IncomingMessage } from 'node:http';
import type { Duplex } from 'node:stream';

function wsPlugin() {
	return {
		name: 'ws-dev',
		configureServer(server: ViteDevServer) {
			server.httpServer?.on('upgrade', (req, socket, head) => {
				const g = globalThis as typeof globalThis & {
					__wssUpgrade?: (req: IncomingMessage, socket: Duplex, head: Buffer) => void;
				};
				if (g.__wssUpgrade) {
					g.__wssUpgrade(req, socket, head);
				}
			});
		}
	};
}

function devAutoRestart() {
	const RACE_CONDITION_PATTERNS = [
		'the api has already been built' /* rumble, when Vite reloads a handler but not the api */,
		'Class extends value undefined is not a constructor or null' /* urql/svelte race condition */
	];

	return {
		name: 'dev-auto-restart',
		configureServer(server: ViteDevServer) {
			let restarting = false;

			const triggerRestart = (label: string) => {
				if (restarting) return;
				restarting = true;
				console.warn(`\n⚠️  ${label}, restarting dev server...\n`);
				server.restart();
			};

			const isRaceCondition = (message: string | undefined) =>
				RACE_CONDITION_PATTERNS.some((pattern) => message?.includes(pattern));

			const onUnhandledRejection = (reason: unknown) => {
				if (reason instanceof Error && isRaceCondition(reason.message)) {
					triggerRestart('Race condition detected');
				}
			};

			process.on('unhandledRejection', onUnhandledRejection);
			server.httpServer?.on('close', () => {
				process.off('unhandledRejection', onUnhandledRejection);
			});

			const originalSsrFixStacktrace = server.ssrFixStacktrace;
			server.ssrFixStacktrace = function (e: Error) {
				originalSsrFixStacktrace.call(this, e);
				if (isRaceCondition(e?.message)) {
					triggerRestart('SSR race condition detected');
				}
			};
		}
	};
}

// web-llm ships one self-contained 6.5MB module whose only `new URL(..., import.meta.url)`
// is a JSDoc example. That match makes vite:asset-import-meta-url run its literal-stripping
// regex over the whole file, which overflows the stack the first time a page lazily imports
// web-llm (e.g. mission control). Changing the case inside the comment skips that scan and
// keeps every position in the file unchanged.
function webLlmImportMetaUrlFix() {
	const example = "new URL('./worker.ts', import.meta.url)";
	return {
		name: 'web-llm-import-meta-url-fix',
		enforce: 'pre' as const,
		transform(code: string, id: string) {
			if (!id.includes('/@mlc-ai/web-llm/lib/index.js') || !code.includes(example)) return;
			return {
				code: code.replace(example, "new URL('./worker.ts', import.meta.URL)"),
				map: null
			};
		}
	};
}

export default defineConfig({
	plugins: [
		webLlmImportMetaUrlFix(),
		// mkcert(),
		devAutoRestart(),
		// Local OIDC provider for development, users are configured in oidc-mock.yaml
		// another port next to a DELEGATOR dev server, whose provider holds 8090 (`dev:linked`)
		oidcMock({ port: process.env.OIDC_MOCK_PORT ? Number(process.env.OIDC_MOCK_PORT) : undefined }),
		// Favicons, app icons, the web app manifest, iOS launch images and the social card come from
		// the MUNify brand package: `/favicon.ico`, `/apple-touch-icon.png` and `/brand/*`, linked by
		// `BrandHead` in the root layout. Name, colours and icons are the package's; the rest is ours.
		munifyBrand({
			product: 'chase',
			manifest: {
				description: 'Committee management for Model United Nations conferences',
				id: '/',
				lang: 'en',
				scope: '/',
				screenshots: [
					{
						form_factor: 'narrow',
						label: 'Your committee at a glance',
						sizes: '390x844',
						src: '/pwa/screenshots/en/light/phone-committee.jpg',
						type: 'image/jpeg'
					},
					{
						form_factor: 'narrow',
						label: 'Working papers and resolutions',
						sizes: '390x844',
						src: '/pwa/screenshots/en/light/phone-papers.jpg',
						type: 'image/jpeg'
					},
					{
						form_factor: 'wide',
						label: "Running the speakers' list",
						sizes: '1600x900',
						src: '/pwa/screenshots/en/light/desktop-speakers-list.jpg',
						type: 'image/jpeg'
					},
					{
						form_factor: 'wide',
						label: 'Mission control across all committees',
						sizes: '1280x800',
						src: '/pwa/screenshots/en/light/desktop-mission-control.jpg',
						type: 'image/jpeg'
					}
				],
				start_url: '/'
			}
		}),
		tailwindcss(),
		paraglideVitePlugin({
			project: './project.inlang',
			outdir: './src/lib/paraglide',
			strategy: ['cookie', 'preferredLanguage', 'baseLocale']
		}),

		sveltekit({
			preprocess: vitePreprocess(),
			compilerOptions: {
				experimental: { async: true },
				warningFilter: (warning) => warning.code !== 'state_referenced_locally'
			},
			experimental: { remoteFunctions: true },
			// A second barrier behind escaping and `cleanWhiteboard`: only scripts of ours run. SvelteKit
			// adds nonces for its own inline ones. `src/api/services/securityHeaders.ts` has the rest.
			csp: {
				directives: {
					'default-src': ['self'],
					// web-llm compiles WebAssembly,
					// and the hash is `this.__e=event`, which Svelte renders on elements with spread
					// attributes to replay load events after hydration
					'script-src': [
						'self',
						'wasm-unsafe-eval',
						'unsafe-hashes',
						'sha256-7dQwUgLau1NFCCGjfn9FsYptB6ZtWxJin6VohGIu20I='
					],
					// style attributes, and the corporate fonts
					'style-src': ['self', 'unsafe-inline', 'https://cdn.dmun.de'],
					'font-src': ['self', 'data:', 'https://cdn.dmun.de'],
					// uploaded whiteboard images and logos are data URLs, linked ones come from anywhere
					'img-src': ['self', 'data:', 'blob:', 'https:'],
					'media-src': ['self', 'data:', 'blob:'],
					// `wss:` for browsers whose 'self' leaves WebSockets out, `https:` for the models web-llm
					// downloads, `ipc` for the desktop app, which is built from this config too
					'connect-src': ['self', 'https:', 'wss:', 'ipc:', 'http://ipc.localhost'],
					'worker-src': ['self', 'blob:'],
					'frame-src': ['self'],
					'frame-ancestors': ['self'],
					'form-action': ['self'],
					'base-uri': ['self'],
					'object-src': ['none']
				}
			},
			// OpenTelemetry: `src/instrumentation.server.ts` (picked up on its own) sets up the exporter
			// before the app loads, and SvelteKit emits spans for handle, loads and remote functions
			// into it. Both are inert unless OTEL_ENDPOINT_URL is set.
			tracing: { server: true },
			// The Pi kiosk bridges its OIDC session via a top-level form POST from its local
			// bootstrap page (chase-kiosk-helper.py, always http://127.0.0.1:8081) to
			// /api/kiosk/session. `trustedOrigins` has no path/method scoping, so
			// `kioskOriginScope` in src/hooks.server.ts rejects any other use of this exemption.
			csrf: { trustedOrigins: ['http://127.0.0.1:8081'] },
			adapter: adapter({ precompress: true })
		}),
		wsPlugin()
	],
	// Yjs throws "Yjs was already imported" if two copies are loaded.
	// Vite prebundles `@hocuspocus/provider` + `y-protocols/*` and chunks the
	// shared `yjs` they pull in. If we ALSO alias chase's direct `yjs` imports
	// to `node_modules/yjs/dist/yjs.mjs` directly, that bypasses the chunk and
	// loads a SECOND yjs module at runtime. Use `dedupe` (which makes
	// resolution always walk up to the project's yjs) without the alias —
	// then chase's import and the prebundled chunk converge on the same
	// module instance.
	resolve: {
		dedupe: ['yjs', 'y-protocols']
	},
	optimizeDeps: {
		include: ['y-protocols/sync', 'y-protocols/awareness', '@hocuspocus/provider'],
		// EXCLUDE yjs from prebundling entirely. When yjs is prebundled,
		// vite ends up with two yjs entries (one for chase's direct import,
		// one as the chunk shared by y-protocols/@hocuspocus/provider), each
		// with its own module-init scope → "Yjs was already imported" warning.
		// Excluded, every `import 'yjs'` resolves to the single source file
		// at chase/node_modules/yjs/dist/yjs.mjs, ESM-cached once.
		// web-llm: prebundling runs the same overflowing scan (see webLlmImportMetaUrlFix),
		// and config plugins don't apply there. It is a self-contained ES module, so it can
		// be served as is.
		exclude: ['yjs', '@mlc-ai/web-llm']
	},
	// worker.ts imports web-llm too, and worker bundles get their own plugin list
	worker: {
		plugins: () => [webLlmImportMetaUrlFix()]
	},
	// Unit tests live next to the code; e2e/ holds the Playwright specs (`bun run test:e2e`)
	test: {
		include: ['src/**/*.{test,spec}.{js,ts}', 'scripts/**/*.test.ts'],
		// `bun run coverage`, which fallow scores complexity against (its CRAP scores) instead of
		// estimating coverage
		coverage: {
			provider: 'v8',
			reportsDirectory: 'coverage',
			// generated code, which .fallowrc.jsonc leaves out too
			exclude: [
				'src/lib/paraglide/**',
				'src/lib/api/rumbleClient/**',
				'src/api/services/link/delegatorClient/**'
			],
			reporter: ['text-summary', 'json']
		}
	},
	server: {
		allowedHosts: ['svelte-dev.munify.cloud'],
		watch: {
			// Ignore Claude Code worktrees and other internal directories so
			// changes there don't force-reload the dev server.
			ignored: ['**/.claude/**', '**/node_modules/**', '**/.svelte-kit/**']
		}
	}
});
