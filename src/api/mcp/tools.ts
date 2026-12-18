import { serialize } from '@deutschemodelunitednations/munify-resolution-editor/res-markup';
import { ResolutionSchema } from '@deutschemodelunitednations/munify-resolution-editor/schema';
import { readPaperJson } from '#api/yjs/server';
import { McpRefusal, toolsFor, type ResultObject } from 'rumble-mcp';
import { z } from 'zod';
import type { McpPrincipal } from './access';

/**
 * CHASE's own tools for assistants: what a chair or the team looks at during a session, read
 * with the caller's rights and redacted like `graphql_query`. Each answers links into the app.
 */

const { defineTool } = toolsFor<McpPrincipal>();

const id = z.string().min(1).max(64);

/** The app's links, on the MCP server's origin. */
function appLinks({ origin, conferenceId }: { origin: string; conferenceId: string }) {
	const conference = `${origin}/app/${conferenceId}`;
	return {
		conference,
		committee: (committeeId: string) => `${conference}/${committeeId}/speakers-list`,
		voting: (committeeId: string) => `${conference}/${committeeId}/voting`,
		resolution: ({ committeeId, paperId }: { committeeId: string; paperId: string }) =>
			`${conference}/${committeeId}/resolutions/${paperId}`
	};
}

function rows(result: ResultObject, key: string): ResultObject[] {
	const value = result[key];
	return Array.isArray(value) ? value.filter(isObject) : [];
}

