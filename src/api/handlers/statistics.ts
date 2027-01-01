import { r } from '#api/rumble';
import { db, schema } from '#api/db/db';
import { and, count, eq, isNotNull, or, sql, type SQL } from 'drizzle-orm';
import { building } from '$app/env';
import { refreshMaterializedViewsWithLock } from '#api/db/refreshMaterializedViews';
import { logger } from '#lib/logger';
import {
	acceptedAmendments,
	computeAttendance,
	gini,
	personalSpeaking,
	speakingByRegion as sumSpeakingByRegion,
	speakingPercentile,
	speakingToAttendanceRatio,
	stdDev,
	tallyVotes,
	toCommitteeActivity,
	type CommitteeActivity,
	type RegionalSpeaking
} from './helpers/statisticsMath';
import { committeeActivityType, forReadableConference } from './helpers/statisticsTypes';

// Conference-wide stats are heavy aggregations, not time-critical — refreshed
// every 5 minutes rather than on every request.
const STATISTICS_REFRESH_INTERVAL_MS = 5 * 60_000;
const STATISTICS_VIEWS = [
	'representation_speaking_stats',
	'committee_activity_stats',
	'amendment_success_stats',
	'paper_sponsor_stats',
	'contrarian_vote_stats',
	'voting_alignment_stats',
	'attendance_trend_stats',
	'speaking_timeline_stats'
];

if (!building) {
	const refresh = () =>
		refreshMaterializedViewsWithLock('refresh_statistics', STATISTICS_VIEWS).catch((err) =>
			logger.error('Refreshing the statistics materialized views failed', err)
		);
	// once on start too, a restart would otherwise leave the views empty for five minutes
	void refresh();
	setInterval(refresh, STATISTICS_REFRESH_INTERVAL_MS);
}

// ─── Result interfaces ─────────────────────────────────────────────────────

interface PersonalSpeakingStats {
	totalSeconds: number;
	speechCount: number;
	commentCount: number;
	avgSpeechSeconds: number;
	longestSpeechSeconds: number;
	avgWaitSeconds: number;
	speakingPercentile: number;
	speakingToAttendanceRatio: number;
}

interface PersonalAttendanceStats {
	totalSeconds: number;
	committeesCount: number;
}

interface PersonalVotingStats {
	pro: number;
	con: number;
	abstain: number;
	total: number;
}

interface PersonalActivityStats {
	papersSponsored: number;
	amendmentsProposed: number;
	amendmentsAccepted: number;
}

interface PersonalStatsResult {
	speaking: PersonalSpeakingStats;
	attendance: PersonalAttendanceStats;
	voting: PersonalVotingStats;
	activity: PersonalActivityStats;
}

interface DelegationSpeakingStats {
	representationId: string;
	representationName: string | null;
	alpha2Code: string | null;
	regionalGroup: string | null;
	representationType: string | null;
	totalSeconds: number;
	speechCount: number;
	commentCount: number;
}

type RegionalStats = RegionalSpeaking;

interface AmendmentCountStats {
	representationId: string;
	representationName: string | null;
	alpha2Code: string | null;
	total: number;
	accepted: number;
}

interface PaperSponsorStats {
	representationId: string;
	representationName: string | null;
	alpha2Code: string | null;
	sponsorships: number;
}

type CommitteeActivityStats = CommitteeActivity;

interface VotingAlignmentStats {
	representation1Id: string;
	representation1Name: string | null;
	representation1Alpha2Code: string | null;
	representation2Id: string;
	representation2Name: string | null;
	representation2Alpha2Code: string | null;
	agreementRate: number;
	votesCompared: number;
}

interface ContraryStats {
	representationId: string;
	representationName: string | null;
	alpha2Code: string | null;
	contraryVotes: number;
	totalVotes: number;
}

interface AttendanceTrendPoint {
	date: string;
	uniqueUsersPresent: number;
}

interface SpeakingTimelineBucket {
	bucket: string;
	totalSeconds: number;
}

interface SpeakingFairness {
	gini: number;
	stdDevSeconds: number;
}

interface ConferenceStatsResult {
	speakingLeaderboard: DelegationSpeakingStats[];
	commentLeaderboard: DelegationSpeakingStats[];
	nsaLeaderboard: DelegationSpeakingStats[];
	speakingByRegion: RegionalStats[];
	amendmentSuccessRate: AmendmentCountStats[];
	paperSponsorLeaderboard: PaperSponsorStats[];
	committeeActivity: CommitteeActivityStats[];
	speakingFairness: SpeakingFairness;
	mostContrarian: ContraryStats[];
	votingAlignment: VotingAlignmentStats[];
	attendanceTrend: AttendanceTrendPoint[];
	speakingTimeline: SpeakingTimelineBucket[];
}

