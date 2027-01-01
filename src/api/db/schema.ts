import { nanoid } from '../../lib/helpers/nanoid';
import type { TileSelection } from '../../lib/components/missionControl/tileKinds';
import { sql } from 'drizzle-orm';
import {
	snakeCase,
	text,
	timestamp,
	date,
	unique,
	uniqueIndex,
	check,
	pgEnum,
	boolean,
	smallint,
	integer,
	jsonb,
	bytea,
	doublePrecision,
	type AnyPgColumn
} from 'drizzle-orm/pg-core';

const defaultTimestamps = {
	createdAt: timestamp().defaultNow().notNull(),
	updatedAt: timestamp({ mode: 'date' })
		.defaultNow()
		.$onUpdate(() => new Date())
};
const defaultIdAndTimestamps = {
	id: text()
		.$defaultFn(() => nanoid())
		.primaryKey()
		.notNull(),
	...defaultTimestamps
};

/**
 * Rows a linked MUNify DELEGATOR owns (`docs/plans/delegator-link.md`): the sync writes them and
 * CHASE shows them read-only. Rows without it are CHASE's own, which the sync never touches.
 */
const managedByDelegator = () => boolean().notNull().default(false);

export const user = snakeCase.table('user', {
	id: text().primaryKey().unique().notNull(),
	...defaultTimestamps,

	// OIDC fields
	email: text().notNull().unique(),
	familyName: text().notNull(),
	givenName: text().notNull(),
	locale: text(),
	preferredUsername: text().notNull()
});

export const conference = snakeCase.table('conference', {
	...defaultIdAndTimestamps,
	title: text().notNull(),
	pressWebsite: text(),
	location: text(),
	startDate: date({ mode: 'date' }),
	endDate: date({ mode: 'date' }),
	hasModeratedCaucus: boolean().notNull().default(false),
	logoSvg: text(),
	managedByDelegator: managedByDelegator()
});

export const committeeStatus = pgEnum('committee_status', [
	'FORMAL',
	'INFORMAL',
	'MODERATED_INFORMAL',
	'PAUSE',
	'SUSPENSION'
]);

export const committee = snakeCase.table(
	'committee',
	{
		...defaultIdAndTimestamps,
		name: text().notNull(),
		abbreviation: text().notNull(),
		managedByDelegator: managedByDelegator(),
		conferenceId: text()
			.notNull()
			.references(() => conference.id, { onDelete: 'cascade' }),
		whiteboardContent: text().default('<p></p>'),
		showWhiteboard: boolean().notNull().default(true),
		status: committeeStatus().notNull().default('SUSPENSION'),
		statusHeadline: text().notNull().default(''),
		statusUntil: timestamp({ mode: 'date' }).defaultNow().notNull(),
		stateOfDebate: text(),
		allowDelegationsToAddThemselvesToSpeakersList: boolean().notNull().default(false),
		allowRequests: boolean().notNull().default(false),
		activeAgendaItemId: text().references(() => agendaItem.id),
		activeRollCallSessionId: text().references((): AnyPgColumn => rollCallSession.id, {
			onDelete: 'set null'
		}),
		activeVotingSessionId: text().references((): AnyPgColumn => votingSession.id, {
			onDelete: 'set null'
		}),
		activeDraftResolutionId: text().references((): AnyPgColumn => resolutionPaper.id, {
			onDelete: 'set null'
		}),
		activeAmendmentId: text().references((): AnyPgColumn => amendment.id, {
			onDelete: 'set null'
		}),
		supportReevaluationOpen: boolean().notNull().default(false),
		amendmentSubmissionOpen: boolean().notNull().default(true),
		amendmentSponsoringOpen: boolean().notNull().default(true),
		currentOperativeIndex: smallint().notNull().default(0),
		//TODO should these defaults be set at DB level?
		customSimpleMajority: smallint(), // 50% by default
		customTwoThirdsMajority: smallint(), // 66% by default
		paperSupportThreshold: smallint().notNull().default(10), // percentage, 10% by default
		presentationLayout: text().notNull().default('default'),
		presentationRootFontSize: smallint().notNull().default(16),
		presentationResolutionFontSize: smallint().notNull().default(16),
		displayRegionalGroups: boolean().notNull().default(false),
		presentationShowRequests: boolean().notNull().default(true),
		lastResolutionAdoptionDate: timestamp({ mode: 'date' })
	},
	(t) => [unique().on(t.conferenceId, t.name), unique().on(t.conferenceId, t.abbreviation)]
);

