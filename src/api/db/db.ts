import { drizzle } from 'drizzle-orm/node-postgres';
import * as schemaInternal from './schema';
import { relations as relationsInternal } from './relations';
import { DATABASE_URL } from '$app/env/private';
import { building } from '$app/env';
import { logger } from '#lib/logger';

const conf = {
	relations: relationsInternal,
	jit: true
} as const;

export const db = building ? drizzle.mock(conf) : drizzle(DATABASE_URL, conf);

// The pool reports a connection that breaks while nobody uses it (the database restarting) as an
// event, and one nobody listens for ends the process. It opens a new one when it needs it.
if (!building && typeof db.$client !== 'string') {
	db.$client.on('error', (err) => logger.error('An idle database connection broke', err));
}

export const schema = schemaInternal;
