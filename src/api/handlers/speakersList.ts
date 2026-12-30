import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub, enumOf } from '#api/rumble';
import { eq, and } from 'drizzle-orm';
import { assertFindFirstExists, mapNullFieldsToUndefined } from '#api/services/rows';
import { RumbleError } from '@m1212e/rumble/error';
import { isTeamInConference, isParticipantInConference } from '#api/services/authHelper';
import type { Transaction } from './helpers/scopedLookups';
import {
	derivePhase,
	remainingSeconds,
	timerStart,
	type SpeakersListPhase
} from './helpers/speakersListTimer';

r.abilities.speakersList.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			agendaItem: {
				committee: isParticipantInConference(ctx)
			}
		}
	};
});

r.abilities.speakersList.allow(['update', 'delete']).when(({ context: ctx }) => {
	return {
		where: {
			agendaItem: {
				committee: isTeamInConference(ctx)
			}
		}
	};
});

const ref = r.implementObject({
	table: 'speakersList'
});

export const SpeakersListRef = ref;

const pubsub = rumblePubsub({ table: 'speakersList' });
r.implementQuery({
	table: 'speakersList'
});
r.implementCount({ table: 'speakersList' });

/**
 * Pausing a running timer: records the period the first speaker spoke, and computes the time left
 * from the server clock instead of trusting the client, so every client converges on one value.
 */
async function stopRunningTimer({ tx, id, now }: { tx: Transaction; id: string; now: Date }) {
	const speakersList = await tx.query.speakersList
		.findFirst({
			where: { id },
			with: { speakers: { orderBy: { position: 'asc' }, limit: 1 } }
		})
		.then(assertFindFirstExists);
	const currentPhase: SpeakersListPhase | undefined = speakersList.phase ?? undefined;
	if (!speakersList.startTimestamp) return { currentPhase, computedTimeLeft: undefined };

	const [speaker] = speakersList.speakers;
	await tx.insert(schema.spokenTimePeriod).values({
		endTimestamp: now,
		startTimestamp: speakersList.startTimestamp,
		speakersListId: speakersList.id,
		committeeMemberId: speaker.committeeMemberId,
		conferenceMemberId: speaker.conferenceMemberId,
		queuedAt: speaker.createdAt,
		phase: currentPhase ?? 'SPEECH'
	});
	return {
		currentPhase,
		computedTimeLeft: remainingSeconds({
			timeLeft: speakersList.timeLeft,
			startedAt: speakersList.startTimestamp,
			now
		})
	};
}

/** The current phase, when starting the timer needs it to derive the next one. */
async function phaseToResume({
	tx,
	args
}: {
	tx: Transaction;
	args: { id: string; phase?: SpeakersListPhase; startTimestamp?: string };
}) {
	if (args.phase !== undefined || !args.startTimestamp) return undefined;
	const record = await tx.query.speakersList
		.findFirst({ where: { id: args.id }, columns: { phase: true } })
		.then(assertFindFirstExists);
	return record.phase ?? undefined;
}

r.mutationField('updateSpeakersList', {
	type: ref,
	args: {
		id: 'ID',
		speakingTime: { type: 'Int', nullable: true },
		timeLeft: { type: 'Int', nullable: true },
		startTimestamp: { type: 'DateTime', nullable: true },
		stopTimer: { type: 'Boolean', nullable: true },
		isClosed: { type: 'Boolean', nullable: true },
		phase: { type: enumOf(schema.speakersListPhase), nullable: true }
	},
	resolve: async ({ args, guarded }) => {
		if (args.startTimestamp && args.stopTimer) {
			throw new RumbleError('startTimestamp and stopTimer are mutually exclusive');
		}

		// Single authoritative server timestamp for the whole mutation.
		const now = new Date();
		const mappedArgs = mapNullFieldsToUndefined(args);
		const stopTimer = !!args.stopTimer;
		const starting = !!mappedArgs.startTimestamp;

		// the timer writes past the update below, so its own check comes first
		if (stopTimer || starting) {
			await guarded.speakersList.findFirstOrThrow({ where: { id: args.id }, action: 'update' });
		}
		const mayUpdate = await guarded.speakersList.sql('update');

		await db.transaction(async (tx) => {
			const { currentPhase, computedTimeLeft } = stopTimer
				? await stopRunningTimer({ tx, id: args.id, now })
				: { currentPhase: await phaseToResume({ tx, args: mappedArgs }) };

			await tx
				.update(schema.speakersList)
				.set({
					speakingTime: mappedArgs.speakingTime,
					// server-computed remaining time wins when pausing a running timer
					timeLeft: computedTimeLeft ?? mappedArgs.timeLeft,
					// server stamps the authoritative start time so all clients share one anchor
					startTimestamp: timerStart({ stopTimer, starting, now }),
					isClosed: mappedArgs.isClosed,
					phase: derivePhase({
						explicit: mappedArgs.phase,
						current: currentPhase,
						stopTimer,
						timeLeftGiven: mappedArgs.timeLeft !== undefined,
						starting
					})
				})
				.where(and(eq(schema.speakersList.id, args.id), mayUpdate()));
		});

		pubsub.updated(args.id);

		return args.id;
	}
});

r.mutationField('clearSpeakersList', {
	type: SpeakersListRef,
	args: {
		id: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		await guarded.speakersList.findFirstOrThrow({ where: { id: args.id }, action: 'delete' });

		const deleted = await db
			.delete(schema.speakerOnList)
			.where(eq(schema.speakerOnList.speakersListId, args.id))
			.returning();

		if (deleted.length > 0) {
			rumblePubsub({ table: 'speakerOnList' }).removed();
		}

		pubsub.updated(args.id);

		return args.id;
	}
});
