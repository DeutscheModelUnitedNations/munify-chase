import { r, type Guarded } from '#api/rumble';
import type { Context } from '#api/context';

/**
 * The committee activity type the statistics and mission control both answer, each under its own
 * name and with its own type of `committeeId`.
 */
export function committeeActivityType<const Name extends string, Id extends 'ID' | 'String'>({
	name,
	idAs
}: {
	name: Name;
	idAs: Id;
}) {
	return r.objectType(name, {
		fields: {
			committeeId: idAs as 'ID' | 'String',
			committeeName: 'String',
			committeeAbbreviation: 'String',
			totalSpeakingSeconds: 'Int',
			speechCount: 'Int',
			voteCount: 'Int'
		}
	});
}

/** A resolver for a conference's figures, answering null unless the signed-in caller may read it. */
export function forReadableConference<T>(figuresOf: (conferenceId: string) => Promise<T>) {
	return async ({
		args: { conferenceId },
		context,
		guarded
	}: {
		args: { conferenceId: string };
		context: Context;
		guarded: Guarded;
	}) => {
		context.mustBeLoggedIn();
		const conference = await guarded.conference.findFirst({ where: { id: conferenceId } });
		return conference ? figuresOf(conferenceId) : null;
	};
}
