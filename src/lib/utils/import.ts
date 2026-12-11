import { emailValidation } from '#api/services/emailValidation';
import { z } from 'zod/v4';

export const importDataSchema = z.object({
	$schema: z.string().optional(),
	id: z.string(),
	title: z.string(),
	location: z.string().optional(),
	startDate: z.coerce.date().optional(),
	endDate: z.coerce.date().optional(),
	committees: z.array(
		z.object({
			id: z.string(),
			name: z.string(),
			abbreviation: z.string(),
			/** The General Assembly: observer states vote on procedure there */
			observersVoteOnProcedure: z.boolean().optional()
		})
	),
	representations: z.array(
		z
			.object({
				id: z.string(),
				representationType: z.enum(['DELEGATION', 'NSA', 'UN', 'OBSERVER']),
				alpha3Code: z
					.string()
					.optional()
					.refine((data) => data === undefined || data?.length === 3),
				alpha2Code: z
					.string()
					.optional()
					.refine((data) => data === undefined || data?.length === 2),
				name: z.string().optional(),
				icon: z.string().optional(),
				regionalGroup: z
					.enum([
						'AFRICA',
						'ASIA_PACIFIC',
						'EASTERN_EUROPE',
						'LATIN_AMERICA_CARIBBEAN',
						'WESTERN_EUROPE_OTHERS'
					])
					.optional()
			})
			.refine(
				(data) =>
					// observer states are countries too
					((data.representationType === 'DELEGATION' || data.representationType === 'OBSERVER') &&
						data.alpha3Code &&
						data.alpha2Code) ||
					(data.representationType === 'NSA' && data.name && data.icon) ||
					data.representationType === 'UN'
			)
	),
	conferenceMembers: z.array(
		z.object({
			id: z.string(),
			representationId: z.string()
		})
	),
	committeeMembers: z.array(
		z.object({
			id: z.string(),
			representationId: z.string(),
			committeeId: z.string()
		})
	),
	conferenceUsers: z
		.array(
			z.object({
				id: z.string(),
				conferenceUserType: z.enum(['ADMIN', 'DELEGATE', 'NON_STATE_ACTOR', 'SPECTATOR', 'TEAM']),
				userEmail: emailValidation,
				name: z.string().optional(),
				//TODO enforce that one has to be set?
				conferenceMemberId: z.string().optional(),
				committeeMemberId: z.string().optional()
			})
		)
		.optional(),
	agendaItems: z.array(
		z.object({
			id: z.string().optional(),
			committeeId: z.string(),
			title: z.string()
		})
	),
	// Order determines the display priority (natural hierarchy) once loaded -
	// see requestType.priority.
	requestTypes: z
		.array(
			z.object({
				id: z.string().optional(),
				name: z.string(),
				icon: z.string().optional(),
				enabled: z.boolean().optional(),
				delegatesOnly: z.boolean().optional()
			})
		)
		.optional()
});

// export interface ImportData {
// 	id: string;
// 	title: string;
// 	committees: Committee[];
// 	representations: Representation[];
// 	conferenceMembers: ConferenceMember[];
// 	committeeMembers: CommitteeMember[];
// 	conferenceUsers: ConferenceUser[];
// 	agendaItems: AgendaItem[];
// }

// export interface Committee {
// 	id: string;
// 	name: string;
// 	abbreviation: string;
// }

// export interface Representation {
// 	id: string;
// 	representationType: string;
// 	alpha3Code?: string;
// 	alpha2Code?: string;
// 	name?: string;
// 	icon?: string;
// }

// export interface ConferenceMember {
// 	id: string;
// 	representationId: string;
// }

// export interface CommitteeMember {
// 	id: string;
// 	representationId: string;
// 	committeeId?: string;
// }

// export interface ConferenceUser {
// 	id: string;
// 	conferenceUserType: string;
// 	userEmail: string;
// }

// export interface AgendaItem {
// 	id: string;
// 	committeeId: string;
// 	title: string;
// }
