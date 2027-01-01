// This file is auto-generated. Do not edit manually.
// @generated
/* eslint-disable */
// biome-ignore-all lint: This file is auto-generated
// biome-ignore-all assist: This file is auto-generated
// biome-ignore-all syntax: This file is auto-generated
import { urqlClient } from "../clientSource";
import { Client as UrqlClient, fetchExchange } from '@urql/core';
import { cacheExchange } from '@urql/exchange-graphcache';
import { schema } from './schema.js';
import { ExportedClient, makeMutation, makeSubscription, makeQuery, ResettableClient, rumbleExchange } from '@m1212e/rumble/client';

/**
 * A postal address, modeled after the OIDC `address` claim and schema.org's PostalAddress.
 */
export type Address = {
  streetAddress: String | null,
  locality: String | null,
  region: String | null,
  postalCode: String | null,
  countryCode: String | null
};

export type String = string;

/**
 * Input counterpart of Address, validated and normalized with Google's libaddressinput metadata (offline). countryCode and streetAddress are required, the other fields depend on the country.
 */
export type AddressInput = {
  streetAddress: String,
  locality?: String | null | undefined,
  region?: String | null | undefined,
  postalCode?: String | null | undefined,
  countryCode: String
};

export type AgendaItem = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  committeeId: ID,
  title: String,
  managedByDelegator: Boolean,
  /**
   * Get the committee related to this agendaItem
   */
  committee: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined
  }) => Committee | null,
  /**
   * Get the speakersList related to this agendaItem
   */
  speakersList: (p?: {
    where?: SpeakersListWhereInputArgument | null | undefined,
    orderBy?: SpeakersListOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => SpeakersList[],
  /**
   * Get the resolutionPapers related to this agendaItem
   */
  resolutionPapers: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionPaper[],
  isActive: Boolean
};

export type ID = string;

export type Boolean = boolean;

export type Int = number;

export type AgendaItemOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  committeeId?: SortingParameter | null | undefined,
  title?: SortingParameter | null | undefined,
  managedByDelegator?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: AgendaItemOrderInputArgument | null | undefined
};

export type AgendaItemWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  committeeId?: IDWhereInputArgument | null | undefined,
  title?: StringWhereInputArgument | null | undefined,
  managedByDelegator?: BooleanWhereInputArgument | null | undefined,
  committee?: CommitteeWhereInputArgument | null | undefined,
  speakersList?: SpeakersListWhereInputArgument | null | undefined,
  resolutionPapers?: ResolutionPaperWhereInputArgument | null | undefined,
  AND?: AgendaItemWhereInputArgument[] | null | undefined,
  OR?: AgendaItemWhereInputArgument[] | null | undefined,
  NOT?: AgendaItemWhereInputArgument | null | undefined
};

export type AiMessageInput = {
  role: AiMessageRole,
  content: String
};

export type AiMessageRole = "system" | "user" | "assistant";

export type AiResponseType = "text" | "json";

export type Amendment = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  paperId: ID,
  proposerCommitteeMemberId: ID,
  type: AmendmentTypeEnum,
  status: AmendmentStatusEnum,
  targetClauseId: String | null,
  targetOperativeIndex: Int | null,
  newContent: String | null,
  oldContent: String | null,
  targetPosition: Int | null,
  documentNumber: String | null,
  presentedAt: DateTime | null,
  obsoletedByAmendmentId: String | null,
  /**
   * Get the paper related to this amendment
   */
  paper: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined
  }) => ResolutionPaper,
  /**
   * Get the proposer related to this amendment
   */
  proposer: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined
  }) => CommitteeMember,
  /**
   * Get the sponsors related to this amendment
   */
  sponsors: (p?: {
    where?: AmendmentSponsorWhereInputArgument | null | undefined,
    orderBy?: AmendmentSponsorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AmendmentSponsor[],
  /**
   * Get the reviewItemsAsSubject related to this amendment
   */
  reviewItemsAsSubject: (p?: {
    where?: AmendmentReviewItemWhereInputArgument | null | undefined,
    orderBy?: AmendmentReviewItemOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AmendmentReviewItem[]
};

export type AmendmentActivityEntry = {
  status: String,
  count: Int
};

export type AmendmentCountStats = {
  representationId: String,
  representationName: String | null,
  alpha2Code: String | null,
  total: Int,
  accepted: Int
};

export type AmendmentOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  paperId?: SortingParameter | null | undefined,
  proposerCommitteeMemberId?: SortingParameter | null | undefined,
  type?: SortingParameter | null | undefined,
  status?: SortingParameter | null | undefined,
  targetClauseId?: SortingParameter | null | undefined,
  targetOperativeIndex?: SortingParameter | null | undefined,
  newContent?: SortingParameter | null | undefined,
  oldContent?: SortingParameter | null | undefined,
  targetPosition?: SortingParameter | null | undefined,
  documentNumber?: SortingParameter | null | undefined,
  presentedAt?: SortingParameter | null | undefined,
  obsoletedByAmendmentId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: AmendmentOrderInputArgument | null | undefined
};

export type AmendmentReviewItem = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  paperId: ID,
  triggerAmendmentId: ID,
  subjectAmendmentId: ID,
  phase: AmendmentReviewPhaseEnum,
  aiObsolete: Boolean | null,
  aiObsoleteReason: String | null,
  aiRewriteSuggestion: String | null,
  aiRewriteReason: String | null,
  verdictObsolete: Boolean | null,
  verdictRewrite: String | null,
  /**
   * Get the paper related to this amendmentReviewItem
   */
  paper: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined
  }) => ResolutionPaper,
  /**
   * Get the triggerAmendment related to this amendmentReviewItem
   */
  triggerAmendment: (p?: {
    where?: AmendmentWhereInputArgument | null | undefined,
    orderBy?: AmendmentOrderInputArgument | null | undefined
  }) => Amendment,
  /**
   * Get the subjectAmendment related to this amendmentReviewItem
   */
  subjectAmendment: (p?: {
    where?: AmendmentWhereInputArgument | null | undefined,
    orderBy?: AmendmentOrderInputArgument | null | undefined
  }) => Amendment
};

export type AmendmentReviewItemOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  paperId?: SortingParameter | null | undefined,
  triggerAmendmentId?: SortingParameter | null | undefined,
  subjectAmendmentId?: SortingParameter | null | undefined,
  phase?: SortingParameter | null | undefined,
  aiObsolete?: SortingParameter | null | undefined,
  aiObsoleteReason?: SortingParameter | null | undefined,
  aiRewriteSuggestion?: SortingParameter | null | undefined,
  aiRewriteReason?: SortingParameter | null | undefined,
  verdictObsolete?: SortingParameter | null | undefined,
  verdictRewrite?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: AmendmentReviewItemOrderInputArgument | null | undefined
};

export type AmendmentReviewItemWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  paperId?: IDWhereInputArgument | null | undefined,
  triggerAmendmentId?: IDWhereInputArgument | null | undefined,
  subjectAmendmentId?: IDWhereInputArgument | null | undefined,
  phase?: AmendmentReviewPhaseEnumWhereInputArgument | null | undefined,
  aiObsolete?: BooleanWhereInputArgument | null | undefined,
  aiObsoleteReason?: StringWhereInputArgument | null | undefined,
  aiRewriteSuggestion?: StringWhereInputArgument | null | undefined,
  aiRewriteReason?: StringWhereInputArgument | null | undefined,
  verdictObsolete?: BooleanWhereInputArgument | null | undefined,
  verdictRewrite?: StringWhereInputArgument | null | undefined,
  paper?: ResolutionPaperWhereInputArgument | null | undefined,
  triggerAmendment?: AmendmentWhereInputArgument | null | undefined,
  subjectAmendment?: AmendmentWhereInputArgument | null | undefined,
  AND?: AmendmentReviewItemWhereInputArgument[] | null | undefined,
  OR?: AmendmentReviewItemWhereInputArgument[] | null | undefined,
  NOT?: AmendmentReviewItemWhereInputArgument | null | undefined
};

export type AmendmentReviewPhaseEnum = "OBSOLESCENCE" | "REWRITE" | "RESOLVED";

export type AmendmentReviewPhaseEnumWhereInputArgument = {
  eq?: AmendmentReviewPhaseEnum | null | undefined,
  ne?: AmendmentReviewPhaseEnum | null | undefined,
  in?: AmendmentReviewPhaseEnum[] | null | undefined,
  notIn?: AmendmentReviewPhaseEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: AmendmentReviewPhaseEnumWhereInputArgument[] | null | undefined,
  OR?: AmendmentReviewPhaseEnumWhereInputArgument[] | null | undefined,
  NOT?: AmendmentReviewPhaseEnumWhereInputArgument | null | undefined
};

export type AmendmentSponsor = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  amendmentId: ID,
  committeeMemberId: ID,
  /**
   * Get the amendment related to this amendmentSponsor
   */
  amendment: (p?: {
    where?: AmendmentWhereInputArgument | null | undefined,
    orderBy?: AmendmentOrderInputArgument | null | undefined
  }) => Amendment,
  /**
   * Get the committeeMember related to this amendmentSponsor
   */
  committeeMember: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined
  }) => CommitteeMember
};

export type AmendmentSponsorOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  amendmentId?: SortingParameter | null | undefined,
  committeeMemberId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: AmendmentSponsorOrderInputArgument | null | undefined
};

export type AmendmentSponsorWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  amendmentId?: IDWhereInputArgument | null | undefined,
  committeeMemberId?: IDWhereInputArgument | null | undefined,
  amendment?: AmendmentWhereInputArgument | null | undefined,
  committeeMember?: CommitteeMemberWhereInputArgument | null | undefined,
  AND?: AmendmentSponsorWhereInputArgument[] | null | undefined,
  OR?: AmendmentSponsorWhereInputArgument[] | null | undefined,
  NOT?: AmendmentSponsorWhereInputArgument | null | undefined
};

export type AmendmentStatusEnum = "PENDING" | "SUBMITTED" | "CONSENSUS_ADOPTED" | "ACCEPTED" | "REJECTED" | "WITHDRAWN";

export type AmendmentStatusEnumWhereInputArgument = {
  eq?: AmendmentStatusEnum | null | undefined,
  ne?: AmendmentStatusEnum | null | undefined,
  in?: AmendmentStatusEnum[] | null | undefined,
  notIn?: AmendmentStatusEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: AmendmentStatusEnumWhereInputArgument[] | null | undefined,
  OR?: AmendmentStatusEnumWhereInputArgument[] | null | undefined,
  NOT?: AmendmentStatusEnumWhereInputArgument | null | undefined
};

export type AmendmentTypeEnum = "DELETE" | "ADD" | "ALTER_TEXT" | "ALTER_POSITION";

export type AmendmentTypeEnumWhereInputArgument = {
  eq?: AmendmentTypeEnum | null | undefined,
  ne?: AmendmentTypeEnum | null | undefined,
  in?: AmendmentTypeEnum[] | null | undefined,
  notIn?: AmendmentTypeEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: AmendmentTypeEnumWhereInputArgument[] | null | undefined,
  OR?: AmendmentTypeEnumWhereInputArgument[] | null | undefined,
  NOT?: AmendmentTypeEnumWhereInputArgument | null | undefined
};

export type AmendmentWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  paperId?: IDWhereInputArgument | null | undefined,
  proposerCommitteeMemberId?: IDWhereInputArgument | null | undefined,
  type?: AmendmentTypeEnumWhereInputArgument | null | undefined,
  status?: AmendmentStatusEnumWhereInputArgument | null | undefined,
  targetClauseId?: StringWhereInputArgument | null | undefined,
  targetOperativeIndex?: IntWhereInputArgument | null | undefined,
  newContent?: StringWhereInputArgument | null | undefined,
  oldContent?: StringWhereInputArgument | null | undefined,
  targetPosition?: IntWhereInputArgument | null | undefined,
  documentNumber?: StringWhereInputArgument | null | undefined,
  presentedAt?: DateTimeWhereInputArgument | null | undefined,
  obsoletedByAmendmentId?: StringWhereInputArgument | null | undefined,
  paper?: ResolutionPaperWhereInputArgument | null | undefined,
  proposer?: CommitteeMemberWhereInputArgument | null | undefined,
  sponsors?: AmendmentSponsorWhereInputArgument | null | undefined,
  reviewItemsAsSubject?: AmendmentReviewItemWhereInputArgument | null | undefined,
  AND?: AmendmentWhereInputArgument[] | null | undefined,
  OR?: AmendmentWhereInputArgument[] | null | undefined,
  NOT?: AmendmentWhereInputArgument | null | undefined
};

export type AttendanceTrendPoint = {
  date: String,
  uniqueUsersPresent: Int
};

/**
 * A 64 bit integer: a number, or text beyond 2^53 where JavaScript would round it. Arguments take both.
 */
export type BigInt = number | bigint;

