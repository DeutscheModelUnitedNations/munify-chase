import { r } from '#api/rumble';
import { linkConfig } from '#api/services/link/linkAuth';
import { isGlobalAdmin } from '#api/services/authHelper';
import {
	assertCanRequestLinkSync,
	assertCanRequestRemoteLinkSync,
	requestLinkSync,
	requestRemoteLinkSync
} from '#api/services/link/linkSync';
import { and } from 'drizzle-orm';

/**
 * The state of the link to a MUNify DELEGATOR instance (`docs/plans/delegator-link.md`), read-only:
 * the link itself is configuration (`#api/services/link/linkAuth`). Everyone reads where it points
 * while it is configured, for the "managed by DELEGATOR" links back; there is nothing secret on
 * the row. The row of a link that ended stays for its keys (`linkState.ts`), and reads as none.
 */
r.abilities.instanceLink.allow('read').when(({ context: ctx }) => {
	if (!linkConfig()) return undefined;
	// how the link fails (`lastError`) is for global admins, on the launcher's link card
	return isGlobalAdmin(ctx)
		? 'allow'
		: { columns: { id: true, remoteUrl: true, lastReconcileAt: true } };
});

r.implementObject({ table: 'instanceLink' });

r.implementQuery({ table: 'instanceLink' });
r.implementCount({ table: 'instanceLink' });

// "Sync now" (`linkSync.ts`). DELEGATOR offers the same `requestLinkSync`, which the second asks.
r.mutationField('requestLinkSync', {
	description:
		'Makes the link worker ask the linked DELEGATOR for everything again now, as on a reconnect (global admins and the linked DELEGATOR). False while no DELEGATOR is linked.',
	type: 'Boolean',
	resolve: ({ context: ctx }) => {
		assertCanRequestLinkSync(ctx);
		return requestLinkSync();
	}
});

r.mutationField('requestRemoteLinkSync', {
	description:
		"Asks the linked DELEGATOR to read everything of this instance again now, through DELEGATOR's own requestLinkSync (global admins). False while no DELEGATOR is linked; CONFLICT when DELEGATOR cannot be reached.",
	type: 'Boolean',
	resolve: ({ context: ctx }) => {
		assertCanRequestRemoteLinkSync(ctx);
		return requestRemoteLinkSync();
	}
});