// Matches src/lib/paraglide/runtime.js's locales list.
export const displayDeviceLocale = pgEnum('display_device_locale', ['en', 'de', 'pt']);
// What a display shows while no single committee is assigned to it
export const displayDeviceView = pgEnum('display_device_view', [
	'COMMITTEE_GRID',
	'MISSION_CONTROL'
]);

export const displayDevice = snakeCase.table('display_device', {
	// Pi-generated nanoid (the device owns its id); not server-defaulted.
	id: text().primaryKey().notNull(),
	...defaultTimestamps,
	name: text(),
	revoked: boolean().notNull().default(false),
	conferenceId: text().references(() => conference.id, { onDelete: 'set null' }),
	committeeId: text().references((): AnyPgColumn => committee.id, { onDelete: 'set null' }),
	lastSeenAt: timestamp({ mode: 'date' }),
	// Null means "use the app default" (Accept-Language / base locale).
	locale: displayDeviceLocale(),
	// IANA timezone name (e.g. "Europe/Berlin"); null means browser/OS default.
	timezone: text(),
	// An assigned committee wins over this, its presentation is shown then.
	view: displayDeviceView().notNull().default('COMMITTEE_GRID'),
	// The mission control tiles this display shows; null means the mission control defaults.
	missionControlTiles: jsonb().$type<TileSelection>(),
	// Whoever most recently completed the device flow for this device (see
	// registerDisplayDevice) — lets that person, not just global admins,
	// claim it for one of their own ADMIN/TEAM conferences while it's still
	// unassigned. Set null (not cascaded) if that user is ever deleted, so
	// the device itself doesn't disappear along with them.
	provisionedByUserId: text().references(() => user.id, { onDelete: 'set null' }),
	// SHA-256 of the secret the Pi keeps next to its tokens (chase-kiosk-helper.py), which proves a
	// request comes from this display and not from someone who saw its id on screen. Not a
	// credential itself, the secret is 256 random bits, but never sent to clients either (the
	// read rules leave it out). Null: the next display to register with this id pairs, a new
	// one or one after "Reset pairing".
	secretHash: text(),
	// The hashes "Reset pairing" took off this row: an SD card replaced that way never pairs again,
	// even while the row waits for its replacement. Never sent to clients either.
	retiredSecretHashes: jsonb().$type<string[]>().notNull().default([])
});

export const conferenceUserType = pgEnum('conference_user_type', [
	'ADMIN',
	'TEAM',
	'SPECTATOR',
	'DELEGATE',
	'NON_STATE_ACTOR'
]);

export const representationType = pgEnum('representation_type', ['DELEGATION', 'NSA', 'UN']);
export const regionalGroup = pgEnum('regional_group', [
	'AFRICA',
	'ASIA_PACIFIC',
	'EASTERN_EUROPE',
	'LATIN_AMERICA_CARIBBEAN',
	'WESTERN_EUROPE_OTHERS'
]);

export const representation = snakeCase.table(
	'representation',
	{
		...defaultIdAndTimestamps,
		name: text(),
		alpha2Code: text(),
		alpha3Code: text(),
		type: representationType().notNull(),
		icon: text(),
		regionalGroup: regionalGroup(),
		managedByDelegator: managedByDelegator(),
		conferenceId: text()
			.notNull()
			.references(() => conference.id, { onDelete: 'cascade' })
	},
	(t) => [
		unique().on(t.conferenceId, t.name),
		unique().on(t.conferenceId, t.alpha2Code, t.alpha3Code)
	]
);

export const conferenceMember = snakeCase.table('conference_member', {
	...defaultIdAndTimestamps,
	managedByDelegator: managedByDelegator(),
	conferenceId: text()
		.notNull()
		.references(() => conference.id, { onDelete: 'cascade' }),
	representationId: text()
		.notNull()
		.references(() => representation.id)
});