function isObject(value: unknown): value is ResultObject {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function text(value: unknown) {
	return typeof value === 'string' ? value : undefined;
}

const COMMITTEES = /* GraphQL */ `
	query ($conferenceId: ID!) {
		committees(where: { conferenceId: { eq: $conferenceId } }, orderBy: { name: asc }) {
			id
			name
			abbreviation
			status
			statusHeadline
			statusUntil
			stateOfDebate
			totalPresent
			simpleMajority
			twoThirdsMajority
			activeAgendaItem {
				id
				title
			}
			activeVotingSession {
				id
				voteName
				currentStage
			}
			members {
				id
				present
			}
		}
	}
`;

export const committeeOverview = defineTool({
	name: 'committee_overview',
	description:
		"The conference's committees as they stand: status and headline, the agenda item being debated, how many seats are present, the majorities, and a vote that is running. Each with a link to its chair view.",
	input: {},
	run: async (_args, { scopeId, origin, query }) => {
		const conferenceId = scopeId ?? '';
		const links = appLinks({ origin, conferenceId });
		const result = await query(COMMITTEES, { conferenceId });
		return {
			committees: rows(result, 'committees').map((committee) => {
				const members = rows(committee, 'members');
				const committeeId = text(committee.id) ?? '';
				return {
					...committee,
					members: undefined,
					seats: members.length,
					seatsPresent: members.filter((member) => member.present === true).length,
					url: links.committee(committeeId)
				};
			})
		};
	}
});

const DEBATE = /* GraphQL */ `
	query ($committeeId: ID!) {
		committee(id: $committeeId) {
			id
			conferenceId
			name
			status
			statusHeadline
			activeAgendaItem {
				id
			}
			agendaItems {
				id
				title
				isActive
				speakersList {
					id
					type
					phase
					isClosed
					speakingTime
					timeLeft
					speakers(orderBy: { position: asc }) {
						position
						committeeMember {
							representation {
								name
								alpha3Code
							}
						}
						conferenceMember {
							representation {
								name
							}
						}
					}
				}
			}
			votingSessions(orderBy: { createdAt: desc }, limit: 20) {
				id
				voteName
				mode
				majority
				currentStage
				outcome
				votesPro
				votesCon
				votesAbstain
				completedAt
			}
		}
	}
`;

/** The committee a query answered, refused when it is not in the call's conference. */
function committeeOf({ result, conferenceId }: { result: ResultObject; conferenceId: string }) {
	const committee = result.committee;
	if (!isObject(committee) || committee.conferenceId !== conferenceId) {
		throw new McpRefusal('This committee is not in the conference.');
	}
	return committee;
}

export const committeeDebate = defineTool({
	name: 'committee_debate',
	description:
		"One committee's debate: its agenda items with their speakers lists (who is on them, in order; a speaker added by name reads [redacted]) and its last 20 votes with their outcome and counts.",
	input: { committeeId: id.describe('The committee (see committee_overview).') },
	run: async (args, { scopeId, origin, query }) => {
		const conferenceId = scopeId ?? '';
		const links = appLinks({ origin, conferenceId });
		const committee = committeeOf({
			result: await query(DEBATE, { committeeId: args.committeeId }),
			conferenceId
		});
		return {
			...committee,
			url: links.committee(args.committeeId),
			votingUrl: links.voting(args.committeeId)
		};
	}
});

const PAPERS = /* GraphQL */ `
	query ($conferenceId: ID!) {
		resolutionPapers(
			where: { committee: { conferenceId: { eq: $conferenceId } } }
			orderBy: { updatedAt: desc }
		) {
			id
			title
			documentNumber
			status
			committeeId
			updatedAt
			committee {
				abbreviation
			}
			agendaItem {
				title
			}
			creatorCommitteeMember {
				representation {
					name
				}
			}
			sponsors {
				id
			}
			amendments {
				status
			}
		}
	}
`;

export const resolutions = defineTool({
	name: 'resolutions',
	description:
		"The conference's working papers, draft resolutions and resolutions, newest change first: title, document number, status, committee and agenda item, who wrote it (the delegation), how many sponsors and amendments by status. Read one's text with resolution_text.",
	input: {
		committeeId: id.optional().describe('Only this committee (see committee_overview).')
	},
	run: async (args, { scopeId, origin, query }) => {
		const conferenceId = scopeId ?? '';
		const links = appLinks({ origin, conferenceId });
		const papers = rows(await query(PAPERS, { conferenceId }), 'resolutionPapers').filter(
			(paper) => !args.committeeId || paper.committeeId === args.committeeId
		);
		return {
			papers: papers.map((paper) => {
				const amendments: Record<string, number> = {};
				for (const amendment of rows(paper, 'amendments')) {
					const status = text(amendment.status) ?? 'UNKNOWN';
					amendments[status] = (amendments[status] ?? 0) + 1;
				}
				return {
					...paper,
					sponsors: rows(paper, 'sponsors').length,
					amendments,
					url: links.resolution({
						committeeId: text(paper.committeeId) ?? '',
						paperId: text(paper.id) ?? ''
					})
				};
			})
		};
	}
});

const PAPER = /* GraphQL */ `
	query ($paperId: ID!) {
		resolutionPaper(id: $paperId) {
			id
			title
			documentNumber
			status
			committeeId
			committee {
				conferenceId
				name
			}
			agendaItem {
				title
			}
			amendments(orderBy: { createdAt: asc }) {
				id
				documentNumber
				type
				status
				targetOperativeIndex
				oldContent
				newContent
				proposer {
					representation {
						name
					}
				}
			}
		}
	}
`;

/** The paper's text as RES-Markup, the plain-text form the resolution editor imports. */
async function paperText(paperId: string) {
	const parsed = ResolutionSchema.safeParse(JSON.parse(await readPaperJson(paperId)));
	if (!parsed.success) throw new McpRefusal('The text of this paper cannot be read right now.');
	return serialize(parsed.data);
}

export const resolutionText = defineTool({
	name: 'resolution_text',
	description:
		"A paper's text as RES-Markup (preambular and operative clauses, the plain-text form CHASE's resolution editor reads), with its amendments: type, status, the clause they target and the old and new wording.",
	input: { paperId: id.describe('The paper (see resolutions).') },
	run: async (args, { scopeId, origin, query }) => {
		const conferenceId = scopeId ?? '';
		// read through the API first: whether the caller may read the paper, and in this conference
		const paper = (await query(PAPER, { paperId: args.paperId })).resolutionPaper;
		const committee = isObject(paper) ? paper.committee : undefined;
		if (!isObject(paper) || !isObject(committee) || committee.conferenceId !== conferenceId) {
			throw new McpRefusal('This paper is not in the conference.');
		}
		return {
			...paper,
			text: await paperText(args.paperId),
			url: appLinks({ origin, conferenceId }).resolution({
				committeeId: text(paper.committeeId) ?? '',
				paperId: args.paperId
			})
		};
	}
});

export const chaseTools = [committeeOverview, committeeDebate, resolutions, resolutionText];
