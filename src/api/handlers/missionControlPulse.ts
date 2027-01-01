import { r } from '#api/rumble';
import { db, schema } from '#api/db/db';
import { and, count, desc, eq, gte, isNotNull, sql } from 'drizzle-orm';
import type { PgSelect } from 'drizzle-orm/pg-core';
import { building } from '$app/env';
import { refreshMaterializedViewsWithLock } from '#api/db/refreshMaterializedViews';
import { logger } from '#lib/logger';
import {
	countOf,
	speakingByRegion as sumSpeakingByRegion,
	speakingByRepresentationType as sumSpeakingByType,
	statusCount,
	toCommitteeActivity,
	type CommitteeActivity,
	type RegionalSpeaking,
	type RepresentationTypeSpeaking
} from './helpers/statisticsMath';
import {
	busiestOf,
	closestVoteOf,
	heartbeatOf,
	longestSpeechOf,
	startOfDayIn,
	voteOutcomes,
	type BusiestCommittee,
	type ClosestVote,
	type HeartbeatStats,
	type LongestSpeechToday
} from './helpers/missionControlMath';
import { committeeActivityType, forReadableConference } from './helpers/statisticsTypes';

// Mission control is a near-live dashboard (client polls every 60s, see
// mission-control/+page.svelte) so these views refresh more often than the
// statistics ones.
const MISSION_CONTROL_REFRESH_INTERVAL_MS = 30_000;
// The heartbeat is no longer among them: its "today" is the database's day, while the pulse counts
// from midnight where the screen is (see loadHeartbeat).
const MISSION_CONTROL_VIEWS = [
	'committee_recent_activity_stats',
	'voting_session_results_stats',
	'resolution_adoption_stats'
];

if (!building) {
	const refresh = () =>
		refreshMaterializedViewsWithLock('refresh_mission_control_pulse', MISSION_CONTROL_VIEWS).catch(
			(err) => logger.error('Refreshing the mission control materialized views failed', err)
		);
	// once on start too, a restart would otherwise leave the views stale for a whole interval
	void refresh();
	setInterval(refresh, MISSION_CONTROL_REFRESH_INTERVAL_MS);
}

// ─── Result interfaces ─────────────────────────────────────────────────────

interface RecentAdoption {
	committeeId: string;
	committeeName: string;
	committeeAbbreviation: string;
	paperTitle: string | null;
	documentNumber: string | null;
	agendaItemTitle: string;
	adoptedAt: Date;
}

type CommitteeActivityEntry = CommitteeActivity;
type RegionSpeakingEntry = RegionalSpeaking;

interface ConferenceOverview {
	totalDelegates: number;
	totalCommittees: number;
	totalSpeechesAllTime: number;
	totalResolutionsAdoptedAllTime: number;
}

interface ResolutionFunnelEntry {
	status: string;
	count: number;
}

type RepresentationTypeSpeakingEntry = RepresentationTypeSpeaking;

interface AmendmentActivityEntry {
	status: string;
	count: number;
}

interface VoteOutcomeEntry {
	outcome: string;
	count: number;
}

interface ListTypeSpeakingEntry {
	listType: string;
	totalSeconds: number;
	speechCount: number;
}

interface CommitteePaperCountEntry {
	committeeId: string;
	committeeName: string;
	committeeAbbreviation: string;
	paperCount: number;
}

interface MissionControlPulseResult {
	heartbeat: HeartbeatStats;
	busiestCommittee: BusiestCommittee | null;
	closestVote: ClosestVote | null;
	recentAdoptions: RecentAdoption[];
	committeeActivityLeaderboard: CommitteeActivityEntry[];
	speakingByRegion: RegionSpeakingEntry[];
	conferenceOverview: ConferenceOverview;
	resolutionFunnel: ResolutionFunnelEntry[];
	speakingByRepresentationType: RepresentationTypeSpeakingEntry[];
	longestSpeechToday: LongestSpeechToday | null;
	amendmentActivity: AmendmentActivityEntry[];
	voteOutcomesToday: VoteOutcomeEntry[];
	papersAwaitingVote: number;
	papersPerCommittee: CommitteePaperCountEntry[];
	speakingByListType: ListTypeSpeakingEntry[];
}

