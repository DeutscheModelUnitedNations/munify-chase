import type { RequestHandler } from '@sveltejs/kit';
import { r } from '#api/rumble';

import '#api/handlers/register';

export const GET: RequestHandler = (event) => r.handle(event.request, event);
export const POST: RequestHandler = (event) => r.handle(event.request, event);
export const OPTIONS: RequestHandler = (event) => r.handle(event.request, event);
