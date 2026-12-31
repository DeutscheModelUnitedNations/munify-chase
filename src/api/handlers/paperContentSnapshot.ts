import { db, schema } from '#api/db/db';
import { r, pubsub as rumblePubsub } from '#api/rumble';
import { isTeamInConference, linkedDelegator, SYNCED_CONFERENCE } from '#api/services/authHelper';
import { nanoid, chosenId } from '#lib/helpers/nanoid';
import { RumbleError } from '@m1212e/rumble/error';
import { applyServerMutation, readPaperJson } from '#api/yjs/server';
import { replaceResolution } from '@deutschemodelunitednations/munify-resolution-editor/yjs';
import type { Resolution } from '@deutschemodelunitednations/munify-resolution-editor/schema';
import { assertChairsPaper, paperWithAbility } from './helpers/paperAccess';

// Snapshots are immutable: read-only at the ability level. The create/
// restore mutations gate authorization on `resolutionPaper.update` (chair).
r.abilities.paperContentSnapshot.allow('read').when(({ context: ctx }) => {
	return {
		where: {
			paper: { committee: isTeamInConference(ctx) }
		}
	};
});

// The linked DELEGATOR reads the text a vote adopted (`docs/plans/delegator-link.md`).
r.abilities.paperContentSnapshot.allow('read').when(
	linkedDelegator({
		where: {
			trigger: 'VOTE_CONCLUDED' as const,
			paper: { status: 'FINAL' as const, committee: { conference: SYNCED_CONFERENCE } }
		},
		columns: { id: true, paperId: true, content: true, trigger: true, createdAt: true }
	})
);

const ref = r.implementObject({ table: 'paperContentSnapshot' });
r.implementQuery({ table: 'paperContentSnapshot' });
const pubsub = rumblePubsub({ table: 'paperContentSnapshot' });

r.mutationField('createManualSnapshot', {
	type: ref,
	args: {
		id: { type: 'ID', nullable: true },
		paperId: 'ID'
	},
	resolve: async ({ args, context: ctx }) => {
		const id = chosenId(args.id);
		// the team keeps the history, and nobody else reads it
		await assertChairsPaper({ ctx, paperId: args.paperId });

		const content = await readPaperJson(args.paperId);
		await db.insert(schema.paperContentSnapshot).values({
			id,
			paperId: args.paperId,
			content,
			trigger: 'MANUAL'
		});

		pubsub.created();

		return id;
	}
});

r.mutationField('restorePaperFromSnapshot', {
	type: ref,
	args: {
		snapshotId: 'ID'
	},
	resolve: async ({ args, guarded }) => {
		const snapshot = await guarded.paperContentSnapshot.findFirstOrThrow({
			where: { id: args.snapshotId }
		});

		await paperWithAbility({ guarded, paperId: snapshot.paperId, action: 'update' });

		const currentContent = await readPaperJson(snapshot.paperId);
		await db.insert(schema.paperContentSnapshot).values({
			id: nanoid(),
			paperId: snapshot.paperId,
			content: currentContent,
			trigger: 'MANUAL'
		});

		let parsed: Resolution;
		try {
			parsed = JSON.parse(snapshot.content) as Resolution;
		} catch {
			throw new RumbleError('Snapshot content is invalid JSON, cannot restore');
		}
		await applyServerMutation(snapshot.paperId, (doc) => {
			replaceResolution(doc, parsed);
		});

		pubsub.created();

		return args.snapshotId;
	}
});