// ─── GraphQL types ──────────────────────────────────────────────────────────

const HeartbeatStatsRef = r.objectType('HeartbeatStats', {
	fields: {
		speechesToday: 'Int',
		votesHeldToday: 'Int',
		resolutionsAdoptedToday: 'Int',
		debateSecondsToday: 'Int'
	}
});

const BusiestCommitteeRef = r.objectType('BusiestCommittee', {
	fields: {
		committeeId: 'ID',
		committeeName: 'String',
		committeeAbbreviation: 'String',
		interventionCount: 'Int'
	}
});

const ClosestVoteRef = r.objectType('ClosestVote', {
	fields: {
		committeeId: 'ID',
		committeeName: 'String',
		committeeAbbreviation: 'String',
		voteName: { type: 'String', nullable: true },
		votesPro: 'Int',
		votesCon: 'Int',
		margin: 'Int'
	}
});

const RecentAdoptionRef = r.objectType('RecentAdoption', {
	fields: {
		committeeId: 'ID',
		committeeName: 'String',
		committeeAbbreviation: 'String',
		paperTitle: { type: 'String', nullable: true },
		documentNumber: { type: 'String', nullable: true },
		agendaItemTitle: 'String',
		adoptedAt: 'DateTime'
	}
});

const CommitteeActivityEntryRef = committeeActivityType({
	name: 'MissionControlCommitteeActivityEntry',
	idAs: 'ID'
});

const RegionSpeakingEntryRef = r.objectType('MissionControlRegionSpeakingEntry', {
	fields: { group: 'String', totalSeconds: 'Int', delegationCount: 'Int', speechCount: 'Int' }
});

const ConferenceOverviewRef = r.objectType('ConferenceOverview', {
	fields: {
		totalDelegates: 'Int',
		totalCommittees: 'Int',
		totalSpeechesAllTime: 'Int',
		totalResolutionsAdoptedAllTime: 'Int'
	}
});

const ResolutionFunnelEntryRef = r.objectType('ResolutionFunnelEntry', {
	fields: { status: 'String', count: 'Int' }
});

const RepresentationTypeSpeakingEntryRef = r.objectType('RepresentationTypeSpeakingEntry', {
	fields: { representationType: 'String', totalSeconds: 'Int', delegationCount: 'Int' }
});

const LongestSpeechTodayRef = r.objectType('LongestSpeechToday', {
	fields: {
		committeeId: 'ID',
		committeeName: 'String',
		committeeAbbreviation: 'String',
		durationSeconds: 'Int'
	}
});

const AmendmentActivityEntryRef = r.objectType('AmendmentActivityEntry', {
	fields: { status: 'String', count: 'Int' }
});

const VoteOutcomeEntryRef = r.objectType('VoteOutcomeEntry', {
	fields: { outcome: 'String', count: 'Int' }
});

const CommitteePaperCountEntryRef = r.objectType('CommitteePaperCountEntry', {
	fields: {
		committeeId: 'ID',
		committeeName: 'String',
		committeeAbbreviation: 'String',
		paperCount: 'Int'
	}
});

const ListTypeSpeakingEntryRef = r.objectType('ListTypeSpeakingEntry', {
	fields: { listType: 'String', totalSeconds: 'Int', speechCount: 'Int' }
});

const MissionControlPulseRef = r.objectType('MissionControlPulse', {
	fields: {
		heartbeat: HeartbeatStatsRef,
		busiestCommittee: { type: BusiestCommitteeRef, nullable: true },
		closestVote: { type: ClosestVoteRef, nullable: true },
		recentAdoptions: [RecentAdoptionRef],
		committeeActivityLeaderboard: [CommitteeActivityEntryRef],
		speakingByRegion: [RegionSpeakingEntryRef],
		conferenceOverview: ConferenceOverviewRef,
		resolutionFunnel: [ResolutionFunnelEntryRef],
		speakingByRepresentationType: [RepresentationTypeSpeakingEntryRef],
		longestSpeechToday: { type: LongestSpeechTodayRef, nullable: true },
		amendmentActivity: [AmendmentActivityEntryRef],
		voteOutcomesToday: [VoteOutcomeEntryRef],
		papersAwaitingVote: 'Int',
		papersPerCommittee: [CommitteePaperCountEntryRef],
		speakingByListType: [ListTypeSpeakingEntryRef]
	}
});

