import { tmpdir } from 'node:os';
import { join } from 'node:path';

/** Where the kiosk e2e suite runs, shared by its Playwright config and its tests */
export const PORT = Number(process.env.E2E_KIOSK_PORT ?? 4181);
export const OIDC_PORT = Number(process.env.E2E_KIOSK_OIDC_PORT ?? 8096);
export const OIDC_AUTHORITY = `http://127.0.0.1:${OIDC_PORT}/oidc`;
/** The client id the test signs the kiosk in with, which the server trusts as a display */
export const KIOSK_CLIENT_ID = 'chase-kiosk';
/** The suite's own database, rebuilt by prepare.ts on every run */
export const DATABASE_URL =
	process.env.E2E_KIOSK_DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/chase_e2e';
/** While this file exists, the sign-in provider's key endpoint is out of order (outage.mjs) */
export const OUTAGE_FILE = join(tmpdir(), `chase-e2e-outage-${PORT}`);