export type BigIntWhereInputArgument = {
  eq?: BigInt | bigint | null | undefined,
  ne?: BigInt | bigint | null | undefined,
  in?: (BigInt | bigint)[] | null | undefined,
  notIn?: (BigInt | bigint)[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  gt?: BigInt | bigint | null | undefined,
  gte?: BigInt | bigint | null | undefined,
  lt?: BigInt | bigint | null | undefined,
  lte?: BigInt | bigint | null | undefined,
  AND?: BigIntWhereInputArgument[] | null | undefined,
  OR?: BigIntWhereInputArgument[] | null | undefined,
  NOT?: BigIntWhereInputArgument | null | undefined
};

export type BooleanWhereInputArgument = {
  eq?: Boolean | null | undefined,
  ne?: Boolean | null | undefined,
  in?: Boolean[] | null | undefined,
  notIn?: Boolean[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: BooleanWhereInputArgument[] | null | undefined,
  OR?: BooleanWhereInputArgument[] | null | undefined,
  NOT?: BooleanWhereInputArgument | null | undefined
};

export type BusiestCommittee = {
  committeeId: ID,
  committeeName: String,
  committeeAbbreviation: String,
  interventionCount: Int
};

export type ClosestVote = {
  committeeId: ID,
  committeeName: String,
  committeeAbbreviation: String,
  voteName: String | null,
  votesPro: Int,
  votesCon: Int,
  margin: Int
};

export type CommentVisibilityEnum = "PUBLIC" | "TEAM_ONLY";

export type CommentVisibilityEnumWhereInputArgument = {
  eq?: CommentVisibilityEnum | null | undefined,
  ne?: CommentVisibilityEnum | null | undefined,
  in?: CommentVisibilityEnum[] | null | undefined,
  notIn?: CommentVisibilityEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: CommentVisibilityEnumWhereInputArgument[] | null | undefined,
  OR?: CommentVisibilityEnumWhereInputArgument[] | null | undefined,
  NOT?: CommentVisibilityEnumWhereInputArgument | null | undefined
};

export type Committee = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  name: String,
  abbreviation: String,
  managedByDelegator: Boolean,
  conferenceId: ID,
  showWhiteboard: Boolean,
  status: CommitteeStatusEnum,
  statusHeadline: String,
  statusUntil: DateTime,
  stateOfDebate: String | null,
  allowDelegationsToAddThemselvesToSpeakersList: Boolean,
  allowRequests: Boolean,
  activeAgendaItemId: ID | null,
  activeRollCallSessionId: ID | null,
  activeVotingSessionId: ID | null,
  activeDraftResolutionId: ID | null,
  activeAmendmentId: ID | null,
  supportReevaluationOpen: Boolean,
  amendmentSubmissionOpen: Boolean,
  amendmentSponsoringOpen: Boolean,
  currentOperativeIndex: Int,
  customSimpleMajority: Int | null,
  customTwoThirdsMajority: Int | null,
  presentationLayout: String,
  presentationRootFontSize: Int,
  presentationResolutionFontSize: Int,
  displayRegionalGroups: Boolean,
  presentationShowRequests: Boolean,
  lastResolutionAdoptionDate: DateTime | null,
  observersVoteOnProcedure: Boolean,
  /**
   * Get the conference related to this committee
   */
  conference: (p?: {
    where?: ConferenceWhereInputArgument | null | undefined,
    orderBy?: ConferenceOrderInputArgument | null | undefined
  }) => Conference | null,
  /**
   * Get the activeAgendaItem related to this committee
   */
  activeAgendaItem: (p?: {
    where?: AgendaItemWhereInputArgument | null | undefined,
    orderBy?: AgendaItemOrderInputArgument | null | undefined
  }) => AgendaItem | null,
  /**
   * Get the activeRollCallSession related to this committee
   */
  activeRollCallSession: (p?: {
    where?: RollCallSessionWhereInputArgument | null | undefined,
    orderBy?: RollCallSessionOrderInputArgument | null | undefined
  }) => RollCallSession | null,
  /**
   * Get the activeVotingSession related to this committee
   */
  activeVotingSession: (p?: {
    where?: VotingSessionWhereInputArgument | null | undefined,
    orderBy?: VotingSessionOrderInputArgument | null | undefined
  }) => VotingSession | null,
  /**
   * Get the activeDraftResolution related to this committee
   */
  activeDraftResolution: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined
  }) => ResolutionPaper | null,
  /**
   * Get the activeAmendment related to this committee
   */
  activeAmendment: (p?: {
    where?: AmendmentWhereInputArgument | null | undefined,
    orderBy?: AmendmentOrderInputArgument | null | undefined
  }) => Amendment | null,
  /**
   * Get the agendaItems related to this committee
   */
  agendaItems: (p?: {
    where?: AgendaItemWhereInputArgument | null | undefined,
    orderBy?: AgendaItemOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AgendaItem[],
  /**
   * Get the members related to this committee
   */
  members: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => CommitteeMember[],
  /**
   * Get the presenceEvents related to this committee
   */
  presenceEvents: (p?: {
    where?: PresenceEventWhereInputArgument | null | undefined,
    orderBy?: PresenceEventOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PresenceEvent[],
  /**
   * Get the rollCallSessions related to this committee
   */
  rollCallSessions: (p?: {
    where?: RollCallSessionWhereInputArgument | null | undefined,
    orderBy?: RollCallSessionOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => RollCallSession[],
  /**
   * Get the votingSessions related to this committee
   */
  votingSessions: (p?: {
    where?: VotingSessionWhereInputArgument | null | undefined,
    orderBy?: VotingSessionOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => VotingSession[],
  /**
   * Get the resolutionPapers related to this committee
   */
  resolutionPapers: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionPaper[],
  /**
   * Get the requests related to this committee
   */
  requests: (p?: {
    where?: RequestWhereInputArgument | null | undefined,
    orderBy?: RequestOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Request[],
  whiteboardContent: String | null,
  totalPresent: Int,
  simpleMajority: Int,
  twoThirdsMajority: Int,
  proceduralPresent: Int,
  proceduralSimpleMajority: Int,
  proceduralTwoThirdsMajority: Int,
  observersPresent: Int,
  paperSupportThreshold: Int
};

export type CommitteeActivityStats = {
  committeeId: String,
  committeeName: String,
  committeeAbbreviation: String,
  totalSpeakingSeconds: Int,
  speechCount: Int,
  voteCount: Int
};

export type CommitteeMember = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  managedByDelegator: Boolean,
  present: Boolean,
  committeeId: ID,
  representationId: ID,
  /**
   * Get the representation related to this committeeMember
   */
  representation: (p?: {
    where?: RepresentationWhereInputArgument | null | undefined,
    orderBy?: RepresentationOrderInputArgument | null | undefined
  }) => Representation,
  /**
   * Get the committee related to this committeeMember
   */
  committee: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined
  }) => Committee,
  /**
   * Get the users related to this committeeMember
   */
  users: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceUser[],
  /**
   * Get the votingVotes related to this committeeMember
   */
  votingVotes: (p?: {
    where?: VotingVoteWhereInputArgument | null | undefined,
    orderBy?: VotingVoteOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => VotingVote[],
  /**
   * Get the createdPapers related to this committeeMember
   */
  createdPapers: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionPaper[],
  /**
   * Get the paperSponsorships related to this committeeMember
   */
  paperSponsorships: (p?: {
    where?: PaperSponsorWhereInputArgument | null | undefined,
    orderBy?: PaperSponsorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperSponsor[],
  /**
   * Get the proposedAmendments related to this committeeMember
   */
  proposedAmendments: (p?: {
    where?: AmendmentWhereInputArgument | null | undefined,
    orderBy?: AmendmentOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Amendment[],
  /**
   * Get the amendmentSponsorships related to this committeeMember
   */
  amendmentSponsorships: (p?: {
    where?: AmendmentSponsorWhereInputArgument | null | undefined,
    orderBy?: AmendmentSponsorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AmendmentSponsor[]
};

export type CommitteeMemberOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  managedByDelegator?: SortingParameter | null | undefined,
  present?: SortingParameter | null | undefined,
  committeeId?: SortingParameter | null | undefined,
  representationId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: CommitteeMemberOrderInputArgument | null | undefined
};

export type CommitteeMemberWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  managedByDelegator?: BooleanWhereInputArgument | null | undefined,
  present?: BooleanWhereInputArgument | null | undefined,
  committeeId?: IDWhereInputArgument | null | undefined,
  representationId?: IDWhereInputArgument | null | undefined,
  representation?: RepresentationWhereInputArgument | null | undefined,
  committee?: CommitteeWhereInputArgument | null | undefined,
  users?: ConferenceUserWhereInputArgument | null | undefined,
  votingVotes?: VotingVoteWhereInputArgument | null | undefined,
  createdPapers?: ResolutionPaperWhereInputArgument | null | undefined,
  paperSponsorships?: PaperSponsorWhereInputArgument | null | undefined,
  proposedAmendments?: AmendmentWhereInputArgument | null | undefined,
  amendmentSponsorships?: AmendmentSponsorWhereInputArgument | null | undefined,
  AND?: CommitteeMemberWhereInputArgument[] | null | undefined,
  OR?: CommitteeMemberWhereInputArgument[] | null | undefined,
  NOT?: CommitteeMemberWhereInputArgument | null | undefined
};

export type CommitteeOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  name?: SortingParameter | null | undefined,
  abbreviation?: SortingParameter | null | undefined,
  managedByDelegator?: SortingParameter | null | undefined,
  conferenceId?: SortingParameter | null | undefined,
  whiteboardContent?: SortingParameter | null | undefined,
  showWhiteboard?: SortingParameter | null | undefined,
  status?: SortingParameter | null | undefined,
  statusHeadline?: SortingParameter | null | undefined,
  statusUntil?: SortingParameter | null | undefined,
  stateOfDebate?: SortingParameter | null | undefined,
  allowDelegationsToAddThemselvesToSpeakersList?: SortingParameter | null | undefined,
  allowRequests?: SortingParameter | null | undefined,
  activeAgendaItemId?: SortingParameter | null | undefined,
  activeRollCallSessionId?: SortingParameter | null | undefined,
  activeVotingSessionId?: SortingParameter | null | undefined,
  activeDraftResolutionId?: SortingParameter | null | undefined,
  activeAmendmentId?: SortingParameter | null | undefined,
  supportReevaluationOpen?: SortingParameter | null | undefined,
  amendmentSubmissionOpen?: SortingParameter | null | undefined,
  amendmentSponsoringOpen?: SortingParameter | null | undefined,
  currentOperativeIndex?: SortingParameter | null | undefined,
  customSimpleMajority?: SortingParameter | null | undefined,
  customTwoThirdsMajority?: SortingParameter | null | undefined,
  paperSupportThreshold?: SortingParameter | null | undefined,
  presentationLayout?: SortingParameter | null | undefined,
  presentationRootFontSize?: SortingParameter | null | undefined,
  presentationResolutionFontSize?: SortingParameter | null | undefined,
  displayRegionalGroups?: SortingParameter | null | undefined,
  presentationShowRequests?: SortingParameter | null | undefined,
  lastResolutionAdoptionDate?: SortingParameter | null | undefined,
  observersVoteOnProcedure?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: CommitteeOrderInputArgument | null | undefined
};

export type CommitteePaperCountEntry = {
  committeeId: ID,
  committeeName: String,
  committeeAbbreviation: String,
  paperCount: Int
};

export type CommitteeStatusEnum = "FORMAL" | "INFORMAL" | "MODERATED_INFORMAL" | "PAUSE" | "SUSPENSION";

export type CommitteeStatusEnumWhereInputArgument = {
  eq?: CommitteeStatusEnum | null | undefined,
  ne?: CommitteeStatusEnum | null | undefined,
  in?: CommitteeStatusEnum[] | null | undefined,
  notIn?: CommitteeStatusEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: CommitteeStatusEnumWhereInputArgument[] | null | undefined,
  OR?: CommitteeStatusEnumWhereInputArgument[] | null | undefined,
  NOT?: CommitteeStatusEnumWhereInputArgument | null | undefined
};

export type CommitteeWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  name?: StringWhereInputArgument | null | undefined,
  abbreviation?: StringWhereInputArgument | null | undefined,
  managedByDelegator?: BooleanWhereInputArgument | null | undefined,
  conferenceId?: IDWhereInputArgument | null | undefined,
  whiteboardContent?: StringWhereInputArgument | null | undefined,
  showWhiteboard?: BooleanWhereInputArgument | null | undefined,
  status?: CommitteeStatusEnumWhereInputArgument | null | undefined,
  statusHeadline?: StringWhereInputArgument | null | undefined,
  statusUntil?: DateTimeWhereInputArgument | null | undefined,
  stateOfDebate?: StringWhereInputArgument | null | undefined,
  allowDelegationsToAddThemselvesToSpeakersList?: BooleanWhereInputArgument | null | undefined,
  allowRequests?: BooleanWhereInputArgument | null | undefined,
  activeAgendaItemId?: IDWhereInputArgument | null | undefined,
  activeRollCallSessionId?: IDWhereInputArgument | null | undefined,
  activeVotingSessionId?: IDWhereInputArgument | null | undefined,
  activeDraftResolutionId?: IDWhereInputArgument | null | undefined,
  activeAmendmentId?: IDWhereInputArgument | null | undefined,
  supportReevaluationOpen?: BooleanWhereInputArgument | null | undefined,
  amendmentSubmissionOpen?: BooleanWhereInputArgument | null | undefined,
  amendmentSponsoringOpen?: BooleanWhereInputArgument | null | undefined,
  currentOperativeIndex?: IntWhereInputArgument | null | undefined,
  customSimpleMajority?: IntWhereInputArgument | null | undefined,
  customTwoThirdsMajority?: IntWhereInputArgument | null | undefined,
  paperSupportThreshold?: IntWhereInputArgument | null | undefined,
  presentationLayout?: StringWhereInputArgument | null | undefined,
  presentationRootFontSize?: IntWhereInputArgument | null | undefined,
  presentationResolutionFontSize?: IntWhereInputArgument | null | undefined,
  displayRegionalGroups?: BooleanWhereInputArgument | null | undefined,
  presentationShowRequests?: BooleanWhereInputArgument | null | undefined,
  lastResolutionAdoptionDate?: DateTimeWhereInputArgument | null | undefined,
  observersVoteOnProcedure?: BooleanWhereInputArgument | null | undefined,
  conference?: ConferenceWhereInputArgument | null | undefined,
  activeAgendaItem?: AgendaItemWhereInputArgument | null | undefined,
  activeRollCallSession?: RollCallSessionWhereInputArgument | null | undefined,
  activeVotingSession?: VotingSessionWhereInputArgument | null | undefined,
  activeDraftResolution?: ResolutionPaperWhereInputArgument | null | undefined,
  activeAmendment?: AmendmentWhereInputArgument | null | undefined,
  agendaItems?: AgendaItemWhereInputArgument | null | undefined,
  members?: CommitteeMemberWhereInputArgument | null | undefined,
  presenceEvents?: PresenceEventWhereInputArgument | null | undefined,
  rollCallSessions?: RollCallSessionWhereInputArgument | null | undefined,
  votingSessions?: VotingSessionWhereInputArgument | null | undefined,
  resolutionPapers?: ResolutionPaperWhereInputArgument | null | undefined,
  requests?: RequestWhereInputArgument | null | undefined,
  AND?: CommitteeWhereInputArgument[] | null | undefined,
  OR?: CommitteeWhereInputArgument[] | null | undefined,
  NOT?: CommitteeWhereInputArgument | null | undefined
};

export type Conference = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  title: String,
  pressWebsite: String | null,
  location: String | null,
  startDate: Date | null,
  endDate: Date | null,
  hasModeratedCaucus: Boolean,
  logoSvg: String | null,
  managedByDelegator: Boolean,
  /**
   * Get the committees related to this conference
   */
  committees: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Committee[],
  /**
   * Get the users related to this conference
   */
  users: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceUser[],
  /**
   * Get the members related to this conference
   */
  members: (p?: {
    where?: ConferenceMemberWhereInputArgument | null | undefined,
    orderBy?: ConferenceMemberOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceMember[],
  /**
   * Get the representations related to this conference
   */
  representations: (p?: {
    where?: RepresentationWhereInputArgument | null | undefined,
    orderBy?: RepresentationOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Representation[],
  /**
   * Get the requestTypes related to this conference
   */
  requestTypes: (p?: {
    where?: RequestTypeWhereInputArgument | null | undefined,
    orderBy?: RequestTypeOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => RequestType[],
  /**
   * Returns a conference member for each existent representation. Useful to display a non duplicated list of non state actors.
   */
  uniqueConferenceMembers: (p?: {
    where?: ConferenceMemberWhereInputArgument | null | undefined
  }) => ConferenceMember[]
};

export type ConferenceMember = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  managedByDelegator: Boolean,
  conferenceId: ID,
  representationId: ID,
  /**
   * Get the conference related to this conferenceMember
   */
  conference: (p?: {
    where?: ConferenceWhereInputArgument | null | undefined,
    orderBy?: ConferenceOrderInputArgument | null | undefined
  }) => Conference | null,
  /**
   * Get the representation related to this conferenceMember
   */
  representation: (p?: {
    where?: RepresentationWhereInputArgument | null | undefined,
    orderBy?: RepresentationOrderInputArgument | null | undefined
  }) => Representation,
  /**
   * Get the speakerOnList related to this conferenceMember
   */
  speakerOnList: (p?: {
    where?: SpeakerOnListWhereInputArgument | null | undefined,
    orderBy?: SpeakerOnListOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => SpeakerOnList[],
  /**
   * Get the users related to this conferenceMember
   */
  users: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceUser[]
};

export type ConferenceMemberOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  managedByDelegator?: SortingParameter | null | undefined,
  conferenceId?: SortingParameter | null | undefined,
  representationId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: ConferenceMemberOrderInputArgument | null | undefined
};

export type ConferenceMemberWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  managedByDelegator?: BooleanWhereInputArgument | null | undefined,
  conferenceId?: IDWhereInputArgument | null | undefined,
  representationId?: IDWhereInputArgument | null | undefined,
  conference?: ConferenceWhereInputArgument | null | undefined,
  representation?: RepresentationWhereInputArgument | null | undefined,
  speakerOnList?: SpeakerOnListWhereInputArgument | null | undefined,
  users?: ConferenceUserWhereInputArgument | null | undefined,
  AND?: ConferenceMemberWhereInputArgument[] | null | undefined,
  OR?: ConferenceMemberWhereInputArgument[] | null | undefined,
  NOT?: ConferenceMemberWhereInputArgument | null | undefined
};

export type ConferenceOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  title?: SortingParameter | null | undefined,
  pressWebsite?: SortingParameter | null | undefined,
  location?: SortingParameter | null | undefined,
  startDate?: SortingParameter | null | undefined,
  endDate?: SortingParameter | null | undefined,
  hasModeratedCaucus?: SortingParameter | null | undefined,
  logoSvg?: SortingParameter | null | undefined,
  managedByDelegator?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: ConferenceOrderInputArgument | null | undefined
};

export type ConferenceOverview = {
  totalDelegates: Int,
  totalCommittees: Int,
  totalSpeechesAllTime: Int,
  totalResolutionsAdoptedAllTime: Int
};

export type ConferenceStats = {
  speakingLeaderboard: () => DelegationSpeakingStats[],
  commentLeaderboard: () => DelegationSpeakingStats[],
  nsaLeaderboard: () => DelegationSpeakingStats[],
  speakingByRegion: () => RegionalStats[],
  amendmentSuccessRate: () => AmendmentCountStats[],
  paperSponsorLeaderboard: () => PaperSponsorStats[],
  committeeActivity: () => CommitteeActivityStats[],
  speakingFairness: () => SpeakingFairness,
  mostContrarian: () => ContraryStats[],
  votingAlignment: () => VotingAlignmentStats[],
  attendanceTrend: () => AttendanceTrendPoint[],
  speakingTimeline: () => SpeakingTimelineBucket[]
};

export type ConferenceUser = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  conferenceUserType: ConferenceUserTypeEnum,
  name: String | null,
  managedByDelegator: Boolean,
  conferenceId: ID,
  conferenceMemberId: ID | null,
  committeeMemberId: ID | null,
  cardNumber: Int,
  /**
   * Get the user related to this conferenceUser
   */
  user: (p?: {
    where?: UserWhereInputArgument | null | undefined,
    orderBy?: UserOrderInputArgument | null | undefined
  }) => User | null,
  /**
   * Get the conference related to this conferenceUser
   */
  conference: (p?: {
    where?: ConferenceWhereInputArgument | null | undefined,
    orderBy?: ConferenceOrderInputArgument | null | undefined
  }) => Conference,
  /**
   * Get the committeeMember related to this conferenceUser
   */
  committeeMember: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined
  }) => CommitteeMember | null,
  /**
   * Get the conferenceMember related to this conferenceUser
   */
  conferenceMember: (p?: {
    where?: ConferenceMemberWhereInputArgument | null | undefined,
    orderBy?: ConferenceMemberOrderInputArgument | null | undefined
  }) => ConferenceMember | null,
  /**
   * Get the observerSeat related to this conferenceUser
   */
  observerSeat: (p?: {
    where?: ObserverSeatWhereInputArgument | null | undefined,
    orderBy?: ObserverSeatOrderInputArgument | null | undefined
  }) => ObserverSeat | null,
  /**
   * Get the presenceEvents related to this conferenceUser
   */
  presenceEvents: (p?: {
    where?: PresenceEventWhereInputArgument | null | undefined,
    orderBy?: PresenceEventOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PresenceEvent[],
  /**
   * Get the triggeredPresenceEvents related to this conferenceUser
   */
  triggeredPresenceEvents: (p?: {
    where?: PresenceEventWhereInputArgument | null | undefined,
    orderBy?: PresenceEventOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PresenceEvent[],
  /**
   * Get the paperEditorships related to this conferenceUser
   */
  paperEditorships: (p?: {
    where?: PaperEditorWhereInputArgument | null | undefined,
    orderBy?: PaperEditorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperEditor[],
  /**
   * Get the authoredComments related to this conferenceUser
   */
  authoredComments: (p?: {
    where?: ResolutionCommentWhereInputArgument | null | undefined,
    orderBy?: ResolutionCommentOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionComment[],
  /**
   * Get the requests related to this conferenceUser
   */
  requests: (p?: {
    where?: RequestWhereInputArgument | null | undefined,
    orderBy?: RequestOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Request[],
  /**
   * Get the resolvedRequests related to this conferenceUser
   */
  resolvedRequests: (p?: {
    where?: RequestWhereInputArgument | null | undefined,
    orderBy?: RequestOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Request[],
  userEmail: String | null,
  isCheckedIn: Boolean,
  currentCommitteeId: String | null,
  currentCheckedInSince: DateTime | null
};

export type ConferenceUserOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  conferenceUserType?: SortingParameter | null | undefined,
  userEmail?: SortingParameter | null | undefined,
  name?: SortingParameter | null | undefined,
  managedByDelegator?: SortingParameter | null | undefined,
  conferenceId?: SortingParameter | null | undefined,
  conferenceMemberId?: SortingParameter | null | undefined,
  committeeMemberId?: SortingParameter | null | undefined,
  cardNumber?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: ConferenceUserOrderInputArgument | null | undefined
};

export type ConferenceUserTypeEnum = "ADMIN" | "TEAM" | "SPECTATOR" | "DELEGATE" | "NON_STATE_ACTOR";

export type ConferenceUserTypeEnumWhereInputArgument = {
  eq?: ConferenceUserTypeEnum | null | undefined,
  ne?: ConferenceUserTypeEnum | null | undefined,
  in?: ConferenceUserTypeEnum[] | null | undefined,
  notIn?: ConferenceUserTypeEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: ConferenceUserTypeEnumWhereInputArgument[] | null | undefined,
  OR?: ConferenceUserTypeEnumWhereInputArgument[] | null | undefined,
  NOT?: ConferenceUserTypeEnumWhereInputArgument | null | undefined
};

export type ConferenceUserWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  conferenceUserType?: ConferenceUserTypeEnumWhereInputArgument | null | undefined,
  userEmail?: IDWhereInputArgument | null | undefined,
  name?: StringWhereInputArgument | null | undefined,
  managedByDelegator?: BooleanWhereInputArgument | null | undefined,
  conferenceId?: IDWhereInputArgument | null | undefined,
  conferenceMemberId?: IDWhereInputArgument | null | undefined,
  committeeMemberId?: IDWhereInputArgument | null | undefined,
  cardNumber?: IntWhereInputArgument | null | undefined,
  user?: UserWhereInputArgument | null | undefined,
  conference?: ConferenceWhereInputArgument | null | undefined,
  committeeMember?: CommitteeMemberWhereInputArgument | null | undefined,
  conferenceMember?: ConferenceMemberWhereInputArgument | null | undefined,
  observerSeat?: ObserverSeatWhereInputArgument | null | undefined,
  presenceEvents?: PresenceEventWhereInputArgument | null | undefined,
  triggeredPresenceEvents?: PresenceEventWhereInputArgument | null | undefined,
  paperEditorships?: PaperEditorWhereInputArgument | null | undefined,
  authoredComments?: ResolutionCommentWhereInputArgument | null | undefined,
  requests?: RequestWhereInputArgument | null | undefined,
  resolvedRequests?: RequestWhereInputArgument | null | undefined,
  AND?: ConferenceUserWhereInputArgument[] | null | undefined,
  OR?: ConferenceUserWhereInputArgument[] | null | undefined,
  NOT?: ConferenceUserWhereInputArgument | null | undefined
};

export type ConferenceWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  title?: StringWhereInputArgument | null | undefined,
  pressWebsite?: StringWhereInputArgument | null | undefined,
  location?: StringWhereInputArgument | null | undefined,
  startDate?: DateWhereInputArgument | null | undefined,
  endDate?: DateWhereInputArgument | null | undefined,
  hasModeratedCaucus?: BooleanWhereInputArgument | null | undefined,
  logoSvg?: StringWhereInputArgument | null | undefined,
  managedByDelegator?: BooleanWhereInputArgument | null | undefined,
  committees?: CommitteeWhereInputArgument | null | undefined,
  users?: ConferenceUserWhereInputArgument | null | undefined,
  members?: ConferenceMemberWhereInputArgument | null | undefined,
  representations?: RepresentationWhereInputArgument | null | undefined,
  requestTypes?: RequestTypeWhereInputArgument | null | undefined,
  AND?: ConferenceWhereInputArgument[] | null | undefined,
  OR?: ConferenceWhereInputArgument[] | null | undefined,
  NOT?: ConferenceWhereInputArgument | null | undefined
};

export type ContraryStats = {
  representationId: String,
  representationName: String | null,
  alpha2Code: String | null,
  contraryVotes: Int,
  totalVotes: Int
};

/**
 * A point in time, ISO 8601 text
 */
export type DateTime = Date;

export type DateTimeWhereInputArgument = {
  eq?: DateTime | null | undefined,
  ne?: DateTime | null | undefined,
  in?: DateTime[] | null | undefined,
  notIn?: DateTime[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  gt?: DateTime | null | undefined,
  gte?: DateTime | null | undefined,
  lt?: DateTime | null | undefined,
  lte?: DateTime | null | undefined,
  AND?: DateTimeWhereInputArgument[] | null | undefined,
  OR?: DateTimeWhereInputArgument[] | null | undefined,
  NOT?: DateTimeWhereInputArgument | null | undefined
};

export type DateWhereInputArgument = {
  eq?: Date | null | undefined,
  ne?: Date | null | undefined,
  in?: Date[] | null | undefined,
  notIn?: Date[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  gt?: Date | null | undefined,
  gte?: Date | null | undefined,
  lt?: Date | null | undefined,
  lte?: Date | null | undefined,
  AND?: DateWhereInputArgument[] | null | undefined,
  OR?: DateWhereInputArgument[] | null | undefined,
  NOT?: DateWhereInputArgument | null | undefined
};

/**
 * A decimal number as text, e.g. "19.99", with every digit it has. Arguments also take numbers, which clients may have rounded.
 */
export type Decimal = string;

export type DecimalWhereInputArgument = {
  eq?: Decimal | number | null | undefined,
  ne?: Decimal | number | null | undefined,
  in?: (Decimal | number)[] | null | undefined,
  notIn?: (Decimal | number)[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  gt?: Decimal | number | null | undefined,
  gte?: Decimal | number | null | undefined,
  lt?: Decimal | number | null | undefined,
  lte?: Decimal | number | null | undefined,
  AND?: DecimalWhereInputArgument[] | null | undefined,
  OR?: DecimalWhereInputArgument[] | null | undefined,
  NOT?: DecimalWhereInputArgument | null | undefined
};

export type DelegationSpeakingStats = {
  representationId: String,
  representationName: String | null,
  alpha2Code: String | null,
  regionalGroup: String | null,
  representationType: String | null,
  totalSeconds: Int,
  speechCount: Int,
  commentCount: Int
};

/**
 * An email address as the HTML standard defines it (https://html.spec.whatwg.org/multipage/input.html#valid-e-mail-address). Lowercased.
 */
export type EmailAddress = string;

export type FloatWhereInputArgument = {
  eq?: Float | null | undefined,
  ne?: Float | null | undefined,
  in?: Float[] | null | undefined,
  notIn?: Float[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  gt?: Float | null | undefined,
  gte?: Float | null | undefined,
  lt?: Float | null | undefined,
  lte?: Float | null | undefined,
  AND?: FloatWhereInputArgument[] | null | undefined,
  OR?: FloatWhereInputArgument[] | null | undefined,
  NOT?: FloatWhereInputArgument | null | undefined
};

export type Float = number;

export type HeartbeatStats = {
  speechesToday: Int,
  votesHeldToday: Int,
  resolutionsAdoptedToday: Int,
  debateSecondsToday: Int
};

export type IDWhereInputArgument = {
  eq?: ID | null | undefined,
  ne?: ID | null | undefined,
  in?: ID[] | null | undefined,
  notIn?: ID[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: IDWhereInputArgument[] | null | undefined,
  OR?: IDWhereInputArgument[] | null | undefined,
  NOT?: IDWhereInputArgument | null | undefined
};

/**
 * The public keys NSA nametags and cards are checked against; the scanner keeps them for offline use.
 */
export type IdentityKeys = {
  /**
   * The linked DELEGATOR's keys (its `signedCodeKeys`).
   */
  delegator: () => SigningKey[],
  /**
   * This instance's keys, for its own cards.
   */
  own: () => SigningKey[]
};

/**
 * Import data. You can find the JSON schema here: /api/schema/import
 */
export type ImportData = {
  id: ID,
  title: String,
  location?: String | null | undefined,
  startDate?: Date | null | undefined,
  endDate?: Date | null | undefined,
  committees: ImportDataCommittee[],
  representations: ImportDataRepresentation[],
  conferenceMembers: ImportDataConferenceMember[],
  committeeMembers: ImportDataCommitteeMember[],
  conferenceUsers?: ImportDataConferenceUser[] | null | undefined,
  agendaItems: ImportDataAgendaItem[],
  requestTypes?: ImportDataRequestType[] | null | undefined
};

export type ImportDataAgendaItem = {
  id?: ID | null | undefined,
  committeeId: ID,
  title: String
};

export type ImportDataCommittee = {
  id: ID,
  name: String,
  abbreviation: String,
  observersVoteOnProcedure?: Boolean | null | undefined
};

export type ImportDataCommitteeMember = {
  id: ID,
  committeeId: ID,
  representationId: ID
};

export type ImportDataConferenceMember = {
  id: ID,
  representationId: ID
};

export type ImportDataConferenceUser = {
  id?: ID | null | undefined,
  conferenceUserType: ConferenceUserTypeEnum,
  userEmail: String,
  name?: String | null | undefined,
  conferenceMemberId?: ID | null | undefined,
  committeeMemberId?: ID | null | undefined
};

export type ImportDataRepresentation = {
  id: ID,
  name?: String | null | undefined,
  alpha2Code?: String | null | undefined,
  alpha3Code?: String | null | undefined,
  representationType: RepresentationTypeEnum,
  icon?: String | null | undefined,
  regionalGroup?: RegionalGroupEnum | null | undefined
};

export type ImportDataRequestType = {
  id?: ID | null | undefined,
  name: String,
  icon?: String | null | undefined,
  enabled?: Boolean | null | undefined,
  delegatesOnly?: Boolean | null | undefined
};

export type InstanceLink = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  remoteUrl: String,
  lastEventAt: DateTime | null,
  lastReconcileAt: DateTime | null,
  lastError: String | null,
  remoteSigningKeys: JSON | null
};

export type InstanceLinkOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  remoteUrl?: SortingParameter | null | undefined,
  lastEventAt?: SortingParameter | null | undefined,
  lastReconcileAt?: SortingParameter | null | undefined,
  lastError?: SortingParameter | null | undefined,
  remoteSigningKeys?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: InstanceLinkOrderInputArgument | null | undefined
};

export type InstanceLinkWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  remoteUrl?: StringWhereInputArgument | null | undefined,
  lastEventAt?: DateTimeWhereInputArgument | null | undefined,
  lastReconcileAt?: DateTimeWhereInputArgument | null | undefined,
  lastError?: StringWhereInputArgument | null | undefined,
  remoteSigningKeys?: JSONWhereInputArgument | null | undefined,
  AND?: InstanceLinkWhereInputArgument[] | null | undefined,
  OR?: InstanceLinkWhereInputArgument[] | null | undefined,
  NOT?: InstanceLinkWhereInputArgument | null | undefined
};

export type IntWhereInputArgument = {
  eq?: Int | null | undefined,
  ne?: Int | null | undefined,
  in?: Int[] | null | undefined,
  notIn?: Int[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  gt?: Int | null | undefined,
  gte?: Int | null | undefined,
  lt?: Int | null | undefined,
  lte?: Int | null | undefined,
  AND?: IntWhereInputArgument[] | null | undefined,
  OR?: IntWhereInputArgument[] | null | undefined,
  NOT?: IntWhereInputArgument | null | undefined
};

/**
 * Any JSON value
 */
export type JSON = any;

export type JSONWhereInputArgument = {
  eq?: JSON | null | undefined,
  ne?: JSON | null | undefined,
  in?: JSON[] | null | undefined,
  notIn?: JSON[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: JSONWhereInputArgument[] | null | undefined,
  OR?: JSONWhereInputArgument[] | null | undefined,
  NOT?: JSONWhereInputArgument | null | undefined
};

export type ListTypeSpeakingEntry = {
  listType: String,
  totalSeconds: Int,
  speechCount: Int
};

export type LongestSpeechToday = {
  committeeId: ID,
  committeeName: String,
  committeeAbbreviation: String,
  durationSeconds: Int
};

export type MissionControlCommitteeActivityEntry = {
  committeeId: ID,
  committeeName: String,
  committeeAbbreviation: String,
  totalSpeakingSeconds: Int,
  speechCount: Int,
  voteCount: Int
};

export type MissionControlPulse = {
  heartbeat: () => HeartbeatStats,
  busiestCommittee: () => BusiestCommittee | null,
  closestVote: () => ClosestVote | null,
  recentAdoptions: () => RecentAdoption[],
  committeeActivityLeaderboard: () => MissionControlCommitteeActivityEntry[],
  speakingByRegion: () => MissionControlRegionSpeakingEntry[],
  conferenceOverview: () => ConferenceOverview,
  resolutionFunnel: () => ResolutionFunnelEntry[],
  speakingByRepresentationType: () => RepresentationTypeSpeakingEntry[],
  longestSpeechToday: () => LongestSpeechToday | null,
  amendmentActivity: () => AmendmentActivityEntry[],
  voteOutcomesToday: () => VoteOutcomeEntry[],
  papersAwaitingVote: Int,
  papersPerCommittee: () => CommitteePaperCountEntry[],
  speakingByListType: () => ListTypeSpeakingEntry[]
};

export type MissionControlRegionSpeakingEntry = {
  group: String,
  totalSeconds: Int,
  delegationCount: Int,
  speechCount: Int
};

export type Mutation = {
  createAgendaItem: (p: {
    id?: ID | null | undefined,
    speakersListId?: ID | null | undefined,
    commentListId?: ID | null | undefined,
    title: String,
    committeeId: ID
  }) => AgendaItem,
  createCommittee: (p: {
    id?: ID | null | undefined,
    conferenceId: ID,
    name: String,
    abbreviation: String
  }) => Committee,
  deleteCommittee: (p: {
    id: ID
  }) => Boolean,
  updateCommittee: (p: {
    id: ID,
    name?: String | null | undefined,
    abbreviation?: String | null | undefined,
    whiteboardContent?: String | null | undefined,
    showWhiteboard?: Boolean | null | undefined,
    status?: CommitteeStatusEnum | null | undefined,
    statusHeadline?: String | null | undefined,
    statusUntil?: DateTime | null | undefined,
    stateOfDebate?: String | null | undefined,
    activeAgendaItemId?: ID | null | undefined,
    allowDelegationsToAddThemselvesToSpeakersList?: Boolean | null | undefined,
    allowRequests?: Boolean | null | undefined,
    presentationLayout?: String | null | undefined,
    presentationRootFontSize?: Int | null | undefined,
    presentationResolutionFontSize?: Int | null | undefined,
    displayRegionalGroups?: Boolean | null | undefined,
    observersVoteOnProcedure?: Boolean | null | undefined,
    presentationShowRequests?: Boolean | null | undefined
  }) => Committee,
  setActiveDraftResolution: (p: {
    committeeId: ID,
    paperId?: ID | null | undefined
  }) => Committee,
  setActiveAmendment: (p: {
    committeeId: ID,
    amendmentId?: ID | null | undefined
  }) => Committee,
  setCommitteeResolutionToggles: (p: {
    committeeId: ID,
    supportReevaluationOpen?: Boolean | null | undefined,
    amendmentSubmissionOpen?: Boolean | null | undefined,
    amendmentSponsoringOpen?: Boolean | null | undefined,
    currentOperativeIndex?: Int | null | undefined
  }) => Committee,
  createCommitteeMember: (p: {
    id?: ID | null | undefined,
    committeeId: ID,
    representationId: ID
  }) => CommitteeMember,
  deleteCommitteeMember: (p: {
    id: ID
  }) => Boolean,
  setPresenceForCommitteeMembers: (p: {
    ids: ID[],
    present: Boolean,
    rollCallSessionId?: ID | null | undefined
  }) => CommitteeMember[],
  createConferenceMember: (p: {
    id?: ID | null | undefined,
    conferenceId: ID,
    representationId: ID
  }) => ConferenceMember,
  deleteConferenceMember: (p: {
    id: ID
  }) => Boolean,
  updateConference: (p: {
    id: ID,
    title?: String | null | undefined,
    pressWebsite?: String | null | undefined,
    location?: String | null | undefined,
    startDate?: Date | null | undefined,
    endDate?: Date | null | undefined,
    hasModeratedCaucus?: Boolean | null | undefined,
    logoSvg?: String | null | undefined
  }) => Conference,
  deleteConference: (p: {
    id: ID
  }) => Boolean,
  createConferenceUser: (p: {
    id?: ID | null | undefined,
    conferenceId: ID,
    userEmail: String,
    name?: String | null | undefined,
    conferenceUserType: ConferenceUserTypeEnum
  }) => ConferenceUser,
  deleteConferenceUser: (p: {
    id: ID
  }) => Boolean,
  updateConferenceUser: (p: {
    id: ID,
    conferenceUserType: ConferenceUserTypeEnum,
    committeeMemberId?: ID | null | undefined,
    conferenceMemberId?: ID | null | undefined,
    name?: String | null | undefined
  }) => ConferenceUser,
  createRepresentation: (p: {
    id?: ID | null | undefined,
    conferenceId: ID,
    type: RepresentationTypeEnum,
    name?: String | null | undefined,
    alpha2Code?: String | null | undefined,
    alpha3Code?: String | null | undefined,
    icon?: String | null | undefined
  }) => Representation,
  convertNsaToObserver: (p: {
    representationId: ID,
    alpha2Code: String,
    alpha3Code: String,
    seats: ObserverSeatInput[]
  }) => Boolean,
  deleteRepresentation: (p: {
    id: ID
  }) => Boolean,
  setObserverSeat: (p: {
    conferenceUserId: ID,
    committeeId?: ID | null | undefined
  }) => Boolean,
  revertObserverConversion: (p: {
    representationId: ID
  }) => Boolean,
  updateSpeakersList: (p: {
    id: ID,
    speakingTime?: Int | null | undefined,
    timeLeft?: Int | null | undefined,
    startTimestamp?: DateTime | null | undefined,
    stopTimer?: Boolean | null | undefined,
    isClosed?: Boolean | null | undefined,
    phase?: SpeakersListPhaseEnum | null | undefined
  }) => SpeakersList,
  clearSpeakersList: (p: {
    id: ID
  }) => SpeakersList,
  updateSpeakerOnList: (p: {
    id: ID,
    overwriteName?: String | null | undefined
  }) => SpeakerOnList,
  addSpeakerOnList: (p: {
    id?: ID | null | undefined,
    committeeMemberId?: ID | null | undefined,
    conferenceMemberId?: ID | null | undefined,
    speakersListId: ID,
    position?: Int | null | undefined
  }) => SpeakerOnList,
  removeSpeakerOnList: (p: {
    speakerOnListId: ID
  }) => SpeakersList,
  selfAddToSpeakersList: (p: {
    id?: ID | null | undefined,
    speakersListId: ID
  }) => SpeakerOnList,
  selfRemoveFromSpeakersList: (p: {
    speakersListId: ID
  }) => SpeakersList,
  moveSpeakerToPosition: (p: {
    id: ID,
    position: Int
  }) => SpeakerOnList,
  importDelegatorConference: (p: {
    data: ImportData
  }) => Conference,
  recordNsaCheckIn: (p: {
    id?: ID | null | undefined,
    committeeId: ID,
    /**
     * A scanned nametag or NSA card; verified here again.
     */
    code?: String | null | undefined,
    /**
     * The NSA picked by name, when the code does not scan.
     */
    conferenceUserId?: ID | null | undefined
  }) => PresenceEvent,
  recordNsaCheckOut: (p: {
    id?: ID | null | undefined,
    committeeId: ID,
    /**
     * A scanned nametag or NSA card; verified here again.
     */
    code?: String | null | undefined,
    /**
     * The NSA picked by name, when the code does not scan.
     */
    conferenceUserId?: ID | null | undefined
  }) => PresenceEvent,
  insertPresenceEvent: (p: {
    id?: ID | null | undefined,
    conferenceUserId: ID,
    committeeId: ID,
    present: Boolean,
    markerType?: PresenceEventMarkerEnum | null | undefined,
    timestamp?: DateTime | null | undefined,
    note?: String | null | undefined
  }) => PresenceEvent,
  updatePresenceEvent: (p: {
    id: ID,
    timestamp?: DateTime | null | undefined,
    present?: Boolean | null | undefined,
    committeeId?: ID | null | undefined,
    note?: String | null | undefined
  }) => PresenceEvent,
  deletePresenceEvent: (p: {
    id: ID
  }) => PresenceEvent,
  /**
   * The printable cards of a conference's NSAs, all or the given ones, signed by this instance (admins). Without the people synced from DELEGATOR, which prints theirs. A mutation so no cache hands back old codes; it writes nothing.
   */
  issueNsaCards: (p: {
    conferenceId: ID,
    conferenceUserIds?: ID[] | null | undefined
  }) => NsaCard[],
  /**
   * A new card for a lost one: raises the NSA's card number, so the earlier cards stop scanning (admins).
   */
  reprintNsaCard: (p: {
    conferenceId: ID,
    conferenceUserId: ID
  }) => NsaCard,
  startRollCallSession: (p: {
    id?: ID | null | undefined,
    committeeId: ID
  }) => RollCallSession,
  setRollCallSessionIndex: (p: {
    id: ID,
    currentMemberIndex: Int
  }) => RollCallSession,
  completeRollCallSession: (p: {
    id: ID
  }) => Boolean,
  startVotingSession: (p: {
    id?: ID | null | undefined,
    committeeId: ID,
    mode: VotingModeEnum,
    majority: VotingMajorityTypeEnum,
    majorityAmount: Int,
    withAbstentions: Boolean,
    substantive?: Boolean | null | undefined,
    voteName?: String | null | undefined,
    currentStage?: VotingStageEnum | null | undefined,
    deviceVotingWindowSeconds?: Int | null | undefined
  }) => VotingSession,
  updateVotingSession: (p: {
    id: ID,
    currentStage?: VotingStageEnum | null | undefined,
    votesPro?: Int | null | undefined,
    votesCon?: Int | null | undefined,
    votesAbstain?: Int | null | undefined,
    currentMemberIndex?: Int | null | undefined
  }) => VotingSession,
  setVoteForMember: (p: {
    id?: ID | null | undefined,
    sessionId: ID,
    committeeMemberId: ID,
    vote: VoteChoiceEnum
  }) => VotingVote,
  castDeviceVote: (p: {
    id?: ID | null | undefined,
    sessionId: ID,
    vote: VoteChoiceEnum,
    committeeMemberId?: ID | null | undefined
  }) => VotingVote,
  completeVotingSession: (p: {
    id: ID,
    outcome?: VotingOutcomeEnum | null | undefined
  }) => Boolean,
  createResolutionPaper: (p: {
    id?: ID | null | undefined,
    committeeId: ID,
    agendaItemId: ID,
    creatorCommitteeMemberId?: ID | null | undefined,
    status?: PaperStatusEnum | null | undefined,
    title?: String | null | undefined
  }) => ResolutionPaper,
  updateResolutionPaper: (p: {
    id: ID,
    title?: String | null | undefined,
    status?: PaperStatusEnum | null | undefined,
    documentNumber?: String | null | undefined,
    deployConfetti?: Boolean | null | undefined
  }) => ResolutionPaper,
  deleteResolutionPaper: (p: {
    id: ID
  }) => Boolean,
  concludeResolutionPaperVote: (p: {
    paperId: ID,
    votingSessionId: ID
  }) => ResolutionPaper,
  addPaperEditor: (p: {
    id?: ID | null | undefined,
    paperId: ID,
    conferenceUserId: ID
  }) => PaperEditor,
  removePaperEditor: (p: {
    id: ID
  }) => Boolean,
  addPaperSponsor: (p: {
    id?: ID | null | undefined,
    paperId: ID,
    committeeMemberId?: ID | null | undefined
  }) => PaperSponsor,
  removePaperSponsor: (p: {
    id: ID
  }) => Boolean,
  createPaperShareCode: (p: {
    id?: ID | null | undefined,
    paperId: ID,
    permission: ShareCodePermissionEnum
  }) => PaperShareCode,
  deletePaperShareCode: (p: {
    id: ID
  }) => Boolean,
  redeemPaperShareCode: (p: {
    code: String
  }) => Boolean,
  createManualSnapshot: (p: {
    id?: ID | null | undefined,
    paperId: ID
  }) => PaperContentSnapshot,
  restorePaperFromSnapshot: (p: {
    snapshotId: ID
  }) => PaperContentSnapshot,
  createResolutionComment: (p: {
    id?: ID | null | undefined,
    paperId: ID,
    content: String,
    clauseId?: String | null | undefined,
    parentCommentId?: ID | null | undefined,
    visibility?: CommentVisibilityEnum | null | undefined
  }) => ResolutionComment,
  updateResolutionComment: (p: {
    id: ID,
    content: String
  }) => ResolutionComment,
  deleteResolutionComment: (p: {
    id: ID
  }) => Boolean,
  createAmendment: (p: {
    id?: ID | null | undefined,
    paperId: ID,
    type: AmendmentTypeEnum,
    proposerCommitteeMemberId?: ID | null | undefined,
    status?: AmendmentStatusEnum | null | undefined,
    targetClauseId?: String | null | undefined,
    targetOperativeIndex?: Int | null | undefined,
    newContent?: String | null | undefined,
    targetPosition?: Int | null | undefined
  }) => Amendment,
  submitAmendment: (p: {
    id: ID
  }) => Amendment,
  acceptAmendment: (p: {
    id: ID,
    consensus?: Boolean | null | undefined
  }) => Amendment,
  rejectAmendment: (p: {
    id: ID
  }) => Amendment,
  deleteAmendment: (p: {
    id: ID
  }) => Boolean,
  addAmendmentSponsor: (p: {
    id?: ID | null | undefined,
    amendmentId: ID,
    committeeMemberId?: ID | null | undefined
  }) => AmendmentSponsor,
  removeAmendmentSponsor: (p: {
    id: ID
  }) => Boolean,
  updateAmendmentReviewItem: (p: {
    reviewItemId: ID,
    phase?: AmendmentReviewPhaseEnum | null | undefined,
    verdictObsolete?: Boolean | null | undefined,
    verdictRewrite?: String | null | undefined,
    aiObsolete?: Boolean | null | undefined,
    aiObsoleteReason?: String | null | undefined,
    aiRewriteSuggestion?: String | null | undefined,
    aiRewriteReason?: String | null | undefined
  }) => Boolean,
  linkOperativeClauseVote: (p: {
    id?: ID | null | undefined,
    paperId: ID,
    clauseId: String,
    votingSessionId: ID
  }) => OperativeClauseVote,
  unlinkOperativeClauseVote: (p: {
    paperId: ID,
    clauseId: String
  }) => Boolean,
  createRequestType: (p: {
    id?: ID | null | undefined,
    conferenceId: ID,
    name: String,
    icon?: String | null | undefined,
    delegatesOnly?: Boolean | null | undefined,
    showOnPresentation?: Boolean | null | undefined
  }) => RequestType,
  updateRequestType: (p: {
    id: ID,
    name?: String | null | undefined,
    icon?: String | null | undefined,
    priority?: Int | null | undefined,
    enabled?: Boolean | null | undefined,
    delegatesOnly?: Boolean | null | undefined,
    showOnPresentation?: Boolean | null | undefined
  }) => RequestType,
  deleteRequestType: (p: {
    id: ID
  }) => Boolean,
  createRequest: (p: {
    id?: ID | null | undefined,
    committeeId: ID,
    requestTypeId: ID
  }) => Request,
  createManualRequest: (p: {
    id?: ID | null | undefined,
    committeeId: ID,
    requestTypeId: ID,
    committeeMemberId?: ID | null | undefined,
    conferenceMemberId?: ID | null | undefined
  }) => Request,
  resolveRequest: (p: {
    id: ID
  }) => Request,
  withdrawRequest: (p: {
    id: ID
  }) => Request,
  aiCall: (p: {
    messages: AiMessageInput[],
    temperature?: Float | null | undefined,
    maxTokens?: Int | null | undefined,
    responseType?: AiResponseType | null | undefined,
    responseJSONSchema?: String | null | undefined
  }) => String | null,
  /**
   * Makes the link worker ask the linked DELEGATOR for everything again now, as on a reconnect (global admins and the linked DELEGATOR). False while no DELEGATOR is linked.
   */
  requestLinkSync: Boolean,
  /**
   * Asks the linked DELEGATOR to read everything of this instance again now, through DELEGATOR's own requestLinkSync (global admins). False while no DELEGATOR is linked; CONFLICT when DELEGATOR cannot be reached.
   */
  requestRemoteLinkSync: Boolean
};

export type NsaCard = {
  conferenceUserId: ID,
  name: String,
  nsaName: String | null,
  nsaIcon: String | null,
  cardNumber: Int,
  /**
   * The signed card code (kind `nsaCard`), for the QR code.
   */
  code: String
};

export type ObserverConversion = {
  createdAt: DateTime,
  updatedAt: DateTime | null,
  id: ID,
  conferenceId: ID,
  alpha2Code: String,
  alpha3Code: String,
  /**
   * Get the representation related to this observerConversion
   */
  representation: (p?: {
    where?: RepresentationWhereInputArgument | null | undefined,
    orderBy?: RepresentationOrderInputArgument | null | undefined
  }) => Representation | null,
  /**
   * Get the conference related to this observerConversion
   */
  conference: (p?: {
    where?: ConferenceWhereInputArgument | null | undefined,
    orderBy?: ConferenceOrderInputArgument | null | undefined
  }) => Conference,
  /**
   * Get the seats related to this observerConversion
   */
  seats: (p?: {
    where?: ObserverSeatWhereInputArgument | null | undefined,
    orderBy?: ObserverSeatOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ObserverSeat[]
};

export type ObserverConversionOrderInputArgument = {
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  id?: SortingParameter | null | undefined,
  conferenceId?: SortingParameter | null | undefined,
  alpha2Code?: SortingParameter | null | undefined,
  alpha3Code?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: ObserverConversionOrderInputArgument | null | undefined
};

export type ObserverConversionWhereInputArgument = {
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  id?: IDWhereInputArgument | null | undefined,
  conferenceId?: IDWhereInputArgument | null | undefined,
  alpha2Code?: StringWhereInputArgument | null | undefined,
  alpha3Code?: StringWhereInputArgument | null | undefined,
  representation?: RepresentationWhereInputArgument | null | undefined,
  conference?: ConferenceWhereInputArgument | null | undefined,
  seats?: ObserverSeatWhereInputArgument | null | undefined,
  AND?: ObserverConversionWhereInputArgument[] | null | undefined,
  OR?: ObserverConversionWhereInputArgument[] | null | undefined,
  NOT?: ObserverConversionWhereInputArgument | null | undefined
};

export type ObserverSeat = {
  createdAt: DateTime,
  updatedAt: DateTime | null,
  id: ID,
  conversionId: ID,
  committeeId: ID | null,
  /**
   * Get the conversion related to this observerSeat
   */
  conversion: (p?: {
    where?: ObserverConversionWhereInputArgument | null | undefined,
    orderBy?: ObserverConversionOrderInputArgument | null | undefined
  }) => ObserverConversion,
  /**
   * Get the conferenceUser related to this observerSeat
   */
  conferenceUser: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined
  }) => ConferenceUser | null,
  /**
   * Get the committee related to this observerSeat
   */
  committee: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined
  }) => Committee | null
};

export type ObserverSeatInput = {
  conferenceUserId: ID,
  committeeId: ID
};

export type ObserverSeatOrderInputArgument = {
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  id?: SortingParameter | null | undefined,
  conversionId?: SortingParameter | null | undefined,
  committeeId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: ObserverSeatOrderInputArgument | null | undefined
};

export type ObserverSeatWhereInputArgument = {
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  id?: IDWhereInputArgument | null | undefined,
  conversionId?: IDWhereInputArgument | null | undefined,
  committeeId?: IDWhereInputArgument | null | undefined,
  conversion?: ObserverConversionWhereInputArgument | null | undefined,
  conferenceUser?: ConferenceUserWhereInputArgument | null | undefined,
  committee?: CommitteeWhereInputArgument | null | undefined,
  AND?: ObserverSeatWhereInputArgument[] | null | undefined,
  OR?: ObserverSeatWhereInputArgument[] | null | undefined,
  NOT?: ObserverSeatWhereInputArgument | null | undefined
};

export type OperativeClauseVote = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  paperId: ID,
  clauseId: String,
  votingSessionId: ID,
  /**
   * Get the paper related to this operativeClauseVote
   */
  paper: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined
  }) => ResolutionPaper,
  /**
   * Get the vote related to this operativeClauseVote
   */
  vote: (p?: {
    where?: VotingSessionWhereInputArgument | null | undefined,
    orderBy?: VotingSessionOrderInputArgument | null | undefined
  }) => VotingSession
};

export type OperativeClauseVoteOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  paperId?: SortingParameter | null | undefined,
  clauseId?: SortingParameter | null | undefined,
  votingSessionId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: OperativeClauseVoteOrderInputArgument | null | undefined
};

export type OperativeClauseVoteWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  paperId?: IDWhereInputArgument | null | undefined,
  clauseId?: StringWhereInputArgument | null | undefined,
  votingSessionId?: IDWhereInputArgument | null | undefined,
  paper?: ResolutionPaperWhereInputArgument | null | undefined,
  vote?: VotingSessionWhereInputArgument | null | undefined,
  AND?: OperativeClauseVoteWhereInputArgument[] | null | undefined,
  OR?: OperativeClauseVoteWhereInputArgument[] | null | undefined,
  NOT?: OperativeClauseVoteWhereInputArgument | null | undefined
};

export type PaperContentSnapshot = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  paperId: ID,
  content: String,
  trigger: SnapshotTriggerEnum,
  /**
   * Get the paper related to this paperContentSnapshot
   */
  paper: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined
  }) => ResolutionPaper
};

export type PaperContentSnapshotOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  paperId?: SortingParameter | null | undefined,
  content?: SortingParameter | null | undefined,
  trigger?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: PaperContentSnapshotOrderInputArgument | null | undefined
};

export type PaperContentSnapshotWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  paperId?: IDWhereInputArgument | null | undefined,
  content?: StringWhereInputArgument | null | undefined,
  trigger?: SnapshotTriggerEnumWhereInputArgument | null | undefined,
  paper?: ResolutionPaperWhereInputArgument | null | undefined,
  AND?: PaperContentSnapshotWhereInputArgument[] | null | undefined,
  OR?: PaperContentSnapshotWhereInputArgument[] | null | undefined,
  NOT?: PaperContentSnapshotWhereInputArgument | null | undefined
};

export type PaperEditor = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  paperId: ID,
  conferenceUserId: ID,
  /**
   * Get the paper related to this paperEditor
   */
  paper: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined
  }) => ResolutionPaper,
  /**
   * Get the conferenceUser related to this paperEditor
   */
  conferenceUser: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined
  }) => ConferenceUser
};

export type PaperEditorOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  paperId?: SortingParameter | null | undefined,
  conferenceUserId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: PaperEditorOrderInputArgument | null | undefined
};

export type PaperEditorWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  paperId?: IDWhereInputArgument | null | undefined,
  conferenceUserId?: IDWhereInputArgument | null | undefined,
  paper?: ResolutionPaperWhereInputArgument | null | undefined,
  conferenceUser?: ConferenceUserWhereInputArgument | null | undefined,
  AND?: PaperEditorWhereInputArgument[] | null | undefined,
  OR?: PaperEditorWhereInputArgument[] | null | undefined,
  NOT?: PaperEditorWhereInputArgument | null | undefined
};

export type PaperShareCode = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  paperId: ID,
  code: String,
  permission: ShareCodePermissionEnum,
  /**
   * Get the paper related to this paperShareCode
   */
  paper: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined
  }) => ResolutionPaper
};

export type PaperShareCodeOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  paperId?: SortingParameter | null | undefined,
  code?: SortingParameter | null | undefined,
  permission?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: PaperShareCodeOrderInputArgument | null | undefined
};

