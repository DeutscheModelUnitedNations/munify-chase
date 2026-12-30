import { drizzle } from 'drizzle-orm/node-postgres';
import * as schemaInternal from './schema';
import { relations as relationsInternal } from './relations';
import { DATABASE_URL } from '$app/env/private';
import { building } from '$app/env';

const conf = {
	relations: relationsInternal,
	jit: true
} as const;

// The build has no database, but rumble refuses `drizzle.mock()`. A pool only connects once it is
// asked something, which a build never does.
export const db = drizzle(building ? 'postgres://localhost/build' : DATABASE_URL, conf);

export const schema = schemaInternal;
