import { resolutionToTypst } from '@deutschemodelunitednations/munify-resolution-editor/res-markup';
import {
	ResolutionSchema,
	type Resolution,
	type ResolutionHeaderData
} from '@deutschemodelunitednations/munify-resolution-editor/schema';
import { unEmblemSvg } from '@deutschemodelunitednations/munify-resolution-editor';
import { error } from '@sveltejs/kit';
import { access, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { z } from 'zod';
import { MAX_LOGO_LENGTH } from '#api/handlers/helpers/conferenceLogo';
import { logger } from '#lib/logger';

const SVG_DATA_URL = /^data:image\/svg\+xml(;base64)?,(.*)$/s;

function decodeDataUrlPayload(isBase64: boolean, payload: string) {
	return isBase64 ? Buffer.from(payload, 'base64').toString('utf-8') : decodeURIComponent(payload);
}

/**
 * Decode a `data:image/svg+xml` URL back into raw SVG. Supports both the
 * percent-encoded form produced by `svgToDataUrl` and base64 data URLs.
 * Returns `null` if the input is not a recognisable SVG data URL.
 */
export function decodeEmblemDataUrl(dataUrl: string): string | null {
	const match = SVG_DATA_URL.exec(dataUrl.trim());
	if (!match) return null;
	try {
		const decoded = decodeDataUrlPayload(Boolean(match[1]), match[2]);
		return decoded.includes('<svg') ? decoded : null;
	} catch {
		return null;
	}
}

/** The conference emblem from the header, or the UN emblem when there is none or it is unreadable. */
export function emblemSvgFor(header: ResolutionHeaderData): string {
	if (!header.conferenceEmblem) return unEmblemSvg;
	return decodeEmblemDataUrl(header.conferenceEmblem) ?? unEmblemSvg;
}

/** Reads the request body as JSON, a 400 when it is not. */
export async function readJsonBody(request: Request): Promise<unknown> {
	try {
		return await request.json();
	} catch {
		throw error(400, 'Invalid JSON');
	}
}

const text = z
	.string()
	.max(2_000)
	.nullish()
	.transform((value) => value ?? undefined);

const headerSchema = z.object({
	conferenceName: text,
	conferenceTitle: text,
	committeeAbbreviation: text,
	committeeFullName: text,
	committeeResolutionHeadline: text,
	documentNumber: text,
	topic: text,
	authoringDelegation: text,
	sponsoringDelegations: z.array(z.string().max(500)).max(500).optional(),
	lastEdited: text,
	// percent-encoding makes up to nine characters of one, and the data URL has a short prefix
	conferenceEmblem: z
		.string()
		.max(9 * MAX_LOGO_LENGTH + 100)
		.nullish()
		.transform((value) => value ?? undefined)
});

/** Validates the resolution and the header of a PDF request body, a 400 when invalid. */
export function parsePdfBody(body: unknown): {
	resolution: Resolution;
	header: ResolutionHeaderData;
} {
	const fields = (body ?? {}) as { resolution?: unknown; header?: unknown };
	const parsed = ResolutionSchema.safeParse(fields.resolution);
	if (!parsed.success) throw error(400, 'Invalid resolution data');
	const header = headerSchema.safeParse(fields.header ?? {});
	if (!header.success) throw error(400, 'Invalid header data');
	return { resolution: parsed.data, header: header.data };
}

/** A 500 when the Typst binary is missing. */
export async function ensureTypstBinary(typstBin: string): Promise<void> {
	try {
		await access(typstBin);
	} catch {
		throw error(500, 'Typst binary not available on the server');
	}
}

/**
 * Runs at most `running` tasks at once and lets `waiting` more queue up; any beyond get a 503. Every
 * compile is a process of its own, which many at once would starve the server with.
 */
export function makeQueue({ running, waiting }: { running: number; waiting: number }) {
	let active = 0;
	const queue: (() => void)[] = [];
	return async function run<T>(task: () => Promise<T>): Promise<T> {
		if (active >= running) {
			if (queue.length >= waiting) throw error(503, 'Too many PDFs at once, try again shortly');
			// whoever finishes hands its place over, so `active` stays as it is
			await new Promise<void>((start) => queue.push(start));
		} else {
			active++;
		}
		try {
			return await task();
		} finally {
			const next = queue.shift();
			if (next) next();
			else active--;
		}
	};
}

/** The message for a failed compile: Typst's stderr when there is one, else the error itself. */
export function compileErrorDetail(e: unknown): string {
	const stderr = (e as { stderr?: string | Buffer } | null)?.stderr;
	if (stderr) return String(stderr);
	return e instanceof Error ? e.message : String(e);
}

export type RunTypst = (
	bin: string,
	args: string[],
	options: { cwd: string; timeout: number }
) => Promise<unknown>;

/**
 * Writes the resolution and its emblem into a temporary directory, compiles it with Typst and
 * returns the PDF. The directory is removed afterwards, a failure is a 500 and Typst's output goes to
 * the log.
 */
export async function compileResolutionPdf({
	resolution,
	header,
	typstBin,
	runTypst
}: {
	resolution: Resolution;
	header: ResolutionHeaderData;
	typstBin: string;
	runTypst: RunTypst;
}): Promise<Uint8Array<ArrayBuffer>> {
	const dir = await mkdtemp(join(tmpdir(), 'mun-'));
	try {
		const emblemPath = 'emblem.svg';
		await writeFile(join(dir, emblemPath), emblemSvgFor(header));
		await writeFile(
			join(dir, 'resolution.typ'),
			resolutionToTypst(resolution, header, { emblemPath })
		);
		await runTypst(typstBin, ['compile', 'resolution.typ', 'resolution.pdf'], {
			cwd: dir,
			timeout: 30_000
		});
		return new Uint8Array(await readFile(join(dir, 'resolution.pdf')));
	} catch (e) {
		logger.error('Compiling a resolution PDF failed', { detail: compileErrorDetail(e) });
		throw error(500, 'Typst compilation failed');
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
}

export function pdfResponse(pdf: Uint8Array<ArrayBuffer>): Response {
	return new Response(pdf, {
		headers: {
			'Content-Type': 'application/pdf',
			'Content-Disposition': 'attachment; filename="resolution.pdf"'
		}
	});
}