export type PaperShareCodeWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  paperId?: IDWhereInputArgument | null | undefined,
  code?: StringWhereInputArgument | null | undefined,
  permission?: ShareCodePermissionEnumWhereInputArgument | null | undefined,
  paper?: ResolutionPaperWhereInputArgument | null | undefined,
  AND?: PaperShareCodeWhereInputArgument[] | null | undefined,
  OR?: PaperShareCodeWhereInputArgument[] | null | undefined,
  NOT?: PaperShareCodeWhereInputArgument | null | undefined
};

export type PaperSponsor = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  paperId: ID,
  committeeMemberId: ID,
  /**
   * Get the paper related to this paperSponsor
   */
  paper: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined
  }) => ResolutionPaper,
  /**
   * Get the committeeMember related to this paperSponsor
   */
  committeeMember: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined
  }) => CommitteeMember
};

export type PaperSponsorOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  paperId?: SortingParameter | null | undefined,
  committeeMemberId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: PaperSponsorOrderInputArgument | null | undefined
};

export type PaperSponsorStats = {
  representationId: String,
  representationName: String | null,
  alpha2Code: String | null,
  sponsorships: Int
};

export type PaperSponsorWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  paperId?: IDWhereInputArgument | null | undefined,
  committeeMemberId?: IDWhereInputArgument | null | undefined,
  paper?: ResolutionPaperWhereInputArgument | null | undefined,
  committeeMember?: CommitteeMemberWhereInputArgument | null | undefined,
  AND?: PaperSponsorWhereInputArgument[] | null | undefined,
  OR?: PaperSponsorWhereInputArgument[] | null | undefined,
  NOT?: PaperSponsorWhereInputArgument | null | undefined
};

