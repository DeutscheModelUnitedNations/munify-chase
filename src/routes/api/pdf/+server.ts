import { execFile } from 'node:child_process';
import { join } from 'node:path';
import { promisify } from 'node:util';
import { error } from '@sveltejs/kit';
import { context } from '#api/context';
import type { RequestHandler } from './$types';
import {
	compileResolutionPdf,
	ensureTypstBinary,
	makeQueue,
	parsePdfBody,
	pdfResponse,
	readJsonBody
} from './pdf';

const execFileAsync = promisify(execFile);

const TYPST_BIN = join(process.cwd(), 'node_modules/.bin/typst');

const queued = makeQueue({ running: 4, waiting: 30 });

export const POST: RequestHandler = async (event) => {
	if (!context(event).oidc?.user) error(401, 'Must be logged in');
	const { resolution, header } = parsePdfBody(await readJsonBody(event.request));
	await ensureTypstBinary(TYPST_BIN);
	const pdf = await queued(() =>
		compileResolutionPdf({ resolution, header, typstBin: TYPST_BIN, runTypst: execFileAsync })
	);
	return pdfResponse(pdf);
};