// ─── Reusable SQL expressions ─────────────────────────────────────────────

// Postgres answers these as numeric, which the driver hands over as text
const durationExpr =
	sql<number>`EXTRACT(EPOCH FROM (${schema.spokenTimePeriod.endTimestamp} - ${schema.spokenTimePeriod.startTimestamp}))`.mapWith(
		Number
	);
const waitExpr =
	sql<number>`GREATEST(0, EXTRACT(EPOCH FROM (${schema.spokenTimePeriod.startTimestamp} - ${schema.spokenTimePeriod.queuedAt})))`.mapWith(
		Number
	);

// ─── Personal stats' reads ────────────────────────────────────────────────

interface SpeakerIds {
	committeeMemberId: string | null;
	conferenceMemberId: string | null;
}

/** The periods someone spoke, as delegate and as conference member. */
function spokenPeriodsOf({ committeeMemberId, conferenceMemberId }: SpeakerIds) {
	const conditions: SQL[] = [];
	if (committeeMemberId) {
		conditions.push(eq(schema.spokenTimePeriod.committeeMemberId, committeeMemberId));
	}
	if (conferenceMemberId) {
		conditions.push(eq(schema.spokenTimePeriod.conferenceMemberId, conferenceMemberId));
	}
	if (conditions.length === 0) return [];
	return db
		.select({ duration: durationExpr, waitSeconds: waitExpr, listType: schema.speakersList.type })
		.from(schema.spokenTimePeriod)
		.innerJoin(
			schema.speakersList,
			eq(schema.spokenTimePeriod.speakersListId, schema.speakersList.id)
		)
		.where(conditions.length === 1 ? conditions[0] : or(...conditions));
}

/** Every speaker's total speaking time in the conference, delegates and conference members. */
async function speakerTotalsIn(conferenceId: string) {
	const [delegateTotals, nsaTotals] = await Promise.all([
		db
			.select({ total: sql<number>`COALESCE(SUM(${durationExpr}), 0)`.mapWith(Number) })
			.from(schema.spokenTimePeriod)
			.innerJoin(
				schema.committeeMember,
				eq(schema.spokenTimePeriod.committeeMemberId, schema.committeeMember.id)
			)
			.innerJoin(schema.committee, eq(schema.committeeMember.committeeId, schema.committee.id))
			.where(
				and(
					eq(schema.committee.conferenceId, conferenceId),
					isNotNull(schema.spokenTimePeriod.committeeMemberId)
				)
			)
			.groupBy(schema.spokenTimePeriod.committeeMemberId),
		db
			.select({ total: sql<number>`COALESCE(SUM(${durationExpr}), 0)`.mapWith(Number) })
			.from(schema.spokenTimePeriod)
			.innerJoin(
				schema.conferenceMember,
				eq(schema.spokenTimePeriod.conferenceMemberId, schema.conferenceMember.id)
			)
			.where(
				and(
					eq(schema.conferenceMember.conferenceId, conferenceId),
					isNotNull(schema.spokenTimePeriod.conferenceMemberId)
				)
			)
			.groupBy(schema.spokenTimePeriod.conferenceMemberId)
	]);
	return [...delegateTotals, ...nsaTotals].map((r) => r.total);
}

async function attendanceOf(conferenceUserId: string) {
	const presenceRows = await db
		.select({
			present: schema.presenceEvent.present,
			timestamp: schema.presenceEvent.timestamp,
			committeeId: schema.presenceEvent.committeeId
		})
		.from(schema.presenceEvent)
		.where(eq(schema.presenceEvent.conferenceUserId, conferenceUserId));
	return computeAttendance(presenceRows);
}

async function votesOf(committeeMemberId: string | null) {
	if (!committeeMemberId) return tallyVotes([]);
	return tallyVotes(
		await db
			.select({ vote: schema.votingVote.vote })
			.from(schema.votingVote)
			.where(eq(schema.votingVote.committeeMemberId, committeeMemberId))
	);
}