export const committeeMember = snakeCase.table('committee_member', {
	...defaultIdAndTimestamps,
	managedByDelegator: managedByDelegator(),
	present: boolean().notNull().default(false),
	committeeId: text()
		.notNull()
		.references(() => committee.id, { onDelete: 'cascade' }),
	representationId: text()
		.notNull()
		.references(() => representation.id)
});

export const conferenceUser = snakeCase.table(
	'conference_user',
	{
		...defaultIdAndTimestamps,
		conferenceUserType: conferenceUserType().notNull(),
		userEmail: text().notNull(), // using email instead of uuid to allow creating OIDC users by email adress without having to wait for the user to create an account
		// optional display name; the user table is created lazily on first OIDC
		// login, so we keep names on the conferenceUser instead. UI falls back to
		// userEmail when null.
		name: text(),
		managedByDelegator: managedByDelegator(),
		conferenceId: text()
			.notNull()
			.references(() => conference.id, { onDelete: 'cascade' }),
		conferenceMemberId: text().references(() => conferenceMember.id, { onDelete: 'cascade' }),
		committeeMemberId: text().references(() => committeeMember.id, { onDelete: 'cascade' }),
		/**
		 * The number of an NSA's current printed card: DELEGATOR's while linked, raised here by a
		 * reprint otherwise. The scanner refuses a card with another number.
		 */
		cardNumber: integer().notNull().default(1)
	},
	(t) => [unique().on(t.conferenceId, t.userEmail)]
);

export const agendaItem = snakeCase.table('agenda_item', {
	...defaultIdAndTimestamps,
	committeeId: text()
		.references((): AnyPgColumn => committee.id, { onDelete: 'cascade' })
		.notNull(),
	title: text().notNull(),
	managedByDelegator: managedByDelegator()
});

export const speakersListCategory = pgEnum('speakers_list_category', [
	'SPEAKERS_LIST',
	'COMMENT_LIST'
]);

export const speakersListPhase = pgEnum('speakers_list_phase', [
	'SPEECH',
	'SPEECH_DONE',
	'QUESTION',
	'ANSWER',
	'ANSWER_DONE'
]);

export const speakersList = snakeCase.table(
	'speakers_list',
	{
		...defaultIdAndTimestamps,
		agendaItemId: text()
			.references(() => agendaItem.id, { onDelete: 'cascade' })
			.notNull(),
		type: speakersListCategory().notNull(),
		speakingTime: smallint().notNull(),
		timeLeft: smallint().notNull().default(0),
		startTimestamp: timestamp(),
		isClosed: boolean().default(false).notNull(),
		phase: speakersListPhase().default('SPEECH').notNull()
	},
	(t) => [unique().on(t.agendaItemId, t.type)]
);

/** Who spoke on which list: a committee member or a conference member (non-state actor) */
const speakerOnListColumns = () => ({
	committeeMemberId: text().references(() => committeeMember.id, { onDelete: 'cascade' }),
	conferenceMemberId: text().references(() => conferenceMember.id, {
		onDelete: 'cascade'
	}),
	speakersListId: text()
		.references(() => speakersList.id, { onDelete: 'cascade' })
		.notNull()
});

export const speakerOnList = snakeCase.table(
	'speaker_on_list',
	{
		...defaultIdAndTimestamps,
		...speakerOnListColumns(),
		position: smallint().notNull(),
		overwriteName: text()
	},
	(t) => [
		unique().on(t.speakersListId, t.position),
		unique().on(t.speakersListId, t.committeeMemberId),
		unique().on(t.speakersListId, t.conferenceMemberId)
	]
);

export const spokenTimePeriod = snakeCase.table('spoken_time_period', {
	...defaultIdAndTimestamps,
	...speakerOnListColumns(),
	startTimestamp: timestamp().notNull(),
	endTimestamp: timestamp().notNull(),
	queuedAt: timestamp().notNull(),
	phase: speakersListPhase().notNull()
});

export const committeeTopicChangedTimestamp = snakeCase.table('committee_topic_changed_timestamp', {
	...defaultIdAndTimestamps,
	committeeId: text().references(() => committee.id, { onDelete: 'cascade' }),
	agendaItemId: text().references(() => agendaItem.id, { onDelete: 'cascade' }),
	timestamp: timestamp().notNull()
});

