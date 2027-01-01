import { Redis } from 'ioredis';
import { REDIS_URL } from '$app/env/private';

/** The connection for commands, when this app's instances share a Redis; none otherwise. */
export const redis = REDIS_URL
	? // ioredis v6 defaults to the RESP3 wire protocol, which changes reply shapes for some
		// commands; the previously default RESP2 keeps behaviour unchanged.
		new Redis(REDIS_URL, { protocol: 2 })
	: undefined;