export type PaperStatusEnum = "WORKING_PAPER" | "SUBMITTED" | "DRAFT_RESOLUTION" | "AMENDMENT_PHASE" | "VOTING_PHASE" | "FINAL";

export type PaperStatusEnumWhereInputArgument = {
  eq?: PaperStatusEnum | null | undefined,
  ne?: PaperStatusEnum | null | undefined,
  in?: PaperStatusEnum[] | null | undefined,
  notIn?: PaperStatusEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: PaperStatusEnumWhereInputArgument[] | null | undefined,
  OR?: PaperStatusEnumWhereInputArgument[] | null | undefined,
  NOT?: PaperStatusEnumWhereInputArgument | null | undefined
};

/**
 * A person's name. Unicode letters from any script, with space, apostrophe, hyphen and period between name parts. NFC normalized, invisible characters stripped, whitespace collapsed, typographic apostrophes and dashes corrected.
 */
export type PersonName = string;

export type PersonalActivityStats = {
  papersSponsored: Int,
  amendmentsProposed: Int,
  amendmentsAccepted: Int
};

export type PersonalAttendanceStats = {
  totalSeconds: Int,
  committeesCount: Int
};

export type PersonalSpeakingStats = {
  totalSeconds: Int,
  speechCount: Int,
  commentCount: Int,
  avgSpeechSeconds: Float,
  longestSpeechSeconds: Int,
  avgWaitSeconds: Float,
  speakingPercentile: Float,
  speakingToAttendanceRatio: Float
};

