import { mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

/**
 * Tests against a real, migrated database (`bun run test:db`, `DATABASE_URL`): who may read and
 * write what, through the GraphQL schema the app serves. They create their own conference and
 * remove it again.
 */
// Required by src/env.ts, though nobody signs in here. Set before Vite reads them.
process.env.PUBLIC_OIDC_AUTHORITY ??= 'http://localhost/.well-known/openid-configuration';
process.env.PUBLIC_OIDC_CLIENT_ID ??= 'chase';

const config = mergeConfig(viteConfig, { test: { fileParallelism: false } });
config.test.include = ['src/**/*.dbtest.ts'];

export default config;
