import { db } from '#api/db/db';
import { makeAICall } from '#api/services/ai';
import { r } from '#api/rumble';
import { isDisplayKiosk, isGlobalAdmin } from '#api/services/authHelper';
import { RumbleError } from '@m1212e/rumble/error';
import { aiOutput } from './helpers/aiOutput';
import type { Context } from '#api/context';
import { AI_PROVIDERS } from '$app/env/private';
import { and } from 'drizzle-orm';
import { valid } from '#api/services/valid';
import { limitRate } from '#api/services/rateLimit';
import z from 'zod';

const RATE_LIMIT_WINDOW_MINUTES = 4;
const RATE_LIMIT_MAX = 100;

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
	if (isDisplayKiosk(ctx)) throw new RumbleError('Displays cannot use AI features');
	if (isGlobalAdmin(ctx)) return;
	const user = ctx.mustBeLoggedIn();
	if (!user.email) throw new RumbleError('User email required');
	if (!(await chairsActiveConference(user.email))) {
		throw new RumbleError('Only chairs of an active conference can use AI features');
	}
}

/** Global admins call without a limit. */
async function limitCalls(ctx: Context) {
	if (isGlobalAdmin(ctx)) return;
	await limitRate({
		key: `ai:${ctx.mustBeLoggedIn().sub}`,
		max: RATE_LIMIT_MAX,
		windowMs: RATE_LIMIT_WINDOW_MINUTES * 60_000,
		message: `AI rate limit exceeded. Maximum ${RATE_LIMIT_MAX} requests per ${RATE_LIMIT_WINDOW_MINUTES} minutes.`
	});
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

// A mutation though it changes nothing here: every call is paid for, and queries travel as GET,
// which any website can make a browser send.
r.mutationField('aiCall', {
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
		await limitCalls(ctx);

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
