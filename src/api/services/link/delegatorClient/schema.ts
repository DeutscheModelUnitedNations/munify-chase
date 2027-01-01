// This file is auto-generated. Do not edit manually.
// @generated
/* eslint-disable */
// biome-ignore-all lint: This file is auto-generated
// biome-ignore-all assist: This file is auto-generated
// biome-ignore-all syntax: This file is auto-generated
import type { IntrospectionQuery } from 'graphql';
export const schema = {
	__schema: {
		queryType: {
			name: 'Query',
			kind: 'OBJECT'
		},
		mutationType: {
			name: 'Mutation',
			kind: 'OBJECT'
		},
		subscriptionType: {
			name: 'Subscription',
			kind: 'OBJECT'
		},
		types: [
			{
				kind: 'OBJECT',
				name: 'Address',
				fields: [
					{
						name: 'countryCode',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'locality',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'postalCode',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'region',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'streetAddress',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'SCALAR',
				name: 'String'
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AddressInput',
				inputFields: [
					{
						name: 'countryCode',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						}
					},
					{
						name: 'locality',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'postalCode',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'region',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'streetAddress',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'AdministrativestatusEnum',
				enumValues: [
					{
						name: 'DONE'
					},
					{
						name: 'PENDING'
					},
					{
						name: 'PROBLEM'
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'AgeIssue',
				enumValues: [
					{
						name: 'shouldBeSupervisor'
					},
					{
						name: 'shouldNotBeSupervisor'
					},
					{
						name: 'tooOld'
					},
					{
						name: 'tooYoung'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'AgeNotice',
				fields: [
					{
						name: 'age',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'issue',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AgeIssue',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'participantMaxAge',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'participantMinAge',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'supervisorMinAge',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'SCALAR',
				name: 'Int'
			},
			{
				kind: 'ENUM',
				name: 'AgeRole',
				enumValues: [
					{
						name: 'participant'
					},
					{
						name: 'supervisor'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'AgendaItemPaperGroup',
				fields: [
					{
						name: 'agendaItem',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committeeagendaitem',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'papers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paper',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'ApplicationBlocker',
				fields: [
					{
						name: 'ageIssue',
						type: {
							kind: 'ENUM',
							name: 'AgeIssue',
							ofType: null
						},
						args: []
					},
					{
						name: 'invalidFields',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ProfileField',
										kind: 'ENUM',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'OBJECT',
							name: 'User',
							ofType: null
						},
						args: []
					},
					{
						name: 'userId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'SCALAR',
				name: 'ID'
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentSplitPartInput',
				inputFields: [
					{
						name: 'memberIds',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'AssignmentexperienceeffectEnum',
				enumValues: [
					{
						name: 'SEATING_ONLY'
					},
					{
						name: 'WISHES_AND_SEATING'
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'AssignmentmarkeffectEnum',
				enumValues: [
					{
						name: 'SEATING_ONLY'
					},
					{
						name: 'WISHES_AND_SEATING'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Assignmentreview',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegation',
						type: {
							kind: 'OBJECT',
							name: 'Delegation',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegationId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'disqualified',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'evaluation',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'flagged',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'note',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'prioritizedRole',
						type: {
							kind: 'OBJECT',
							name: 'Conferencerole',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'prioritizedRoleId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'required',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'OBJECT',
							name: 'Singleparticipant',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'singleParticipantId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'SCALAR',
				name: 'Boolean'
			},
			{
				kind: 'SCALAR',
				name: 'Float'
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentreviewOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'delegationId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'disqualified',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'evaluation',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'flagged',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'note',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'prioritizedRoleId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'required',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'singleParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentreviewWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentreviewWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AssignmentreviewWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentreviewWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'disqualified',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'evaluation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'flagged',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'note',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'prioritizedRole',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'prioritizedRoleId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'required',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'singleParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Assignmentsinglerole',
				fields: [
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'role',
						type: {
							kind: 'OBJECT',
							name: 'Conferencerole',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'roleId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Singleparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'singleParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentsingleroleOrderInputArgument',
				inputFields: [
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'roleId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'singleParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentsingleroleWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentsingleroleWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AssignmentsingleroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentsingleroleWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'role',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'roleId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'singleParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Assignmentunit',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'members',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Assignmentunitmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentunitmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentunitmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'role',
						type: {
							kind: 'OBJECT',
							name: 'Conferencerole',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'roleId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'sourceDelegation',
						type: {
							kind: 'OBJECT',
							name: 'Delegation',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'sourceDelegationId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'sourceSingleParticipant',
						type: {
							kind: 'OBJECT',
							name: 'Singleparticipant',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'sourceSingleParticipantId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentunitOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'roleId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'sourceDelegationId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'sourceSingleParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentunitWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentunitWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AssignmentunitWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentunitWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'members',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AssignmentunitmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'role',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'roleId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sourceDelegation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sourceDelegationId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sourceSingleParticipant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sourceSingleParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Assignmentunitmember',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegationmember',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegationMemberId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'unit',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentunit',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentunitOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentunitWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'unitId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentunitmemberOrderInputArgument',
				inputFields: [
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'delegationMemberId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'unitId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentunitmemberWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentunitmemberWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AssignmentunitmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentunitmemberWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationMember',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationMemberId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'unit',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AssignmentunitWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'unitId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Assignmentweights',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'experienceEffect',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AssignmentexperienceeffectEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'experienceModifier',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Float',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'markBonus',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Float',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'markEffect',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AssignmentmarkeffectEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'nullRating',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Float',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'ratingFactor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Float',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentweightsOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'experienceEffect',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'experienceModifier',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'markBonus',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'markEffect',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'nullRating',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'ratingFactor',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AssignmentweightsWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentweightsWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AssignmentweightsWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AssignmentweightsWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'experienceEffect',
						type: {
							kind: 'ENUM',
							name: 'AssignmentexperienceeffectEnum',
							ofType: null
						}
					},
					{
						name: 'experienceModifier',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'markBonus',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'markEffect',
						type: {
							kind: 'ENUM',
							name: 'AssignmentmarkeffectEnum',
							ofType: null
						}
					},
					{
						name: 'nullRating',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'ratingFactor',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Attendanceentry',
				fields: [
					{
						name: 'checkPassed',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						},
						args: []
					},
					{
						name: 'conferenceParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'recordedBy',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'recordedById',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'session',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Attendancesession',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendancesessionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendancesessionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'sessionId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'timestamp',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AttendanceentryOrderInputArgument',
				inputFields: [
					{
						name: 'checkPassed',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'recordedById',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'sessionId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'timestamp',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AttendanceentryWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AttendanceentryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AttendanceentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AttendanceentryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'checkPassed',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'recordedBy',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'recordedById',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'session',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AttendancesessionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sessionId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'timestamp',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Attendancesession',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdBy',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createdById',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'endedAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'entries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Attendanceentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'entryCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'mode',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AttendancesessionmodeEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'occasion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'showOnCertificate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'startedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'surveyOptions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyoption',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AttendancesessionOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdById',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'endedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'mode',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'occasion',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'showOnCertificate',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'startedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'AttendancesessionWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AttendancesessionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AttendancesessionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'AttendancesessionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdBy',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdById',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'endedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'entries',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AttendanceentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'mode',
						type: {
							kind: 'ENUM',
							name: 'AttendancesessionmodeEnum',
							ofType: null
						}
					},
					{
						name: 'occasion',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'showOnCertificate',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'startedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'surveyOptions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyoptionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'AttendancesessionmodeEnum',
				enumValues: [
					{
						name: 'CHECK'
					},
					{
						name: 'RECORD'
					}
				]
			},
			{
				kind: 'SCALAR',
				name: 'BigInt'
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'BigIntWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'BigIntWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BigIntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'BigIntWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'SCALAR',
							name: 'BigInt',
							ofType: null
						}
					},
					{
						name: 'gt',
						type: {
							kind: 'SCALAR',
							name: 'BigInt',
							ofType: null
						}
					},
					{
						name: 'gte',
						type: {
							kind: 'SCALAR',
							name: 'BigInt',
							ofType: null
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'BigInt',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'lt',
						type: {
							kind: 'SCALAR',
							name: 'BigInt',
							ofType: null
						}
					},
					{
						name: 'lte',
						type: {
							kind: 'SCALAR',
							name: 'BigInt',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'SCALAR',
							name: 'BigInt',
							ofType: null
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'BigInt',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'BooleanWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'BooleanWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'BooleanWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Boolean',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Boolean',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Boolean',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Boolean',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Boolean',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					}
				]
			},
			{
				kind: 'SCALAR',
				name: 'Bytes'
			},
			{
				kind: 'OBJECT',
				name: 'Calendarday',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'date',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Date',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'entries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'tracks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendartrack',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CalendardayOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'date',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CalendardayWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CalendardayWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendardayWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CalendardayWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'date',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'entries',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendarentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'tracks',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendartrackWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Calendarentry',
				fields: [
					{
						name: 'calendarDay',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendarday',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarDayId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'color',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'CalendarentrycolorEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'description',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'endTime',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'icon',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'place',
						type: {
							kind: 'OBJECT',
							name: 'Place',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'placeId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'room',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'startTime',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'surveyOptions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyoption',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'tracks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendartrack',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CalendarentryOrderInputArgument',
				inputFields: [
					{
						name: 'calendarDayId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'color',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'endTime',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'icon',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'placeId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'room',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'startTime',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CalendarentryWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CalendarentryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendarentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CalendarentryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'calendarDay',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendardayWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'calendarDayId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'color',
						type: {
							kind: 'ENUM',
							name: 'CalendarentrycolorEnum',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'endTime',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'icon',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'place',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PlaceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'placeId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'room',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'startTime',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'surveyOptions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyoptionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'tracks',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendartrackWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'CalendarentrycolorEnum',
				enumValues: [
					{
						name: 'BREAK'
					},
					{
						name: 'CEREMONY'
					},
					{
						name: 'HIGHLIGHT'
					},
					{
						name: 'INFO'
					},
					{
						name: 'LOGISTICS'
					},
					{
						name: 'SESSION'
					},
					{
						name: 'SOCIAL'
					},
					{
						name: 'WORKSHOP'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Calendartrack',
				fields: [
					{
						name: 'calendarDays',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarday',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'committees',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Committee',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conferenceRoles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencerole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'description',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'entries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'sortOrder',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CalendartrackOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'sortOrder',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CalendartrackWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CalendartrackWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendartrackWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CalendartrackWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'calendarDays',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendardayWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'committees',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceRoles',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'entries',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendarentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sortOrder',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Certificate',
				fields: [
					{
						name: 'code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'fullName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'sessions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'ChasePresence',
				fields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'exportedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'participants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ChasePresenceParticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'ChasePresenceEvent',
				fields: [
					{
						name: 'committeeId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'present',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'timestamp',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'type',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'ChasePresenceParticipant',
				fields: [
					{
						name: 'committeeId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'email',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'events',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ChasePresenceEvent',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'kind',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'representation',
						type: {
							kind: 'OBJECT',
							name: 'ChasePresenceRepresentation',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'ChasePresenceRepresentation',
				fields: [
					{
						name: 'alpha2Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'alpha3Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'icon',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'type',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'CollectiveGroup',
				fields: [
					{
						name: 'key',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'members',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'CollectiveGroupMember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'school',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'CollectiveGroupSchool',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'singleParticipantIds',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'size',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'supervisorId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'CollectiveGroupMember',
				fields: [
					{
						name: 'delegationId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMemberId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'CollectiveGroupSchool',
				fields: [
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isForeignSchool',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'Committee',
				fields: [
					{
						name: 'abbreviation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'agendaItems',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Committeeagendaitem',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeagendaitemOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeagendaitemWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarTracks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendartrack',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegationmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'numOfSeatsPerDelegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'regionalBaseline',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'RegionalbaselineEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'regionalBaselineTargets',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'resolutionHeadline',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'resolutions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Resolution',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'roles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencerole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CommitteeAssignmentInput',
				inputFields: [
					{
						name: 'committeeId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						}
					},
					{
						name: 'delegationMemberId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CommitteeOrderInputArgument',
				inputFields: [
					{
						name: 'abbreviation',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'numOfSeatsPerDelegation',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'regionalBaseline',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'regionalBaselineTargets',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'resolutionHeadline',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'CommitteePaperGroup',
				fields: [
					{
						name: 'agendaItems',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'AgendaItemPaperGroup',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'committee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committee',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CommitteeWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CommitteeWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CommitteeWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'abbreviation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'agendaItems',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeagendaitemWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'calendarTracks',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendartrackWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationMembers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'numOfSeatsPerDelegation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'regionalBaseline',
						type: {
							kind: 'ENUM',
							name: 'RegionalbaselineEnum',
							ofType: null
						}
					},
					{
						name: 'regionalBaselineTargets',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntArrayWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'resolutionHeadline',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'resolutions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ResolutionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'roles',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Committeeagendaitem',
				fields: [
					{
						name: 'committee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committee',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'committeeId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'papers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paper',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'reviewHelpStatus',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ReviewhelpstatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'teaserText',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'title',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CommitteeagendaitemOrderInputArgument',
				inputFields: [
					{
						name: 'committeeId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'reviewHelpStatus',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'teaserText',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CommitteeagendaitemWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CommitteeagendaitemWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeagendaitemWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'CommitteeagendaitemWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'committee',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'committeeId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'papers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'reviewHelpStatus',
						type: {
							kind: 'ENUM',
							name: 'ReviewhelpstatusEnum',
							ofType: null
						}
					},
					{
						name: 'teaserText',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Conference',
				fields: [
					{
						name: 'WaitingListEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Waitinglistentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'applicationDeadline',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'assignmentReleased',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'assignmentReleasedAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'bankAccountHolder',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'bankName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'bic',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'calendarDays',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarday',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarTracks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendartrack',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'certificateFile',
						type: {
							kind: 'OBJECT',
							name: 'Storedfile',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'certificateFileId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'committees',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Committee',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceSupervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencesupervisor',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'contractFile',
						type: {
							kind: 'OBJECT',
							name: 'Storedfile',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'contractFileId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'currency',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'delegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegationmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'documentLayouts',
						type: {
							kind: 'SCALAR',
							name: 'JSON',
							ofType: null
						},
						args: []
					},
					{
						name: 'emailsPerSecond',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'emblemFile',
						type: {
							kind: 'OBJECT',
							name: 'Storedfile',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'emblemFileId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'endConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'feeAmount',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'guardianConsentFile',
						type: {
							kind: 'OBJECT',
							name: 'Storedfile',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'guardianConsentFileId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'iban',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'imageFile',
						type: {
							kind: 'OBJECT',
							name: 'Storedfile',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'imageFileId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'info',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'isOpenPaperSubmission',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'language',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'linkToPaperInbox',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'linkToPreparationGuide',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'linkToServicesPage',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'linkToTeamWiki',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'location',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'logoFile',
						type: {
							kind: 'OBJECT',
							name: 'Storedfile',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'logoFileId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'longTitle',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'maxCollectiveGroupSize',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'maxGuaranteedSeatsPerForeignSchool',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'mcpEnabled',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'mediaConsentFile',
						type: {
							kind: 'OBJECT',
							name: 'Storedfile',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'mediaConsentFileId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'nametagBinCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'nextDocumentNumber',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'papers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paper',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'participantMaxAge',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'participantMinAge',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'paymentTransactions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paymenttransaction',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'places',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Place',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'postalApartment',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'postalCity',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'postalCountry',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'postalName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'postalStreet',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'postalZip',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'registrationDeadlineGracePeriodMinutes',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'resolutions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Resolution',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'roles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencerole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'schools',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ConferenceSchools',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'showCalendar',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'showInfoExpanded',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'singleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Singleparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'startConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'state',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ConferencestateEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'supervisorMinAge',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'surveyQuestions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyquestion',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'teamMemberInvitations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Teammemberinvitation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'teamMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Teammember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'termsAndConditionsFile',
						type: {
							kind: 'OBJECT',
							name: 'Storedfile',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'termsAndConditionsFileId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'timezone',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'title',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'totalParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'totalSeats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'unlockPayments',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'unlockPostals',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'waitingListLength',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'website',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceOrderInputArgument',
				inputFields: [
					{
						name: 'applicationDeadline',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'assignmentReleased',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'assignmentReleasedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'bankAccountHolder',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'bankName',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'bic',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'certificateFileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'contractFileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'currency',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'documentLayouts',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'emailsPerSecond',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'emblemFileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'endConference',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'feeAmount',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'guardianConsentFileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'iban',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'imageFileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'info',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'isOpenPaperSubmission',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'language',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'linkToPaperInbox',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'linkToPreparationGuide',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'linkToServicesPage',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'linkToTeamWiki',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'location',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'logoFileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'longTitle',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'maxCollectiveGroupSize',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'maxGuaranteedSeatsPerForeignSchool',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'mcpEnabled',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'mediaConsentFileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'nametagBinCount',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'participantMaxAge',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'participantMinAge',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'postalApartment',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'postalCity',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'postalCountry',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'postalName',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'postalStreet',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'postalZip',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'registrationDeadlineGracePeriodMinutes',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'showCalendar',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'showInfoExpanded',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'startConference',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'state',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'supervisorMinAge',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'termsAndConditionsFileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'timezone',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'unlockPayments',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'unlockPostals',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'website',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'ConferenceSchools',
				fields: [
					{
						name: 'delegationCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'school',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'schoolId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'singleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'sumParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'WaitingListEntry',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'WaitinglistentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'applicationDeadline',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignmentReleased',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignmentReleasedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'bankAccountHolder',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'bankName',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'bic',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'calendarDays',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendardayWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'calendarTracks',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendartrackWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'certificateFile',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'certificateFileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'committees',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipants',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceSupervisors',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferencesupervisorWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'contractFile',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'contractFileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'currency',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationMembers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegations',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'documentLayouts',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'JSONWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'emailsPerSecond',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'emblemFile',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'emblemFileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'endConference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'feeAmount',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'guardianConsentFile',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'guardianConsentFileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'iban',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'imageFile',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'imageFileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'info',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'isOpenPaperSubmission',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'language',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'linkToPaperInbox',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'linkToPreparationGuide',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'linkToServicesPage',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'linkToTeamWiki',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'location',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'logoFile',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'logoFileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'longTitle',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'maxCollectiveGroupSize',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'maxGuaranteedSeatsPerForeignSchool',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'mcpEnabled',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'mediaConsentFile',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'mediaConsentFileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'nametagBinCount',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'papers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'participantMaxAge',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'participantMinAge',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paymentTransactions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaymenttransactionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'places',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PlaceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'postalApartment',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'postalCity',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'postalCountry',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'postalName',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'postalStreet',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'postalZip',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'registrationDeadlineGracePeriodMinutes',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'resolutions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ResolutionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'roles',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'showCalendar',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'showInfoExpanded',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'singleParticipants',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'startConference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'state',
						type: {
							kind: 'ENUM',
							name: 'ConferencestateEnum',
							ofType: null
						}
					},
					{
						name: 'supervisorMinAge',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'surveyQuestions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyquestionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'teamMemberInvitations',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TeammemberinvitationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'teamMembers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TeammemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'termsAndConditionsFile',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'termsAndConditionsFileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'timezone',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'unlockPayments',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'unlockPostals',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'website',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Conferenceemailfooter',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'locale',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'text',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceemailfooterOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'locale',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'text',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceemailfooterWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceemailfooterWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceemailfooterWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceemailfooterWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'locale',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'text',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Conferenceemailsetting',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'enabled',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'kind',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'EmailkindEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceemailsettingOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'enabled',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'kind',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceemailsettingWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceemailsettingWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceemailsettingWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceemailsettingWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'enabled',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'kind',
						type: {
							kind: 'ENUM',
							name: 'EmailkindEnum',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Conferenceemailtext',
				fields: [
					{
						name: 'body',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'heading',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'kind',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'EmailkindEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'locale',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'subject',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceemailtextOrderInputArgument',
				inputFields: [
					{
						name: 'body',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'heading',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'kind',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'locale',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'subject',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceemailtextWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceemailtextWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceemailtextWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceemailtextWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'body',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'heading',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'kind',
						type: {
							kind: 'ENUM',
							name: 'EmailkindEnum',
							ofType: null
						}
					},
					{
						name: 'locale',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'subject',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Conferenceparticipant',
				fields: [
					{
						name: 'accessCardId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'assignedDocumentNumber',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'attendanceEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Attendanceentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'checkIssues',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ScanIssue',
										kind: 'ENUM',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conferenceSupervisor',
						type: {
							kind: 'OBJECT',
							name: 'Conferencesupervisor',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMember',
						type: {
							kind: 'OBJECT',
							name: 'Delegationmember',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'didAttend',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'guardianConsent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AdministrativestatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'mediaConsent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AdministrativestatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'mediaConsentStatus',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'MediaconsentstatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'nsaCardNumber',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'ofAgeAtConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'paymentStatus',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AdministrativestatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'school',
						type: {
							kind: 'OBJECT',
							name: 'School',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'schoolId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'OBJECT',
							name: 'Singleparticipant',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'supervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencesupervisor',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'termsAndConditions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AdministrativestatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'userId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceparticipantOrderInputArgument',
				inputFields: [
					{
						name: 'accessCardId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'assignedDocumentNumber',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'didAttend',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'guardianConsent',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'mediaConsent',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'mediaConsentStatus',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'nsaCardNumber',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'paymentStatus',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'schoolId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'termsAndConditions',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceparticipantWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceparticipantWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceparticipantWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'accessCardId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignedDocumentNumber',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'attendanceEntries',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AttendanceentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceSupervisor',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferencesupervisorWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationMember',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'didAttend',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'guardianConsent',
						type: {
							kind: 'ENUM',
							name: 'AdministrativestatusEnum',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'mediaConsent',
						type: {
							kind: 'ENUM',
							name: 'AdministrativestatusEnum',
							ofType: null
						}
					},
					{
						name: 'mediaConsentStatus',
						type: {
							kind: 'ENUM',
							name: 'MediaconsentstatusEnum',
							ofType: null
						}
					},
					{
						name: 'nsaCardNumber',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paymentStatus',
						type: {
							kind: 'ENUM',
							name: 'AdministrativestatusEnum',
							ofType: null
						}
					},
					{
						name: 'school',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'schoolId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'supervisors',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferencesupervisorWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'termsAndConditions',
						type: {
							kind: 'ENUM',
							name: 'AdministrativestatusEnum',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Conferencerole',
				fields: [
					{
						name: 'abbreviation',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'appliedSingleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Singleparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignedDelegations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignedSingleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Singleparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarTracks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendartrack',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'committees',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Committee',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'description',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'icon',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'kind',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ConferencerolekindEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'nation',
						type: {
							kind: 'OBJECT',
							name: 'Nation',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'NationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'NationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'nationAlpha3Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'roleApplications',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Roleapplication',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'RoleapplicationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'RoleapplicationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'seatAmount',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceroleOrderInputArgument',
				inputFields: [
					{
						name: 'abbreviation',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'icon',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'kind',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'nationAlpha3Code',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'seatAmount',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferenceroleWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceroleWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferenceroleWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'abbreviation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'appliedSingleParticipants',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignedDelegations',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignedSingleParticipants',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'calendarTracks',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendartrackWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'committees',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'icon',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'kind',
						type: {
							kind: 'ENUM',
							name: 'ConferencerolekindEnum',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'nation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'NationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'nationAlpha3Code',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'roleApplications',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'RoleapplicationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'seatAmount',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'ConferencerolekindEnum',
				enumValues: [
					{
						name: 'CUSTOM'
					},
					{
						name: 'NATION'
					},
					{
						name: 'NON_STATE_ACTOR'
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'ConferencestateEnum',
				enumValues: [
					{
						name: 'ACTIVE'
					},
					{
						name: 'PARTICIPANT_REGISTRATION'
					},
					{
						name: 'POST'
					},
					{
						name: 'PRE'
					},
					{
						name: 'PREPARATION'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Conferencesupervisor',
				fields: [
					{
						name: 'applicationBlockers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ApplicationBlocker',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'connectionCode',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'participant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'plansOwnAttendenceAtConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'school',
						type: {
							kind: 'OBJECT',
							name: 'School',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'supervised',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'supervisedDelegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegationmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'supervisedSingleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Singleparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferencesupervisorOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'connectionCode',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'plansOwnAttendenceAtConference',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ConferencesupervisorWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferencesupervisorWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferencesupervisorWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ConferencesupervisorWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'connectionCode',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'participant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'plansOwnAttendenceAtConference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'school',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'supervised',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'supervisedDelegationMembers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'supervisedSingleParticipants',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'CreateInvitationInput',
				inputFields: [
					{
						name: 'email',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						}
					},
					{
						name: 'role',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'TeamroleEnum',
								kind: 'ENUM',
								ofType: null
							}
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'CreateInvitationsResult',
				fields: [
					{
						name: 'created',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'CreatedInvitation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'errors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'InvitationError',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'CreatePaperReviewResult',
				fields: [
					{
						name: 'pieceUnlocked',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'reviewId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'unlockedPieceData',
						type: {
							kind: 'OBJECT',
							name: 'UnlockedPieceData',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'CreatedInvitation',
				fields: [
					{
						name: 'addedDirectly',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'email',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'expiresAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'role',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'TeamroleEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'token',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'DataTableGroup',
				fields: [
					{
						name: 'count',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'value',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'DataTablePage',
				fields: [
					{
						name: 'hasMore',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'ids',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'values',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'JSON',
									kind: 'SCALAR',
									ofType: null
								}
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'SCALAR',
				name: 'Date'
			},
			{
				kind: 'SCALAR',
				name: 'DateTime'
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'DateTimeWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DateTimeWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DateTimeWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DateTime',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DateTime',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DateTime',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						}
					},
					{
						name: 'gt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						}
					},
					{
						name: 'gte',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DateTime',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'lt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						}
					},
					{
						name: 'lte',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DateTime',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'DateWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DateWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DateWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Date',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Date',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Date',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'SCALAR',
							name: 'Date',
							ofType: null
						}
					},
					{
						name: 'gt',
						type: {
							kind: 'SCALAR',
							name: 'Date',
							ofType: null
						}
					},
					{
						name: 'gte',
						type: {
							kind: 'SCALAR',
							name: 'Date',
							ofType: null
						}
					},
					{
						name: 'ilike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Date',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'like',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'lt',
						type: {
							kind: 'SCALAR',
							name: 'Date',
							ofType: null
						}
					},
					{
						name: 'lte',
						type: {
							kind: 'SCALAR',
							name: 'Date',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'SCALAR',
							name: 'Date',
							ofType: null
						}
					},
					{
						name: 'notIlike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Date',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'notLike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Delegation',
				fields: [
					{
						name: 'applicationBlockers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ApplicationBlocker',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'applied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'appliedForRoles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Roleapplication',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'RoleapplicationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'RoleapplicationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignedRole',
						type: {
							kind: 'OBJECT',
							name: 'Conferencerole',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignedRoleId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'assignmentReview',
						type: {
							kind: 'OBJECT',
							name: 'Assignmentreview',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'entryCode',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'experience',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'memberCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'members',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegationmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'motivation',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'papers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paper',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'DelegationOrderInputArgument',
				inputFields: [
					{
						name: 'applied',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'assignedRoleId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'entryCode',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'experience',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'memberCount',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'motivation',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'DelegationPreview',
				fields: [
					{
						name: 'applied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conferenceTitle',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'entryCode',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'headDelegateFullName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'headDelegateSchoolId',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'headDelegateSchoolName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'memberCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'schools',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'DelegationWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DelegationWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DelegationWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'applied',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'appliedForRoles',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'RoleapplicationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignedRole',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignedRoleId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignmentReview',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AssignmentreviewWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'entryCode',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'experience',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'memberCount',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'members',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'motivation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'papers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Delegationmember',
				fields: [
					{
						name: 'assignedCommittee',
						type: {
							kind: 'OBJECT',
							name: 'Committee',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignedCommitteeId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegationId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isHeadDelegate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'participant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'school',
						type: {
							kind: 'OBJECT',
							name: 'School',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'supervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencesupervisor',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'DelegationmemberOrderInputArgument',
				inputFields: [
					{
						name: 'assignedCommitteeId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'delegationId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'isHeadDelegate',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'DelegationmemberWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DelegationmemberWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'DelegationmemberWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'assignedCommittee',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignedCommitteeId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'isHeadDelegate',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'participant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'school',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'supervisors',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferencesupervisorWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'SCALAR',
				name: 'EmailAddress'
			},
			{
				kind: 'OBJECT',
				name: 'EmailKindStats',
				fields: [
					{
						name: 'failed',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'kind',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'EmailkindEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'sent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'skipped',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'EmailPreview',
				fields: [
					{
						name: 'html',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'subject',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'EmailStatusResult',
				fields: [
					{
						name: 'email',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'status',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'TeamInvitationEmailStatus',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'ENUM',
				name: 'EmailkindEnum',
				enumValues: [
					{
						name: 'APPLICATION_DEADLINE_REMINDER'
					},
					{
						name: 'ASSIGNMENT_ACCEPTED'
					},
					{
						name: 'ASSIGNMENT_REJECTED'
					},
					{
						name: 'BADGE_FOUND'
					},
					{
						name: 'CERTIFICATE_AVAILABLE'
					},
					{
						name: 'CHASE_INTRO_REMINDER'
					},
					{
						name: 'OPEN_ISSUES_REMINDER'
					},
					{
						name: 'PAPERWORK_PROBLEM'
					},
					{
						name: 'PAPER_REVIEWED'
					},
					{
						name: 'PAYMENT_RECEIVED'
					},
					{
						name: 'PAYMENT_UNLOCKED'
					},
					{
						name: 'PHONE_READY_REMINDER'
					},
					{
						name: 'POSTAL_RECEIVED'
					},
					{
						name: 'POSTAL_UNLOCKED'
					},
					{
						name: 'SUPERVISOR_ASSIGNMENT_SUMMARY'
					},
					{
						name: 'SUPERVISOR_STUDENT_LINKED'
					},
					{
						name: 'SURVEY_REMINDER'
					},
					{
						name: 'TEAM_INVITATION'
					},
					{
						name: 'TEAM_WELCOME'
					},
					{
						name: 'WAITING_LIST_SEATED'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Emaillog',
				fields: [
					{
						name: 'attempts',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'email',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'error',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'kind',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'EmailkindEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'sentAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'sentBy',
						type: {
							kind: 'OBJECT',
							name: 'User',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'sentById',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'status',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'EmailstatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'subjectKey',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'trigger',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'EmailtriggerEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'OBJECT',
							name: 'User',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'userId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'EmaillogOrderInputArgument',
				inputFields: [
					{
						name: 'attempts',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'email',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'error',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'kind',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'sentAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'sentById',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'status',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'subjectKey',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'trigger',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'EmaillogWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'EmaillogWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'EmaillogWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'EmaillogWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'attempts',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'email',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'error',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'kind',
						type: {
							kind: 'ENUM',
							name: 'EmailkindEnum',
							ofType: null
						}
					},
					{
						name: 'sentAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sentBy',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sentById',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'status',
						type: {
							kind: 'ENUM',
							name: 'EmailstatusEnum',
							ofType: null
						}
					},
					{
						name: 'subjectKey',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'trigger',
						type: {
							kind: 'ENUM',
							name: 'EmailtriggerEnum',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'EmailstatusEnum',
				enumValues: [
					{
						name: 'FAILED'
					},
					{
						name: 'SENDING'
					},
					{
						name: 'SENT'
					},
					{
						name: 'SKIPPED'
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'EmailtriggerEnum',
				enumValues: [
					{
						name: 'AUTOMATIC'
					},
					{
						name: 'MANUAL'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'FlagCollectionData',
				fields: [
					{
						name: 'flags',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'FlagProgress',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'stats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'FlagCollectionStats',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'FlagCollectionStats',
				fields: [
					{
						name: 'completedFlags',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'foundPieces',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'totalFlags',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'totalPieces',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'unlockedPieces',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'FlagPiece',
				fields: [
					{
						name: 'agendaItemId',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'agendaItemTitle',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'committeeAbbreviation',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'state',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'FlagPieceState',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'ENUM',
				name: 'FlagPieceState',
				enumValues: [
					{
						name: 'FOUND'
					},
					{
						name: 'LOCKED'
					},
					{
						name: 'UNLOCKED'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'FlagProgress',
				fields: [
					{
						name: 'abbreviation',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'alpha2Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'alpha3Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'foundPieces',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'icon',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isComplete',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'pieces',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'FlagPiece',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'totalPieces',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'type',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'FlagType',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'unlockedPieces',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'ENUM',
				name: 'FlagType',
				enumValues: [
					{
						name: 'NATION'
					},
					{
						name: 'NSA'
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'FlagTypeForUnlock',
				enumValues: [
					{
						name: 'NATION'
					},
					{
						name: 'NSA'
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'FloatWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'FloatWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'FloatWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Float',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Float',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Float',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						}
					},
					{
						name: 'gt',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						}
					},
					{
						name: 'gte',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						}
					},
					{
						name: 'ilike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Float',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'like',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'lt',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						}
					},
					{
						name: 'lte',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						}
					},
					{
						name: 'notIlike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Float',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'notLike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'FoodpreferenceEnum',
				enumValues: [
					{
						name: 'OMNIVORE'
					},
					{
						name: 'VEGAN'
					},
					{
						name: 'VEGETARIAN'
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'GenderEnum',
				enumValues: [
					{
						name: 'DIVERSE'
					},
					{
						name: 'FEMALE'
					},
					{
						name: 'MALE'
					},
					{
						name: 'NO_STATEMENT'
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'IDWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'IDWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'IDWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ID',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ID',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ID',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						}
					},
					{
						name: 'gt',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						}
					},
					{
						name: 'gte',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						}
					},
					{
						name: 'ilike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ID',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'like',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'lt',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						}
					},
					{
						name: 'lte',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						}
					},
					{
						name: 'notIlike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ID',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'notLike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'ImpersonationStatus',
				fields: [
					{
						name: 'impersonatedUser',
						type: {
							kind: 'OBJECT',
							name: 'ImpersonationUser',
							ofType: null
						},
						args: []
					},
					{
						name: 'isImpersonating',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'originalUser',
						type: {
							kind: 'OBJECT',
							name: 'ImpersonationUser',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'ImpersonationUser',
				fields: [
					{
						name: 'email',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'family_name',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'given_name',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'preferred_username',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'sub',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'Instancelink',
				fields: [
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'lastError',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'lastEventAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'lastReconcileAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'remoteUrl',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'InstancelinkOrderInputArgument',
				inputFields: [
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'lastError',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'lastEventAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'lastReconcileAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'remoteUrl',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'InstancelinkWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'InstancelinkWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'InstancelinkWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'InstancelinkWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'lastError',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'lastEventAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'lastReconcileAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'remoteUrl',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'IntArrayWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'IntArrayWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntArrayWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'IntArrayWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'Int',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'Int',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'IntWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'IntWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'IntWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						}
					},
					{
						name: 'gt',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						}
					},
					{
						name: 'gte',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						}
					},
					{
						name: 'ilike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'like',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'lt',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						}
					},
					{
						name: 'lte',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						}
					},
					{
						name: 'notIlike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'Int',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'notLike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'InvitationError',
				fields: [
					{
						name: 'email',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'error',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'SCALAR',
				name: 'JSON'
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'JSONWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'JSONWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'JSONWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'JSONWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'JSON',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'JSON',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'JSON',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'SCALAR',
							name: 'JSON',
							ofType: null
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'JSON',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'SCALAR',
							name: 'JSON',
							ofType: null
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'JSON',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'JWK',
				fields: [
					{
						name: 'alg',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'e',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'kty',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'n',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'use',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'ENUM',
				name: 'LayoutDocument',
				enumValues: [
					{
						name: 'certificate'
					},
					{
						name: 'contract'
					},
					{
						name: 'guardianConsent'
					},
					{
						name: 'mediaConsent'
					}
				]
			},
			{
				kind: 'SCALAR',
				name: 'Locale'
			},
			{
				kind: 'OBJECT',
				name: 'Mcpauditentry',
				fields: [
					{
						name: 'arguments',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'JSON',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'clientId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'durationMs',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'message',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'outcome',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'McpcalloutcomeEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'tool',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'OBJECT',
							name: 'User',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'userId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'McpauditentryOrderInputArgument',
				inputFields: [
					{
						name: 'arguments',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'clientId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'durationMs',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'message',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'outcome',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'tool',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'McpauditentryWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'McpauditentryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'McpauditentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'McpauditentryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arguments',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'JSONWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'clientId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'durationMs',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'message',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'outcome',
						type: {
							kind: 'ENUM',
							name: 'McpcalloutcomeEnum',
							ofType: null
						}
					},
					{
						name: 'tool',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'McpcalloutcomeEnum',
				enumValues: [
					{
						name: 'ERROR'
					},
					{
						name: 'OK'
					},
					{
						name: 'REFUSED'
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'MediaconsentstatusEnum',
				enumValues: [
					{
						name: 'ALLOWED_ALL'
					},
					{
						name: 'NOT_ALLOWED'
					},
					{
						name: 'NOT_SET'
					},
					{
						name: 'PARTIALLY_ALLOWED'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Mutation',
				fields: [
					{
						name: 'analyzeSchoolSuggestions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'applyAssignment',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignAssignmentUnit',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'roleId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'unitId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignCommitteesToDelegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegationmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'assignments',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'CommitteeAssignmentInput',
												kind: 'INPUT_OBJECT',
												ofType: null
											}
										}
									}
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignDelegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'delegationId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'roleId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignSingleParticipantRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'roleId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'singleParticipantId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'autoAssignDelegations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'size',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'autoAssignSingleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'connectToConferenceSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencesupervisor',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'connectionCode',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					},
					{
						name: 'convertSingleParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'singleParticipantId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'copyTableView',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Tableview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'global',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'isDefault',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'shared',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createAgendaItem',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committeeagendaitem',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'committeeId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'teaserText',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'title',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createAppliedDelegationMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegationmember',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'assignedCommitteeId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'assignedRoleId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createAppliedSingleParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Singleparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'roleId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createAttendanceEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Attendanceentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'sessionId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createCalendarDay',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendarday',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'date',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Date',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createCalendarEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendarentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'calendarDayId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'calendarTrackIds',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'ID',
												kind: 'SCALAR',
												ofType: null
											}
										}
									}
								}
							},
							{
								name: 'color',
								type: {
									kind: 'ENUM',
									name: 'CalendarentrycolorEnum',
									ofType: null
								}
							},
							{
								name: 'description',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'endTime',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'DateTime',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'icon',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'placeId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'room',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'startTime',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'DateTime',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'surveyOptionIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						]
					},
					{
						name: 'createCalendarTrack',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendartrack',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'calendarDayIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							},
							{
								name: 'committeeIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'conferenceRoleIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							},
							{
								name: 'description',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'sortOrder',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createCommittee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committee',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'abbreviation',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'numOfSeatsPerDelegation',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createConferenceSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencesupervisor',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'plansOwnAttendenceAtConference',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'schoolId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'schoolName',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createCustomRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencerole',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'description',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'icon',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'seatAmount',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createDelegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'experience',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'motivation',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'schoolId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'schoolName',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createDelegationMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegationmember',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'entryCode',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'schoolId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'schoolName',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createNonStateActor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencerole',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'abbreviation',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'description',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'icon',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'seatAmount',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createPaper',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paper',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'agendaItemId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'content',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'JSON',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'delegationId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'status',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'PaperstatusEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'type',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'PapertypeEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createPaperReview',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'CreatePaperReviewResult',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'comments',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'JSON',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'newStatus',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'PaperstatusEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'paperId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createPaymentTransaction',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paymenttransaction',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'paymentFor',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'ID',
												kind: 'SCALAR',
												ofType: null
											}
										}
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createPlace',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Place',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'address',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'directions',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'info',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'latitude',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							},
							{
								name: 'longitude',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'sitePlanFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'websiteUrl',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createResolution',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Resolution',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'committeeId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'fileId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'title',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createReviewerSnippet',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Reviewersnippet',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'content',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'JSON',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createRoleApplication',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Roleapplication',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'delegationId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'roleId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createSingleParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Singleparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'experience',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'motivation',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'roleId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'schoolId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'schoolName',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createSurveyOption',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyoption',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'description',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'questionId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'title',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'upperLimit',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createSurveyQuestion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyquestion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'deadline',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'DateTime',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'description',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'draft',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'hidden',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'showSelectionOnDashboard',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'title',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createTableView',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Tableview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'global',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'isDefault',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'name',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'shared',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'state',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'JSON',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'tableKey',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'createTeamMemberInvitations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'CreateInvitationsResult',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'invitations',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'CreateInvitationInput',
												kind: 'INPUT_OBJECT',
												ofType: null
											}
										}
									}
								}
							}
						]
					},
					{
						name: 'createWaitingListEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Waitinglistentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'experience',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'motivation',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'requests',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'schoolId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'schoolName',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'decidePossibleDuplicate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Possibleduplicate',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'status',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'PossibleduplicatestatusEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteAgendaItem',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteAttendanceEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteCalendarDay',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteCalendarEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteCalendarTrack',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteCommittee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteCustomRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteDelegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteDelegationMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteNonStateActor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deletePaper',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deletePlace',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteResolution',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteReviewerSnippet',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteRoleApplication',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteSchool',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteSingleParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteSurveyAnswer',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'questionId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					},
					{
						name: 'deleteSurveyOption',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteSurveyQuestion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteTableView',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteTeamMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'deleteWaitingListEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'discardAssignmentDraft',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'disconnectFromConferenceSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'supervisorId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'dismissSchoolSuggestion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'distributeUnansweredSurvey',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'questionId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'endAttendanceSession',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'issueDocumentCode',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'SignedCode',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'issueNametagCode',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'SignedCode',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'issueNsaCards',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'NsaCard',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'conferenceParticipantIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						]
					},
					{
						name: 'mergeSchools',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'School',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'sourceIds',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'ID',
												kind: 'SCALAR',
												ofType: null
											}
										}
									}
								}
							},
							{
								name: 'targetId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'notifyBadgeFound',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'SendPersonEmailResult',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'recordSearch',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'label',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'originId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'resultId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'regenerateTeamMemberInvitation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'RegeneratedInvitation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'invitationId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'sendEmail',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							}
						]
					},
					{
						name: 'renameAttendanceSession',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'occasion',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'reopenAttendanceSession',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'reprintNsaCard',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'NsaCard',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceParticipantId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'requestFileUpload',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Storedfile',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'field',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'fileName',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'kind',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'mimeType',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'size',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'requestLinkSync',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'requestRemoteLinkSync',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'resetAssignmentSize',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'seats',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'revertSingleParticipantConversion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'singleParticipantId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'revokeTeamMemberInvitation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'invitationId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'rotateSupervisorConnectionCode',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencesupervisor',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'scanPossibleDuplicates',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'seedNewConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'data',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'JSON',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'sendOpenEmails',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'kinds',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'EmailkindEnum',
												kind: 'ENUM',
												ofType: null
											}
										}
									}
								}
							}
						]
					},
					{
						name: 'sendPersonEmail',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'SendPersonEmailResult',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'kind',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'EmailkindEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'subjectKey',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'setAgendaItemReviewHelpStatus',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committeeagendaitem',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'agendaItemId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'status',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ReviewhelpstatusEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'setAssignmentReleased',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'released',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'setAttendanceSessionOnCertificate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'show',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'setCalendarTrackOnDay',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'calendarDayId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'runs',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'setCommitteeNationSeat',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committee',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'committeeId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'enabled',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'nationAlpha3Code',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'setCommitteeRegionalBaseline',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committee',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'baseline',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'RegionalbaselineEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'committeeId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'targets',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'Int',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						]
					},
					{
						name: 'setConferenceEmailEnabled',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'enabled',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'kind',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'EmailkindEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'notifyExisting',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							}
						]
					},
					{
						name: 'setConferenceEmailFooter',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'locale',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'text',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'setConferenceEmailsPerSecond',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'emailsPerSecond',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							}
						]
					},
					{
						name: 'setConferenceMcpEnabled',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'enabled',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'setDocumentLayout',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'document',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'LayoutDocument',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'layout',
								type: {
									kind: 'SCALAR',
									name: 'JSON',
									ofType: null
								}
							}
						]
					},
					{
						name: 'setMyTableViewDefault',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'tableKey',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'viewId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					},
					{
						name: 'setParticipantSchool',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'id',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'schoolId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'schoolName',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'setTableViewDefault',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Tableview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'isDefault',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'skipOpenEmails',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'kinds',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'EmailkindEnum',
												kind: 'ENUM',
												ofType: null
											}
										}
									}
								}
							}
						]
					},
					{
						name: 'splitDelegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'delegationId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'parts',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'AssignmentSplitPartInput',
												kind: 'INPUT_OBJECT',
												ofType: null
											}
										}
									}
								}
							}
						]
					},
					{
						name: 'startAttendanceSession',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Attendancesession',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'mode',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'AttendancesessionmodeEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'occasion',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'surveyOptionIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						]
					},
					{
						name: 'startImpersonation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'targetUserId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'stopImpersonation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'swapRoleApplicationRanks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Roleapplication',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'firstRoleApplicationId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'secondRoleApplicationId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'switchDelegationMemberSeats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegationmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'headDelegateMemberIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							},
							{
								name: 'memberId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'otherMemberId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'targetCommitteeId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'targetRoleId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					},
					{
						name: 'undoDelegationSplit',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'delegationId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'unregisterParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'updateAgendaItem',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committeeagendaitem',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'teaserText',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'title',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateAllConferenceParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'UpdateAllConferenceParticipantsResponse',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'didAttend',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateCalendarDay',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendarday',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'date',
								type: {
									kind: 'SCALAR',
									name: 'Date',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateCalendarEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendarentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'calendarDayId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'calendarTrackIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							},
							{
								name: 'color',
								type: {
									kind: 'ENUM',
									name: 'CalendarentrycolorEnum',
									ofType: null
								}
							},
							{
								name: 'description',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'endTime',
								type: {
									kind: 'SCALAR',
									name: 'DateTime',
									ofType: null
								}
							},
							{
								name: 'icon',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'placeId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'room',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'startTime',
								type: {
									kind: 'SCALAR',
									name: 'DateTime',
									ofType: null
								}
							},
							{
								name: 'surveyOptionIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						]
					},
					{
						name: 'updateCalendarTrack',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendartrack',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'committeeIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							},
							{
								name: 'conferenceRoleIds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							},
							{
								name: 'description',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'sortOrder',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateCommittee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committee',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'abbreviation',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'numOfSeatsPerDelegation',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'resolutionHeadline',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'applicationDeadline',
								type: {
									kind: 'SCALAR',
									name: 'DateTime',
									ofType: null
								}
							},
							{
								name: 'bankAccountHolder',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'bankName',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'bic',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'certificateFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'contractFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'currency',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'emblemFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'endConference',
								type: {
									kind: 'SCALAR',
									name: 'DateTime',
									ofType: null
								}
							},
							{
								name: 'feeAmount',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							},
							{
								name: 'guardianConsentFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'iban',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'imageFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'info',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'isOpenPaperSubmission',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'language',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'linkToPaperInbox',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'linkToPreparationGuide',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'linkToServicesPage',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'linkToTeamWiki',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'location',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'logoFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'longTitle',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'maxCollectiveGroupSize',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'maxGuaranteedSeatsPerForeignSchool',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'mediaConsentFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'nametagBinCount',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'participantMaxAge',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'participantMinAge',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'postalApartment',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'postalCity',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'postalCountry',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'postalName',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'postalStreet',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'postalZip',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'registrationDeadlineGracePeriodMinutes',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'showCalendar',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'showInfoExpanded',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'startConference',
								type: {
									kind: 'SCALAR',
									name: 'DateTime',
									ofType: null
								}
							},
							{
								name: 'state',
								type: {
									kind: 'ENUM',
									name: 'ConferencestateEnum',
									ofType: null
								}
							},
							{
								name: 'supervisorMinAge',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'termsAndConditionsFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'timezone',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'title',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'unlockPayments',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'unlockPostals',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'website',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateConferenceSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencesupervisor',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'plansOwnAttendenceAtConference',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Boolean',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'updateCustomRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencerole',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'description',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'icon',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'seatAmount',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateDelegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'applied',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'experience',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'motivation',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'newHeadDelegateUserId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'resetEntryCode',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateDelegationMemberCommittee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegationmember',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'assignedCommitteeId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'updateNonStateActor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencerole',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'abbreviation',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'description',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'icon',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'seatAmount',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatePaper',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paper',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'content',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'JSON',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'paperId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'status',
								type: {
									kind: 'ENUM',
									name: 'PaperstatusEnum',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatePaymentTransaction',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paymenttransaction',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'assignedStatus',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'AdministrativestatusEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'recievedAt',
								type: {
									kind: 'SCALAR',
									name: 'DateTime',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatePlace',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Place',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'address',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'directions',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'info',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'latitude',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							},
							{
								name: 'longitude',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'sitePlanFileId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'websiteUrl',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateResolution',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Resolution',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'committeeId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'title',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateReviewerSnippet',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Reviewersnippet',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'content',
								type: {
									kind: 'SCALAR',
									name: 'JSON',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateSchool',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'School',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'apartment',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'city',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'contactEmail',
								type: {
									kind: 'SCALAR',
									name: 'EmailAddress',
									ofType: null
								}
							},
							{
								name: 'contactName',
								type: {
									kind: 'SCALAR',
									name: 'PersonName',
									ofType: null
								}
							},
							{
								name: 'contactPhone',
								type: {
									kind: 'SCALAR',
									name: 'PhoneNumber',
									ofType: null
								}
							},
							{
								name: 'country',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'isForeignSchool',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'notes',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'region',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'street',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'website',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'zip',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateSingleParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Singleparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'applied',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'applyForRolesIdList',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							},
							{
								name: 'experience',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'motivation',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'unApplyForRolesIdList',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'ID',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						]
					},
					{
						name: 'updateSurveyOption',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyoption',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'description',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'title',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'upperLimit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateSurveyQuestion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyquestion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'deadline',
								type: {
									kind: 'SCALAR',
									name: 'DateTime',
									ofType: null
								}
							},
							{
								name: 'description',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'draft',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'hidden',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'showSelectionOnDashboard',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'title',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateTableView',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Tableview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'name',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'state',
								type: {
									kind: 'SCALAR',
									name: 'JSON',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateTeamMemberRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Teammember',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'role',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'TeamroleEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'updateUser',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'address',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AddressInput',
									ofType: null
								}
							},
							{
								name: 'apartment',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'birthday',
								type: {
									kind: 'SCALAR',
									name: 'Date',
									ofType: null
								}
							},
							{
								name: 'emergencyContacts',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'familyName',
								type: {
									kind: 'SCALAR',
									name: 'PersonName',
									ofType: null
								}
							},
							{
								name: 'foodPreference',
								type: {
									kind: 'ENUM',
									name: 'FoodpreferenceEnum',
									ofType: null
								}
							},
							{
								name: 'gender',
								type: {
									kind: 'ENUM',
									name: 'GenderEnum',
									ofType: null
								}
							},
							{
								name: 'givenName',
								type: {
									kind: 'SCALAR',
									name: 'PersonName',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'phone',
								type: {
									kind: 'SCALAR',
									name: 'PhoneNumber',
									ofType: null
								}
							},
							{
								name: 'pronouns',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'wantsJoinTeamInformation',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'wantsToReceiveGeneralInformation',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateUsersGlobalNotes',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'globalNotes',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'updateUsersIdentityInfo',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'birthday',
								type: {
									kind: 'SCALAR',
									name: 'Date',
									ofType: null
								}
							},
							{
								name: 'familyName',
								type: {
									kind: 'SCALAR',
									name: 'PersonName',
									ofType: null
								}
							},
							{
								name: 'givenName',
								type: {
									kind: 'SCALAR',
									name: 'PersonName',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'updateUsersNewsletterPreferences',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'email',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'EmailAddress',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'wantsJoinTeamInformation',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'wantsToReceiveGeneralInformation',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updateWaitingListEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Waitinglistentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'experience',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'hidden',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'motivation',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'requests',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'schoolId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'schoolName',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'upsertAssignmentReview',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentreview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'delegationId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'disqualified',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'evaluation',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							},
							{
								name: 'flagged',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'note',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'prioritizedRoleId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'required',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'singleParticipantId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					},
					{
						name: 'upsertAssignmentWeights',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentweights',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'experienceEffect',
								type: {
									kind: 'ENUM',
									name: 'AssignmentexperienceeffectEnum',
									ofType: null
								}
							},
							{
								name: 'experienceModifier',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							},
							{
								name: 'markBonus',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							},
							{
								name: 'markEffect',
								type: {
									kind: 'ENUM',
									name: 'AssignmentmarkeffectEnum',
									ofType: null
								}
							},
							{
								name: 'nullRating',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							},
							{
								name: 'ratingFactor',
								type: {
									kind: 'SCALAR',
									name: 'Float',
									ofType: null
								}
							}
						]
					},
					{
						name: 'upsertConferenceEmailText',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'body',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'heading',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'kind',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'EmailkindEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'locale',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'subject',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'upsertConferenceParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'accessCardId',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'assignNextDocumentNumber',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'assignedDocumentNumber',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'didAttend',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'guardianConsent',
								type: {
									kind: 'ENUM',
									name: 'AdministrativestatusEnum',
									ofType: null
								}
							},
							{
								name: 'id',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'mediaConsent',
								type: {
									kind: 'ENUM',
									name: 'AdministrativestatusEnum',
									ofType: null
								}
							},
							{
								name: 'mediaConsentStatus',
								type: {
									kind: 'ENUM',
									name: 'MediaconsentstatusEnum',
									ofType: null
								}
							},
							{
								name: 'paymentStatus',
								type: {
									kind: 'ENUM',
									name: 'AdministrativestatusEnum',
									ofType: null
								}
							},
							{
								name: 'termsAndConditions',
								type: {
									kind: 'ENUM',
									name: 'AdministrativestatusEnum',
									ofType: null
								}
							},
							{
								name: 'userEmail',
								type: {
									kind: 'SCALAR',
									name: 'EmailAddress',
									ofType: null
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					},
					{
						name: 'upsertSurveyAnswer',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyanswer',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'optionId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'MyReviewStats',
				fields: [
					{
						name: 'firstReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'followUpReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'totalReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'NametagBin',
				fields: [
					{
						name: 'fromLetter',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'index',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'letters',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'nationParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'otherParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'participants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'toLetter',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'NametagBinGroup',
				fields: [
					{
						name: 'icon',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'nationAlpha2Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'nationAlpha3Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'participants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'roleName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'sortName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'Nation',
				fields: [
					{
						name: 'alpha2Code',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'alpha3Code',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conferenceRoles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencerole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'NationOrderInputArgument',
				inputFields: [
					{
						name: 'alpha2Code',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'alpha3Code',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'NationWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'NationWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'NationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'NationWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'alpha2Code',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'alpha3Code',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceRoles',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'NsaCard',
				fields: [
					{
						name: 'cardNumber',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'code',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'familyName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'givenName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'nsaIcon',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'nsaName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'ENUM',
				name: 'OIDCRolesEnum',
				enumValues: [
					{
						name: 'admin'
					},
					{
						name: 'chase'
					},
					{
						name: 'member'
					},
					{
						name: 'service_user'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'OfflineUser',
				fields: [
					{
						name: 'email',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'family_name',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'given_name',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'hasPassword',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						},
						args: []
					},
					{
						name: 'locale',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'mfaVerificationFactors',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						},
						args: []
					},
					{
						name: 'phone',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'preferred_username',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'socialIdentities',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						},
						args: []
					},
					{
						name: 'ssoIdentities',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'OfflineUserSsoIdentity',
									kind: 'OBJECT',
									ofType: null
								}
							}
						},
						args: []
					},
					{
						name: 'sub',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'OfflineUserRefresh',
				fields: [
					{
						name: 'user',
						type: {
							kind: 'OBJECT',
							name: 'OfflineUser',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'OfflineUserSsoIdentity',
				fields: [
					{
						name: 'identityId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'issuer',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'OpenEmailCount',
				fields: [
					{
						name: 'kind',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'EmailkindEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'open',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'OwnNametagTable',
				fields: [
					{
						name: 'fromLetter',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'index',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'others',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'toLetter',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'Paper',
				fields: [
					{
						name: 'agendaItem',
						type: {
							kind: 'OBJECT',
							name: 'Committeeagendaitem',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeagendaitemOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeagendaitemWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'agendaItemId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'author',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'authorParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'authorParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegationId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'firstSubmittedAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'status',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'PaperstatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'type',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'PapertypeEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'versions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paperversion',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperversionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperversionWhereInputArgument',
									ofType: null
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PaperOrderInputArgument',
				inputFields: [
					{
						name: 'agendaItemId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'authorParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'delegationId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'firstSubmittedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'status',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'type',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PaperWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PaperWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PaperWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'agendaItem',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeagendaitemWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'agendaItemId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'author',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'authorParticipant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'authorParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'firstSubmittedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'status',
						type: {
							kind: 'ENUM',
							name: 'PaperstatusEnum',
							ofType: null
						}
					},
					{
						name: 'type',
						type: {
							kind: 'ENUM',
							name: 'PapertypeEnum',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'versions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperversionWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Paperreview',
				fields: [
					{
						name: 'comments',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'JSON',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'paperVersion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paperversion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperversionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperversionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'paperVersionId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'reviewer',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'reviewerId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'statusAfter',
						type: {
							kind: 'ENUM',
							name: 'PaperstatusEnum',
							ofType: null
						},
						args: []
					},
					{
						name: 'statusBefore',
						type: {
							kind: 'ENUM',
							name: 'PaperstatusEnum',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PaperreviewOrderInputArgument',
				inputFields: [
					{
						name: 'comments',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'paperVersionId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'reviewerId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'statusAfter',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'statusBefore',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PaperreviewWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PaperreviewWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperreviewWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PaperreviewWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'comments',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'JSONWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paperVersion',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperversionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paperVersionId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'reviewer',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'reviewerId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'statusAfter',
						type: {
							kind: 'ENUM',
							name: 'PaperstatusEnum',
							ofType: null
						}
					},
					{
						name: 'statusBefore',
						type: {
							kind: 'ENUM',
							name: 'PaperstatusEnum',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'PaperstatusEnum',
				enumValues: [
					{
						name: 'ACCEPTED'
					},
					{
						name: 'CHANGES_REQUESTED'
					},
					{
						name: 'DRAFT'
					},
					{
						name: 'REVISED'
					},
					{
						name: 'SUBMITTED'
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'PapertypeEnum',
				enumValues: [
					{
						name: 'INTRODUCTION_PAPER'
					},
					{
						name: 'POSITION_PAPER'
					},
					{
						name: 'WORKING_PAPER'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Paperversion',
				fields: [
					{
						name: 'content',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'JSON',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'contentHash',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'paper',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paper',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'paperId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'reviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paperreview',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperreviewOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperreviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'status',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'PaperstatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'version',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PaperversionOrderInputArgument',
				inputFields: [
					{
						name: 'content',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'paperId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'status',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'version',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PaperversionWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PaperversionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperversionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PaperversionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'content',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'JSONWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paper',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paperId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'reviews',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperreviewWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'status',
						type: {
							kind: 'ENUM',
							name: 'PaperstatusEnum',
							ofType: null
						}
					},
					{
						name: 'version',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Paymenttransaction',
				fields: [
					{
						name: 'amount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Float',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'payer',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'payerParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'paymentFor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Userreferenceinpaymenttransaction',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserreferenceinpaymenttransactionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserreferenceinpaymenttransactionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'recievedAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PaymenttransactionOrderInputArgument',
				inputFields: [
					{
						name: 'amount',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'payerParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'recievedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PaymenttransactionWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PaymenttransactionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaymenttransactionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PaymenttransactionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'amount',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'payer',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'payerParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paymentFor',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserreferenceinpaymenttransactionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'recievedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'PersonEmail',
				fields: [
					{
						name: 'automatic',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'detail',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'kind',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'EmailkindEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'lastAt',
						type: {
							kind: 'SCALAR',
							name: 'Date',
							ofType: null
						},
						args: []
					},
					{
						name: 'lastStatus',
						type: {
							kind: 'ENUM',
							name: 'EmailstatusEnum',
							ofType: null
						},
						args: []
					},
					{
						name: 'subjectKey',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'SCALAR',
				name: 'PersonName'
			},
			{
				kind: 'SCALAR',
				name: 'PhoneNumber'
			},
			{
				kind: 'OBJECT',
				name: 'Place',
				fields: [
					{
						name: 'address',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'calendarEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'directions',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'info',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'latitude',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'longitude',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'sitePlanFile',
						type: {
							kind: 'OBJECT',
							name: 'Storedfile',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'sitePlanFileId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'websiteUrl',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PlaceOrderInputArgument',
				inputFields: [
					{
						name: 'address',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'directions',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'info',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'latitude',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'longitude',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'sitePlanFileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'websiteUrl',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PlaceWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PlaceWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PlaceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PlaceWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'address',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'calendarEntries',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendarentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'directions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'info',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'latitude',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'longitude',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sitePlanFile',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sitePlanFileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'websiteUrl',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'PlausibilityResult',
				fields: [
					{
						name: 'dataMissing',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'User',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'shouldBeSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'User',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'shouldNotBeSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'User',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'tooOldUsers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'User',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'tooYoungUsers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'User',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'PossibleDuplicateAttendance',
				fields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'role',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'startConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'title',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'Possibleduplicate',
				fields: [
					{
						name: 'candidate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'candidateAttendances',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'PossibleDuplicateAttendance',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'candidateId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'decidedAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'decidedBy',
						type: {
							kind: 'OBJECT',
							name: 'User',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'decidedById',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'inferred',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'reasons',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'score',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Float',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'status',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'PossibleduplicatestatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'userAttendances',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'PossibleDuplicateAttendance',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'userId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PossibleduplicateOrderInputArgument',
				inputFields: [
					{
						name: 'candidateId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'decidedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'decidedById',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'inferred',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'reasons',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'score',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'status',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'PossibleduplicateWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PossibleduplicateWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PossibleduplicateWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'PossibleduplicateWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'candidate',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'candidateId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'decidedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'decidedBy',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'decidedById',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'inferred',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'reasons',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringArrayWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'score',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'status',
						type: {
							kind: 'ENUM',
							name: 'PossibleduplicatestatusEnum',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'PossibleduplicatestatusEnum',
				enumValues: [
					{
						name: 'CONFIRMED'
					},
					{
						name: 'DISMISSED'
					},
					{
						name: 'OPEN'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'PreviewConferenceSupervisor',
				fields: [
					{
						name: 'different_school',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'family_name',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'given_name',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'school_city',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'school_name',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'ENUM',
				name: 'ProfileField',
				enumValues: [
					{
						name: 'apartment'
					},
					{
						name: 'birthday'
					},
					{
						name: 'city'
					},
					{
						name: 'country'
					},
					{
						name: 'emergencyContacts'
					},
					{
						name: 'family_name'
					},
					{
						name: 'foodPreference'
					},
					{
						name: 'gender'
					},
					{
						name: 'given_name'
					},
					{
						name: 'phone'
					},
					{
						name: 'pronouns'
					},
					{
						name: 'region'
					},
					{
						name: 'street'
					},
					{
						name: 'wantsJoinTeamInformation'
					},
					{
						name: 'wantsToReceiveGeneralInformation'
					},
					{
						name: 'zip'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Query',
				fields: [
					{
						name: 'assignmentReview',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentreview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignmentReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Assignmentreview',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignmentReviewsCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignmentSingleRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentsinglerole',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignmentSingleRoles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Assignmentsinglerole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentsingleroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentsingleroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignmentUnit',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentunit',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignmentUnits',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Assignmentunit',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentunitOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentunitWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignmentWeight',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentweights',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignmentWeights',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Assignmentweights',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentweightsOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentweightsWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'attendanceEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Attendanceentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'attendanceEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Attendanceentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'attendanceSession',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Attendancesession',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'attendanceSessions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Attendancesession',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendancesessionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendancesessionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarDay',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendarday',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'calendarDays',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarday',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendarentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'calendarTrack',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendartrack',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'calendarTracks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendartrack',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'canImpersonateUser',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'targetUserId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'chasePresence',
						type: {
							kind: 'OBJECT',
							name: 'ChasePresence',
							ofType: null
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'checkTeamInvitationEmails',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'EmailStatusResult',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'emails',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'String',
												kind: 'SCALAR',
												ofType: null
											}
										}
									}
								}
							}
						]
					},
					{
						name: 'collectiveGroups',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'CollectiveGroup',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'committee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committee',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'committeeAgendaItem',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committeeagendaitem',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'committeeAgendaItems',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Committeeagendaitem',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeagendaitemOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeagendaitemWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'committees',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Committee',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceEmailFooter',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceemailfooter',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceEmailFooters',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceemailfooter',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailfooterOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailfooterWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceEmailSetting',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceemailsetting',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceEmailSettings',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceemailsetting',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailsettingOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailsettingWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceEmailText',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceemailtext',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceEmailTexts',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceemailtext',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailtextOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailtextWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferencePlausibility',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'PlausibilityResult',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencerole',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceRoles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencerole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencesupervisor',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceSupervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencesupervisor',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferences',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'dataTableGroups',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'DataTableGroup',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'query',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'JSON',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'revision',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'table',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'dataTablePage',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DataTablePage',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'limit',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'query',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'JSON',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'revision',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'table',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'delegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'delegationMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegationmember',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'delegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegationmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegationsCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'emailLog',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Emaillog',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'emailLogs',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Emaillog',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'EmaillogOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'EmaillogWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'emailPreview',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'EmailPreview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'body',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'draft',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'footer',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'heading',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'kind',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'EmailkindEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							},
							{
								name: 'locale',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'subject',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'emailStats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'EmailKindStats',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'revision',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							}
						]
					},
					{
						name: 'findIntroductionPapers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paper',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'findNextPaperToReview',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paper',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'agendaItemId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'findPapersGroupedByCommittee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'CommitteePaperGroup',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'findSupervisedPapers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paper',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'flagCollection',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'FlagCollectionData',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'getAllConferenceNations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Nation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'getCertificate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Certificate',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'getCertificateJWTPublicKeyObject',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'JWK',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'getConferenceStatistics',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResult',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'filter',
								type: {
									kind: 'ENUM',
									name: 'StatsFilter',
									ofType: null
								}
							}
						]
					},
					{
						name: 'impersonationStatus',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ImpersonationStatus',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'instanceLink',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Instancelink',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'instanceLinks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Instancelink',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'InstancelinkOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'InstancelinkWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'logoutUrl',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'mcpAuditEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Mcpauditentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'McpauditentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'McpauditentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'mcpAuditEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Mcpauditentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'mcpServerUrl',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'myAgeNotice',
						type: {
							kind: 'OBJECT',
							name: 'AgeNotice',
							ofType: null
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'role',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'AgeRole',
										kind: 'ENUM',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'myOIDCRoles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'OIDCRolesEnum',
										kind: 'ENUM',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'myReviewStats',
						type: {
							kind: 'OBJECT',
							name: 'MyReviewStats',
							ofType: null
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'myReviewerSnippets',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Reviewersnippet',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'mySupervisorSignupBlockers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ApplicationBlocker',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'nametagBinGroups',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'NametagBinGroup',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'binCount',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'index',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Int',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'nametagBins',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'NametagBin',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'binCount',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'nation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Nation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'nations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Nation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'NationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'NationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'offlineUserRefresh',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'OfflineUserRefresh',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'openEmailCounts',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'OpenEmailCount',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'kinds',
								type: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'EmailkindEnum',
											kind: 'ENUM',
											ofType: null
										}
									}
								}
							},
							{
								name: 'revision',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'ownNametagTable',
						type: {
							kind: 'OBJECT',
							name: 'OwnNametagTable',
							ofType: null
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'paper',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paper',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'papers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paper',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'papersCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'paymentTransaction',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paymenttransaction',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'paymentTransactions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paymenttransaction',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'personEmails',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'PersonEmail',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'revision',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'userId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'place',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Place',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'places',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Place',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'possibleDuplicate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Possibleduplicate',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'possibleDuplicates',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Possibleduplicate',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'previewConferenceSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'PreviewConferenceSupervisor',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'connectionCode',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'previewDelegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DelegationPreview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'entryCode',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'resolution',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Resolution',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'resolutions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Resolution',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'reviewerLeaderboard',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ReviewerStat',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'reviewerSnippet',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Reviewersnippet',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'reviewerSnippets',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Reviewersnippet',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ReviewersnippetOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ReviewersnippetWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'roleApplication',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Roleapplication',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'roleApplications',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Roleapplication',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'RoleapplicationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'RoleapplicationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'scanLookup',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ScanLookupResult',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'asScan',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							},
							{
								name: 'code',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'sessionId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							}
						]
					},
					{
						name: 'school',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'School',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'schoolMetrics',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'SchoolConferenceMetrics',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'schoolId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'schoolSuggestion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Schoolsuggestion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'schoolSuggestions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Schoolsuggestion',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolsuggestionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolsuggestionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'schools',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'School',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'searchHistories',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Searchhistory',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SearchhistoryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SearchhistoryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'searchHistory',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Searchhistory',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'searchSchools',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'School',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'seatPlanningAssignments',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'SeatPlanningAssignments',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'sightingDeck',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'SightingDeck',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'currentId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'index',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'schoolId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'size',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'status',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'withoutSchool',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							}
						]
					},
					{
						name: 'sightingEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'SightingDeckEntry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'ids',
								type: {
									kind: 'NON_NULL',
									ofType: {
										kind: 'LIST',
										ofType: {
											kind: 'NON_NULL',
											ofType: {
												name: 'ID',
												kind: 'SCALAR',
												ofType: null
											}
										}
									}
								}
							},
							{
								name: 'schoolId',
								type: {
									kind: 'SCALAR',
									name: 'ID',
									ofType: null
								}
							},
							{
								name: 'status',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'withoutSchool',
								type: {
									kind: 'SCALAR',
									name: 'Boolean',
									ofType: null
								}
							}
						]
					},
					{
						name: 'sightingNameMatches',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'SightingNameMatch',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'search',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'sightingSchools',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'SightingSchool',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							},
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							}
						]
					},
					{
						name: 'signedCodeKeys',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'SignedCodeKey',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Singleparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'singleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Singleparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'supervisorSignupOpen',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'conferenceId',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'surveyAnswer',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyanswer',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'surveyAnswers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyanswer',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'surveyOption',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyoption',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'surveyOptions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyoption',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'surveyQuestion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyquestion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'surveyQuestions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyquestion',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'tableView',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Tableview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'tableViewDefault',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Tableviewdefault',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'tableViewDefaults',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Tableviewdefault',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewdefaultOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewdefaultWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'tableViews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Tableview',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'teamMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Teammember',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'teamMemberInvitation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Teammemberinvitation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'teamMemberInvitations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Teammemberinvitation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'teamMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Teammember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'teamMembersCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'users',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'User',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'waitingListEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Waitinglistentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'waitingListEntriesCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'waitingListEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Waitinglistentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'RegeneratedInvitation',
				fields: [
					{
						name: 'expiresAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'token',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'ENUM',
				name: 'RegionalbaselineEnum',
				enumValues: [
					{
						name: 'ECOSOC'
					},
					{
						name: 'HUMAN_RIGHTS_COUNCIL'
					},
					{
						name: 'MANUAL'
					},
					{
						name: 'SECURITY_COUNCIL'
					},
					{
						name: 'UN_MEMBERS'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Resolution',
				fields: [
					{
						name: 'chasePaperId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'chaseSnapshotId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'committee',
						type: {
							kind: 'OBJECT',
							name: 'Committee',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'committeeId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'file',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Storedfile',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'StoredfileWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'fileId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'title',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ResolutionOrderInputArgument',
				inputFields: [
					{
						name: 'chasePaperId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'chaseSnapshotId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'committeeId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'fileId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ResolutionWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ResolutionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ResolutionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ResolutionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'chasePaperId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'chaseSnapshotId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'committee',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CommitteeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'committeeId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'file',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'fileId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'ReviewerStat',
				fields: [
					{
						name: 'anonymizedName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'firstReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isCurrentUser',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'totalReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'Reviewersnippet',
				fields: [
					{
						name: 'content',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'JSON',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'userId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ReviewersnippetOrderInputArgument',
				inputFields: [
					{
						name: 'content',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'ReviewersnippetWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ReviewersnippetWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ReviewersnippetWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'ReviewersnippetWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'content',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'JSONWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'ReviewhelpstatusEnum',
				enumValues: [
					{
						name: 'HELP_NEEDED'
					},
					{
						name: 'NO_HELP_WANTED'
					},
					{
						name: 'UNSPECIFIED'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Roleapplication',
				fields: [
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegationId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'rank',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'role',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencerole',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'roleId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'RoleapplicationOrderInputArgument',
				inputFields: [
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'delegationId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'rank',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'roleId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'RoleapplicationWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'RoleapplicationWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'RoleapplicationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'RoleapplicationWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'rank',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'role',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'roleId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'ScanIssue',
				enumValues: [
					{
						name: 'alreadyScanned'
					},
					{
						name: 'guardianConsentOpen'
					},
					{
						name: 'notInConference'
					},
					{
						name: 'paymentOpen'
					},
					{
						name: 'surveyOptionMissing'
					},
					{
						name: 'teamMember'
					},
					{
						name: 'termsOpen'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'ScanLookupResult',
				fields: [
					{
						name: 'birthday',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'checkPassed',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'committeeAbbreviation',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'didAttend',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'familyName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'found',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'givenName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'guardianConsent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AdministrativestatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'inConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isHeadDelegate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isTeamMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isWaitingList',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'issues',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ScanIssue',
										kind: 'ENUM',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'mayRecordAnyway',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'missingSurveyOptions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'nationAlpha2Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'nationAlpha3Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'nonStateActorIcon',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'nonStateActorName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'paymentStatus',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AdministrativestatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'singleRoleName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'termsAndConditions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'AdministrativestatusEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'userId',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'School',
				fields: [
					{
						name: 'apartment',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'city',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'contactEmail',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'contactName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'contactPhone',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'country',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isForeignSchool',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'notes',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'participants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'region',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'street',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'waitingListEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Waitinglistentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'website',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'zip',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SchoolConferenceMetrics',
				fields: [
					{
						name: 'applied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'attended',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'conferenceTitle',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'fromWaitingList',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'participants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'seated',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'startConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'supervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'waitingList',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SchoolOrderInputArgument',
				inputFields: [
					{
						name: 'apartment',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'city',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'contactEmail',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'contactName',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'contactPhone',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'country',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'isForeignSchool',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'notes',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'region',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'street',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'website',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'zip',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SchoolWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SchoolWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SchoolWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'apartment',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'city',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'contactEmail',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'contactName',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'contactPhone',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'country',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'isForeignSchool',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'notes',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'participants',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'region',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'street',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'waitingListEntries',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'WaitinglistentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'website',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'zip',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Schoolsuggestion',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'dismissed',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'key',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'similarity',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Float',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'variants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Schoolsuggestionvariant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolsuggestionvariantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolsuggestionvariantWhereInputArgument',
									ofType: null
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SchoolsuggestionOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'dismissed',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'key',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'similarity',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SchoolsuggestionWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SchoolsuggestionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolsuggestionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SchoolsuggestionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'dismissed',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'key',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'similarity',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'FloatWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'variants',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolsuggestionvariantWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Schoolsuggestionvariant',
				fields: [
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'school',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'School',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'schoolId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'suggestion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Schoolsuggestion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolsuggestionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolsuggestionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'suggestionId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'sumParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SchoolsuggestionvariantOrderInputArgument',
				inputFields: [
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'schoolId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'suggestionId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'sumParticipants',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SchoolsuggestionvariantWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SchoolsuggestionvariantWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolsuggestionvariantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SchoolsuggestionvariantWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'school',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'schoolId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'suggestion',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolsuggestionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'suggestionId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sumParticipants',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Searchhistory',
				fields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'label',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'originId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'resultId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'userId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SearchhistoryOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'label',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'originId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'resultId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SearchhistoryWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SearchhistoryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SearchhistoryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SearchhistoryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'label',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'originId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'resultId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'SeatPlanningAssignedRole',
				fields: [
					{
						name: 'memberCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'nationAlpha3Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'roleId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SeatPlanningAssignments',
				fields: [
					{
						name: 'committeeSeats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'SeatPlanningCommitteeSeat',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'roles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'SeatPlanningAssignedRole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SeatPlanningCommitteeSeat',
				fields: [
					{
						name: 'committeeId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'memberNames',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'String',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'nationAlpha3Code',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SendPersonEmailResult',
				fields: [
					{
						name: 'error',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'sent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SightingDeck',
				fields: [
					{
						name: 'counts',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'SightingDeckCounts',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'current',
						type: {
							kind: 'OBJECT',
							name: 'SightingDeckEntry',
							ofType: null
						},
						args: []
					},
					{
						name: 'entries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'SightingDeckEntry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'index',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'overallRated',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'overallTotal',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'start',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'unreviewedPastWindow',
						type: {
							kind: 'OBJECT',
							name: 'SightingDeckEntry',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SightingDeckCounts',
				fields: [
					{
						name: 'disqualified',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'flagged',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'rated',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'unrated',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SightingDeckEntry',
				fields: [
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'kind',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'required',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'school',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'size',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'status',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SightingNameMatch',
				fields: [
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SightingSchool',
				fields: [
					{
						name: 'applications',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'city',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'people',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'school',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'schoolId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SignedCode',
				fields: [
					{
						name: 'code',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'SignedCodeKey',
				fields: [
					{
						name: 'kid',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'publicKey',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'Singleparticipant',
				fields: [
					{
						name: 'applicationBlockers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ApplicationBlocker',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'applied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'appliedForRoles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencerole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignedRole',
						type: {
							kind: 'OBJECT',
							name: 'Conferencerole',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignedRoleId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'assignmentReview',
						type: {
							kind: 'OBJECT',
							name: 'Assignmentreview',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'experience',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'motivation',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'participant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'school',
						type: {
							kind: 'OBJECT',
							name: 'School',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'supervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencesupervisor',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SingleparticipantOrderInputArgument',
				inputFields: [
					{
						name: 'applied',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'assignedRoleId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'experience',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'motivation',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SingleparticipantWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SingleparticipantWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SingleparticipantWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'applied',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'appliedForRoles',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignedRole',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceroleWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignedRoleId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'assignmentReview',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AssignmentreviewWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'experience',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'motivation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'participant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'school',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'supervisors',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferencesupervisorWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'SortingParameter',
				enumValues: [
					{
						name: 'asc'
					},
					{
						name: 'desc'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResult',
				fields: [
					{
						name: 'addresses',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultAddresses',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'age',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultAge',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'committeeFillRates',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultCommitteeFillRate',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'countdowns',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultCountdowns',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'diet',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantDiet',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'gender',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantGender',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'nationalityDistribution',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultNationality',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'paperStats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultPaperStats',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'postalPaymentProgress',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultPostalPaymentProgress',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'refreshedAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'registered',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegistered',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'registrationTimeline',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultRegistrationTimeline',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'roleBased',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRoleBased',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'schoolStats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultSchool',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'supervisorStats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultSupervisorStats',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'waitingList',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultWaitingList',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultAddresses',
				fields: [
					{
						name: 'count',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'country',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'lat',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'lng',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'zipPrefix',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultAge',
				fields: [
					{
						name: 'byCategory',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultAgeCategoryStats',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'byCommittee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultAgeCommitteeStats',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'distribution',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultAgeDistributionEntry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'overall',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultAgeOverall',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultAgeCategoryBreakdown',
				fields: [
					{
						name: 'categoryId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'count',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultAgeCategoryStats',
				fields: [
					{
						name: 'average',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'categoryId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'categoryName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'categoryType',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultAgeCategoryType',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'count',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'ENUM',
				name: 'StatisticsResultAgeCategoryType',
				enumValues: [
					{
						name: 'delegationMember'
					},
					{
						name: 'singleParticipant'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultAgeCommitteeStats',
				fields: [
					{
						name: 'abbreviation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'average',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'committeeId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'committeeName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'count',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultAgeDistributionEntry',
				fields: [
					{
						name: 'age',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'byCategory',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultAgeCategoryBreakdown',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'count',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultAgeOverall',
				fields: [
					{
						name: 'average',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'missingBirthdays',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultCommitteeFillRate',
				fields: [
					{
						name: 'abbreviation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'assignedSeats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'committeeId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'fillPercentage',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'totalSeats',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultCountdowns',
				fields: [
					{
						name: 'daysUntilConference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'daysUntilEndRegistration',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultNationality',
				fields: [
					{
						name: 'count',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'country',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultPaperStats',
				fields: [
					{
						name: 'byCommittee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultPapersByCommittee',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'byStatus',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultPapersByStatus',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'byType',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultPapersByType',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'withReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'withoutReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultPapersByCommittee',
				fields: [
					{
						name: 'abbreviation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'committeeId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'count',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultPapersByStatus',
				fields: [
					{
						name: 'accepted',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'changesRequested',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'draft',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'submitted',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultPapersByType',
				fields: [
					{
						name: 'introductionPaper',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'positionPaper',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'workingPaper',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultPostalPaymentProgress',
				fields: [
					{
						name: 'bothComplete',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'maxParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'neitherComplete',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'paymentDone',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'paymentOnlyComplete',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'paymentPending',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'paymentPercentage',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'paymentProblem',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'postalDone',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'postalOnlyComplete',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'postalPending',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'postalPercentage',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'postalProblem',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegistered',
				fields: [
					{
						name: 'applied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredDelegationMembers',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredDelegations',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'notApplied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'singleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredSingleParticipants',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'supervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegisteredDelegationMembers',
				fields: [
					{
						name: 'applied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'notApplied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegisteredDelegations',
				fields: [
					{
						name: 'applied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'notApplied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegisteredParticipantDiet',
				fields: [
					{
						name: 'delegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantDietVariations',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'singleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantDietVariations',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'supervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantDietVariations',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'teamMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantDietVariations',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegisteredParticipantDietVariations',
				fields: [
					{
						name: 'omnivore',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'vegan',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'vegetarian',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegisteredParticipantGender',
				fields: [
					{
						name: 'delegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantGenderVariations',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'singleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantGenderVariations',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'supervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantGenderVariations',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'teamMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'StatisticsResultRegisteredParticipantGenderVariations',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegisteredParticipantGenderVariations',
				fields: [
					{
						name: 'diverse',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'female',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'male',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'noStatement',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegisteredSingleParticipants',
				fields: [
					{
						name: 'applied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'byRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'StatisticsResultRegisteredSingleParticipantsByRole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: []
					},
					{
						name: 'notApplied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegisteredSingleParticipantsByRole',
				fields: [
					{
						name: 'applied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'icon',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'notApplied',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'role',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRegistrationTimeline',
				fields: [
					{
						name: 'cumulativeDelegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'cumulativeDelegations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'cumulativeSingleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'cumulativeSupervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'date',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultRoleBased',
				fields: [
					{
						name: 'delegationMembersWithCommittee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMembersWithRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMembersWithoutCommittee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMembersWithoutRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationsWithAssignment',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationsWithoutAssignment',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'singleParticipantsWithRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'singleParticipantsWithoutRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultSchool',
				fields: [
					{
						name: 'people',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'school',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultSupervisorStats',
				fields: [
					{
						name: 'accepted',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'acceptedAndNotPresent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'acceptedAndPresent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'doesNotPlanAttendance',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'plansAttendance',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'rejected',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'rejectedAndNotPresent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'rejectedAndPresent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'StatisticsResultWaitingList',
				fields: [
					{
						name: 'assigned',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'hidden',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'total',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'unassigned',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'visible',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'ENUM',
				name: 'StatsFilter',
				enumValues: [
					{
						name: 'ALL'
					},
					{
						name: 'APPLIED'
					},
					{
						name: 'APPLIED_WITHOUT_ROLE'
					},
					{
						name: 'APPLIED_WITH_ROLE'
					},
					{
						name: 'NOT_APPLIED'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Storedfile',
				fields: [
					{
						name: 'certificateOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'contractOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'emblemOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'fileName',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'guardianConsentOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'imageOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'key',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'logoOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'mediaConsentOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'mimeType',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'purpose',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'resolutionOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Resolution',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'sitePlanOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Place',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'size',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'termsAndConditionsOf',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'uploadUrl',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'uploadedById',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'url',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'StoredfileOrderInputArgument',
				inputFields: [
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'fileName',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'key',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'mimeType',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'purpose',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'size',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'uploadedById',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'StoredfileWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'StoredfileWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StoredfileWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'StoredfileWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'certificateOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'contractOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'emblemOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'fileName',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'guardianConsentOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'imageOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'key',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'logoOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'mediaConsentOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'mimeType',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'purpose',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'resolutionOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ResolutionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'sitePlanOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PlaceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'size',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'termsAndConditionsOf',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'uploadedById',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'StringArrayWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'StringArrayWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringArrayWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'StringArrayWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'String',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									kind: 'LIST',
									ofType: {
										kind: 'NON_NULL',
										ofType: {
											name: 'String',
											kind: 'SCALAR',
											ofType: null
										}
									}
								}
							}
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'StringWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'StringWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'StringWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContained',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayContains',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'arrayOverlaps',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'eq',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'gt',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'gte',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'ilike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'in',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'isNotNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'isNull',
						type: {
							kind: 'SCALAR',
							name: 'Boolean',
							ofType: null
						}
					},
					{
						name: 'like',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'lt',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'lte',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'ne',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'notIlike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					},
					{
						name: 'notIn',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'String',
									kind: 'SCALAR',
									ofType: null
								}
							}
						}
					},
					{
						name: 'notLike',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Subscription',
				fields: [
					{
						name: 'assignmentReview',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentreview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignmentReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Assignmentreview',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignmentReviewsCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentreviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignmentSingleRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentsinglerole',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignmentSingleRoles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Assignmentsinglerole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentsingleroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentsingleroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignmentUnit',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentunit',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignmentUnits',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Assignmentunit',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentunitOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentunitWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'assignmentWeight',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Assignmentweights',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'assignmentWeights',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Assignmentweights',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentweightsOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AssignmentweightsWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'attendanceEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Attendanceentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'attendanceEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Attendanceentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'attendanceSession',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Attendancesession',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'attendanceSessions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Attendancesession',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendancesessionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendancesessionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarDay',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendarday',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'calendarDays',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarday',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendardayWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendarentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'calendarTrack',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Calendartrack',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'calendarTracks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendartrack',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendartrackWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'committee',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committee',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'committeeAgendaItem',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Committeeagendaitem',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'committeeAgendaItems',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Committeeagendaitem',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeagendaitemOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeagendaitemWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'committees',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Committee',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CommitteeWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceEmailFooter',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceemailfooter',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceEmailFooters',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceemailfooter',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailfooterOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailfooterWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceEmailSetting',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceemailsetting',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceEmailSettings',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceemailsetting',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailsettingOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailsettingWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceEmailText',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceemailtext',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceEmailTexts',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceemailtext',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailtextOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceemailtextWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceRole',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencerole',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceRoles',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencerole',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceroleWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferencesupervisor',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'conferenceSupervisors',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencesupervisor',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferences',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conference',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'delegationMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Delegationmember',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'delegationMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegationmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'delegationsCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'emailLog',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Emaillog',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'emailLogs',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Emaillog',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'EmaillogOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'EmaillogWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'instanceLink',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Instancelink',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'instanceLinks',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Instancelink',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'InstancelinkOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'InstancelinkWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'mcpAuditEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Mcpauditentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'McpauditentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'McpauditentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'mcpAuditEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Mcpauditentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'nation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Nation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'nations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Nation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'NationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'NationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'paper',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paper',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'papers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paper',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'papersCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'paymentTransaction',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paymenttransaction',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'paymentTransactions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paymenttransaction',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'place',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Place',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'places',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Place',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PlaceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'possibleDuplicate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Possibleduplicate',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'possibleDuplicates',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Possibleduplicate',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'resolution',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Resolution',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'resolutions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Resolution',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ResolutionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'reviewerSnippet',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Reviewersnippet',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'reviewerSnippets',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Reviewersnippet',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ReviewersnippetOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ReviewersnippetWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'roleApplication',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Roleapplication',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'roleApplications',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Roleapplication',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'RoleapplicationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'RoleapplicationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'school',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'School',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'schoolSuggestion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Schoolsuggestion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'schoolSuggestions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Schoolsuggestion',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolsuggestionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolsuggestionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'schools',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'School',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'searchHistories',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Searchhistory',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SearchhistoryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SearchhistoryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'searchHistory',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Searchhistory',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Singleparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'singleParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Singleparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'surveyAnswer',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyanswer',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'surveyAnswers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyanswer',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'surveyOption',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyoption',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'surveyOptions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyoption',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'surveyQuestion',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyquestion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'surveyQuestions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyquestion',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'tableView',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Tableview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'tableViewDefault',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Tableviewdefault',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'tableViewDefaults',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Tableviewdefault',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewdefaultOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewdefaultWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'tableViews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Tableview',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'teamMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Teammember',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'teamMemberInvitation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Teammemberinvitation',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'teamMemberInvitations',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Teammemberinvitation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'teamMembers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Teammember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'teamMembersCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					},
					{
						name: 'users',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'User',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'waitingListEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Waitinglistentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'waitingListEntriesCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: [
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'waitingListEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Waitinglistentry',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'id',
								type: {
									kind: 'NON_NULL',
									ofType: {
										name: 'ID',
										kind: 'SCALAR',
										ofType: null
									}
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'Surveyanswer',
				fields: [
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'option',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyoption',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'optionId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'participant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'question',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyquestion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'questionId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SurveyanswerOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'optionId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'questionId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SurveyanswerWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SurveyanswerWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyanswerWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SurveyanswerWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'option',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyoptionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'optionId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'participant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'question',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyquestionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'questionId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Surveyoption',
				fields: [
					{
						name: 'attendanceSessions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Attendancesession',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendancesessionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendancesessionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'calendarEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Calendarentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'CalendarentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'countSurveyAnswers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'description',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'question',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Surveyquestion',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyquestionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'questionId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'surveyAnswers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyanswer',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'title',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'upperLimit',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SurveyoptionOrderInputArgument',
				inputFields: [
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'questionId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'upperLimit',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SurveyoptionWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SurveyoptionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyoptionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SurveyoptionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'attendanceSessions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AttendancesessionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'calendarEntries',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'CalendarentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'question',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyquestionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'questionId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'surveyAnswers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyanswerWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'upperLimit',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IntWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Surveyquestion',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'deadline',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'description',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'draft',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'hidden',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'options',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyoption',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyoptionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'showSelectionOnDashboard',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'surveyAnswers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyanswer',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'title',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SurveyquestionOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'deadline',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'draft',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'hidden',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'showSelectionOnDashboard',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'SurveyquestionWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SurveyquestionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyquestionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'SurveyquestionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'deadline',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'description',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'draft',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'hidden',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'options',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyoptionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'showSelectionOnDashboard',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'surveyAnswers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyanswerWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'title',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Tableview',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'OBJECT',
							name: 'Conference',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdById',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'isDefault',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'name',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'owner',
						type: {
							kind: 'OBJECT',
							name: 'User',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'ownerUserId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'shared',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'state',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'JSON',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'tableKey',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'TableviewOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdById',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'isDefault',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'ownerUserId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'shared',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'state',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'tableKey',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'TableviewWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'TableviewWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TableviewWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'TableviewWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdById',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'isDefault',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'name',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'owner',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'ownerUserId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'shared',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'state',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'JSONWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'tableKey',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Tableviewdefault',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'tableKey',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'userId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'view',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Tableview',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TableviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'viewId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'TableviewdefaultOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'tableKey',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'viewId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'TableviewdefaultWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'TableviewdefaultWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TableviewdefaultWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'TableviewdefaultWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'tableKey',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'view',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TableviewWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'viewId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'TeamInvitationEmailStatus',
				enumValues: [
					{
						name: 'ALREADY_MEMBER'
					},
					{
						name: 'EXISTS'
					},
					{
						name: 'NEW_USER'
					},
					{
						name: 'PENDING_INVITATION'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Teammember',
				fields: [
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'role',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'TeamroleEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'userId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'TeammemberOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'role',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'TeammemberWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'TeammemberWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TeammemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'TeammemberWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'role',
						type: {
							kind: 'ENUM',
							name: 'TeamroleEnum',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Teammemberinvitation',
				fields: [
					{
						name: 'acceptedBy',
						type: {
							kind: 'OBJECT',
							name: 'User',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'acceptedById',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'email',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'expiresAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'invitedBy',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'invitedById',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'revokedAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'role',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'TeamroleEnum',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'token',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'usedAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'userExists',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'TeammemberinvitationOrderInputArgument',
				inputFields: [
					{
						name: 'acceptedById',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'email',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'expiresAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'invitedById',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'revokedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'role',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'token',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'usedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'TeammemberinvitationWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'TeammemberinvitationWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TeammemberinvitationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'TeammemberinvitationWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'acceptedBy',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'acceptedById',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'email',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'expiresAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'invitedBy',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'invitedById',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'revokedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'role',
						type: {
							kind: 'ENUM',
							name: 'TeamroleEnum',
							ofType: null
						}
					},
					{
						name: 'token',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'usedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'ENUM',
				name: 'TeamroleEnum',
				enumValues: [
					{
						name: 'CONTENT_LEAD'
					},
					{
						name: 'MEMBER'
					},
					{
						name: 'PARTICIPANT_CARE'
					},
					{
						name: 'PROJECT_MANAGEMENT'
					},
					{
						name: 'REVIEWER'
					},
					{
						name: 'TEAM_COORDINATOR'
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'UnlockedPieceData',
				fields: [
					{
						name: 'flagAlpha2Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'flagAlpha3Code',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'flagId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'flagName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'flagType',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'FlagTypeForUnlock',
								kind: 'ENUM',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'foundCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'icon',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'isComplete',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'pieceName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'totalCount',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'UpdateAllConferenceParticipantsResponse',
				fields: [
					{
						name: 'changed',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Int',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'OBJECT',
				name: 'User',
				fields: [
					{
						name: 'apartment',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'birthday',
						type: {
							kind: 'SCALAR',
							name: 'Date',
							ofType: null
						},
						args: []
					},
					{
						name: 'city',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'conferenceParticipants',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferenceparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceParticipationsCount',
						type: {
							kind: 'SCALAR',
							name: 'Int',
							ofType: null
						},
						args: []
					},
					{
						name: 'conferenceSupervisor',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Conferencesupervisor',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferencesupervisorWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'country',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'delegationMemberships',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Delegationmember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'DelegationmemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'duplicateDecisions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Possibleduplicate',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'duplicatesAsCandidate',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Possibleduplicate',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'duplicatesAsUser',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Possibleduplicate',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PossibleduplicateWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'email',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'emergencyContacts',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'familyName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'foodPreference',
						type: {
							kind: 'ENUM',
							name: 'FoodpreferenceEnum',
							ofType: null
						},
						args: []
					},
					{
						name: 'gender',
						type: {
							kind: 'ENUM',
							name: 'GenderEnum',
							ofType: null
						},
						args: []
					},
					{
						name: 'givenName',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'globalNotes',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'invitationsAccepted',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Teammemberinvitation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'invitationsSent',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Teammemberinvitation',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberinvitationWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'locale',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'ownPaymentTransactions',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paymenttransaction',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'paperReviews',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paperreview',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperreviewOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperreviewWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'papers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Paper',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaperWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'paymentTransactionsReferences',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Userreferenceinpaymenttransaction',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserreferenceinpaymenttransactionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserreferenceinpaymenttransactionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'phone',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'preferredUsername',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'pronouns',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'recordedAttendanceEntries',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Attendanceentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'AttendanceentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'region',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'reviewerSnippets',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Reviewersnippet',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ReviewersnippetOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ReviewersnippetWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Singleparticipant',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SingleparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'street',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'surveyAnswers',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Surveyanswer',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SurveyanswerWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'teamMember',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Teammember',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'TeammemberWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'waitingListEntry',
						type: {
							kind: 'NON_NULL',
							ofType: {
								kind: 'LIST',
								ofType: {
									kind: 'NON_NULL',
									ofType: {
										name: 'Waitinglistentry',
										kind: 'OBJECT',
										ofType: null
									}
								}
							}
						},
						args: [
							{
								name: 'limit',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'offset',
								type: {
									kind: 'SCALAR',
									name: 'Int',
									ofType: null
								}
							},
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'search',
								type: {
									kind: 'SCALAR',
									name: 'String',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'WaitinglistentryWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'wantsJoinTeamInformation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'wantsToReceiveGeneralInformation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'zip',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'UserOrderInputArgument',
				inputFields: [
					{
						name: 'apartment',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'birthday',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'city',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'country',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'email',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'emergencyContacts',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'familyName',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'foodPreference',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'gender',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'givenName',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'globalNotes',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'locale',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'phone',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'preferredUsername',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'pronouns',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'region',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'street',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'wantsJoinTeamInformation',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'wantsToReceiveGeneralInformation',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'zip',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'UserWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'UserWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'UserWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'apartment',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'birthday',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'city',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceParticipants',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceSupervisor',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferencesupervisorWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'country',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'delegationMemberships',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DelegationmemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'duplicateDecisions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PossibleduplicateWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'duplicatesAsCandidate',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PossibleduplicateWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'duplicatesAsUser',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PossibleduplicateWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'email',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'emergencyContacts',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'familyName',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'foodPreference',
						type: {
							kind: 'ENUM',
							name: 'FoodpreferenceEnum',
							ofType: null
						}
					},
					{
						name: 'gender',
						type: {
							kind: 'ENUM',
							name: 'GenderEnum',
							ofType: null
						}
					},
					{
						name: 'givenName',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'globalNotes',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'invitationsAccepted',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TeammemberinvitationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'invitationsSent',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TeammemberinvitationWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'locale',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'ownPaymentTransactions',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaymenttransactionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paperReviews',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperreviewWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'papers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaperWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paymentTransactionsReferences',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserreferenceinpaymenttransactionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'phone',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'preferredUsername',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'pronouns',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'recordedAttendanceEntries',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'AttendanceentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'region',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'reviewerSnippets',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ReviewersnippetWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'singleParticipant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SingleparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'street',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'surveyAnswers',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SurveyanswerWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'teamMember',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'TeammemberWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'waitingListEntry',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'WaitinglistentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'wantsJoinTeamInformation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'wantsToReceiveGeneralInformation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'zip',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Userreferenceinpaymenttransaction',
				fields: [
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'participant',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conferenceparticipant',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceparticipantWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'paymentTransaction',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Paymenttransaction',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'PaymenttransactionWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'paymentTransactionId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'UserreferenceinpaymenttransactionOrderInputArgument',
				inputFields: [
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'paymentTransactionId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'UserreferenceinpaymenttransactionWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'UserreferenceinpaymenttransactionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserreferenceinpaymenttransactionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'UserreferenceinpaymenttransactionWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'conferenceParticipantId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'participant',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceparticipantWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paymentTransaction',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'PaymenttransactionWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'paymentTransactionId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'OBJECT',
				name: 'Waitinglistentry',
				fields: [
					{
						name: 'assignedAt',
						type: {
							kind: 'SCALAR',
							name: 'DateTime',
							ofType: null
						},
						args: []
					},
					{
						name: 'conference',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Conference',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'ConferenceWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'createdAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'experience',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'hidden',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'Boolean',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'id',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'motivation',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'String',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'requests',
						type: {
							kind: 'SCALAR',
							name: 'String',
							ofType: null
						},
						args: []
					},
					{
						name: 'school',
						type: {
							kind: 'OBJECT',
							name: 'School',
							ofType: null
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'SchoolWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'schoolId',
						type: {
							kind: 'SCALAR',
							name: 'ID',
							ofType: null
						},
						args: []
					},
					{
						name: 'search_distance',
						type: {
							kind: 'SCALAR',
							name: 'Float',
							ofType: null
						},
						args: []
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'DateTime',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					},
					{
						name: 'user',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'User',
								kind: 'OBJECT',
								ofType: null
							}
						},
						args: [
							{
								name: 'orderBy',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserOrderInputArgument',
									ofType: null
								}
							},
							{
								name: 'where',
								type: {
									kind: 'INPUT_OBJECT',
									name: 'UserWhereInputArgument',
									ofType: null
								}
							}
						]
					},
					{
						name: 'userId',
						type: {
							kind: 'NON_NULL',
							ofType: {
								name: 'ID',
								kind: 'SCALAR',
								ofType: null
							}
						},
						args: []
					}
				],
				interfaces: []
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'WaitinglistentryOrderInputArgument',
				inputFields: [
					{
						name: 'assignedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'experience',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'hidden',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'motivation',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'requests',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'schoolId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'ENUM',
							name: 'SortingParameter',
							ofType: null
						}
					}
				]
			},
			{
				kind: 'INPUT_OBJECT',
				name: 'WaitinglistentryWhereInputArgument',
				inputFields: [
					{
						name: 'AND',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'WaitinglistentryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'NOT',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'WaitinglistentryWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'OR',
						type: {
							kind: 'LIST',
							ofType: {
								kind: 'NON_NULL',
								ofType: {
									name: 'WaitinglistentryWhereInputArgument',
									kind: 'INPUT_OBJECT',
									ofType: null
								}
							}
						}
					},
					{
						name: 'assignedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conference',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'ConferenceWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'conferenceId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'createdAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'experience',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'hidden',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'BooleanWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'id',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'motivation',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'requests',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'StringWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'school',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'SchoolWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'schoolId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'updatedAt',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'DateTimeWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'user',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'UserWhereInputArgument',
							ofType: null
						}
					},
					{
						name: 'userId',
						type: {
							kind: 'INPUT_OBJECT',
							name: 'IDWhereInputArgument',
							ofType: null
						}
					}
				]
			}
		],
		directives: []
	}
} as IntrospectionQuery;