export type PersonalStats = {
  speaking: () => PersonalSpeakingStats,
  attendance: () => PersonalAttendanceStats,
  voting: () => PersonalVotingStats,
  activity: () => PersonalActivityStats
};

export type PersonalVotingStats = {
  pro: Int,
  con: Int,
  abstain: Int,
  total: Int
};

/**
 * A phone number, validated with real per-country rules and sent as E.164 (https://en.wikipedia.org/wiki/E.164), e.g. +4915123456789. The country calling code is required.
 */
export type PhoneNumber = string;

export type PresenceEvent = {
  id: ID,
  conferenceUserId: ID,
  committeeId: ID,
  triggeredByConferenceUserId: ID | null,
  rollCallSessionId: ID | null,
  timestamp: DateTime,
  present: Boolean,
  type: PresenceEventMarkerEnum,
  note: String | null,
  /**
   * Get the conferenceUser related to this presenceEvent
   */
  conferenceUser: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined
  }) => ConferenceUser,
  /**
   * Get the committee related to this presenceEvent
   */
  committee: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined
  }) => Committee,
  /**
   * Get the triggeredBy related to this presenceEvent
   */
  triggeredBy: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined
  }) => ConferenceUser | null,
  /**
   * Get the rollCallSession related to this presenceEvent
   */
  rollCallSession: (p?: {
    where?: RollCallSessionWhereInputArgument | null | undefined,
    orderBy?: RollCallSessionOrderInputArgument | null | undefined
  }) => RollCallSession | null
};

export type PresenceEventMarkerEnum = "AUTO_SWITCH" | "ROLL_CALL" | "NSA_SCAN" | "MANUAL";

export type PresenceEventMarkerEnumWhereInputArgument = {
  eq?: PresenceEventMarkerEnum | null | undefined,
  ne?: PresenceEventMarkerEnum | null | undefined,
  in?: PresenceEventMarkerEnum[] | null | undefined,
  notIn?: PresenceEventMarkerEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: PresenceEventMarkerEnumWhereInputArgument[] | null | undefined,
  OR?: PresenceEventMarkerEnumWhereInputArgument[] | null | undefined,
  NOT?: PresenceEventMarkerEnumWhereInputArgument | null | undefined
};

export type PresenceEventOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  conferenceUserId?: SortingParameter | null | undefined,
  committeeId?: SortingParameter | null | undefined,
  triggeredByConferenceUserId?: SortingParameter | null | undefined,
  rollCallSessionId?: SortingParameter | null | undefined,
  timestamp?: SortingParameter | null | undefined,
  present?: SortingParameter | null | undefined,
  type?: SortingParameter | null | undefined,
  note?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: PresenceEventOrderInputArgument | null | undefined
};

export type PresenceEventWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  conferenceUserId?: IDWhereInputArgument | null | undefined,
  committeeId?: IDWhereInputArgument | null | undefined,
  triggeredByConferenceUserId?: IDWhereInputArgument | null | undefined,
  rollCallSessionId?: IDWhereInputArgument | null | undefined,
  timestamp?: DateTimeWhereInputArgument | null | undefined,
  present?: BooleanWhereInputArgument | null | undefined,
  type?: PresenceEventMarkerEnumWhereInputArgument | null | undefined,
  note?: StringWhereInputArgument | null | undefined,
  conferenceUser?: ConferenceUserWhereInputArgument | null | undefined,
  committee?: CommitteeWhereInputArgument | null | undefined,
  triggeredBy?: ConferenceUserWhereInputArgument | null | undefined,
  rollCallSession?: RollCallSessionWhereInputArgument | null | undefined,
  AND?: PresenceEventWhereInputArgument[] | null | undefined,
  OR?: PresenceEventWhereInputArgument[] | null | undefined,
  NOT?: PresenceEventWhereInputArgument | null | undefined
};

