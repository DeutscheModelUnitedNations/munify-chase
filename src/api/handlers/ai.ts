import { db } from '#api/db/db';
import { makeAICall } from '#api/services/ai';
import { r } from '#api/rumble';
import { isGlobalAdmin } from '#api/services/authHelper';
import { RumbleError } from '@m1212e/rumble/error';
import { aiOutput } from './helpers/aiOutput';
import type { Context } from '#api/context';
import { AI_PROVIDERS } from '$app/env/private';
import { and } from 'drizzle-orm';
import { valid } from '#api/services/valid';
import z from 'zod';

const RATE_LIMIT_WINDOW_MS = 1000 * 60 * 4; // 4 minutes
const RATE_LIMIT_MAX = 100;

const userRequestCounts = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(userId: string): void {
	const now = Date.now();
	const entry = userRequestCounts.get(userId);

	if (!entry || now > entry.resetAt) {
		userRequestCounts.set(userId, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
		return;
	}

	if (entry.count >= RATE_LIMIT_MAX) {
		throw new RumbleError(`AI rate limit exceeded. Maximum ${RATE_LIMIT_MAX} requests per minute.`);
	}

	entry.count++;
}

/** Whether the address belongs to the team of a conference that is running now. */
async function chairsActiveConference(email: string) {
	const now = new Date();
	const member = await db.query.conferenceUser.findFirst({
		where: {
			userEmail: email,
			OR: [{ conferenceUserType: 'ADMIN' }, { conferenceUserType: 'TEAM' }]
		},
		with: {
			conference: {
				where: {
					RAW: (t, { and, or, isNull, lte, gte }) =>
						and(
							or(isNull(t.startDate), lte(t.startDate, now)),
							or(isNull(t.endDate), gte(t.endDate, now))
						)!
				}
			}
		}
	});
	return !!member?.conference;
}

async function requireChairAccess(ctx: Context): Promise<void> {
	if (isGlobalAdmin(ctx)) return;
	const user = ctx.mustBeLoggedIn();
	if (!user.email) throw new RumbleError('User email required');
	if (!(await chairsActiveConference(user.email))) {
		throw new RumbleError('Only chairs of an active conference can use AI features');
	}
}

/** Global admins call without a limit; everybody else per address. */
function limitRate(ctx: Context) {
	if (isGlobalAdmin(ctx)) return;
	const user = ctx.mustBeLoggedIn();
	if (user.email) checkRateLimit(user.email);
}

const AiMessageInput = r.inputType('AiMessageInput', {
	fields: {
		role: r.enumType('AiMessageRole', { values: ['system', 'user', 'assistant'] }),
		content: 'String'
	},
	validate: (message) => valid({ schema: aiMessage, value: message, name: 'messages' })
});

const AiResponseType = r.enumType('AiResponseType', { values: ['text', 'json'] });

/** The bounds of a call's arguments, checked before the provider is asked. */
const aiMessage = z.object({
	role: z.enum(['system', 'user', 'assistant']),
	content: z.string().max(10_000)
});
const aiArgs = z.object({
	messages: z.array(z.any()).min(1).max(20),
	temperature: z.number().min(0).max(2).nullish(),
	maxTokens: z.number().int().min(1).max(4096).nullish()
});

r.queryField('aiCall', {
	type: 'String',
	nullable: true,
	args: {
		messages: [AiMessageInput],
		temperature: { type: 'Float', nullable: true },
		maxTokens: { type: 'Int', nullable: true },
		responseType: { type: AiResponseType, nullable: true },
		responseJSONSchema: { type: 'String', nullable: true }
	},
	resolve: async ({ args, context: ctx }) => {
		valid({ schema: aiArgs, value: args, name: 'aiCall' });
		await requireChairAccess(ctx);
		limitRate(ctx);

		const result = await makeAICall({
			messages: args.messages.map((m) => ({
				role: m.role,
				content: m.content
			})),
			// Callers (mirroring the local WebLLM message shape) interleave 'system'
			// role messages directly in `messages` instead of using the separate
			// `system`/`instructions` option, which some providers (e.g. Google) reject
			// by default.
			allowSystemInMessages: true,
			temperature: args.temperature ?? undefined,
			maxOutputTokens: args.maxTokens ?? undefined,
			output: aiOutput(args)
		});
		return result?.text ?? null;
	}
});

r.queryField('hasAiProviders', {
	type: 'Boolean',
	resolve: async ({ context: ctx }) => {
		await requireChairAccess(ctx);
		return (AI_PROVIDERS?.length ?? 0) > 0;
	}
});
