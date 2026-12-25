import { m } from '#lib/paraglide/messages';

const AMENDMENT_TYPES: Record<string, { label: () => string; badge: string }> = {
	DELETE: { label: m.deleteClausePresentation, badge: 'badge-error' },
	ALTER_TEXT: { label: m.alterClausePresentation, badge: 'badge-warning' },
	ADD: { label: m.addClausePresentation, badge: 'bg-green-700 text-white border-0' },
	ALTER_POSITION: { label: m.moveClausePresentation, badge: 'badge-info' }
};

/** How the presentation names and colours an amendment type. */
export function presentationAmendmentType(type: string): { label: string; badge: string } {
	const known = AMENDMENT_TYPES[type];
	return known
		? { label: known.label(), badge: known.badge }
		: { label: type, badge: 'badge-ghost' };
}

/** Where a new clause goes: after the one at index `after`, -1 being the beginning. */
export function insertionLabel(after: number | null | undefined): string {
	if (after === -1) return m.insertAtBeginning();
	return m.insertAfterPresentation({ index: (after ?? 0) + 1 });
}

/** Where a clause from index `from` ends up when it is moved behind the one at `after`. */
export function moveLabel({
	from,
	after
}: {
	from: number | null | undefined;
	after: number | null | undefined;
}): string {
	// Moving down, the clauses it passes move up by one
	const index = (after ?? 0) < (from ?? 0) ? (after ?? 0) + 1 : (after ?? 0);
	return m.moveToPositionPresentation({ position: index + 1 });
}

/**
 * The index of the operative clause an amendment targets: by clause id while
 * that clause exists, else by the index it was proposed for; -1 for none.
 */
export function amendmentClauseIndex({
	amendment,
	operative
}: {
	amendment: { targetClauseId?: string | null; targetOperativeIndex?: number | null } | null;
	operative: readonly { id: string }[] | undefined;
}): number {
	if (!amendment || !operative) return -1;
	const byId = amendment.targetClauseId
		? operative.findIndex((c) => c.id === amendment.targetClauseId)
		: -1;
	return byId === -1 ? (amendment.targetOperativeIndex ?? -1) : byId;
}