/** The committee a roll call or voting session runs in, and who started it */
const sessionColumns = () => ({
	committeeId: text()
		.notNull()
		.references(() => committee.id, { onDelete: 'cascade' }),
	startedByConferenceUserId: text().references(() => conferenceUser.id, {
		onDelete: 'set null'
	})
});

export const rollCallSession = snakeCase.table('roll_call_session', {
	...defaultIdAndTimestamps,
	...sessionColumns(),
	currentMemberIndex: integer().notNull().default(0),
	completedAt: timestamp()
});

export const presenceEventMarker = pgEnum('presence_event_marker', [
	'AUTO_SWITCH',
	'ROLL_CALL',
	'NSA_SCAN',
	'MANUAL'
]);
export const presenceEvent = snakeCase.table('presence_event', {
	id: text()
		.$defaultFn(() => nanoid())
		.primaryKey(),

	conferenceUserId: text()
		.notNull()
		.references(() => conferenceUser.id, { onDelete: 'cascade' }),
	committeeId: text()
		.notNull()
		.references(() => committee.id, { onDelete: 'cascade' }),
	// chair/admin who triggered the event; null for system-generated auto-checkouts on switch
	triggeredByConferenceUserId: text().references(() => conferenceUser.id, {
		onDelete: 'set null'
	}),

	rollCallSessionId: text().references(() => rollCallSession.id, {
		onDelete: 'set null'
	}),

	timestamp: timestamp().defaultNow().notNull(),
	present: boolean().notNull(),
	type: presenceEventMarker().notNull(),
	note: text()
});

export const votingMode = pgEnum('voting_mode', ['SHOW_OF_HANDS', 'ROLL_CALL', 'DEVICE_BASED']);
export const votingMajorityType = pgEnum('voting_majority_type', [
	'SIMPLE',
	'ABSOLUTE',
	'TWO_THIRDS'
]);
export const votingStage = pgEnum('voting_stage', ['PRO', 'CON', 'ABSTAIN', 'EVALUATION']);
export const votingOutcome = pgEnum('voting_outcome', ['ADOPTED', 'REJECTED']);
export const voteChoice = pgEnum('vote_choice', ['PRO', 'CON', 'ABSTAIN']);

export const votingSession = snakeCase.table('voting_session', {
	...defaultIdAndTimestamps,
	...sessionColumns(),
	mode: votingMode().notNull(),
	voteName: text(),
	majority: votingMajorityType().notNull(),
	withAbstentions: boolean().notNull().default(false),
	majorityAmount: integer().notNull(),
	currentStage: votingStage(),
	votesPro: integer().notNull().default(0),
	votesCon: integer().notNull().default(0),
	votesAbstain: integer().notNull().default(0),
	currentMemberIndex: integer().notNull().default(0),
	completedAt: timestamp(),
	outcome: votingOutcome(),
	deviceVotingWindowSeconds: integer(),
	deviceVotingStartedAt: timestamp()
});

export const votingVote = snakeCase.table(
	'voting_vote',
	{
		...defaultIdAndTimestamps,
		votingSessionId: text()
			.notNull()
			.references(() => votingSession.id, { onDelete: 'cascade' }),
		committeeMemberId: text()
			.notNull()
			.references(() => committeeMember.id, { onDelete: 'cascade' }),
		vote: voteChoice().notNull()
	},
	(t) => [unique().on(t.votingSessionId, t.committeeMemberId)]
);

// ----------------------------------------------------------------------------
// Resolution feature
// ----------------------------------------------------------------------------

export const paperStatus = pgEnum('paper_status', [
	'WORKING_PAPER',
	'SUBMITTED',
	'DRAFT_RESOLUTION',
	'AMENDMENT_PHASE',
	'VOTING_PHASE',
	'FINAL'
]);

export const amendmentType = pgEnum('amendment_type', [
	'DELETE',
	'ADD',
	'ALTER_TEXT',
	'ALTER_POSITION'
]);