// ─── Query ──────────────────────────────────────────────────────────────────

const durationExpr = sql<number>`EXTRACT(EPOCH FROM (${schema.spokenTimePeriod.endTimestamp} - ${schema.spokenTimePeriod.startTimestamp}))`;

const paperCommittee = eq(schema.resolutionPaper.committeeId, schema.committee.id);

// a speech, its list, the list's agenda item and that item's committee
const spokenOnList = eq(schema.spokenTimePeriod.speakersListId, schema.speakersList.id);
const listOfAgendaItem = eq(schema.speakersList.agendaItemId, schema.agendaItem.id);
const agendaItemOfCommittee = eq(schema.agendaItem.committeeId, schema.committee.id);

/** Joins a query on speeches up to their committee, for filtering by conference */
const withSpeechCommittee = <Q extends PgSelect>(query: Q) =>
	query
		.innerJoin(schema.speakersList, spokenOnList)
		.innerJoin(schema.agendaItem, listOfAgendaItem)
		.innerJoin(schema.committee, agendaItemOfCommittee);

/** Joins a query on votes to their committee, for filtering by conference */
const withVoteCommittee = <Q extends PgSelect>(query: Q) =>
	query.innerJoin(schema.committee, eq(schema.votingSession.committeeId, schema.committee.id));

/** Today's speeches, votes and adoptions, counted from `todayStart`. */
async function loadHeartbeat(conferenceId: string, todayStart: Date) {
	const inConference = eq(schema.committee.conferenceId, conferenceId);
	const [[speeches], [votes], [adoptions]] = await Promise.all([
		withSpeechCommittee(
			db
				.select({
					cnt: count(),
					seconds: sql<number>`coalesce(round(sum(${durationExpr})), 0)::int`
				})
				.from(schema.spokenTimePeriod)
				.$dynamic()
		).where(and(inConference, gte(schema.spokenTimePeriod.startTimestamp, todayStart))),
		withVoteCommittee(db.select({ cnt: count() }).from(schema.votingSession).$dynamic()).where(
			and(inConference, gte(schema.votingSession.completedAt, todayStart))
		),
		db
			.select({ cnt: count() })
			.from(schema.resolutionPaper)
			.innerJoin(schema.committee, paperCommittee)
			.where(
				and(
					inConference,
					eq(schema.resolutionPaper.status, 'FINAL'),
					gte(schema.resolutionPaper.updatedAt, todayStart)
				)
			)
	]);
	return {
		speechesToday: speeches?.cnt ?? 0,
		debateSecondsToday: speeches?.seconds ?? 0,
		votesHeldToday: votes?.cnt ?? 0,
		resolutionsAdoptedToday: adoptions?.cnt ?? 0
	};
}

