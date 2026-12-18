import { m } from '#lib/paraglide/messages';

type Outcome = 'OK' | 'REFUSED' | 'ERROR';

/** How an AI assistant's call ended, as a badge of the log (`AiAccessTab.svelte`). */
export function outcomeBadge(outcome: Outcome) {
	switch (outcome) {
		case 'OK':
			return { className: 'badge-success', label: m.aiAccessOutcomeOk };
		case 'REFUSED':
			return { className: 'badge-warning', label: m.aiAccessOutcomeRefused };
		case 'ERROR':
			return { className: 'badge-error', label: m.aiAccessOutcomeError };
	}
}