export const amendmentStatus = pgEnum('amendment_status', [
	'PENDING',
	'SUBMITTED',
	'CONSENSUS_ADOPTED',
	'ACCEPTED',
	'REJECTED',
	'WITHDRAWN'
]);

export const amendmentReviewPhase = pgEnum('amendment_review_phase', [
	'OBSOLESCENCE',
	'REWRITE',
	'RESOLVED'
]);

export const shareCodePermission = pgEnum('share_code_permission', ['SPONSOR', 'EDIT']);

export const commentVisibility = pgEnum('comment_visibility', ['PUBLIC', 'TEAM_ONLY']);

export const snapshotTrigger = pgEnum('snapshot_trigger', [
	'SUBMITTED',
	'AMENDMENT_APPLIED',
	'VOTE_CONCLUDED',
	'MANUAL'
]);

export const resolutionPaper = snakeCase.table('resolution_paper', {
	...defaultIdAndTimestamps,
	committeeId: text()
		.notNull()
		.references(() => committee.id, { onDelete: 'cascade' }),
	agendaItemId: text()
		.notNull()
		.references(() => agendaItem.id, { onDelete: 'cascade' }),
	creatorCommitteeMemberId: text()
		.notNull()
		.references(() => committeeMember.id, { onDelete: 'cascade' }),
	status: paperStatus().notNull().default('WORKING_PAPER'),
	title: text(),
	documentNumber: text(),
	// Final resolution-level vote. Tallies and outcome live on the linked
	// votingSession row.
	voteVotingSessionId: text().references((): AnyPgColumn => votingSession.id, {
		onDelete: 'set null'
	}),
	/** The DELEGATOR working paper this draft was taken over from (`docs/plans/delegator-link.md`). */
	delegatorPaperId: text().unique(),
	/** The DELEGATOR version the draft's text is. */
	delegatorVersion: integer(),
	/** When CHASE first changed the draft; from then on DELEGATOR's newer versions are ignored. */
	detachedAt: timestamp({ mode: 'date' })
});

/**
 * DELEGATOR working papers whose draft was deleted in CHASE (`docs/plans/delegator-link.md`): the
 * sync would create them anew otherwise.
 */
export const dismissedDelegatorPaper = snakeCase.table('dismissed_delegator_paper', {
	delegatorPaperId: text().primaryKey().notNull(),
	conferenceId: text()
		.notNull()
		.references(() => conference.id, { onDelete: 'cascade' })
});

export const paperYjsDoc = snakeCase.table('paper_yjs_doc', {
	...defaultIdAndTimestamps,
	paperId: text()
		.notNull()
		.unique()
		.references(() => resolutionPaper.id, { onDelete: 'cascade' }),
	state: bytea().notNull()
});

export const paperContentSnapshot = snakeCase.table('paper_content_snapshot', {
	...defaultIdAndTimestamps,
	paperId: text()
		.notNull()
		.references(() => resolutionPaper.id, { onDelete: 'cascade' }),
	content: text().notNull(), // JSON serialized Resolution
	trigger: snapshotTrigger().notNull()
});

/** The committee member sponsoring a paper or an amendment */
const sponsorColumn = () =>
	text()
		.notNull()
		.references(() => committeeMember.id, { onDelete: 'cascade' });

export const paperSponsor = snakeCase.table(
	'paper_sponsor',
	{
		...defaultIdAndTimestamps,
		paperId: text()
			.notNull()
			.references(() => resolutionPaper.id, { onDelete: 'cascade' }),
		committeeMemberId: sponsorColumn()
	},
	(t) => [unique().on(t.paperId, t.committeeMemberId)]
);

export const paperEditor = snakeCase.table(
	'paper_editor',
	{
		...defaultIdAndTimestamps,
		paperId: text()
			.notNull()
			.references(() => resolutionPaper.id, { onDelete: 'cascade' }),
		conferenceUserId: text()
			.notNull()
			.references(() => conferenceUser.id, { onDelete: 'cascade' })
	},
	(t) => [unique().on(t.paperId, t.conferenceUserId)]
);