/** Everything the pulse shows, read off the mission control views and the live tables. */
function loadPulseRows(conferenceId: string, todayStart: Date) {
	const inConference = eq(schema.committee.conferenceId, conferenceId);

	return Promise.all([
		loadHeartbeat(conferenceId, todayStart),
		db
			.select()
			.from(schema.committeeRecentActivityStats)
			.where(eq(schema.committeeRecentActivityStats.conferenceId, conferenceId))
			.orderBy(desc(schema.committeeRecentActivityStats.interventionCount))
			.limit(1),
		db
			.select()
			.from(schema.votingSessionResultsStats)
			.where(
				and(
					eq(schema.votingSessionResultsStats.conferenceId, conferenceId),
					gte(schema.votingSessionResultsStats.completedAt, todayStart)
				)
			)
			.orderBy(schema.votingSessionResultsStats.margin)
			.limit(1),
		db
			.select()
			.from(schema.resolutionAdoptionStats)
			.where(eq(schema.resolutionAdoptionStats.conferenceId, conferenceId))
			.orderBy(desc(schema.resolutionAdoptionStats.adoptedAt))
			.limit(5),
		db
			.select()
			.from(schema.committeeActivityStats)
			.where(eq(schema.committeeActivityStats.conferenceId, conferenceId))
			.orderBy(desc(schema.committeeActivityStats.totalSpeakingSeconds))
			.limit(5),
		db
			.select()
			.from(schema.representationSpeakingStats)
			.where(eq(schema.representationSpeakingStats.conferenceId, conferenceId)),
		db
			.select({ cnt: count() })
			.from(schema.representation)
			.where(
				and(
					eq(schema.representation.conferenceId, conferenceId),
					eq(schema.representation.type, 'DELEGATION')
				)
			),
		db.select({ cnt: count() }).from(schema.committee).where(inConference),
		// per status, which also answers the adopted papers and those awaiting a vote
		db
			.select({ status: schema.resolutionPaper.status, cnt: count() })
			.from(schema.resolutionPaper)
			.innerJoin(schema.committee, paperCommittee)
			.where(inConference)
			.groupBy(schema.resolutionPaper.status),
		withSpeechCommittee(
			db
				.select({
					committeeId: schema.committee.id,
					committeeName: schema.committee.name,
					committeeAbbreviation: schema.committee.abbreviation,
					duration: durationExpr
				})
				.from(schema.spokenTimePeriod)
				.$dynamic()
		)
			.where(and(inConference, gte(schema.spokenTimePeriod.startTimestamp, todayStart)))
			.orderBy(desc(durationExpr))
			.limit(1),
		db
			.select({ status: schema.amendment.status, cnt: count() })
			.from(schema.amendment)
			.innerJoin(
				schema.committeeMember,
				eq(schema.amendment.proposerCommitteeMemberId, schema.committeeMember.id)
			)
			.innerJoin(schema.committee, eq(schema.committeeMember.committeeId, schema.committee.id))
			.where(inConference)
			.groupBy(schema.amendment.status),
		withVoteCommittee(
			db
				.select({ outcome: schema.votingSession.outcome, cnt: count() })
				.from(schema.votingSession)
				.$dynamic()
		)
			.where(
				and(
					inConference,
					gte(schema.votingSession.completedAt, todayStart),
					isNotNull(schema.votingSession.outcome)
				)
			)
			.groupBy(schema.votingSession.outcome),
		db
			.select({
				committeeId: schema.committee.id,
				committeeName: schema.committee.name,
				committeeAbbreviation: schema.committee.abbreviation,
				cnt: count()
			})
			.from(schema.resolutionPaper)
			.innerJoin(schema.committee, paperCommittee)
			.where(inConference)
			.groupBy(schema.committee.id, schema.committee.name, schema.committee.abbreviation)
			.orderBy(desc(count()))
			.limit(5),
		// speeches against questions and comments, over the whole conference
		withSpeechCommittee(
			db
				.select({
					listType: schema.speakersList.type,
					totalSeconds: sql<number>`coalesce(round(sum(${durationExpr})), 0)::int`,
					cnt: count()
				})
				.from(schema.spokenTimePeriod)
				.$dynamic()
		)
			.where(inConference)
			.groupBy(schema.speakersList.type)
	]);
}

