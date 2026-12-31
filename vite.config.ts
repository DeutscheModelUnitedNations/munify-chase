/// <reference types="vitest/config" />
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapter from '@sveltejs/adapter-static';
import { paraglideVitePlugin } from '@inlang/paraglide-js';
import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { vendorCdnPlugin } from './src/vite-plugin-vendor-cdn';
import { munifyBrand } from '@deutschemodelunitednations/munify-brand/vite';

const host = process.env.TAURI_DEV_HOST;

// TAURI_FAMILY is set by `tauri build` / `tauri dev`. Use hash routing in the native
// client so SvelteKit's router doesn't have to deal with the tauri:// URL scheme,
// which WebKit2GTK handles differently from http:// (navigate() fails at startup).
const isTauri = Boolean(process.env.TAURI_FAMILY);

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
	// prevent Vite from obscuring rust errors
	clearScreen: false,
	plugins: [
		webLlmImportMetaUrlFix(),
		vendorCdnPlugin(),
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
			// No remote functions: they need a server runtime, which the static build has not
			// Main's `csp` stays out too: the app's Content-Security-Policy is in src-tauri/tauri.conf.json,
			// and a page with two policies has to satisfy both
			adapter: adapter({ fallback: 'index.html' }),
			router: { type: isTauri ? 'hash' : 'pathname' }
		})
	],
	// Yjs throws "Yjs was already imported" if two copies are loaded, see main's vite.config.ts
	resolve: {
		dedupe: ['yjs', 'y-protocols']
	},
	optimizeDeps: {
		include: ['y-protocols/sync', 'y-protocols/awareness', '@hocuspocus/provider'],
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
		port: 1420,
		strictPort: true,
		host: host || false,
		hmr: host
			? {
					protocol: 'ws',
					host,
					port: 1421
				}
			: undefined,
		allowedHosts: ['svelte-dev.munify.cloud'],
		watch: {
			ignored: ['**/src-tauri/**', '**/.claude/**', '**/node_modules/**', '**/.svelte-kit/**']
		}
	}
});