export type Query = {
  /**
   * List all agendaItems
   */
  agendaItems: (p?: {
    where?: AgendaItemWhereInputArgument | null | undefined,
    orderBy?: AgendaItemOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AgendaItem[],
  /**
   * Get a single agendaItem by its id
   */
  agendaItem: (p: {
    id: ID
  }) => AgendaItem,
  /**
   * List all committees
   */
  committees: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Committee[],
  /**
   * Get a single committee by its id
   */
  committee: (p: {
    id: ID
  }) => Committee,
  /**
   * List all committeeMembers
   */
  committeeMembers: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => CommitteeMember[],
  /**
   * Get a single committeeMember by its id
   */
  committeeMember: (p: {
    id: ID
  }) => CommitteeMember,
  /**
   * List all conferenceMembers
   */
  conferenceMembers: (p?: {
    where?: ConferenceMemberWhereInputArgument | null | undefined,
    orderBy?: ConferenceMemberOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceMember[],
  /**
   * Get a single conferenceMember by its id
   */
  conferenceMember: (p: {
    id: ID
  }) => ConferenceMember,
  /**
   * List all conferences
   */
  conferences: (p?: {
    where?: ConferenceWhereInputArgument | null | undefined,
    orderBy?: ConferenceOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Conference[],
  /**
   * Get a single conference by its id
   */
  conference: (p: {
    id: ID
  }) => Conference,
  /**
   * List all conferenceUsers
   */
  conferenceUsers: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceUser[],
  /**
   * Get a single conferenceUser by its id
   */
  conferenceUser: (p: {
    id: ID
  }) => ConferenceUser,
  /**
   * List all representations
   */
  representations: (p?: {
    where?: RepresentationWhereInputArgument | null | undefined,
    orderBy?: RepresentationOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Representation[],
  /**
   * Get a single representation by its id
   */
  representation: (p: {
    id: ID
  }) => Representation,
  /**
   * List all observerConversions
   */
  observerConversions: (p?: {
    where?: ObserverConversionWhereInputArgument | null | undefined,
    orderBy?: ObserverConversionOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ObserverConversion[],
  /**
   * Get a single observerConversion by its id
   */
  observerConversion: (p: {
    id: ID
  }) => ObserverConversion,
  /**
   * List all observerSeats
   */
  observerSeats: (p?: {
    where?: ObserverSeatWhereInputArgument | null | undefined,
    orderBy?: ObserverSeatOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ObserverSeat[],
  /**
   * Get a single observerSeat by its id
   */
  observerSeat: (p: {
    id: ID
  }) => ObserverSeat,
  /**
   * List all speakersLists
   */
  speakersLists: (p?: {
    where?: SpeakersListWhereInputArgument | null | undefined,
    orderBy?: SpeakersListOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => SpeakersList[],
  /**
   * Get a single speakersList by its id
   */
  speakersList: (p: {
    id: ID
  }) => SpeakersList,
  /**
   * List all speakerOnLists
   */
  speakerOnLists: (p?: {
    where?: SpeakerOnListWhereInputArgument | null | undefined,
    orderBy?: SpeakerOnListOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => SpeakerOnList[],
  /**
   * Get a single speakerOnList by its id
   */
  speakerOnList: (p: {
    id: ID
  }) => SpeakerOnList,
  /**
   * List all users
   */
  users: (p?: {
    where?: UserWhereInputArgument | null | undefined,
    orderBy?: UserOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => User[],
  /**
   * Get a single user by its id
   */
  user: (p: {
    id: ID
  }) => User,
  /**
   * List all presenceEvents
   */
  presenceEvents: (p?: {
    where?: PresenceEventWhereInputArgument | null | undefined,
    orderBy?: PresenceEventOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PresenceEvent[],
  /**
   * Get a single presenceEvent by its id
   */
  presenceEvent: (p: {
    id: ID
  }) => PresenceEvent,
  /**
   * List all rollCallSessions
   */
  rollCallSessions: (p?: {
    where?: RollCallSessionWhereInputArgument | null | undefined,
    orderBy?: RollCallSessionOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => RollCallSession[],
  /**
   * Get a single rollCallSession by its id
   */
  rollCallSession: (p: {
    id: ID
  }) => RollCallSession,
  /**
   * List all votingSessions
   */
  votingSessions: (p?: {
    where?: VotingSessionWhereInputArgument | null | undefined,
    orderBy?: VotingSessionOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => VotingSession[],
  /**
   * Get a single votingSession by its id
   */
  votingSession: (p: {
    id: ID
  }) => VotingSession,
  /**
   * List all votingVotes
   */
  votingVotes: (p?: {
    where?: VotingVoteWhereInputArgument | null | undefined,
    orderBy?: VotingVoteOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => VotingVote[],
  /**
   * Get a single votingVote by its id
   */
  votingVote: (p: {
    id: ID
  }) => VotingVote,
  /**
   * List all resolutionPapers
   */
  resolutionPapers: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionPaper[],
  /**
   * Get a single resolutionPaper by its id
   */
  resolutionPaper: (p: {
    id: ID
  }) => ResolutionPaper,
  /**
   * List all paperEditors
   */
  paperEditors: (p?: {
    where?: PaperEditorWhereInputArgument | null | undefined,
    orderBy?: PaperEditorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperEditor[],
  /**
   * Get a single paperEditor by its id
   */
  paperEditor: (p: {
    id: ID
  }) => PaperEditor,
  /**
   * List all paperSponsors
   */
  paperSponsors: (p?: {
    where?: PaperSponsorWhereInputArgument | null | undefined,
    orderBy?: PaperSponsorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperSponsor[],
  /**
   * Get a single paperSponsor by its id
   */
  paperSponsor: (p: {
    id: ID
  }) => PaperSponsor,
  /**
   * List all paperShareCodes
   */
  paperShareCodes: (p?: {
    where?: PaperShareCodeWhereInputArgument | null | undefined,
    orderBy?: PaperShareCodeOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperShareCode[],
  /**
   * Get a single paperShareCode by its id
   */
  paperShareCode: (p: {
    id: ID
  }) => PaperShareCode,
  /**
   * List all paperContentSnapshots
   */
  paperContentSnapshots: (p?: {
    where?: PaperContentSnapshotWhereInputArgument | null | undefined,
    orderBy?: PaperContentSnapshotOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperContentSnapshot[],
  /**
   * Get a single paperContentSnapshot by its id
   */
  paperContentSnapshot: (p: {
    id: ID
  }) => PaperContentSnapshot,
  /**
   * List all resolutionComments
   */
  resolutionComments: (p?: {
    where?: ResolutionCommentWhereInputArgument | null | undefined,
    orderBy?: ResolutionCommentOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionComment[],
  /**
   * Get a single resolutionComment by its id
   */
  resolutionComment: (p: {
    id: ID
  }) => ResolutionComment,
  /**
   * List all amendments
   */
  amendments: (p?: {
    where?: AmendmentWhereInputArgument | null | undefined,
    orderBy?: AmendmentOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Amendment[],
  /**
   * Get a single amendment by its id
   */
  amendment: (p: {
    id: ID
  }) => Amendment,
  /**
   * List all amendmentSponsors
   */
  amendmentSponsors: (p?: {
    where?: AmendmentSponsorWhereInputArgument | null | undefined,
    orderBy?: AmendmentSponsorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AmendmentSponsor[],
  /**
   * Get a single amendmentSponsor by its id
   */
  amendmentSponsor: (p: {
    id: ID
  }) => AmendmentSponsor,
  /**
   * List all amendmentReviewItems
   */
  amendmentReviewItems: (p?: {
    where?: AmendmentReviewItemWhereInputArgument | null | undefined,
    orderBy?: AmendmentReviewItemOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AmendmentReviewItem[],
  /**
   * Get a single amendmentReviewItem by its id
   */
  amendmentReviewItem: (p: {
    id: ID
  }) => AmendmentReviewItem,
  /**
   * List all operativeClauseVotes
   */
  operativeClauseVotes: (p?: {
    where?: OperativeClauseVoteWhereInputArgument | null | undefined,
    orderBy?: OperativeClauseVoteOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => OperativeClauseVote[],
  /**
   * Get a single operativeClauseVote by its id
   */
  operativeClauseVote: (p: {
    id: ID
  }) => OperativeClauseVote,
  /**
   * List all requestTypes
   */
  requestTypes: (p?: {
    where?: RequestTypeWhereInputArgument | null | undefined,
    orderBy?: RequestTypeOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => RequestType[],
  /**
   * Get a single requestType by its id
   */
  requestType: (p: {
    id: ID
  }) => RequestType,
  /**
   * List all requests
   */
  requests: (p?: {
    where?: RequestWhereInputArgument | null | undefined,
    orderBy?: RequestOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Request[],
  /**
   * Get a single request by its id
   */
  request: (p: {
    id: ID
  }) => Request,
  /**
   * List all instanceLinks
   */
  instanceLinks: (p?: {
    where?: InstanceLinkWhereInputArgument | null | undefined,
    orderBy?: InstanceLinkOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => InstanceLink[],
  /**
   * Get a single instanceLink by its id
   */
  instanceLink: (p: {
    id: ID
  }) => InstanceLink,
  serverTime: DateTime,
  isGlobalAdmin: Boolean,
  currentUserClaims: () => UserClaims,
  identityKeys: () => IdentityKeys,
  hasAiProviders: Boolean,
  myStats: (p: {
    conferenceId: ID
  }) => PersonalStats | null,
  conferenceStats: (p: {
    conferenceId: ID
  }) => ConferenceStats | null,
  missionControlPulse: (p: {
    conferenceId: ID
  }) => MissionControlPulse | null
};

export type RecentAdoption = {
  committeeId: ID,
  committeeName: String,
  committeeAbbreviation: String,
  paperTitle: String | null,
  documentNumber: String | null,
  agendaItemTitle: String,
  adoptedAt: DateTime
};

export type RegionalGroupEnum = "AFRICA" | "ASIA_PACIFIC" | "EASTERN_EUROPE" | "LATIN_AMERICA_CARIBBEAN" | "WESTERN_EUROPE_OTHERS";

export type RegionalGroupEnumWhereInputArgument = {
  eq?: RegionalGroupEnum | null | undefined,
  ne?: RegionalGroupEnum | null | undefined,
  in?: RegionalGroupEnum[] | null | undefined,
  notIn?: RegionalGroupEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: RegionalGroupEnumWhereInputArgument[] | null | undefined,
  OR?: RegionalGroupEnumWhereInputArgument[] | null | undefined,
  NOT?: RegionalGroupEnumWhereInputArgument | null | undefined
};

export type RegionalStats = {
  group: String,
  totalSeconds: Int,
  delegationCount: Int,
  speechCount: Int
};

export type Representation = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  name: String | null,
  alpha2Code: String | null,
  alpha3Code: String | null,
  icon: String | null,
  regionalGroup: RegionalGroupEnum | null,
  managedByDelegator: Boolean,
  conferenceId: ID,
  /**
   * Get the observerConversion related to this representation
   */
  observerConversion: (p?: {
    where?: ObserverConversionWhereInputArgument | null | undefined,
    orderBy?: ObserverConversionOrderInputArgument | null | undefined
  }) => ObserverConversion | null,
  /**
   * Get the conference related to this representation
   */
  conference: (p?: {
    where?: ConferenceWhereInputArgument | null | undefined,
    orderBy?: ConferenceOrderInputArgument | null | undefined
  }) => Conference | null,
  /**
   * Get the conferenceMembers related to this representation
   */
  conferenceMembers: (p?: {
    where?: ConferenceMemberWhereInputArgument | null | undefined,
    orderBy?: ConferenceMemberOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceMember[],
  /**
   * Get the committeeMembers related to this representation
   */
  committeeMembers: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => CommitteeMember[],
  type: RepresentationTypeEnum
};

export type RepresentationOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  name?: SortingParameter | null | undefined,
  alpha2Code?: SortingParameter | null | undefined,
  alpha3Code?: SortingParameter | null | undefined,
  type?: SortingParameter | null | undefined,
  icon?: SortingParameter | null | undefined,
  regionalGroup?: SortingParameter | null | undefined,
  managedByDelegator?: SortingParameter | null | undefined,
  conferenceId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: RepresentationOrderInputArgument | null | undefined
};

export type RepresentationTypeEnum = "DELEGATION" | "NSA" | "UN" | "OBSERVER";

export type RepresentationTypeEnumWhereInputArgument = {
  eq?: RepresentationTypeEnum | null | undefined,
  ne?: RepresentationTypeEnum | null | undefined,
  in?: RepresentationTypeEnum[] | null | undefined,
  notIn?: RepresentationTypeEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: RepresentationTypeEnumWhereInputArgument[] | null | undefined,
  OR?: RepresentationTypeEnumWhereInputArgument[] | null | undefined,
  NOT?: RepresentationTypeEnumWhereInputArgument | null | undefined
};

export type RepresentationTypeSpeakingEntry = {
  representationType: String,
  totalSeconds: Int,
  delegationCount: Int
};

export type RepresentationWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  name?: StringWhereInputArgument | null | undefined,
  alpha2Code?: StringWhereInputArgument | null | undefined,
  alpha3Code?: StringWhereInputArgument | null | undefined,
  type?: RepresentationTypeEnumWhereInputArgument | null | undefined,
  icon?: StringWhereInputArgument | null | undefined,
  regionalGroup?: RegionalGroupEnumWhereInputArgument | null | undefined,
  managedByDelegator?: BooleanWhereInputArgument | null | undefined,
  conferenceId?: IDWhereInputArgument | null | undefined,
  observerConversion?: ObserverConversionWhereInputArgument | null | undefined,
  conference?: ConferenceWhereInputArgument | null | undefined,
  conferenceMembers?: ConferenceMemberWhereInputArgument | null | undefined,
  committeeMembers?: CommitteeMemberWhereInputArgument | null | undefined,
  AND?: RepresentationWhereInputArgument[] | null | undefined,
  OR?: RepresentationWhereInputArgument[] | null | undefined,
  NOT?: RepresentationWhereInputArgument | null | undefined
};

export type Request = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  committeeId: ID,
  requestTypeId: ID,
  conferenceUserId: ID | null,
  committeeMemberId: ID | null,
  conferenceMemberId: ID | null,
  status: RequestStatusEnum,
  resolvedByConferenceUserId: ID | null,
  resolvedAt: DateTime | null,
  /**
   * Get the committee related to this request
   */
  committee: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined
  }) => Committee,
  /**
   * Get the requestType related to this request
   */
  requestType: (p?: {
    where?: RequestTypeWhereInputArgument | null | undefined,
    orderBy?: RequestTypeOrderInputArgument | null | undefined
  }) => RequestType,
  /**
   * Get the conferenceUser related to this request
   */
  conferenceUser: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined
  }) => ConferenceUser | null,
  /**
   * Get the committeeMember related to this request
   */
  committeeMember: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined
  }) => CommitteeMember | null,
  /**
   * Get the conferenceMember related to this request
   */
  conferenceMember: (p?: {
    where?: ConferenceMemberWhereInputArgument | null | undefined,
    orderBy?: ConferenceMemberOrderInputArgument | null | undefined
  }) => ConferenceMember | null,
  /**
   * Get the resolvedBy related to this request
   */
  resolvedBy: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined
  }) => ConferenceUser | null
};

export type RequestOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  committeeId?: SortingParameter | null | undefined,
  requestTypeId?: SortingParameter | null | undefined,
  conferenceUserId?: SortingParameter | null | undefined,
  committeeMemberId?: SortingParameter | null | undefined,
  conferenceMemberId?: SortingParameter | null | undefined,
  status?: SortingParameter | null | undefined,
  resolvedByConferenceUserId?: SortingParameter | null | undefined,
  resolvedAt?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: RequestOrderInputArgument | null | undefined
};

export type RequestStatusEnum = "PENDING" | "RESOLVED" | "WITHDRAWN";

export type RequestStatusEnumWhereInputArgument = {
  eq?: RequestStatusEnum | null | undefined,
  ne?: RequestStatusEnum | null | undefined,
  in?: RequestStatusEnum[] | null | undefined,
  notIn?: RequestStatusEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: RequestStatusEnumWhereInputArgument[] | null | undefined,
  OR?: RequestStatusEnumWhereInputArgument[] | null | undefined,
  NOT?: RequestStatusEnumWhereInputArgument | null | undefined
};

export type RequestType = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  conferenceId: ID,
  name: String,
  icon: String | null,
  priority: Int,
  enabled: Boolean,
  delegatesOnly: Boolean,
  showOnPresentation: Boolean,
  /**
   * Get the conference related to this requestType
   */
  conference: (p?: {
    where?: ConferenceWhereInputArgument | null | undefined,
    orderBy?: ConferenceOrderInputArgument | null | undefined
  }) => Conference,
  /**
   * Get the requests related to this requestType
   */
  requests: (p?: {
    where?: RequestWhereInputArgument | null | undefined,
    orderBy?: RequestOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Request[]
};

export type RequestTypeOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  conferenceId?: SortingParameter | null | undefined,
  name?: SortingParameter | null | undefined,
  icon?: SortingParameter | null | undefined,
  priority?: SortingParameter | null | undefined,
  enabled?: SortingParameter | null | undefined,
  delegatesOnly?: SortingParameter | null | undefined,
  showOnPresentation?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: RequestTypeOrderInputArgument | null | undefined
};

export type RequestTypeWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  conferenceId?: IDWhereInputArgument | null | undefined,
  name?: StringWhereInputArgument | null | undefined,
  icon?: StringWhereInputArgument | null | undefined,
  priority?: IntWhereInputArgument | null | undefined,
  enabled?: BooleanWhereInputArgument | null | undefined,
  delegatesOnly?: BooleanWhereInputArgument | null | undefined,
  showOnPresentation?: BooleanWhereInputArgument | null | undefined,
  conference?: ConferenceWhereInputArgument | null | undefined,
  requests?: RequestWhereInputArgument | null | undefined,
  AND?: RequestTypeWhereInputArgument[] | null | undefined,
  OR?: RequestTypeWhereInputArgument[] | null | undefined,
  NOT?: RequestTypeWhereInputArgument | null | undefined
};

export type RequestWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  committeeId?: IDWhereInputArgument | null | undefined,
  requestTypeId?: IDWhereInputArgument | null | undefined,
  conferenceUserId?: IDWhereInputArgument | null | undefined,
  committeeMemberId?: IDWhereInputArgument | null | undefined,
  conferenceMemberId?: IDWhereInputArgument | null | undefined,
  status?: RequestStatusEnumWhereInputArgument | null | undefined,
  resolvedByConferenceUserId?: IDWhereInputArgument | null | undefined,
  resolvedAt?: DateTimeWhereInputArgument | null | undefined,
  committee?: CommitteeWhereInputArgument | null | undefined,
  requestType?: RequestTypeWhereInputArgument | null | undefined,
  conferenceUser?: ConferenceUserWhereInputArgument | null | undefined,
  committeeMember?: CommitteeMemberWhereInputArgument | null | undefined,
  conferenceMember?: ConferenceMemberWhereInputArgument | null | undefined,
  resolvedBy?: ConferenceUserWhereInputArgument | null | undefined,
  AND?: RequestWhereInputArgument[] | null | undefined,
  OR?: RequestWhereInputArgument[] | null | undefined,
  NOT?: RequestWhereInputArgument | null | undefined
};

export type ResolutionComment = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  paperId: ID,
  clauseId: String | null,
  authorConferenceUserId: ID,
  content: String,
  visibility: CommentVisibilityEnum,
  parentCommentId: ID | null,
  /**
   * Get the paper related to this resolutionComment
   */
  paper: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined
  }) => ResolutionPaper,
  /**
   * Get the author related to this resolutionComment
   */
  author: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined
  }) => ConferenceUser,
  /**
   * Get the parent related to this resolutionComment
   */
  parent: (p?: {
    where?: ResolutionCommentWhereInputArgument | null | undefined,
    orderBy?: ResolutionCommentOrderInputArgument | null | undefined
  }) => ResolutionComment | null,
  /**
   * Get the replies related to this resolutionComment
   */
  replies: (p?: {
    where?: ResolutionCommentWhereInputArgument | null | undefined,
    orderBy?: ResolutionCommentOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionComment[]
};

export type ResolutionCommentOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  paperId?: SortingParameter | null | undefined,
  clauseId?: SortingParameter | null | undefined,
  authorConferenceUserId?: SortingParameter | null | undefined,
  content?: SortingParameter | null | undefined,
  visibility?: SortingParameter | null | undefined,
  parentCommentId?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: ResolutionCommentOrderInputArgument | null | undefined
};

export type ResolutionCommentWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  paperId?: IDWhereInputArgument | null | undefined,
  clauseId?: StringWhereInputArgument | null | undefined,
  authorConferenceUserId?: IDWhereInputArgument | null | undefined,
  content?: StringWhereInputArgument | null | undefined,
  visibility?: CommentVisibilityEnumWhereInputArgument | null | undefined,
  parentCommentId?: IDWhereInputArgument | null | undefined,
  paper?: ResolutionPaperWhereInputArgument | null | undefined,
  author?: ConferenceUserWhereInputArgument | null | undefined,
  parent?: ResolutionCommentWhereInputArgument | null | undefined,
  replies?: ResolutionCommentWhereInputArgument | null | undefined,
  AND?: ResolutionCommentWhereInputArgument[] | null | undefined,
  OR?: ResolutionCommentWhereInputArgument[] | null | undefined,
  NOT?: ResolutionCommentWhereInputArgument | null | undefined
};

export type ResolutionFunnelEntry = {
  status: String,
  count: Int
};

export type ResolutionPaper = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  committeeId: ID,
  agendaItemId: ID,
  creatorCommitteeMemberId: ID,
  status: PaperStatusEnum,
  title: String | null,
  documentNumber: String | null,
  voteVotingSessionId: ID | null,
  delegatorPaperId: String | null,
  delegatorVersion: Int | null,
  detachedAt: DateTime | null,
  /**
   * Get the committee related to this resolutionPaper
   */
  committee: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined
  }) => Committee,
  /**
   * Get the agendaItem related to this resolutionPaper
   */
  agendaItem: (p?: {
    where?: AgendaItemWhereInputArgument | null | undefined,
    orderBy?: AgendaItemOrderInputArgument | null | undefined
  }) => AgendaItem,
  /**
   * Get the creatorCommitteeMember related to this resolutionPaper
   */
  creatorCommitteeMember: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined
  }) => CommitteeMember,
  /**
   * Get the vote related to this resolutionPaper
   */
  vote: (p?: {
    where?: VotingSessionWhereInputArgument | null | undefined,
    orderBy?: VotingSessionOrderInputArgument | null | undefined
  }) => VotingSession | null,
  /**
   * Get the snapshots related to this resolutionPaper
   */
  snapshots: (p?: {
    where?: PaperContentSnapshotWhereInputArgument | null | undefined,
    orderBy?: PaperContentSnapshotOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperContentSnapshot[],
  /**
   * Get the sponsors related to this resolutionPaper
   */
  sponsors: (p?: {
    where?: PaperSponsorWhereInputArgument | null | undefined,
    orderBy?: PaperSponsorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperSponsor[],
  /**
   * Get the editors related to this resolutionPaper
   */
  editors: (p?: {
    where?: PaperEditorWhereInputArgument | null | undefined,
    orderBy?: PaperEditorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperEditor[],
  /**
   * Get the shareCodes related to this resolutionPaper
   */
  shareCodes: (p?: {
    where?: PaperShareCodeWhereInputArgument | null | undefined,
    orderBy?: PaperShareCodeOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperShareCode[],
  /**
   * Get the comments related to this resolutionPaper
   */
  comments: (p?: {
    where?: ResolutionCommentWhereInputArgument | null | undefined,
    orderBy?: ResolutionCommentOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionComment[],
  /**
   * Get the amendments related to this resolutionPaper
   */
  amendments: (p?: {
    where?: AmendmentWhereInputArgument | null | undefined,
    orderBy?: AmendmentOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Amendment[],
  /**
   * Get the operativeClauseVotes related to this resolutionPaper
   */
  operativeClauseVotes: (p?: {
    where?: OperativeClauseVoteWhereInputArgument | null | undefined,
    orderBy?: OperativeClauseVoteOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => OperativeClauseVote[]
};

export type ResolutionPaperOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  committeeId?: SortingParameter | null | undefined,
  agendaItemId?: SortingParameter | null | undefined,
  creatorCommitteeMemberId?: SortingParameter | null | undefined,
  status?: SortingParameter | null | undefined,
  title?: SortingParameter | null | undefined,
  documentNumber?: SortingParameter | null | undefined,
  voteVotingSessionId?: SortingParameter | null | undefined,
  delegatorPaperId?: SortingParameter | null | undefined,
  delegatorVersion?: SortingParameter | null | undefined,
  detachedAt?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: ResolutionPaperOrderInputArgument | null | undefined
};

export type ResolutionPaperWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  committeeId?: IDWhereInputArgument | null | undefined,
  agendaItemId?: IDWhereInputArgument | null | undefined,
  creatorCommitteeMemberId?: IDWhereInputArgument | null | undefined,
  status?: PaperStatusEnumWhereInputArgument | null | undefined,
  title?: StringWhereInputArgument | null | undefined,
  documentNumber?: StringWhereInputArgument | null | undefined,
  voteVotingSessionId?: IDWhereInputArgument | null | undefined,
  delegatorPaperId?: StringWhereInputArgument | null | undefined,
  delegatorVersion?: IntWhereInputArgument | null | undefined,
  detachedAt?: DateTimeWhereInputArgument | null | undefined,
  committee?: CommitteeWhereInputArgument | null | undefined,
  agendaItem?: AgendaItemWhereInputArgument | null | undefined,
  creatorCommitteeMember?: CommitteeMemberWhereInputArgument | null | undefined,
  vote?: VotingSessionWhereInputArgument | null | undefined,
  snapshots?: PaperContentSnapshotWhereInputArgument | null | undefined,
  sponsors?: PaperSponsorWhereInputArgument | null | undefined,
  editors?: PaperEditorWhereInputArgument | null | undefined,
  shareCodes?: PaperShareCodeWhereInputArgument | null | undefined,
  comments?: ResolutionCommentWhereInputArgument | null | undefined,
  amendments?: AmendmentWhereInputArgument | null | undefined,
  operativeClauseVotes?: OperativeClauseVoteWhereInputArgument | null | undefined,
  AND?: ResolutionPaperWhereInputArgument[] | null | undefined,
  OR?: ResolutionPaperWhereInputArgument[] | null | undefined,
  NOT?: ResolutionPaperWhereInputArgument | null | undefined
};

export type RollCallSession = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  committeeId: ID,
  startedByConferenceUserId: ID | null,
  currentMemberIndex: Int,
  completedAt: DateTime | null,
  /**
   * Get the committee related to this rollCallSession
   */
  committee: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined
  }) => Committee,
  /**
   * Get the startedBy related to this rollCallSession
   */
  startedBy: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined
  }) => ConferenceUser | null,
  /**
   * Get the presenceEvents related to this rollCallSession
   */
  presenceEvents: (p?: {
    where?: PresenceEventWhereInputArgument | null | undefined,
    orderBy?: PresenceEventOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PresenceEvent[]
};

export type RollCallSessionOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  committeeId?: SortingParameter | null | undefined,
  startedByConferenceUserId?: SortingParameter | null | undefined,
  currentMemberIndex?: SortingParameter | null | undefined,
  completedAt?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: RollCallSessionOrderInputArgument | null | undefined
};

export type RollCallSessionWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  committeeId?: IDWhereInputArgument | null | undefined,
  startedByConferenceUserId?: IDWhereInputArgument | null | undefined,
  currentMemberIndex?: IntWhereInputArgument | null | undefined,
  completedAt?: DateTimeWhereInputArgument | null | undefined,
  committee?: CommitteeWhereInputArgument | null | undefined,
  startedBy?: ConferenceUserWhereInputArgument | null | undefined,
  presenceEvents?: PresenceEventWhereInputArgument | null | undefined,
  AND?: RollCallSessionWhereInputArgument[] | null | undefined,
  OR?: RollCallSessionWhereInputArgument[] | null | undefined,
  NOT?: RollCallSessionWhereInputArgument | null | undefined
};

export type ShareCodePermissionEnum = "SPONSOR" | "EDIT";

export type ShareCodePermissionEnumWhereInputArgument = {
  eq?: ShareCodePermissionEnum | null | undefined,
  ne?: ShareCodePermissionEnum | null | undefined,
  in?: ShareCodePermissionEnum[] | null | undefined,
  notIn?: ShareCodePermissionEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: ShareCodePermissionEnumWhereInputArgument[] | null | undefined,
  OR?: ShareCodePermissionEnumWhereInputArgument[] | null | undefined,
  NOT?: ShareCodePermissionEnumWhereInputArgument | null | undefined
};

/**
 * A public key signed codes are checked against.
 */
export type SigningKey = {
  /**
   * The key id codes name in their `kid` header.
   */
  kid: Int,
  /**
   * Ed25519, raw and base64url.
   */
  publicKey: String
};

export type SnapshotTriggerEnum = "SUBMITTED" | "AMENDMENT_APPLIED" | "VOTE_CONCLUDED" | "MANUAL";

export type SnapshotTriggerEnumWhereInputArgument = {
  eq?: SnapshotTriggerEnum | null | undefined,
  ne?: SnapshotTriggerEnum | null | undefined,
  in?: SnapshotTriggerEnum[] | null | undefined,
  notIn?: SnapshotTriggerEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: SnapshotTriggerEnumWhereInputArgument[] | null | undefined,
  OR?: SnapshotTriggerEnumWhereInputArgument[] | null | undefined,
  NOT?: SnapshotTriggerEnumWhereInputArgument | null | undefined
};

export type SortingParameter = "asc" | "desc";

export type SpeakerOnList = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  committeeMemberId: ID | null,
  conferenceMemberId: ID | null,
  speakersListId: ID,
  position: Int,
  overwriteName: String | null,
  /**
   * Get the speakersList related to this speakerOnList
   */
  speakersList: (p?: {
    where?: SpeakersListWhereInputArgument | null | undefined,
    orderBy?: SpeakersListOrderInputArgument | null | undefined
  }) => SpeakersList | null,
  /**
   * Get the committeeMember related to this speakerOnList
   */
  committeeMember: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined
  }) => CommitteeMember | null,
  /**
   * Get the conferenceMember related to this speakerOnList
   */
  conferenceMember: (p?: {
    where?: ConferenceMemberWhereInputArgument | null | undefined,
    orderBy?: ConferenceMemberOrderInputArgument | null | undefined
  }) => ConferenceMember | null
};

export type SpeakerOnListOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  committeeMemberId?: SortingParameter | null | undefined,
  conferenceMemberId?: SortingParameter | null | undefined,
  speakersListId?: SortingParameter | null | undefined,
  position?: SortingParameter | null | undefined,
  overwriteName?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: SpeakerOnListOrderInputArgument | null | undefined
};

export type SpeakerOnListWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  committeeMemberId?: IDWhereInputArgument | null | undefined,
  conferenceMemberId?: IDWhereInputArgument | null | undefined,
  speakersListId?: IDWhereInputArgument | null | undefined,
  position?: IntWhereInputArgument | null | undefined,
  overwriteName?: StringWhereInputArgument | null | undefined,
  speakersList?: SpeakersListWhereInputArgument | null | undefined,
  committeeMember?: CommitteeMemberWhereInputArgument | null | undefined,
  conferenceMember?: ConferenceMemberWhereInputArgument | null | undefined,
  AND?: SpeakerOnListWhereInputArgument[] | null | undefined,
  OR?: SpeakerOnListWhereInputArgument[] | null | undefined,
  NOT?: SpeakerOnListWhereInputArgument | null | undefined
};

export type SpeakersList = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  agendaItemId: ID,
  type: SpeakersListCategoryEnum,
  speakingTime: Int,
  timeLeft: Int,
  startTimestamp: DateTime | null,
  isClosed: Boolean,
  phase: SpeakersListPhaseEnum,
  /**
   * Get the agendaItem related to this speakersList
   */
  agendaItem: (p?: {
    where?: AgendaItemWhereInputArgument | null | undefined,
    orderBy?: AgendaItemOrderInputArgument | null | undefined
  }) => AgendaItem | null,
  /**
   * Get the speakers related to this speakersList
   */
  speakers: (p?: {
    where?: SpeakerOnListWhereInputArgument | null | undefined,
    orderBy?: SpeakerOnListOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => SpeakerOnList[]
};

export type SpeakersListCategoryEnum = "SPEAKERS_LIST" | "COMMENT_LIST";

export type SpeakersListCategoryEnumWhereInputArgument = {
  eq?: SpeakersListCategoryEnum | null | undefined,
  ne?: SpeakersListCategoryEnum | null | undefined,
  in?: SpeakersListCategoryEnum[] | null | undefined,
  notIn?: SpeakersListCategoryEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: SpeakersListCategoryEnumWhereInputArgument[] | null | undefined,
  OR?: SpeakersListCategoryEnumWhereInputArgument[] | null | undefined,
  NOT?: SpeakersListCategoryEnumWhereInputArgument | null | undefined
};

export type SpeakersListOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  agendaItemId?: SortingParameter | null | undefined,
  type?: SortingParameter | null | undefined,
  speakingTime?: SortingParameter | null | undefined,
  timeLeft?: SortingParameter | null | undefined,
  startTimestamp?: SortingParameter | null | undefined,
  isClosed?: SortingParameter | null | undefined,
  phase?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: SpeakersListOrderInputArgument | null | undefined
};

export type SpeakersListPhaseEnum = "SPEECH" | "SPEECH_DONE" | "QUESTION" | "ANSWER" | "ANSWER_DONE";

export type SpeakersListPhaseEnumWhereInputArgument = {
  eq?: SpeakersListPhaseEnum | null | undefined,
  ne?: SpeakersListPhaseEnum | null | undefined,
  in?: SpeakersListPhaseEnum[] | null | undefined,
  notIn?: SpeakersListPhaseEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: SpeakersListPhaseEnumWhereInputArgument[] | null | undefined,
  OR?: SpeakersListPhaseEnumWhereInputArgument[] | null | undefined,
  NOT?: SpeakersListPhaseEnumWhereInputArgument | null | undefined
};

export type SpeakersListWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  agendaItemId?: IDWhereInputArgument | null | undefined,
  type?: SpeakersListCategoryEnumWhereInputArgument | null | undefined,
  speakingTime?: IntWhereInputArgument | null | undefined,
  timeLeft?: IntWhereInputArgument | null | undefined,
  startTimestamp?: DateTimeWhereInputArgument | null | undefined,
  isClosed?: BooleanWhereInputArgument | null | undefined,
  phase?: SpeakersListPhaseEnumWhereInputArgument | null | undefined,
  agendaItem?: AgendaItemWhereInputArgument | null | undefined,
  speakers?: SpeakerOnListWhereInputArgument | null | undefined,
  AND?: SpeakersListWhereInputArgument[] | null | undefined,
  OR?: SpeakersListWhereInputArgument[] | null | undefined,
  NOT?: SpeakersListWhereInputArgument | null | undefined
};

export type SpeakingFairness = {
  gini: Float,
  stdDevSeconds: Float
};

export type SpeakingTimelineBucket = {
  bucket: String,
  totalSeconds: Int
};

export type StringWhereInputArgument = {
  eq?: String | null | undefined,
  ne?: String | null | undefined,
  in?: String[] | null | undefined,
  notIn?: String[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  gt?: String | null | undefined,
  gte?: String | null | undefined,
  lt?: String | null | undefined,
  lte?: String | null | undefined,
  like?: String | null | undefined,
  ilike?: String | null | undefined,
  notLike?: String | null | undefined,
  notIlike?: String | null | undefined,
  AND?: StringWhereInputArgument[] | null | undefined,
  OR?: StringWhereInputArgument[] | null | undefined,
  NOT?: StringWhereInputArgument | null | undefined
};

export type Subscription = {
  /**
   * List all agendaItems, again whenever they change
   */
  agendaItems: (p?: {
    where?: AgendaItemWhereInputArgument | null | undefined,
    orderBy?: AgendaItemOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AgendaItem[],
  /**
   * Get a single agendaItem by its id, again whenever it changes
   */
  agendaItem: (p: {
    id: ID
  }) => AgendaItem,
  /**
   * List all committees, again whenever they change
   */
  committees: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Committee[],
  /**
   * Get a single committee by its id, again whenever it changes
   */
  committee: (p: {
    id: ID
  }) => Committee,
  /**
   * List all committeeMembers, again whenever they change
   */
  committeeMembers: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => CommitteeMember[],
  /**
   * Get a single committeeMember by its id, again whenever it changes
   */
  committeeMember: (p: {
    id: ID
  }) => CommitteeMember,
  /**
   * List all conferenceMembers, again whenever they change
   */
  conferenceMembers: (p?: {
    where?: ConferenceMemberWhereInputArgument | null | undefined,
    orderBy?: ConferenceMemberOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceMember[],
  /**
   * Get a single conferenceMember by its id, again whenever it changes
   */
  conferenceMember: (p: {
    id: ID
  }) => ConferenceMember,
  /**
   * List all conferences, again whenever they change
   */
  conferences: (p?: {
    where?: ConferenceWhereInputArgument | null | undefined,
    orderBy?: ConferenceOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Conference[],
  /**
   * Get a single conference by its id, again whenever it changes
   */
  conference: (p: {
    id: ID
  }) => Conference,
  /**
   * List all conferenceUsers, again whenever they change
   */
  conferenceUsers: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceUser[],
  /**
   * Get a single conferenceUser by its id, again whenever it changes
   */
  conferenceUser: (p: {
    id: ID
  }) => ConferenceUser,
  /**
   * List all representations, again whenever they change
   */
  representations: (p?: {
    where?: RepresentationWhereInputArgument | null | undefined,
    orderBy?: RepresentationOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Representation[],
  /**
   * Get a single representation by its id, again whenever it changes
   */
  representation: (p: {
    id: ID
  }) => Representation,
  /**
   * List all observerConversions, again whenever they change
   */
  observerConversions: (p?: {
    where?: ObserverConversionWhereInputArgument | null | undefined,
    orderBy?: ObserverConversionOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ObserverConversion[],
  /**
   * Get a single observerConversion by its id, again whenever it changes
   */
  observerConversion: (p: {
    id: ID
  }) => ObserverConversion,
  /**
   * List all observerSeats, again whenever they change
   */
  observerSeats: (p?: {
    where?: ObserverSeatWhereInputArgument | null | undefined,
    orderBy?: ObserverSeatOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ObserverSeat[],
  /**
   * Get a single observerSeat by its id, again whenever it changes
   */
  observerSeat: (p: {
    id: ID
  }) => ObserverSeat,
  /**
   * List all speakersLists, again whenever they change
   */
  speakersLists: (p?: {
    where?: SpeakersListWhereInputArgument | null | undefined,
    orderBy?: SpeakersListOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => SpeakersList[],
  /**
   * Get a single speakersList by its id, again whenever it changes
   */
  speakersList: (p: {
    id: ID
  }) => SpeakersList,
  /**
   * List all speakerOnLists, again whenever they change
   */
  speakerOnLists: (p?: {
    where?: SpeakerOnListWhereInputArgument | null | undefined,
    orderBy?: SpeakerOnListOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => SpeakerOnList[],
  /**
   * Get a single speakerOnList by its id, again whenever it changes
   */
  speakerOnList: (p: {
    id: ID
  }) => SpeakerOnList,
  /**
   * List all users, again whenever they change
   */
  users: (p?: {
    where?: UserWhereInputArgument | null | undefined,
    orderBy?: UserOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => User[],
  /**
   * Get a single user by its id, again whenever it changes
   */
  user: (p: {
    id: ID
  }) => User,
  /**
   * List all presenceEvents, again whenever they change
   */
  presenceEvents: (p?: {
    where?: PresenceEventWhereInputArgument | null | undefined,
    orderBy?: PresenceEventOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PresenceEvent[],
  /**
   * Get a single presenceEvent by its id, again whenever it changes
   */
  presenceEvent: (p: {
    id: ID
  }) => PresenceEvent,
  /**
   * List all rollCallSessions, again whenever they change
   */
  rollCallSessions: (p?: {
    where?: RollCallSessionWhereInputArgument | null | undefined,
    orderBy?: RollCallSessionOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => RollCallSession[],
  /**
   * Get a single rollCallSession by its id, again whenever it changes
   */
  rollCallSession: (p: {
    id: ID
  }) => RollCallSession,
  /**
   * List all votingSessions, again whenever they change
   */
  votingSessions: (p?: {
    where?: VotingSessionWhereInputArgument | null | undefined,
    orderBy?: VotingSessionOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => VotingSession[],
  /**
   * Get a single votingSession by its id, again whenever it changes
   */
  votingSession: (p: {
    id: ID
  }) => VotingSession,
  /**
   * List all votingVotes, again whenever they change
   */
  votingVotes: (p?: {
    where?: VotingVoteWhereInputArgument | null | undefined,
    orderBy?: VotingVoteOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => VotingVote[],
  /**
   * Get a single votingVote by its id, again whenever it changes
   */
  votingVote: (p: {
    id: ID
  }) => VotingVote,
  /**
   * List all resolutionPapers, again whenever they change
   */
  resolutionPapers: (p?: {
    where?: ResolutionPaperWhereInputArgument | null | undefined,
    orderBy?: ResolutionPaperOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionPaper[],
  /**
   * Get a single resolutionPaper by its id, again whenever it changes
   */
  resolutionPaper: (p: {
    id: ID
  }) => ResolutionPaper,
  /**
   * List all paperEditors, again whenever they change
   */
  paperEditors: (p?: {
    where?: PaperEditorWhereInputArgument | null | undefined,
    orderBy?: PaperEditorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperEditor[],
  /**
   * Get a single paperEditor by its id, again whenever it changes
   */
  paperEditor: (p: {
    id: ID
  }) => PaperEditor,
  /**
   * List all paperSponsors, again whenever they change
   */
  paperSponsors: (p?: {
    where?: PaperSponsorWhereInputArgument | null | undefined,
    orderBy?: PaperSponsorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperSponsor[],
  /**
   * Get a single paperSponsor by its id, again whenever it changes
   */
  paperSponsor: (p: {
    id: ID
  }) => PaperSponsor,
  /**
   * List all paperShareCodes, again whenever they change
   */
  paperShareCodes: (p?: {
    where?: PaperShareCodeWhereInputArgument | null | undefined,
    orderBy?: PaperShareCodeOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperShareCode[],
  /**
   * Get a single paperShareCode by its id, again whenever it changes
   */
  paperShareCode: (p: {
    id: ID
  }) => PaperShareCode,
  /**
   * List all paperContentSnapshots, again whenever they change
   */
  paperContentSnapshots: (p?: {
    where?: PaperContentSnapshotWhereInputArgument | null | undefined,
    orderBy?: PaperContentSnapshotOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => PaperContentSnapshot[],
  /**
   * Get a single paperContentSnapshot by its id, again whenever it changes
   */
  paperContentSnapshot: (p: {
    id: ID
  }) => PaperContentSnapshot,
  /**
   * List all resolutionComments, again whenever they change
   */
  resolutionComments: (p?: {
    where?: ResolutionCommentWhereInputArgument | null | undefined,
    orderBy?: ResolutionCommentOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ResolutionComment[],
  /**
   * Get a single resolutionComment by its id, again whenever it changes
   */
  resolutionComment: (p: {
    id: ID
  }) => ResolutionComment,
  /**
   * List all amendments, again whenever they change
   */
  amendments: (p?: {
    where?: AmendmentWhereInputArgument | null | undefined,
    orderBy?: AmendmentOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Amendment[],
  /**
   * Get a single amendment by its id, again whenever it changes
   */
  amendment: (p: {
    id: ID
  }) => Amendment,
  /**
   * List all amendmentSponsors, again whenever they change
   */
  amendmentSponsors: (p?: {
    where?: AmendmentSponsorWhereInputArgument | null | undefined,
    orderBy?: AmendmentSponsorOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AmendmentSponsor[],
  /**
   * Get a single amendmentSponsor by its id, again whenever it changes
   */
  amendmentSponsor: (p: {
    id: ID
  }) => AmendmentSponsor,
  /**
   * List all amendmentReviewItems, again whenever they change
   */
  amendmentReviewItems: (p?: {
    where?: AmendmentReviewItemWhereInputArgument | null | undefined,
    orderBy?: AmendmentReviewItemOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => AmendmentReviewItem[],
  /**
   * Get a single amendmentReviewItem by its id, again whenever it changes
   */
  amendmentReviewItem: (p: {
    id: ID
  }) => AmendmentReviewItem,
  /**
   * List all operativeClauseVotes, again whenever they change
   */
  operativeClauseVotes: (p?: {
    where?: OperativeClauseVoteWhereInputArgument | null | undefined,
    orderBy?: OperativeClauseVoteOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => OperativeClauseVote[],
  /**
   * Get a single operativeClauseVote by its id, again whenever it changes
   */
  operativeClauseVote: (p: {
    id: ID
  }) => OperativeClauseVote,
  /**
   * List all requestTypes, again whenever they change
   */
  requestTypes: (p?: {
    where?: RequestTypeWhereInputArgument | null | undefined,
    orderBy?: RequestTypeOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => RequestType[],
  /**
   * Get a single requestType by its id, again whenever it changes
   */
  requestType: (p: {
    id: ID
  }) => RequestType,
  /**
   * List all requests, again whenever they change
   */
  requests: (p?: {
    where?: RequestWhereInputArgument | null | undefined,
    orderBy?: RequestOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => Request[],
  /**
   * Get a single request by its id, again whenever it changes
   */
  request: (p: {
    id: ID
  }) => Request,
  /**
   * List all instanceLinks, again whenever they change
   */
  instanceLinks: (p?: {
    where?: InstanceLinkWhereInputArgument | null | undefined,
    orderBy?: InstanceLinkOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => InstanceLink[],
  /**
   * Get a single instanceLink by its id, again whenever it changes
   */
  instanceLink: (p: {
    id: ID
  }) => InstanceLink
};

export type User = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  email: ID,
  familyName: String,
  givenName: String,
  locale: String | null,
  preferredUsername: String,
  /**
   * Get the conferenceMemberships related to this user
   */
  conferenceMemberships: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => ConferenceUser[]
};

export type UserClaims = {
  id: String,
  givenName: String | null,
  familyName: String | null,
  email: String | null,
  preferredUsername: String | null,
  locale: String | null
};

export type UserOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  email?: SortingParameter | null | undefined,
  familyName?: SortingParameter | null | undefined,
  givenName?: SortingParameter | null | undefined,
  locale?: SortingParameter | null | undefined,
  preferredUsername?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: UserOrderInputArgument | null | undefined
};

export type UserWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  email?: IDWhereInputArgument | null | undefined,
  familyName?: StringWhereInputArgument | null | undefined,
  givenName?: StringWhereInputArgument | null | undefined,
  locale?: StringWhereInputArgument | null | undefined,
  preferredUsername?: StringWhereInputArgument | null | undefined,
  conferenceMemberships?: ConferenceUserWhereInputArgument | null | undefined,
  AND?: UserWhereInputArgument[] | null | undefined,
  OR?: UserWhereInputArgument[] | null | undefined,
  NOT?: UserWhereInputArgument | null | undefined
};

export type VoteChoiceEnum = "PRO" | "CON" | "ABSTAIN";

export type VoteChoiceEnumWhereInputArgument = {
  eq?: VoteChoiceEnum | null | undefined,
  ne?: VoteChoiceEnum | null | undefined,
  in?: VoteChoiceEnum[] | null | undefined,
  notIn?: VoteChoiceEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: VoteChoiceEnumWhereInputArgument[] | null | undefined,
  OR?: VoteChoiceEnumWhereInputArgument[] | null | undefined,
  NOT?: VoteChoiceEnumWhereInputArgument | null | undefined
};

export type VoteOutcomeEntry = {
  outcome: String,
  count: Int
};

export type VotingAlignmentStats = {
  representation1Id: String,
  representation1Name: String | null,
  representation1Alpha2Code: String | null,
  representation2Id: String,
  representation2Name: String | null,
  representation2Alpha2Code: String | null,
  agreementRate: Float,
  votesCompared: Int
};

export type VotingMajorityTypeEnum = "SIMPLE" | "ABSOLUTE" | "TWO_THIRDS";

export type VotingMajorityTypeEnumWhereInputArgument = {
  eq?: VotingMajorityTypeEnum | null | undefined,
  ne?: VotingMajorityTypeEnum | null | undefined,
  in?: VotingMajorityTypeEnum[] | null | undefined,
  notIn?: VotingMajorityTypeEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: VotingMajorityTypeEnumWhereInputArgument[] | null | undefined,
  OR?: VotingMajorityTypeEnumWhereInputArgument[] | null | undefined,
  NOT?: VotingMajorityTypeEnumWhereInputArgument | null | undefined
};

export type VotingModeEnum = "SHOW_OF_HANDS" | "ROLL_CALL" | "DEVICE_BASED";

export type VotingModeEnumWhereInputArgument = {
  eq?: VotingModeEnum | null | undefined,
  ne?: VotingModeEnum | null | undefined,
  in?: VotingModeEnum[] | null | undefined,
  notIn?: VotingModeEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: VotingModeEnumWhereInputArgument[] | null | undefined,
  OR?: VotingModeEnumWhereInputArgument[] | null | undefined,
  NOT?: VotingModeEnumWhereInputArgument | null | undefined
};

export type VotingOutcomeEnum = "ADOPTED" | "REJECTED";

export type VotingOutcomeEnumWhereInputArgument = {
  eq?: VotingOutcomeEnum | null | undefined,
  ne?: VotingOutcomeEnum | null | undefined,
  in?: VotingOutcomeEnum[] | null | undefined,
  notIn?: VotingOutcomeEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: VotingOutcomeEnumWhereInputArgument[] | null | undefined,
  OR?: VotingOutcomeEnumWhereInputArgument[] | null | undefined,
  NOT?: VotingOutcomeEnumWhereInputArgument | null | undefined
};

export type VotingSession = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  committeeId: ID,
  startedByConferenceUserId: ID | null,
  mode: VotingModeEnum,
  voteName: String | null,
  majority: VotingMajorityTypeEnum,
  substantive: Boolean,
  withAbstentions: Boolean,
  majorityAmount: Int,
  currentStage: VotingStageEnum | null,
  votesPro: Int,
  votesCon: Int,
  votesAbstain: Int,
  currentMemberIndex: Int,
  completedAt: DateTime | null,
  outcome: VotingOutcomeEnum | null,
  deviceVotingWindowSeconds: Int | null,
  deviceVotingStartedAt: DateTime | null,
  /**
   * Get the committee related to this votingSession
   */
  committee: (p?: {
    where?: CommitteeWhereInputArgument | null | undefined,
    orderBy?: CommitteeOrderInputArgument | null | undefined
  }) => Committee,
  /**
   * Get the startedBy related to this votingSession
   */
  startedBy: (p?: {
    where?: ConferenceUserWhereInputArgument | null | undefined,
    orderBy?: ConferenceUserOrderInputArgument | null | undefined
  }) => ConferenceUser | null,
  /**
   * Get the votes related to this votingSession
   */
  votes: (p?: {
    where?: VotingVoteWhereInputArgument | null | undefined,
    orderBy?: VotingVoteOrderInputArgument | null | undefined,
    limit?: Int | null | undefined,
    offset?: Int | null | undefined
  }) => VotingVote[]
};

export type VotingSessionOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  committeeId?: SortingParameter | null | undefined,
  startedByConferenceUserId?: SortingParameter | null | undefined,
  mode?: SortingParameter | null | undefined,
  voteName?: SortingParameter | null | undefined,
  majority?: SortingParameter | null | undefined,
  substantive?: SortingParameter | null | undefined,
  withAbstentions?: SortingParameter | null | undefined,
  majorityAmount?: SortingParameter | null | undefined,
  currentStage?: SortingParameter | null | undefined,
  votesPro?: SortingParameter | null | undefined,
  votesCon?: SortingParameter | null | undefined,
  votesAbstain?: SortingParameter | null | undefined,
  currentMemberIndex?: SortingParameter | null | undefined,
  completedAt?: SortingParameter | null | undefined,
  outcome?: SortingParameter | null | undefined,
  deviceVotingWindowSeconds?: SortingParameter | null | undefined,
  deviceVotingStartedAt?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: VotingSessionOrderInputArgument | null | undefined
};

export type VotingSessionWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  committeeId?: IDWhereInputArgument | null | undefined,
  startedByConferenceUserId?: IDWhereInputArgument | null | undefined,
  mode?: VotingModeEnumWhereInputArgument | null | undefined,
  voteName?: StringWhereInputArgument | null | undefined,
  majority?: VotingMajorityTypeEnumWhereInputArgument | null | undefined,
  substantive?: BooleanWhereInputArgument | null | undefined,
  withAbstentions?: BooleanWhereInputArgument | null | undefined,
  majorityAmount?: IntWhereInputArgument | null | undefined,
  currentStage?: VotingStageEnumWhereInputArgument | null | undefined,
  votesPro?: IntWhereInputArgument | null | undefined,
  votesCon?: IntWhereInputArgument | null | undefined,
  votesAbstain?: IntWhereInputArgument | null | undefined,
  currentMemberIndex?: IntWhereInputArgument | null | undefined,
  completedAt?: DateTimeWhereInputArgument | null | undefined,
  outcome?: VotingOutcomeEnumWhereInputArgument | null | undefined,
  deviceVotingWindowSeconds?: IntWhereInputArgument | null | undefined,
  deviceVotingStartedAt?: DateTimeWhereInputArgument | null | undefined,
  committee?: CommitteeWhereInputArgument | null | undefined,
  startedBy?: ConferenceUserWhereInputArgument | null | undefined,
  votes?: VotingVoteWhereInputArgument | null | undefined,
  AND?: VotingSessionWhereInputArgument[] | null | undefined,
  OR?: VotingSessionWhereInputArgument[] | null | undefined,
  NOT?: VotingSessionWhereInputArgument | null | undefined
};

export type VotingStageEnum = "PRO" | "CON" | "ABSTAIN" | "EVALUATION";

export type VotingStageEnumWhereInputArgument = {
  eq?: VotingStageEnum | null | undefined,
  ne?: VotingStageEnum | null | undefined,
  in?: VotingStageEnum[] | null | undefined,
  notIn?: VotingStageEnum[] | null | undefined,
  isNull?: Boolean | null | undefined,
  isNotNull?: Boolean | null | undefined,
  AND?: VotingStageEnumWhereInputArgument[] | null | undefined,
  OR?: VotingStageEnumWhereInputArgument[] | null | undefined,
  NOT?: VotingStageEnumWhereInputArgument | null | undefined
};

export type VotingVote = {
  id: ID,
  createdAt: DateTime,
  updatedAt: DateTime | null,
  votingSessionId: ID,
  committeeMemberId: ID,
  vote: VoteChoiceEnum,
  /**
   * Get the votingSession related to this votingVote
   */
  votingSession: (p?: {
    where?: VotingSessionWhereInputArgument | null | undefined,
    orderBy?: VotingSessionOrderInputArgument | null | undefined
  }) => VotingSession,
  /**
   * Get the committeeMember related to this votingVote
   */
  committeeMember: (p?: {
    where?: CommitteeMemberWhereInputArgument | null | undefined,
    orderBy?: CommitteeMemberOrderInputArgument | null | undefined
  }) => CommitteeMember
};

export type VotingVoteOrderInputArgument = {
  id?: SortingParameter | null | undefined,
  createdAt?: SortingParameter | null | undefined,
  updatedAt?: SortingParameter | null | undefined,
  votingSessionId?: SortingParameter | null | undefined,
  committeeMemberId?: SortingParameter | null | undefined,
  vote?: SortingParameter | null | undefined,
  /**
   * Sorts what the other fields leave equal. Says the order where keys may lose theirs
   */
  THEN?: VotingVoteOrderInputArgument | null | undefined
};

export type VotingVoteWhereInputArgument = {
  id?: IDWhereInputArgument | null | undefined,
  createdAt?: DateTimeWhereInputArgument | null | undefined,
  updatedAt?: DateTimeWhereInputArgument | null | undefined,
  votingSessionId?: IDWhereInputArgument | null | undefined,
  committeeMemberId?: IDWhereInputArgument | null | undefined,
  vote?: VoteChoiceEnumWhereInputArgument | null | undefined,
  votingSession?: VotingSessionWhereInputArgument | null | undefined,
  committeeMember?: CommitteeMemberWhereInputArgument | null | undefined,
  AND?: VotingVoteWhereInputArgument[] | null | undefined,
  OR?: VotingVoteWhereInputArgument[] | null | undefined,
  NOT?: VotingVoteWhereInputArgument | null | undefined
};

export const defaultOptions: ConstructorParameters<typeof UrqlClient>[0] = {
  url: "/api/graphql",
  fetchSubscriptions: true,
  exchanges: [
    cacheExchange({
      schema,
      keys: {
        Address: () => null,
        AmendmentActivityEntry: () => null,
        AmendmentCountStats: () => null,
        AttendanceTrendPoint: () => null,
        BusiestCommittee: () => null,
        ClosestVote: () => null,
        CommitteeActivityStats: () => null,
        CommitteePaperCountEntry: () => null,
        ConferenceOverview: () => null,
        ConferenceStats: () => null,
        ContraryStats: () => null,
        DelegationSpeakingStats: () => null,
        HeartbeatStats: () => null,
        IdentityKeys: () => null,
        ListTypeSpeakingEntry: () => null,
        LongestSpeechToday: () => null,
        MissionControlCommitteeActivityEntry: () => null,
        MissionControlPulse: () => null,
        MissionControlRegionSpeakingEntry: () => null,
        NsaCard: () => null,
        PaperSponsorStats: () => null,
        PersonalActivityStats: () => null,
        PersonalAttendanceStats: () => null,
        PersonalSpeakingStats: () => null,
        PersonalStats: () => null,
        PersonalVotingStats: () => null,
        RecentAdoption: () => null,
        RegionalStats: () => null,
        RepresentationTypeSpeakingEntry: () => null,
        ResolutionFunnelEntry: () => null,
        SigningKey: () => null,
        SpeakingFairness: () => null,
        SpeakingTimelineBucket: () => null,
        VoteOutcomeEntry: () => null,
        VotingAlignmentStats: () => null,
      },
    }),
    rumbleExchange,
    fetchExchange,
  ],
  fetchOptions: {
    credentials: "include",
  },
  requestPolicy: "cache-and-network",
};

const clientOn = (urqlClient: UrqlClient | ResettableClient | ExportedClient) => ({
  /**
   * Runs a mutation. Pass its arguments under `__args` and pick the fields
   * to return.
   *
   * @example
   * ```ts
   * await client.mutate.updateUser({ __args: { id, name }, id: true });
   * ```
   */
  mutate: makeMutation<Mutation>({
    urqlClient,
    schema,
  }),

  /**
   * Subscribes to updates. The queries of a table have a twin here that sends
   * its result again whenever it changes. Await it for the first result,
   * subscribe to it for the rest.
   *
   * @example
   * ```ts
   * const users = await client.subscribe.users({ id: true, name: true });
   * users.subscribe((u) => console.log(u));
   * ```
   */
  subscribe: makeSubscription<Subscription, false>({
    urqlClient,
    schema,
  }),

  /**
   * Fetches data. Pick the fields you need.
   *
   * @example
   * ```ts
   * const users = await client.query.users({ id: true, name: true });
   * ```
   */
  query: makeQuery<Query, false>({
    urqlClient,
    schema,
  }),
});

/**
 * Makes a client on an urql client of yours. A server needs one per request,
 * as an urql client shares its cache and its running requests with everyone who
 * uses it.
 */
export const createClient = (urqlClient: UrqlClient | ResettableClient) =>
  clientOn(urqlClient);

/**
 * The client of the page. Where there is none, as on a server, use
 * `createClient`: this one is the same for all requests.
 */
export const client = clientOn(new ExportedClient(urqlClient));
