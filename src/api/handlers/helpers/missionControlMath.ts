import { isKnownTimezone } from '#lib/helpers/timezone';
/** Pure shaping of the mission control pulse from its query rows. */

interface CommitteeNamed {
	committeeId: string;
	committeeName: string;
	committeeAbbreviation: string;
}

export interface HeartbeatStats {
	speechesToday: number;
	votesHeldToday: number;
	resolutionsAdoptedToday: number;
	debateSecondsToday: number;
}

export interface BusiestCommittee extends CommitteeNamed {
	interventionCount: number;
}

export interface ClosestVote extends CommitteeNamed {
	voteName: string | null;
	votesPro: number;
	votesCon: number;
	margin: number;
}

export interface LongestSpeechToday extends CommitteeNamed {
	durationSeconds: number;
}

function committeeOf(row: CommitteeNamed): CommitteeNamed {
	return {
		committeeId: row.committeeId,
		committeeName: row.committeeName,
		committeeAbbreviation: row.committeeAbbreviation
	};
}

/** Today's heartbeat, all zero before the view has a row for the conference. */
export function heartbeatOf(row: Partial<HeartbeatStats> | undefined): HeartbeatStats {
	return {
		speechesToday: row?.speechesToday ?? 0,
		votesHeldToday: row?.votesHeldToday ?? 0,
		resolutionsAdoptedToday: row?.resolutionsAdoptedToday ?? 0,
		debateSecondsToday: row?.debateSecondsToday ?? 0
	};
}

export function busiestOf(row: BusiestCommittee | undefined): BusiestCommittee | null {
	if (!row) return null;
	return { ...committeeOf(row), interventionCount: row.interventionCount };
}

export function closestVoteOf(row: ClosestVote | undefined): ClosestVote | null {
	if (!row) return null;
	return {
		...committeeOf(row),
		voteName: row.voteName,
		votesPro: row.votesPro,
		votesCon: row.votesCon,
		margin: row.margin
	};
}

export function longestSpeechOf(
	row: (CommitteeNamed & { duration: number }) | undefined
): LongestSpeechToday | null {
	if (!row) return null;
	return { ...committeeOf(row), durationSeconds: Math.round(row.duration) };
}

/** Vote outcomes with their counts; a vote without an outcome is left out. */
export function voteOutcomes(rows: { outcome: string | null; cnt: number }[]) {
	return rows.flatMap((r) => (r.outcome == null ? [] : [{ outcome: r.outcome, count: r.cnt }]));
}

/** How far `timezone`'s wall clock is ahead of UTC at `at`, in milliseconds */
function offsetAt(timezone: string, at: Date): number {
	const parts = Object.fromEntries(
		new Intl.DateTimeFormat('en-US', {
			timeZone: timezone,
			hourCycle: 'h23',
			year: 'numeric',
			month: 'numeric',
			day: 'numeric',
			hour: 'numeric',
			minute: 'numeric',
			second: 'numeric'
		})
			.formatToParts(at)
			.map((part) => [part.type, Number(part.value)])
	);
	const wall = Date.UTC(
		parts.year,
		parts.month - 1,
		parts.day,
		parts.hour,
		parts.minute,
		parts.second
	);
	return wall - Math.floor(at.getTime() / 1000) * 1000;
}

/**
 * The moment today began in `timezone`, which is where the "today" figures start counting. An
 * unknown or missing timezone falls back to the server's own midnight.
 */
export function startOfDayIn(timezone: string | null | undefined, now = new Date()): Date {
	if (!timezone || !isKnownTimezone(timezone)) {
		const start = new Date(now);
		start.setHours(0, 0, 0, 0);
		return start;
	}
	const day = (at: number) => {
		const local = new Date(at + offsetAt(timezone, new Date(at)));
		return Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate());
	};
	const midnightWall = day(now.getTime());
	// Midnight under the offset before and after it, which differ on a day the clocks change. The
	// earliest that is on this day: where the clocks skip midnight, the one before is still the
	// day before, and the day starts at the change
	const before = midnightWall - offsetAt(timezone, new Date(midnightWall));
	const after = midnightWall - offsetAt(timezone, new Date(before));
	const start = [Math.min(before, after), Math.max(before, after)].find(
		(at) => day(at) === midnightWall
	);
	return new Date(start ?? after);
}