async function paperActivityOf(committeeMemberId: string | null): Promise<PersonalActivityStats> {
	if (!committeeMemberId) {
		return { papersSponsored: 0, amendmentsProposed: 0, amendmentsAccepted: 0 };
	}
	const [papersSponsored, amendmentRows] = await Promise.all([
		db
			.select({ cnt: count() })
			.from(schema.paperSponsor)
			.where(eq(schema.paperSponsor.committeeMemberId, committeeMemberId))
			.then((r) => r[0]?.cnt ?? 0),
		db
			.select({ status: schema.amendment.status })
			.from(schema.amendment)
			.where(eq(schema.amendment.proposerCommitteeMemberId, committeeMemberId))
	]);
	return {
		papersSponsored,
		amendmentsProposed: amendmentRows.length,
		amendmentsAccepted: acceptedAmendments(amendmentRows)
	};
}

/** Someone's own statistics in a conference, as the conference user they are there. */
async function personalStatsOf(conferenceUser: SpeakerIds & { id: string; conferenceId: string }) {
	const speaking = personalSpeaking(await spokenPeriodsOf(conferenceUser));
	const allTotals = await speakerTotalsIn(conferenceUser.conferenceId);
	const attendance = await attendanceOf(conferenceUser.id);
	return {
		speaking: {
			...speaking,
			speakingPercentile: speakingPercentile({ allTotals, seconds: speaking.totalSeconds }),
			speakingToAttendanceRatio: speakingToAttendanceRatio({
				speakingSeconds: speaking.totalSeconds,
				attendanceSeconds: attendance.totalSeconds
			})
		},
		attendance: {
			totalSeconds: attendance.totalSeconds || 0,
			committeesCount: attendance.committeeIds.size || 0
		},
		voting: await votesOf(conferenceUser.committeeMemberId),
		activity: await paperActivityOf(conferenceUser.committeeMemberId)
	};
}