export const paperShareCode = snakeCase.table('paper_share_code', {
	...defaultIdAndTimestamps,
	paperId: text()
		.notNull()
		.references(() => resolutionPaper.id, { onDelete: 'cascade' }),
	code: text().notNull().unique(),
	permission: shareCodePermission().notNull()
});

export const resolutionComment = snakeCase.table('resolution_comment', {
	...defaultIdAndTimestamps,
	paperId: text()
		.notNull()
		.references(() => resolutionPaper.id, { onDelete: 'cascade' }),
	// References a Y.Doc clause id (string from the library's generateClauseId).
	// Intentionally not a FK — clauses live in the Y.Doc, not the DB.
	clauseId: text(),
	authorConferenceUserId: text()
		.notNull()
		.references(() => conferenceUser.id, { onDelete: 'cascade' }),
	content: text().notNull(),
	visibility: commentVisibility().notNull().default('PUBLIC'),
	parentCommentId: text().references((): AnyPgColumn => resolutionComment.id, {
		onDelete: 'cascade'
	})
});

export const amendment = snakeCase.table('amendment', {
	...defaultIdAndTimestamps,
	paperId: text()
		.notNull()
		.references(() => resolutionPaper.id, { onDelete: 'cascade' }),
	proposerCommitteeMemberId: text()
		.notNull()
		.references(() => committeeMember.id, { onDelete: 'cascade' }),
	type: amendmentType().notNull(),
	status: amendmentStatus().notNull().default('PENDING'),
	// Y.Doc clause id this amendment targets. Stored as plain text — not a FK.
	targetClauseId: text(),
	// Snapshot of the operative index at proposal time (used to detect stale targets).
	targetOperativeIndex: smallint(),
	// RES-Markup fragment for ADD / ALTER_TEXT.
	newContent: text(),
	// RES-Markup fragment for ADD / ALTER_TEXT (store the old value of the clause for direct comparison after acceptance).
	oldContent: text(),
	// Destination index for ADD / ALTER_POSITION.
	targetPosition: smallint(),
	documentNumber: text(),
	// Set when this amendment is stamped as the active beamer amendment, gives ordering ground truth.
	presentedAt: timestamp(),
	// Set when this amendment was withdrawn because another was accepted and rendered it obsolete.
	obsoletedByAmendmentId: text().references((): AnyPgColumn => amendment.id, {
		onDelete: 'set null'
	})
});

export const amendmentSponsor = snakeCase.table(
	'amendment_sponsor',
	{
		...defaultIdAndTimestamps,
		amendmentId: text()
			.notNull()
			.references(() => amendment.id, { onDelete: 'cascade' }),
		committeeMemberId: sponsorColumn()
	},
	(t) => [unique().on(t.amendmentId, t.committeeMemberId)]
);

export const operativeClauseVote = snakeCase.table(
	'operative_clause_vote',
	{
		...defaultIdAndTimestamps,
		paperId: text()
			.notNull()
			.references(() => resolutionPaper.id, { onDelete: 'cascade' }),
		clauseId: text().notNull(),
		// Reference row only — the actual vote tally + outcome live on the
		// linked votingSession.
		votingSessionId: text()
			.notNull()
			.references(() => votingSession.id, { onDelete: 'cascade' })
	},
	(t) => [unique().on(t.paperId, t.clauseId)]
);

// One row per (accepted amendment × affected remaining amendment). Drives the
// post-acceptance review flow. The review for a paper is complete when all rows
// for that paper have resolved = true.
export const amendmentReviewItem = snakeCase.table('amendment_review_item', {
	...defaultIdAndTimestamps,
	paperId: text()
		.notNull()
		.references(() => resolutionPaper.id, { onDelete: 'cascade' }),
	// The amendment that was accepted and triggered this review.
	triggerAmendmentId: text()
		.notNull()
		.references(() => amendment.id, { onDelete: 'cascade' }),
	// The amendment whose fate is being decided in this review item.
	subjectAmendmentId: text()
		.notNull()
		.references(() => amendment.id, { onDelete: 'cascade' }),
	phase: amendmentReviewPhase().notNull(),
	// ai suggestion for this amendment's fate
	aiObsolete: boolean(),
	aiObsoleteReason: text(),
	aiRewriteSuggestion: text(),
	aiRewriteReason: text(),
	// Human verdict to be set by the chair/admin
	verdictObsolete: boolean(),
	verdictRewrite: text()
});

