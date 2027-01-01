// fallow-ignore-file unused-file -- imported by the generated client, which fallow leaves out
import { browser } from '$app/env';
import { clientOptions, urqlClient as pageClient } from './client';
import { createIsolatedSource } from './isolatedOperations';

/** What the generated client runs on: the page's urql client, on the server one per request. */
export const urqlClient = browser ? pageClient : createIsolatedSource(clientOptions);