/** The conference-wide figures, read off the statistics views. */
async function conferenceStatsOf(conferenceId: string): Promise<ConferenceStatsResult> {
	const [
		speakingRows,
		committeeActivityRows,
		amendmentRows,
		paperSponsorRows,
		contrarianRows,
		votingAlignmentRows,
		attendanceTrendRows,
		speakingTimelineRows
	] = await Promise.all([
		db
			.select()
			.from(schema.representationSpeakingStats)
			.where(eq(schema.representationSpeakingStats.conferenceId, conferenceId)),
		db
			.select()
			.from(schema.committeeActivityStats)
			.where(eq(schema.committeeActivityStats.conferenceId, conferenceId)),
		db
			.select()
			.from(schema.amendmentSuccessStats)
			.where(eq(schema.amendmentSuccessStats.conferenceId, conferenceId)),
		db
			.select()
			.from(schema.paperSponsorStats)
			.where(eq(schema.paperSponsorStats.conferenceId, conferenceId)),
		db
			.select()
			.from(schema.contrarianVoteStats)
			.where(eq(schema.contrarianVoteStats.conferenceId, conferenceId)),
		db
			.select()
			.from(schema.votingAlignmentStats)
			.where(eq(schema.votingAlignmentStats.conferenceId, conferenceId)),
		db
			.select()
			.from(schema.attendanceTrendStats)
			.where(eq(schema.attendanceTrendStats.conferenceId, conferenceId)),
		db
			.select()
			.from(schema.speakingTimelineStats)
			.where(eq(schema.speakingTimelineStats.conferenceId, conferenceId))
	]);

	// ── Speaking leaderboards + by-region + fairness ──────────────────
	const allSpeaking: DelegationSpeakingStats[] = speakingRows.map((r) => ({
		representationId: r.representationId,
		representationName: r.representationName,
		alpha2Code: r.alpha2Code,
		regionalGroup: r.regionalGroup,
		representationType: r.representationType,
		totalSeconds: r.totalSeconds,
		speechCount: r.speechCount,
		commentCount: r.commentCount
	}));

	const speakingLeaderboard = allSpeaking
		.filter((r) => r.representationType !== 'NSA')
		.toSorted((a, b) => b.totalSeconds - a.totalSeconds);
	const commentLeaderboard = allSpeaking
		.filter((r) => r.representationType !== 'NSA')
		.toSorted((a, b) => b.commentCount - a.commentCount);
	const nsaLeaderboard = allSpeaking
		.filter((r) => r.representationType === 'NSA')
		.toSorted((a, b) => b.totalSeconds - a.totalSeconds);

	const speakingByRegion = sumSpeakingByRegion(allSpeaking);

	const speakingFairness: SpeakingFairness = {
		gini: Math.round(gini(allSpeaking.map((r) => r.totalSeconds)) * 1000) / 1000,
		stdDevSeconds: Math.round(stdDev(allSpeaking.map((r) => r.totalSeconds)))
	};

	// ── Amendment success + paper sponsors ─────────────────────────────
	const amendmentSuccessRate: AmendmentCountStats[] = amendmentRows
		.map((r) => ({
			representationId: r.representationId,
			representationName: r.representationName,
			alpha2Code: r.alpha2Code,
			total: r.total,
			accepted: r.accepted
		}))
		.toSorted((a, b) => b.total - a.total);

	const paperSponsorLeaderboard: PaperSponsorStats[] = paperSponsorRows
		.map((r) => ({
			representationId: r.representationId,
			representationName: r.representationName,
			alpha2Code: r.alpha2Code,
			sponsorships: r.sponsorships
		}))
		.toSorted((a, b) => b.sponsorships - a.sponsorships);

	// ── Committee activity ──────────────────────────────────────────────
	const committeeActivity: CommitteeActivityStats[] =
		committeeActivityRows.map(toCommitteeActivity);

	// ── Most contrarian votes ───────────────────────────────────────────
	const mostContrarian: ContraryStats[] = contrarianRows
		.map((r) => ({
			representationId: r.representationId,
			representationName: r.representationName,
			alpha2Code: r.alpha2Code,
			contraryVotes: r.contraryVotes,
			totalVotes: r.totalVotes
		}))
		.toSorted((a, b) => b.contraryVotes - a.contraryVotes)
		.slice(0, 20);

	// ── Voting alignment ────────────────────────────────────────────────
	const votingAlignment: VotingAlignmentStats[] = votingAlignmentRows
		.map((r) => ({
			representation1Id: r.representation1Id,
			representation1Name: r.representation1Name,
			representation1Alpha2Code: r.representation1Alpha2Code,
			representation2Id: r.representation2Id,
			representation2Name: r.representation2Name,
			representation2Alpha2Code: r.representation2Alpha2Code,
			agreementRate: Math.round(r.agreementRate * 1000) / 1000,
			votesCompared: r.votesCompared
		}))
		.toSorted((a, b) => b.agreementRate - a.agreementRate)
		.slice(0, 20);

	// ── Attendance trend + speaking timeline ────────────────────────────
	const attendanceTrend: AttendanceTrendPoint[] = attendanceTrendRows
		.toSorted((a, b) => a.date.getTime() - b.date.getTime())
		.map((r) => ({
			date: r.date.toISOString().split('T')[0],
			uniqueUsersPresent: r.uniqueUsersPresent
		}));

	const speakingTimeline: SpeakingTimelineBucket[] = speakingTimelineRows
		.toSorted((a, b) => a.bucket.getTime() - b.bucket.getTime())
		.map((r) => ({
			bucket: `${r.bucket.toISOString().slice(0, 19)}Z`,
			totalSeconds: r.totalSeconds
		}));

	return {
		speakingLeaderboard,
		commentLeaderboard,
		nsaLeaderboard,
		speakingByRegion,
		amendmentSuccessRate,
		paperSponsorLeaderboard,
		committeeActivity,
		speakingFairness,
		mostContrarian,
		votingAlignment,
		attendanceTrend,
		speakingTimeline
	};
}

// ─── Object types ──────────────────────────────────────────────────

const PersonalSpeakingStatsRef = r.objectType('PersonalSpeakingStats', {
	fields: {
		totalSeconds: 'Int',
		speechCount: 'Int',
		commentCount: 'Int',
		avgSpeechSeconds: 'Float',
		longestSpeechSeconds: 'Int',
		avgWaitSeconds: 'Float',
		speakingPercentile: 'Float',
		speakingToAttendanceRatio: 'Float'
	}
});

const PersonalAttendanceStatsRef = r.objectType('PersonalAttendanceStats', {
	fields: { totalSeconds: 'Int', committeesCount: 'Int' }
});

const PersonalVotingStatsRef = r.objectType('PersonalVotingStats', {
	fields: { pro: 'Int', con: 'Int', abstain: 'Int', total: 'Int' }
});

const PersonalActivityStatsRef = r.objectType('PersonalActivityStats', {
	fields: { papersSponsored: 'Int', amendmentsProposed: 'Int', amendmentsAccepted: 'Int' }
});

const PersonalStatsRef = r.objectType('PersonalStats', {
	fields: {
		speaking: PersonalSpeakingStatsRef,
		attendance: PersonalAttendanceStatsRef,
		voting: PersonalVotingStatsRef,
		activity: PersonalActivityStatsRef
	}
});