// ----------------------------------------------------------------------------
// Requests feature
// ----------------------------------------------------------------------------

export const requestStatus = pgEnum('request_status', ['PENDING', 'RESOLVED', 'WITHDRAWN']);

export const requestType = snakeCase.table(
	'request_type',
	{
		...defaultIdAndTimestamps,
		conferenceId: text()
			.notNull()
			.references(() => conference.id, { onDelete: 'cascade' }),
		name: text().notNull(),
		icon: text(),
		// Determines display order in the chair's pending-requests list (natural
		// hierarchy of request types). Lower sorts first.
		priority: smallint().notNull(),
		enabled: boolean().notNull().default(true),
		delegatesOnly: boolean().notNull().default(false),
		showOnPresentation: boolean().notNull().default(true)
	},
	(t) => [unique().on(t.conferenceId, t.name)]
);

export const request = snakeCase.table(
	'request',
	{
		...defaultIdAndTimestamps,
		committeeId: text()
			.notNull()
			.references(() => committee.id, { onDelete: 'cascade' }),
		requestTypeId: text()
			.notNull()
			.references(() => requestType.id),
		conferenceUserId: text().references(() => conferenceUser.id, { onDelete: 'cascade' }),
		committeeMemberId: text().references(() => committeeMember.id, { onDelete: 'cascade' }),
		conferenceMemberId: text().references(() => conferenceMember.id, { onDelete: 'cascade' }),
		status: requestStatus().notNull().default('PENDING'),
		resolvedByConferenceUserId: text().references(() => conferenceUser.id, {
			onDelete: 'set null'
		}),
		resolvedAt: timestamp()
	},
	(t) => [
		// One active (pending) request per type per person per committee - does not
		// restrict resolved/withdrawn history, so a person can re-request the same
		// type after it was resolved or withdrawn.
		uniqueIndex('request_pending_unique')
			.on(t.committeeId, t.conferenceUserId, t.requestTypeId)
			.where(sql`${t.status} = 'PENDING'`),
		uniqueIndex('request_pending_committee_member_unique')
			.on(t.committeeId, t.committeeMemberId, t.requestTypeId)
			.where(sql`${t.status} = 'PENDING'`),
		uniqueIndex('request_pending_conference_member_unique')
			.on(t.committeeId, t.conferenceMemberId, t.requestTypeId)
			.where(sql`${t.status} = 'PENDING'`),
		check(
			'request_has_requester',
			sql`num_nonnulls(${t.conferenceUserId}, ${t.committeeMemberId}, ${t.conferenceMemberId}) >= 1`
		)
	]
);

export const representationSpeakingStats = snakeCase
	.materializedView('representation_speaking_stats', {
		conferenceId: text().notNull(),
		representationId: text().notNull(),
		representationName: text(),
		alpha2Code: text(),
		regionalGroup: regionalGroup(),
		representationType: representationType(),
		totalSeconds: integer().notNull(),
		speechCount: integer().notNull(),
		commentCount: integer().notNull()
	})
	.existing();

export const committeeActivityStats = snakeCase
	.materializedView('committee_activity_stats', {
		conferenceId: text().notNull(),
		committeeId: text().notNull(),
		committeeName: text().notNull(),
		committeeAbbreviation: text().notNull(),
		totalSpeakingSeconds: integer().notNull(),
		speechCount: integer().notNull(),
		voteCount: integer().notNull()
	})
	.existing();

export const amendmentSuccessStats = snakeCase
	.materializedView('amendment_success_stats', {
		conferenceId: text().notNull(),
		representationId: text().notNull(),
		representationName: text(),
		alpha2Code: text(),
		total: integer().notNull(),
		accepted: integer().notNull()
	})
	.existing();

export const paperSponsorStats = snakeCase
	.materializedView('paper_sponsor_stats', {
		conferenceId: text().notNull(),
		representationId: text().notNull(),
		representationName: text(),
		alpha2Code: text(),
		sponsorships: integer().notNull()
	})
	.existing();

