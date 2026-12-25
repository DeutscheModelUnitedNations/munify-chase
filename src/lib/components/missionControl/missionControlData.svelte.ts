import { onMount } from 'svelte';
import { client } from '#lib/api/rumbleClient/client';
import type { InsightPulse } from './insights';

/** What mission control reads of every committee, live */
const COMMITTEE_FIELDS = {
	id: true,
	name: true,
	abbreviation: true,
	activeAgendaItem: {
		id: true,
		title: true,
		speakersList: {
			isClosed: true,
			startTimestamp: true,
			speakers: {
				id: true,
				position: true,
				overwriteName: true,
				committeeMember: {
					id: true,
					representation: { name: true, alpha2Code: true, alpha3Code: true, icon: true, type: true }
				},
				conferenceMember: {
					id: true,
					representation: { name: true, alpha2Code: true, alpha3Code: true, icon: true, type: true }
				}
			}
		}
	},
	status: true,
	statusHeadline: true,
	statusUntil: true,
	stateOfDebate: true,
	lastResolutionAdoptionDate: true,
	totalPresent: true,
	members: { id: true, present: true, representation: { type: true } },
	votingSessions: {
		__args: { where: { completedAt: { isNull: true } } },
		id: true,
		mode: true,
		voteName: true,
		createdAt: true
	}
} as const;

/**
 * The conference with everything its mission control shows, kept live. Call it once and keep the
 * result: reading it subscribes, a second call would be a second subscription.
 */
export function missionControlConference(conferenceId: string) {
	return client.liveQuery.conference({
		__args: { id: conferenceId },
		id: true,
		title: true,
		committees: COMMITTEE_FIELDS
	});
}

/** The timezone this browser runs in, which "today" means on its screen */
export function browserTimezone(): string | undefined {
	try {
		return Intl.DateTimeFormat().resolvedOptions().timeZone;
	} catch {
		return undefined;
	}
}

function fetchPulse(conferenceId: string, timezone: string | undefined) {
	return client.query.missionControlPulse({
		__args: { conferenceId, timezone },
		heartbeat: {
			speechesToday: true,
			votesHeldToday: true,
			resolutionsAdoptedToday: true,
			debateSecondsToday: true
		},
		busiestCommittee: { committeeAbbreviation: true, committeeName: true, interventionCount: true },
		closestVote: {
			committeeAbbreviation: true,
			committeeName: true,
			voteName: true,
			votesPro: true,
			votesCon: true,
			margin: true
		},
		recentAdoptions: {
			committeeAbbreviation: true,
			committeeName: true,
			paperTitle: true,
			documentNumber: true,
			agendaItemTitle: true,
			adoptedAt: true
		},
		committeeActivityLeaderboard: {
			committeeAbbreviation: true,
			committeeName: true,
			totalSpeakingSeconds: true,
			speechCount: true,
			voteCount: true
		},
		speakingByRegion: { group: true, totalSeconds: true, delegationCount: true, speechCount: true },
		conferenceOverview: {
			totalDelegates: true,
			totalCommittees: true,
			totalSpeechesAllTime: true,
			totalResolutionsAdoptedAllTime: true
		},
		resolutionFunnel: { status: true, count: true },
		speakingByRepresentationType: {
			representationType: true,
			totalSeconds: true,
			delegationCount: true
		},
		longestSpeechToday: { committeeAbbreviation: true, committeeName: true, durationSeconds: true },
		amendmentActivity: { status: true, count: true },
		voteOutcomesToday: { outcome: true, count: true },
		papersAwaitingVote: true,
		papersPerCommittee: { committeeAbbreviation: true, committeeName: true, paperCount: true },
		speakingByListType: { listType: true, totalSeconds: true, speechCount: true }
	})!;
}

const PULSE_INTERVAL_MS = 60_000;

/**
 * The conference-wide figures, fetched on mount and then every minute: they are not
 * live-subscribed. A failed fetch (a stats view migration not applied, say) keeps the last figures
 * rather than clearing them, and is logged so the missing tiles can be explained. Call it while a
 * component initializes, it stops when that unmounts.
 */
export function livePulse(
	conferenceId: string,
	/** IANA name of the timezone whose midnight starts "today" */
	timezone: string | undefined
): { readonly current: InsightPulse | null } {
	let pulse = $state.raw<InsightPulse | null>(null);
	onMount(() => {
		let stop = () => {};
		const refresh = () => {
			stop();
			const request = fetchPulse(conferenceId, timezone);
			request.catch((error) => console.error('Failed to refresh mission control pulse', error));
			// Awaiting it would answer with the figures cached a minute ago, and miss the fresh ones
			stop = request.subscribe((next) => {
				// The client hands out the same object every time, which would not count as a change
				if (next) pulse = { ...(next as unknown as InsightPulse) };
			});
		};
		refresh();
		const id = setInterval(refresh, PULSE_INTERVAL_MS);
		return () => {
			clearInterval(id);
			stop();
		};
	});
	return {
		get current() {
			return pulse;
		}
	};
}