/** The pulse of the conference right now, "today" starting at `todayStart`. */
async function pulseOf(conferenceId: string, todayStart: Date): Promise<MissionControlPulseResult> {
	const [
		heartbeat,
		busiestRows,
		closestVoteRows,
		recentAdoptionRows,
		committeeActivityRows,
		speakingRows,
		totalDelegatesRows,
		totalCommitteesRows,
		resolutionFunnelRows,
		longestSpeechRows,
		amendmentActivityRows,
		voteOutcomeRows,
		papersPerCommitteeRows,
		listTypeRows
	] = await loadPulseRows(conferenceId, todayStart);

	// Aggregated by regional group and representation type (delegation/NSA/UN), not by
	// delegation — mission control deliberately avoids spotlighting individual delegations.
	const spoken = (r: { totalSeconds: number }) => r.totalSeconds > 0;

	const result: MissionControlPulseResult = {
		heartbeat: heartbeatOf(heartbeat),
		busiestCommittee: busiestOf(busiestRows[0]),
		closestVote: closestVoteOf(closestVoteRows[0]),
		recentAdoptions: recentAdoptionRows.map((r) => ({
			committeeId: r.committeeId,
			committeeName: r.committeeName,
			committeeAbbreviation: r.committeeAbbreviation,
			paperTitle: r.paperTitle,
			documentNumber: r.documentNumber,
			agendaItemTitle: r.agendaItemTitle,
			adoptedAt: r.adoptedAt
		})),
		committeeActivityLeaderboard: committeeActivityRows.map(toCommitteeActivity),
		speakingByRegion: sumSpeakingByRegion(speakingRows).filter(spoken),
		conferenceOverview: {
			totalDelegates: countOf(totalDelegatesRows),
			totalCommittees: countOf(totalCommitteesRows),
			totalSpeechesAllTime: speakingRows.reduce((acc, r) => acc + r.speechCount, 0),
			totalResolutionsAdoptedAllTime: statusCount({
				rows: resolutionFunnelRows,
				status: 'FINAL'
			})
		},
		resolutionFunnel: resolutionFunnelRows.map((r) => ({ status: r.status, count: r.cnt })),
		speakingByRepresentationType: sumSpeakingByType(speakingRows).filter(spoken),
		longestSpeechToday: longestSpeechOf(longestSpeechRows[0]),
		amendmentActivity: amendmentActivityRows.map((r) => ({ status: r.status, count: r.cnt })),
		voteOutcomesToday: voteOutcomes(voteOutcomeRows),
		papersAwaitingVote: statusCount({ rows: resolutionFunnelRows, status: 'VOTING_PHASE' }),
		papersPerCommittee: papersPerCommitteeRows.map((r) => ({
			committeeId: r.committeeId,
			committeeName: r.committeeName,
			committeeAbbreviation: r.committeeAbbreviation,
			paperCount: r.cnt
		})),
		speakingByListType: listTypeRows
			.map((r) => ({ listType: r.listType, totalSeconds: r.totalSeconds, speechCount: r.cnt }))
			.filter(spoken)
	};

	return result;
}

// Every mission control screen polls the pulse once a minute, the display kiosks of a conference
// as well as the browsers. One answer per conference and timezone serves them all for a while, so
// ten screens cost the database what one does. Kept after the read check, which runs every time.
const PULSE_CACHE_MS = 30_000;
const pulseCache = new Map<string, { until: number; pulse: Promise<MissionControlPulseResult> }>();

function cachedPulse(conferenceId: string, timezone: string | null | undefined) {
	const now = Date.now();
	const todayStart = startOfDayIn(timezone);
	// the day start, not the name: names with the same midnight share an entry
	const key = `${conferenceId}:${todayStart.getTime()}`;
	const cached = pulseCache.get(key);
	if (cached && cached.until > now) return cached.pulse;

	for (const [k, entry] of pulseCache) if (entry.until <= now) pulseCache.delete(k);
	const pulse = pulseOf(conferenceId, todayStart);
	pulseCache.set(key, { until: now + PULSE_CACHE_MS, pulse });
	// a failure is not kept, the next poll tries again
	pulse.catch(() => {
		if (pulseCache.get(key)?.pulse === pulse) pulseCache.delete(key);
	});
	return pulse;
}

r.queryField('missionControlPulse', {
	type: MissionControlPulseRef,
	nullable: true,
	args: {
		conferenceId: 'ID',
		/** IANA name of the timezone whose midnight starts "today", the server's when left out */
		timezone: { type: 'String', nullable: true }
	},
	resolve: (tools) =>
		forReadableConference((conferenceId) => cachedPulse(conferenceId, tools.args.timezone))(tools)
});
