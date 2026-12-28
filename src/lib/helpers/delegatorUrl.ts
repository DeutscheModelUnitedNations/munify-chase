/** A page of the linked DELEGATOR for a conference. */
export function delegatorUrl({
	remoteUrl,
	conferenceId,
	path = ''
}: {
	remoteUrl: string;
	conferenceId: string;
	path?: string;
}) {
	return `${remoteUrl.replace(/\/+$/, '')}/dashboard/${conferenceId}${path}`;
}
