import { defineConfig, devices } from '@playwright/test';

/**
 * The Pi display's helper end to end (`bun run test:e2e:pi`): the real Python script against
 * stand-ins for the network, CHASE and the sign-in provider (e2e/pi/world.ts). Needs python3 and
 * Linux, but neither a server nor a database.
 */
export default defineConfig({
	testDir: './e2e/pi',
	outputDir: 'test-results/pi',
	fullyParallel: true,
	timeout: 60_000,
	expect: { timeout: 10_000 },
	retries: process.env.CI ? 1 : 0,
	reporter: process.env.CI ? 'github' : 'list',
	use: { trace: 'retain-on-failure' },
	projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }]
});