export const contrarianVoteStats = snakeCase
	.materializedView('contrarian_vote_stats', {
		conferenceId: text().notNull(),
		representationId: text().notNull(),
		representationName: text(),
		alpha2Code: text(),
		contraryVotes: integer().notNull(),
		totalVotes: integer().notNull()
	})
	.existing();

export const votingAlignmentStats = snakeCase
	.materializedView('voting_alignment_stats', {
		conferenceId: text().notNull(),
		representation1Id: text().notNull(),
		representation1Name: text(),
		representation1Alpha2Code: text(),
		representation2Id: text().notNull(),
		representation2Name: text(),
		representation2Alpha2Code: text(),
		agreementRate: doublePrecision().notNull(),
		votesCompared: integer().notNull()
	})
	.existing();

export const attendanceTrendStats = snakeCase
	.materializedView('attendance_trend_stats', {
		conferenceId: text().notNull(),
		date: date({ mode: 'date' }).notNull(),
		uniqueUsersPresent: integer().notNull()
	})
	.existing();

export const speakingTimelineStats = snakeCase
	.materializedView('speaking_timeline_stats', {
		conferenceId: text().notNull(),
		bucket: timestamp({ mode: 'date' }).notNull(),
		totalSeconds: integer().notNull()
	})
	.existing();

export const missionControlHeartbeatStats = snakeCase
	.materializedView('mission_control_heartbeat_stats', {
		conferenceId: text().notNull(),
		day: date({ mode: 'date' }).notNull(),
		speechesToday: integer().notNull(),
		debateSecondsToday: integer().notNull(),
		votesHeldToday: integer().notNull(),
		resolutionsAdoptedToday: integer().notNull()
	})
	.existing();

export const committeeRecentActivityStats = snakeCase
	.materializedView('committee_recent_activity_stats', {
		conferenceId: text().notNull(),
		committeeId: text().notNull(),
		committeeName: text().notNull(),
		committeeAbbreviation: text().notNull(),
		interventionCount: integer().notNull()
	})
	.existing();

export const votingSessionResultsStats = snakeCase
	.materializedView('voting_session_results_stats', {
		conferenceId: text().notNull(),
		votingSessionId: text().notNull(),
		committeeId: text().notNull(),
		committeeName: text().notNull(),
		committeeAbbreviation: text().notNull(),
		voteName: text(),
		votesPro: integer().notNull(),
		votesCon: integer().notNull(),
		margin: integer().notNull(),
		completedAt: timestamp({ mode: 'date' })
	})
	.existing();

export const resolutionAdoptionStats = snakeCase
	.materializedView('resolution_adoption_stats', {
		conferenceId: text().notNull(),
		resolutionPaperId: text().notNull(),
		committeeId: text().notNull(),
		committeeName: text().notNull(),
		committeeAbbreviation: text().notNull(),
		paperTitle: text(),
		documentNumber: text(),
		agendaItemTitle: text().notNull(),
		adoptedAt: timestamp({ mode: 'date' }).notNull()
	})
	.existing();

/**
 * The state of the link to a MUNify DELEGATOR instance (`docs/plans/delegator-link.md`). The link
 * itself is configuration (`LINK_REMOTE_URL` and the rest, `#api/services/link/linkAuth`): the row
 * exists while it is configured, written at start-up, and holds where it points, how the link
 * worker fares and DELEGATOR's public keys. At most one row.
 */
export const instanceLink = snakeCase.table(
	'instance_link',
	{
		...defaultIdAndTimestamps,
		/** The DELEGATOR instance's origin, `LINK_REMOTE_URL`. */
		remoteUrl: text().notNull(),
		/** The last notice the link worker received from DELEGATOR. */
		lastEventAt: timestamp({ mode: 'date' }),
		/** The last full reconcile, run on every (re)connect. */
		lastReconcileAt: timestamp({ mode: 'date' }),
		lastError: text(),
		/** DELEGATOR's public keys, which its nametags and NSA cards are signed with (`signedCodeKeys`). */
		remoteSigningKeys: jsonb().$type<{ kid: number; publicKey: string }[]>()
	},
	() => [uniqueIndex('instance_link_single_row').using('btree', sql`(true)`)]
);
