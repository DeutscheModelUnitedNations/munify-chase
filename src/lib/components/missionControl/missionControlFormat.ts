import { m } from '#lib/paraglide/messages';
import type { MissionControlChartKind } from './chartConfig';

export function fmtDuration(totalSeconds: number): string {
	const h = Math.floor(totalSeconds / 3600);
	const min = Math.floor((totalSeconds % 3600) / 60);
	return h > 0 ? `${h}h ${String(min).padStart(2, '0')}m` : `${min}m`;
}

/** Share of `part` in `total` in percent, 0 for an empty total. */
export function percentOf(part: number, total: number): number {
	return total > 0 ? (part / total) * 100 : 0;
}

const PAPER_STATUS_LABELS: Record<string, () => string> = {
	WORKING_PAPER: m.workingPaper,
	SUBMITTED: m.submitted,
	DRAFT_RESOLUTION: m.draftResolution,
	AMENDMENT_PHASE: m.amendmentPhase,
	VOTING_PHASE: m.votingPhase,
	FINAL: m.final
};

const REPRESENTATION_TYPE_LABELS: Record<string, () => string> = {
	DELEGATION: m.delegation,
	NSA: m.nonStateActor,
	UN: m.unActor
};

const AMENDMENT_STATUS_LABELS: Record<string, () => string> = {
	PENDING: m.pending,
	SUBMITTED: m.submitted,
	CONSENSUS_ADOPTED: m.consensusAdopted,
	ACCEPTED: m.accepted,
	REJECTED: m.rejected,
	WITHDRAWN: m.withdrawn
};

function labelFrom(labels: Record<string, () => string>, value: string): string {
	return Object.hasOwn(labels, value) ? labels[value]() : value;
}

export const paperStatusLabel = (status: string) => labelFrom(PAPER_STATUS_LABELS, status);
export const representationTypeLabel = (type: string) =>
	labelFrom(REPRESENTATION_TYPE_LABELS, type);
export const amendmentStatusLabel = (status: string) => labelFrom(AMENDMENT_STATUS_LABELS, status);

// Each chart-shaped tile keeps one diagram type suited to its data (an
// ordered funnel reads better as a bar than a pie, for instance).
const CHART_TYPES: Record<string, MissionControlChartKind> = {
	resolutionFunnel: 'bar',
	speakingByRegion: 'doughnut',
	speakingByRepresentationType: 'pie',
	amendmentActivity: 'polarArea'
};

export function chartTypeFor(kind: string): MissionControlChartKind {
	return CHART_TYPES[kind] ?? 'doughnut';
}