const DelegationSpeakingStatsRef = r.objectType('DelegationSpeakingStats', {
	fields: {
		representationId: 'String',
		representationName: { type: 'String', nullable: true },
		alpha2Code: { type: 'String', nullable: true },
		regionalGroup: { type: 'String', nullable: true },
		representationType: { type: 'String', nullable: true },
		totalSeconds: 'Int',
		speechCount: 'Int',
		commentCount: 'Int'
	}
});

const RegionalStatsRef = r.objectType('RegionalStats', {
	fields: { group: 'String', totalSeconds: 'Int', delegationCount: 'Int', speechCount: 'Int' }
});

const AmendmentCountStatsRef = r.objectType('AmendmentCountStats', {
	fields: {
		representationId: 'String',
		representationName: { type: 'String', nullable: true },
		alpha2Code: { type: 'String', nullable: true },
		total: 'Int',
		accepted: 'Int'
	}
});

const PaperSponsorStatsRef = r.objectType('PaperSponsorStats', {
	fields: {
		representationId: 'String',
		representationName: { type: 'String', nullable: true },
		alpha2Code: { type: 'String', nullable: true },
		sponsorships: 'Int'
	}
});

const CommitteeActivityStatsRef = committeeActivityType({
	name: 'CommitteeActivityStats',
	idAs: 'String'
});

const VotingAlignmentStatsRef = r.objectType('VotingAlignmentStats', {
	fields: {
		representation1Id: 'String',
		representation1Name: { type: 'String', nullable: true },
		representation1Alpha2Code: { type: 'String', nullable: true },
		representation2Id: 'String',
		representation2Name: { type: 'String', nullable: true },
		representation2Alpha2Code: { type: 'String', nullable: true },
		agreementRate: 'Float',
		votesCompared: 'Int'
	}
});

const ContraryStatsRef = r.objectType('ContraryStats', {
	fields: {
		representationId: 'String',
		representationName: { type: 'String', nullable: true },
		alpha2Code: { type: 'String', nullable: true },
		contraryVotes: 'Int',
		totalVotes: 'Int'
	}
});

const AttendanceTrendPointRef = r.objectType('AttendanceTrendPoint', {
	fields: { date: 'String', uniqueUsersPresent: 'Int' }
});

const SpeakingTimelineBucketRef = r.objectType('SpeakingTimelineBucket', {
	fields: { bucket: 'String', totalSeconds: 'Int' }
});

const SpeakingFairnessRef = r.objectType('SpeakingFairness', {
	fields: { gini: 'Float', stdDevSeconds: 'Float' }
});

const ConferenceStatsRef = r.objectType('ConferenceStats', {
	fields: {
		speakingLeaderboard: [DelegationSpeakingStatsRef],
		commentLeaderboard: [DelegationSpeakingStatsRef],
		nsaLeaderboard: [DelegationSpeakingStatsRef],
		speakingByRegion: [RegionalStatsRef],
		amendmentSuccessRate: [AmendmentCountStatsRef],
		paperSponsorLeaderboard: [PaperSponsorStatsRef],
		committeeActivity: [CommitteeActivityStatsRef],
		speakingFairness: SpeakingFairnessRef,
		mostContrarian: [ContraryStatsRef],
		votingAlignment: [VotingAlignmentStatsRef],
		attendanceTrend: [AttendanceTrendPointRef],
		speakingTimeline: [SpeakingTimelineBucketRef]
	}
});

// ─── Queries ──────────────────────────────────────────────────────────────

// ── Personal stats — any conference participant sees their own data ──────
r.queryField('myStats', {
	type: PersonalStatsRef,
	nullable: true,
	args: {
		conferenceId: 'ID'
	},
	resolve: async ({ args, context: ctx }) => {
		const user = ctx.mustBeLoggedIn();

		const conferenceUser = await db.query.conferenceUser.findFirst({
			where: {
				user: { id: user.sub },
				conferenceId: args.conferenceId
			}
		});
		if (!conferenceUser) return null;

		return personalStatsOf(conferenceUser);
	}
});

// ── Conference-wide stats — any participant. Reads straight off the
// statistics materialized views, which the refresh-statistics job keeps
// current; no per-request aggregation, no app-level cache.
r.queryField('conferenceStats', {
	type: ConferenceStatsRef,
	nullable: true,
	args: {
		conferenceId: 'ID'
	},
	resolve: forReadableConference(conferenceStatsOf)
});
