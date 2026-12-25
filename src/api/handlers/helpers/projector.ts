import { db, schema } from '#api/db/db';
import { pubsub } from '#api/rumble';
import { eq } from 'drizzle-orm';

const committeePubsub = pubsub({ table: 'committee' });

/** Takes a decided amendment off the projector of the committee showing it, if one does. */
export async function takeOffProjector(amendmentId: string) {
	const showing = await db
		.update(schema.committee)
		.set({ activeAmendmentId: null })
		.where(eq(schema.committee.activeAmendmentId, amendmentId))
		.returning({ id: schema.committee.id });
	if (showing.length > 0) committeePubsub.updated(showing.map((committee) => committee.id));
}
