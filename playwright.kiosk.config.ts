import { defineConfig, devices } from '@playwright/test';
import {
	DATABASE_URL,
	KIOSK_CLIENT_ID,
	OIDC_AUTHORITY,
	OIDC_PORT,
	OUTAGE_FILE,
	PORT
} from './e2e/kiosk/env';

/**
 * The Pi display kiosk end to end (`bun run test:e2e:kiosk`). Unlike the accessibility checks it
 * needs rows and sign ins, so it brings its own database (`chase_e2e`, rebuilt by
 * e2e/kiosk/prepare.ts on every run), its own dev server and its own mock OIDC port, and never
 * reuses a running dev server: the server has to know the kiosk's client id.
 */
export default defineConfig({
	testDir: './e2e/kiosk',
	// Its own folder: Playwright empties its output folder on start, and CI runs this after the
	// accessibility checks, whose failure traces in test-results/ it would otherwise delete
	outputDir: 'test-results/kiosk',
	// One device, one database: the steps of a test build on each other
	workers: 1,
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? 'github' : 'list',
	use: {
		baseURL: `http://localhost:${PORT}`,
		trace: 'retain-on-failure',
		locale: 'en-US'
	},
	// The full Chromium build in headless mode, the same browser the Pi runs
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], channel: 'chromium' } }],
	webServer: {
		command: `bun e2e/kiosk/prepare.ts && NODE_OPTIONS='--import ./e2e/kiosk/outage.mjs' bunx vite dev --port ${PORT} --strictPort`,
		url: `http://localhost:${PORT}`,
		reuseExistingServer: false,
		timeout: 240_000,
		env: {
			DATABASE_URL,
			OUTAGE_FILE,
			NODE_ENV: 'development',
			OIDC_MOCK_PORT: String(OIDC_PORT),
			PUBLIC_OIDC_AUTHORITY: `${OIDC_AUTHORITY}/.well-known/openid-configuration`,
			PUBLIC_OIDC_CLIENT_ID: 'chase',
			OIDC_ROLE_CLAIM: 'roles',
			// The organizer; the display's own user (user@dmun.de) stays a plain team member
			ADMIN_EMAIL_WHITELIST: 'admin@dmun.de',
			OIDC_KIOSK_CLIENT_IDS: KIOSK_CLIENT_ID
		}
	}
});
