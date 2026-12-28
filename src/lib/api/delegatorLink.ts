import { client } from '#lib/api/rumbleClient/client';

/** Where the linked MUNify DELEGATOR is, while one is linked; everybody may read that much. */
export async function fetchActiveDelegatorLink() {
	const links = await client.liveQuery.instanceLinks({
		id: true,
		remoteUrl: true
	});
	return links.at(0);
}

/** The linked DELEGATOR, and whether the conference is synced from it, both kept live. */
export async function fetchConferenceLink(conferenceId: string) {
	const [link, conference] = await Promise.all([
		fetchActiveDelegatorLink(),
		client.liveQuery.conference({ __args: { id: conferenceId }, managedByDelegator: true })
	]);
	return { link, conference };
}

/**
 * "Sync now", both ways (`docs/plans/delegator-link.md`): this instance's link worker asks DELEGATOR
 * for everything again, and DELEGATOR's reads this instance again (asked by this server with its
 * link token, which never reaches the browser). The two are independent: DELEGATOR failing to
 * answer leaves this side's sync running, and is reported on its own.
 */
export async function syncLinkBothWays({
	requestLocal,
	requestRemote
}: {
	requestLocal: () => PromiseLike<boolean>;
	requestRemote: () => PromiseLike<boolean>;
}) {
	const [local, remote] = await Promise.allSettled([requestLocal(), requestRemote()]);
	return { local, remote };
}
