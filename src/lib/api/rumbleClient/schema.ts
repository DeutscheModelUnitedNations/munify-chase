// This file is auto-generated. Do not edit manually.
// @generated
/* eslint-disable */
// biome-ignore-all lint: This file is auto-generated
// biome-ignore-all assist: This file is auto-generated
// biome-ignore-all syntax: This file is auto-generated
import type { IntrospectionQuery } from "graphql";
export const schema = {
  "__schema": {
    "queryType": {
      "name": "Query",
      "kind": "OBJECT"
    },
    "mutationType": {
      "name": "Mutation",
      "kind": "OBJECT"
    },
    "subscriptionType": {
      "name": "Subscription",
      "kind": "OBJECT"
    },
    "types": [
      {
        "kind": "OBJECT",
        "name": "Address",
        "fields": [
          {
            "name": "streetAddress",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "locality",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "region",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "postalCode",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "countryCode",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "SCALAR",
        "name": "String"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AddressInput",
        "inputFields": [
          {
            "name": "streetAddress",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "locality",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "region",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "postalCode",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "countryCode",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "AgendaItem",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "title",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committee",
            "type": {
              "kind": "OBJECT",
              "name": "Committee",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "speakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SpeakersList",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakersListWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakersListOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "resolutionPapers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionPaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "isActive",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "SCALAR",
        "name": "ID"
      },
      {
        "kind": "SCALAR",
        "name": "Boolean"
      },
      {
        "kind": "SCALAR",
        "name": "Int"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AgendaItemOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "title",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaItemOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AgendaItemWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "title",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committee",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "speakersList",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakersListWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "resolutionPapers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AgendaItemWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AgendaItemWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaItemWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AiMessageInput",
        "inputFields": [
          {
            "name": "role",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AiMessageRole",
                "kind": "ENUM",
                "ofType": null
              }
            }
          },
          {
            "name": "content",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "AiMessageRole",
        "enumValues": [
          {
            "name": "system"
          },
          {
            "name": "user"
          },
          {
            "name": "assistant"
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "AiResponseType",
        "enumValues": [
          {
            "name": "text"
          },
          {
            "name": "json"
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Amendment",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paperId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "proposerCommitteeMemberId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "type",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentTypeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentStatusEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "targetClauseId",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "targetOperativeIndex",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "newContent",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "oldContent",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "targetPosition",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "documentNumber",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "presentedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "obsoletedByAmendmentId",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "proposer",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteeMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "sponsors",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentSponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentSponsorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentSponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "reviewItemsAsSubject",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentReviewItem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentReviewItemWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentReviewItemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "AmendmentActivityEntry",
        "fields": [
          {
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "count",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "AmendmentCountStats",
        "fields": [
          {
            "name": "representationId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "representationName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "total",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "accepted",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "proposerCommitteeMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "targetClauseId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "targetOperativeIndex",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "newContent",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "oldContent",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "targetPosition",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "documentNumber",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "presentedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "obsoletedByAmendmentId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "AmendmentReviewItem",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paperId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "triggerAmendmentId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "subjectAmendmentId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "phase",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentReviewPhaseEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "aiObsolete",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "aiObsoleteReason",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "aiRewriteSuggestion",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "aiRewriteReason",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "verdictObsolete",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "verdictRewrite",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "triggerAmendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "subjectAmendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentReviewItemOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "triggerAmendmentId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "subjectAmendmentId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "phase",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "aiObsolete",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "aiObsoleteReason",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "aiRewriteSuggestion",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "aiRewriteReason",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "verdictObsolete",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "verdictRewrite",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentReviewItemOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentReviewItemWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "triggerAmendmentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "subjectAmendmentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "phase",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentReviewPhaseEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "aiObsolete",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "aiObsoleteReason",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "aiRewriteSuggestion",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "aiRewriteReason",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "verdictObsolete",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "verdictRewrite",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paper",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "triggerAmendment",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "subjectAmendment",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentReviewItemWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentReviewItemWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentReviewItemWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "AmendmentReviewPhaseEnum",
        "enumValues": [
          {
            "name": "OBSOLESCENCE"
          },
          {
            "name": "REWRITE"
          },
          {
            "name": "RESOLVED"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentReviewPhaseEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "AmendmentReviewPhaseEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "AmendmentReviewPhaseEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentReviewPhaseEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentReviewPhaseEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentReviewPhaseEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentReviewPhaseEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentReviewPhaseEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "AmendmentSponsor",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "amendmentId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "amendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteeMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentSponsorOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "amendmentId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentSponsorOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentSponsorWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "amendmentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "amendment",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentSponsorWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentSponsorWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentSponsorWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "AmendmentStatusEnum",
        "enumValues": [
          {
            "name": "PENDING"
          },
          {
            "name": "SUBMITTED"
          },
          {
            "name": "CONSENSUS_ADOPTED"
          },
          {
            "name": "ACCEPTED"
          },
          {
            "name": "REJECTED"
          },
          {
            "name": "WITHDRAWN"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentStatusEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "AmendmentStatusEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "AmendmentStatusEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentStatusEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentStatusEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentStatusEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentStatusEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentStatusEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "AmendmentTypeEnum",
        "enumValues": [
          {
            "name": "DELETE"
          },
          {
            "name": "ADD"
          },
          {
            "name": "ALTER_TEXT"
          },
          {
            "name": "ALTER_POSITION"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentTypeEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "AmendmentTypeEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "AmendmentTypeEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentTypeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentTypeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentTypeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentTypeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentTypeEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "proposerCommitteeMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentTypeEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentStatusEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "targetClauseId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "targetOperativeIndex",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "newContent",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "oldContent",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "targetPosition",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "documentNumber",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presentedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "obsoletedByAmendmentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paper",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "proposer",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "sponsors",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentSponsorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "reviewItemsAsSubject",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentReviewItemWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "AttendanceTrendPoint",
        "fields": [
          {
            "name": "date",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "uniqueUsersPresent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "SCALAR",
        "name": "BigInt"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "BigIntWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "BigInt",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "BigInt",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "BigInt",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "BigInt",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "gt",
            "type": {
              "kind": "SCALAR",
              "name": "BigInt",
              "ofType": null
            }
          },
          {
            "name": "gte",
            "type": {
              "kind": "SCALAR",
              "name": "BigInt",
              "ofType": null
            }
          },
          {
            "name": "lt",
            "type": {
              "kind": "SCALAR",
              "name": "BigInt",
              "ofType": null
            }
          },
          {
            "name": "lte",
            "type": {
              "kind": "SCALAR",
              "name": "BigInt",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "BigIntWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "BigIntWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BigIntWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "BooleanWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Boolean",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Boolean",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "BooleanWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "BooleanWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "BusiestCommittee",
        "fields": [
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeName",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeAbbreviation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "interventionCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "ClosestVote",
        "fields": [
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeName",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeAbbreviation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "voteName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "votesPro",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "votesCon",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "margin",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "CommentVisibilityEnum",
        "enumValues": [
          {
            "name": "PUBLIC"
          },
          {
            "name": "TEAM_ONLY"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "CommentVisibilityEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "CommentVisibilityEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "CommentVisibilityEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommentVisibilityEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommentVisibilityEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommentVisibilityEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommentVisibilityEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommentVisibilityEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Committee",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "name",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "abbreviation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "showWhiteboard",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteeStatusEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "statusHeadline",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "statusUntil",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "stateOfDebate",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "allowDelegationsToAddThemselvesToSpeakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "allowRequests",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "activeAgendaItemId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "activeRollCallSessionId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "activeVotingSessionId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "activeDraftResolutionId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "activeAmendmentId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "supportReevaluationOpen",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "amendmentSubmissionOpen",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "amendmentSponsoringOpen",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "currentOperativeIndex",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "customSimpleMajority",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "customTwoThirdsMajority",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "presentationLayout",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "presentationRootFontSize",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "presentationResolutionFontSize",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "displayRegionalGroups",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "presentationShowRequests",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "lastResolutionAdoptionDate",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "conference",
            "type": {
              "kind": "OBJECT",
              "name": "Conference",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "activeAgendaItem",
            "type": {
              "kind": "OBJECT",
              "name": "AgendaItem",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "activeRollCallSession",
            "type": {
              "kind": "OBJECT",
              "name": "RollCallSession",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "activeVotingSession",
            "type": {
              "kind": "OBJECT",
              "name": "VotingSession",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "activeDraftResolution",
            "type": {
              "kind": "OBJECT",
              "name": "ResolutionPaper",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "activeAmendment",
            "type": {
              "kind": "OBJECT",
              "name": "Amendment",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "agendaItems",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AgendaItem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "members",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "CommitteeMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PresenceEvent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "rollCallSessions",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RollCallSession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "votingSessions",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingSession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "resolutionPapers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionPaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "requests",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Request",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "displayDevices",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "DisplayDevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "whiteboardContent",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "totalPresent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "simpleMajority",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "twoThirdsMajority",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "paperSupportThreshold",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "CommitteeActivityStats",
        "fields": [
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeName",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeAbbreviation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalSpeakingSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speechCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "voteCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "CommitteeMember",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "present",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "representationId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "representation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Representation",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "users",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceUser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "votingVotes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingVote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingVoteWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingVoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "createdPapers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionPaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperSponsorships",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperSponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperSponsorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperSponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "proposedAmendments",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Amendment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "amendmentSponsorships",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentSponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentSponsorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentSponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "CommitteeMemberOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "present",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "representationId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "CommitteeMemberWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "present",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "representationId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "representation",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RepresentationWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committee",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "users",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votingVotes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingVoteWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdPapers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperSponsorships",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperSponsorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "proposedAmendments",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "amendmentSponsorships",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentSponsorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteeMemberWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteeMemberWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "CommitteeOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "abbreviation",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "whiteboardContent",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "showWhiteboard",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "statusHeadline",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "statusUntil",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "stateOfDebate",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "allowDelegationsToAddThemselvesToSpeakersList",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "allowRequests",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "activeAgendaItemId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "activeRollCallSessionId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "activeVotingSessionId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "activeDraftResolutionId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "activeAmendmentId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "supportReevaluationOpen",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "amendmentSubmissionOpen",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "amendmentSponsoringOpen",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "currentOperativeIndex",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "customSimpleMajority",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "customTwoThirdsMajority",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "paperSupportThreshold",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "presentationLayout",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "presentationRootFontSize",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "presentationResolutionFontSize",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "displayRegionalGroups",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "presentationShowRequests",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "lastResolutionAdoptionDate",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "CommitteePaperCountEntry",
        "fields": [
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeName",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeAbbreviation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "paperCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "CommitteeStatusEnum",
        "enumValues": [
          {
            "name": "FORMAL"
          },
          {
            "name": "INFORMAL"
          },
          {
            "name": "MODERATED_INFORMAL"
          },
          {
            "name": "PAUSE"
          },
          {
            "name": "SUSPENSION"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "CommitteeStatusEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "CommitteeStatusEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "CommitteeStatusEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteeStatusEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteeStatusEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteeStatusEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteeStatusEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeStatusEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "CommitteeWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "abbreviation",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "whiteboardContent",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "showWhiteboard",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeStatusEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "statusHeadline",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "statusUntil",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "stateOfDebate",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "allowDelegationsToAddThemselvesToSpeakersList",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "allowRequests",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeAgendaItemId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeRollCallSessionId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeVotingSessionId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeDraftResolutionId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeAmendmentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "supportReevaluationOpen",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "amendmentSubmissionOpen",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "amendmentSponsoringOpen",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "currentOperativeIndex",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "customSimpleMajority",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "customTwoThirdsMajority",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperSupportThreshold",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presentationLayout",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presentationRootFontSize",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presentationResolutionFontSize",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "displayRegionalGroups",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presentationShowRequests",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "lastResolutionAdoptionDate",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conference",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeAgendaItem",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaItemWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeRollCallSession",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RollCallSessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeVotingSession",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingSessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeDraftResolution",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeAmendment",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "agendaItems",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaItemWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "members",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceEventWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "rollCallSessions",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RollCallSessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votingSessions",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingSessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "resolutionPapers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "requests",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "displayDevices",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplayDeviceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Conference",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "title",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "pressWebsite",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "location",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "startDate",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "endDate",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "hasModeratedCaucus",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "logoSvg",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committees",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Committee",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "users",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceUser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "members",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "representations",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Representation",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "requestTypes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RequestType",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestTypeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestTypeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "displayDevices",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "DisplayDevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "uniqueConferenceMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "ConferenceMember",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "representationId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conference",
            "type": {
              "kind": "OBJECT",
              "name": "Conference",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "representation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Representation",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "speakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SpeakerOnList",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerOnListWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerOnListOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "users",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceUser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceMemberOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "representationId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceMemberOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceMemberWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "representationId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conference",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "representation",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RepresentationWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "speakerOnList",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakerOnListWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "users",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceMemberWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceMemberWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceMemberWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "title",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "pressWebsite",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "location",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "startDate",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "endDate",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "hasModeratedCaucus",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "logoSvg",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "ConferenceOverview",
        "fields": [
          {
            "name": "totalDelegates",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalCommittees",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalSpeechesAllTime",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalResolutionsAdoptedAllTime",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "ConferenceStats",
        "fields": [
          {
            "name": "speakingLeaderboard",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "DelegationSpeakingStats",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "commentLeaderboard",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "DelegationSpeakingStats",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "nsaLeaderboard",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "DelegationSpeakingStats",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "speakingByRegion",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RegionalStats",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "amendmentSuccessRate",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentCountStats",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "paperSponsorLeaderboard",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperSponsorStats",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "committeeActivity",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "CommitteeActivityStats",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "speakingFairness",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakingFairness",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "mostContrarian",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ContraryStats",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "votingAlignment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingAlignmentStats",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "attendanceTrend",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AttendanceTrendPoint",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "speakingTimeline",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SpeakingTimelineBucket",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "ConferenceUser",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "conferenceUserType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceUserTypeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "name",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "cardNumber",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "user",
            "type": {
              "kind": "OBJECT",
              "name": "User",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conference",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conference",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "OBJECT",
              "name": "CommitteeMember",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceMember",
            "type": {
              "kind": "OBJECT",
              "name": "ConferenceMember",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PresenceEvent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "triggeredPresenceEvents",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PresenceEvent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperEditorships",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperEditor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperEditorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperEditorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "authoredComments",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionComment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "requests",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Request",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "resolvedRequests",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Request",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "userEmail",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "isCheckedIn",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "currentCommitteeId",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "currentCheckedInSince",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceUserOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceUserType",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "userEmail",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "cardNumber",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "ConferenceUserTypeEnum",
        "enumValues": [
          {
            "name": "ADMIN"
          },
          {
            "name": "TEAM"
          },
          {
            "name": "SPECTATOR"
          },
          {
            "name": "DELEGATE"
          },
          {
            "name": "NON_STATE_ACTOR"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceUserTypeEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "ConferenceUserTypeEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "ConferenceUserTypeEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceUserTypeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceUserTypeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceUserTypeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceUserTypeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserTypeEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceUserWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceUserType",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserTypeEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "userEmail",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "cardNumber",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "user",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "UserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conference",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceEventWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "triggeredPresenceEvents",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceEventWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperEditorships",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperEditorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "authoredComments",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionCommentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "requests",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "resolvedRequests",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceUserWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceUserWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "title",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "pressWebsite",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "location",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "startDate",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "endDate",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "hasModeratedCaucus",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "logoSvg",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committees",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "users",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "members",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "representations",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RepresentationWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "requestTypes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestTypeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "displayDevices",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplayDeviceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "ContraryStats",
        "fields": [
          {
            "name": "representationId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "representationName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "contraryVotes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalVotes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "SCALAR",
        "name": "Date"
      },
      {
        "kind": "SCALAR",
        "name": "DateTime"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "DateTimeWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DateTime",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DateTime",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "gt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            }
          },
          {
            "name": "gte",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            }
          },
          {
            "name": "lt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            }
          },
          {
            "name": "lte",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DateTimeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DateTimeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "DateWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Date",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Date",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "gt",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            }
          },
          {
            "name": "gte",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            }
          },
          {
            "name": "lt",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            }
          },
          {
            "name": "lte",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DateWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DateWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "SCALAR",
        "name": "Decimal"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "DecimalWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "Decimal",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "Decimal",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Decimal",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Decimal",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "gt",
            "type": {
              "kind": "SCALAR",
              "name": "Decimal",
              "ofType": null
            }
          },
          {
            "name": "gte",
            "type": {
              "kind": "SCALAR",
              "name": "Decimal",
              "ofType": null
            }
          },
          {
            "name": "lt",
            "type": {
              "kind": "SCALAR",
              "name": "Decimal",
              "ofType": null
            }
          },
          {
            "name": "lte",
            "type": {
              "kind": "SCALAR",
              "name": "Decimal",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DecimalWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DecimalWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DecimalWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "DelegationSpeakingStats",
        "fields": [
          {
            "name": "representationId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "representationName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "regionalGroup",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "representationType",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "totalSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speechCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "commentCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "DisplayDevice",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "name",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "revoked",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "lastSeenAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "locale",
            "type": {
              "kind": "ENUM",
              "name": "DisplayDeviceLocaleEnum",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "timezone",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "view",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DisplayDeviceViewEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "missionControlTiles",
            "type": {
              "kind": "SCALAR",
              "name": "JSON",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "provisionedByUserId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "secretHash",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "conference",
            "type": {
              "kind": "OBJECT",
              "name": "Conference",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committee",
            "type": {
              "kind": "OBJECT",
              "name": "Committee",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "provisionedBy",
            "type": {
              "kind": "OBJECT",
              "name": "User",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paired",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "retiredSecretHashes",
            "type": {
              "kind": "SCALAR",
              "name": "JSON",
              "ofType": null
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "DisplayDeviceLocaleEnum",
        "enumValues": [
          {
            "name": "en"
          },
          {
            "name": "de"
          },
          {
            "name": "pt"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "DisplayDeviceLocaleEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "DisplayDeviceLocaleEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "DisplayDeviceLocaleEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceLocaleEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceLocaleEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceLocaleEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceLocaleEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplayDeviceLocaleEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "DisplayDeviceOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "revoked",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "lastSeenAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "locale",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "timezone",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "view",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "missionControlTiles",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "provisionedByUserId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "secretHash",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "retiredSecretHashes",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplayDeviceOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "DisplayDeviceViewEnum",
        "enumValues": [
          {
            "name": "COMMITTEE_GRID"
          },
          {
            "name": "MISSION_CONTROL"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "DisplayDeviceViewEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "DisplayDeviceViewEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "DisplayDeviceViewEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceViewEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceViewEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceViewEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceViewEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplayDeviceViewEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "DisplayDeviceWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "revoked",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "lastSeenAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "locale",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplayDeviceLocaleEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "timezone",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "view",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplayDeviceViewEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "missionControlTiles",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "JSONWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "provisionedByUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "secretHash",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "retiredSecretHashes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "JSONWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conference",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committee",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "provisionedBy",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "UserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplayDeviceWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplayDeviceWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "SCALAR",
        "name": "EmailAddress"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "FloatWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "Float",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "Float",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Float",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Float",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "gt",
            "type": {
              "kind": "SCALAR",
              "name": "Float",
              "ofType": null
            }
          },
          {
            "name": "gte",
            "type": {
              "kind": "SCALAR",
              "name": "Float",
              "ofType": null
            }
          },
          {
            "name": "lt",
            "type": {
              "kind": "SCALAR",
              "name": "Float",
              "ofType": null
            }
          },
          {
            "name": "lte",
            "type": {
              "kind": "SCALAR",
              "name": "Float",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "FloatWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "FloatWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "FloatWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "SCALAR",
        "name": "Float"
      },
      {
        "kind": "OBJECT",
        "name": "HeartbeatStats",
        "fields": [
          {
            "name": "speechesToday",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "votesHeldToday",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "resolutionsAdoptedToday",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "debateSecondsToday",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "IDWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ID",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ID",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "IDWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "IDWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "IdentityKeys",
        "fields": [
          {
            "name": "delegator",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SigningKey",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "own",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SigningKey",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportData",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "title",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "location",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "startDate",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            }
          },
          {
            "name": "endDate",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            }
          },
          {
            "name": "committees",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ImportDataCommittee",
                    "kind": "INPUT_OBJECT",
                    "ofType": null
                  }
                }
              }
            }
          },
          {
            "name": "representations",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ImportDataRepresentation",
                    "kind": "INPUT_OBJECT",
                    "ofType": null
                  }
                }
              }
            }
          },
          {
            "name": "conferenceMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ImportDataConferenceMember",
                    "kind": "INPUT_OBJECT",
                    "ofType": null
                  }
                }
              }
            }
          },
          {
            "name": "committeeMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ImportDataCommitteeMember",
                    "kind": "INPUT_OBJECT",
                    "ofType": null
                  }
                }
              }
            }
          },
          {
            "name": "conferenceUsers",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ImportDataConferenceUser",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "agendaItems",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ImportDataAgendaItem",
                    "kind": "INPUT_OBJECT",
                    "ofType": null
                  }
                }
              }
            }
          },
          {
            "name": "requestTypes",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ImportDataRequestType",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataAgendaItem",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "title",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataCommittee",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "abbreviation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataCommitteeMember",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "representationId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataConferenceMember",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "representationId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataConferenceUser",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            }
          },
          {
            "name": "conferenceUserType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceUserTypeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            }
          },
          {
            "name": "userEmail",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataRepresentation",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "alpha3Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "representationType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RepresentationTypeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            }
          },
          {
            "name": "icon",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "regionalGroup",
            "type": {
              "kind": "ENUM",
              "name": "RegionalGroupEnum",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataRequestType",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            }
          },
          {
            "name": "icon",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "enabled",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "delegatesOnly",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "InstanceLink",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "remoteUrl",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "lastEventAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "lastReconcileAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "lastError",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "remoteSigningKeys",
            "type": {
              "kind": "SCALAR",
              "name": "JSON",
              "ofType": null
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "InstanceLinkOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "remoteUrl",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "lastEventAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "lastReconcileAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "lastError",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "remoteSigningKeys",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "InstanceLinkOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "InstanceLinkWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "remoteUrl",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "lastEventAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "lastReconcileAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "lastError",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "remoteSigningKeys",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "JSONWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "InstanceLinkWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "InstanceLinkWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "InstanceLinkWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "IntWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Int",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "Int",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "gt",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            }
          },
          {
            "name": "gte",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            }
          },
          {
            "name": "lt",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            }
          },
          {
            "name": "lte",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "IntWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "IntWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "SCALAR",
        "name": "JSON"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "JSONWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "JSON",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "JSON",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "JSON",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "JSON",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "JSONWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "JSONWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "JSONWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "ListTypeSpeakingEntry",
        "fields": [
          {
            "name": "listType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speechCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "LongestSpeechToday",
        "fields": [
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeName",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeAbbreviation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "durationSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "MissionControlCommitteeActivityEntry",
        "fields": [
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeName",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeAbbreviation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalSpeakingSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speechCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "voteCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "MissionControlPulse",
        "fields": [
          {
            "name": "heartbeat",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "HeartbeatStats",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "busiestCommittee",
            "type": {
              "kind": "OBJECT",
              "name": "BusiestCommittee",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "closestVote",
            "type": {
              "kind": "OBJECT",
              "name": "ClosestVote",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "recentAdoptions",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RecentAdoption",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "committeeActivityLeaderboard",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "MissionControlCommitteeActivityEntry",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "speakingByRegion",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "MissionControlRegionSpeakingEntry",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "conferenceOverview",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceOverview",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "resolutionFunnel",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionFunnelEntry",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "speakingByRepresentationType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RepresentationTypeSpeakingEntry",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "longestSpeechToday",
            "type": {
              "kind": "OBJECT",
              "name": "LongestSpeechToday",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "amendmentActivity",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentActivityEntry",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "voteOutcomesToday",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VoteOutcomeEntry",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "papersAwaitingVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "papersPerCommittee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "CommitteePaperCountEntry",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          },
          {
            "name": "speakingByListType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ListTypeSpeakingEntry",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "MissionControlRegionSpeakingEntry",
        "fields": [
          {
            "name": "group",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "delegationCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speechCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "Mutation",
        "fields": [
          {
            "name": "createAgendaItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AgendaItem",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "speakersListId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "commentListId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "title",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createCommittee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "name",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "abbreviation",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "deleteCommittee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "updateCommittee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "name",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "abbreviation",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "whiteboardContent",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "showWhiteboard",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "status",
                "type": {
                  "kind": "ENUM",
                  "name": "CommitteeStatusEnum",
                  "ofType": null
                }
              },
              {
                "name": "statusHeadline",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "statusUntil",
                "type": {
                  "kind": "SCALAR",
                  "name": "DateTime",
                  "ofType": null
                }
              },
              {
                "name": "stateOfDebate",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "activeAgendaItemId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "allowDelegationsToAddThemselvesToSpeakersList",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "allowRequests",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "presentationLayout",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "presentationRootFontSize",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "presentationResolutionFontSize",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "displayRegionalGroups",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "presentationShowRequests",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "setActiveDraftResolution",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "paperId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "setActiveAmendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "amendmentId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "setCommitteeResolutionToggles",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "supportReevaluationOpen",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "amendmentSubmissionOpen",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "amendmentSponsoringOpen",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "currentOperativeIndex",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "createCommitteeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteeMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "representationId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "deleteCommitteeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "setPresenceForCommitteeMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "CommitteeMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "ids",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "kind": "LIST",
                    "ofType": {
                      "kind": "NON_NULL",
                      "ofType": {
                        "name": "ID",
                        "kind": "SCALAR",
                        "ofType": null
                      }
                    }
                  }
                }
              },
              {
                "name": "present",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Boolean",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "rollCallSessionId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "createConferenceMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "representationId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "deleteConferenceMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "updateConference",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conference",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "title",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "pressWebsite",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "location",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "startDate",
                "type": {
                  "kind": "SCALAR",
                  "name": "Date",
                  "ofType": null
                }
              },
              {
                "name": "endDate",
                "type": {
                  "kind": "SCALAR",
                  "name": "Date",
                  "ofType": null
                }
              },
              {
                "name": "hasModeratedCaucus",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "logoSvg",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "deleteConference",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createConferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceUser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "userEmail",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "name",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "conferenceUserType",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceUserTypeEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "deleteConferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "updateConferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceUser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "conferenceUserType",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceUserTypeEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              },
              {
                "name": "committeeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "conferenceMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "name",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "registerDisplayDevice",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DisplayDevice",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "assignDisplayDevice",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DisplayDevice",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "conferenceId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "name",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "locale",
                "type": {
                  "kind": "ENUM",
                  "name": "DisplayDeviceLocaleEnum",
                  "ofType": null
                }
              },
              {
                "name": "timezone",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "view",
                "type": {
                  "kind": "ENUM",
                  "name": "DisplayDeviceViewEnum",
                  "ofType": null
                }
              },
              {
                "name": "missionControlTiles",
                "type": {
                  "kind": "SCALAR",
                  "name": "JSON",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "setDisplayDeviceRevoked",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DisplayDevice",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "revoked",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Boolean",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "resetDisplayDevicePairing",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DisplayDevice",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "deleteDisplayDevice",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createRepresentation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Representation",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "type",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RepresentationTypeEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              },
              {
                "name": "name",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "alpha2Code",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "alpha3Code",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "icon",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "deleteRepresentation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "updateSpeakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakersList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "speakingTime",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "timeLeft",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "startTimestamp",
                "type": {
                  "kind": "SCALAR",
                  "name": "DateTime",
                  "ofType": null
                }
              },
              {
                "name": "stopTimer",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "isClosed",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "phase",
                "type": {
                  "kind": "ENUM",
                  "name": "SpeakersListPhaseEnum",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "clearSpeakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakersList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "updateSpeakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakerOnList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "overwriteName",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "addSpeakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakerOnList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "conferenceMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "speakersListId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "position",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "removeSpeakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakersList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "speakerOnListId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "selfAddToSpeakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakerOnList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "speakersListId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "selfRemoveFromSpeakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakersList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "speakersListId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "moveSpeakerToPosition",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakerOnList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "position",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Int",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "importDelegatorConference",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conference",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "data",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ImportData",
                    "kind": "INPUT_OBJECT",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "recordNsaCheckIn",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PresenceEvent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "code",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "conferenceUserId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "recordNsaCheckOut",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PresenceEvent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "code",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "conferenceUserId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "insertPresenceEvent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PresenceEvent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "conferenceUserId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "present",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Boolean",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "markerType",
                "type": {
                  "kind": "ENUM",
                  "name": "PresenceEventMarkerEnum",
                  "ofType": null
                }
              },
              {
                "name": "timestamp",
                "type": {
                  "kind": "SCALAR",
                  "name": "DateTime",
                  "ofType": null
                }
              },
              {
                "name": "note",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "updatePresenceEvent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PresenceEvent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "timestamp",
                "type": {
                  "kind": "SCALAR",
                  "name": "DateTime",
                  "ofType": null
                }
              },
              {
                "name": "present",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "note",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "deletePresenceEvent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PresenceEvent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "issueNsaCards",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "NsaCard",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "conferenceUserIds",
                "type": {
                  "kind": "LIST",
                  "ofType": {
                    "kind": "NON_NULL",
                    "ofType": {
                      "name": "ID",
                      "kind": "SCALAR",
                      "ofType": null
                    }
                  }
                }
              }
            ]
          },
          {
            "name": "reprintNsaCard",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "NsaCard",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "conferenceUserId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "startRollCallSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RollCallSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "setRollCallSessionIndex",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RollCallSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "currentMemberIndex",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Int",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "completeRollCallSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "startVotingSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "mode",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingModeEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              },
              {
                "name": "majority",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingMajorityTypeEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              },
              {
                "name": "majorityAmount",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Int",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "withAbstentions",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Boolean",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "voteName",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "currentStage",
                "type": {
                  "kind": "ENUM",
                  "name": "VotingStageEnum",
                  "ofType": null
                }
              },
              {
                "name": "deviceVotingWindowSeconds",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "updateVotingSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "currentStage",
                "type": {
                  "kind": "ENUM",
                  "name": "VotingStageEnum",
                  "ofType": null
                }
              },
              {
                "name": "votesPro",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "votesCon",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "votesAbstain",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "currentMemberIndex",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "setVoteForMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingVote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "sessionId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "committeeMemberId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "vote",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VoteChoiceEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "castDeviceVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingVote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "sessionId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "vote",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VoteChoiceEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              },
              {
                "name": "committeeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "completeVotingSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "outcome",
                "type": {
                  "kind": "ENUM",
                  "name": "VotingOutcomeEnum",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "createResolutionPaper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "agendaItemId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "creatorCommitteeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "status",
                "type": {
                  "kind": "ENUM",
                  "name": "PaperStatusEnum",
                  "ofType": null
                }
              },
              {
                "name": "title",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "updateResolutionPaper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "title",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "status",
                "type": {
                  "kind": "ENUM",
                  "name": "PaperStatusEnum",
                  "ofType": null
                }
              },
              {
                "name": "documentNumber",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "deployConfetti",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "deleteResolutionPaper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "concludeResolutionPaperVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "paperId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "votingSessionId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "addPaperEditor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperEditor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "paperId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "conferenceUserId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "removePaperEditor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "addPaperSponsor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperSponsor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "paperId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "committeeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "removePaperSponsor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createPaperShareCode",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperShareCode",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "paperId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "permission",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ShareCodePermissionEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "deletePaperShareCode",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "redeemPaperShareCode",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "code",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createManualSnapshot",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperContentSnapshot",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "paperId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "restorePaperFromSnapshot",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperContentSnapshot",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "snapshotId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createResolutionComment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionComment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "paperId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "content",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "clauseId",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "parentCommentId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "visibility",
                "type": {
                  "kind": "ENUM",
                  "name": "CommentVisibilityEnum",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "updateResolutionComment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionComment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "content",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "deleteResolutionComment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createAmendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "paperId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "type",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentTypeEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              },
              {
                "name": "proposerCommitteeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "status",
                "type": {
                  "kind": "ENUM",
                  "name": "AmendmentStatusEnum",
                  "ofType": null
                }
              },
              {
                "name": "targetClauseId",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "targetOperativeIndex",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "newContent",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "targetPosition",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "submitAmendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "acceptAmendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "consensus",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "rejectAmendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "deleteAmendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "addAmendmentSponsor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentSponsor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "amendmentId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "committeeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "removeAmendmentSponsor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "updateAmendmentReviewItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "reviewItemId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "phase",
                "type": {
                  "kind": "ENUM",
                  "name": "AmendmentReviewPhaseEnum",
                  "ofType": null
                }
              },
              {
                "name": "verdictObsolete",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "verdictRewrite",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "aiObsolete",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "aiObsoleteReason",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "aiRewriteSuggestion",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "aiRewriteReason",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "linkOperativeClauseVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "OperativeClauseVote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "paperId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "clauseId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "votingSessionId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "unlinkOperativeClauseVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "paperId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "clauseId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createRequestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RequestType",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "name",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "String",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "icon",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "delegatesOnly",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "showOnPresentation",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "updateRequestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RequestType",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "name",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "icon",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "priority",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "enabled",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "delegatesOnly",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
              {
                "name": "showOnPresentation",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "deleteRequestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createRequest",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Request",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "requestTypeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "createManualRequest",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Request",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "committeeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "requestTypeId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "committeeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "conferenceMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "resolveRequest",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Request",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "withdrawRequest",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Request",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "aiCall",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": [
              {
                "name": "messages",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "kind": "LIST",
                    "ofType": {
                      "kind": "NON_NULL",
                      "ofType": {
                        "name": "AiMessageInput",
                        "kind": "INPUT_OBJECT",
                        "ofType": null
                      }
                    }
                  }
                }
              },
              {
                "name": "temperature",
                "type": {
                  "kind": "SCALAR",
                  "name": "Float",
                  "ofType": null
                }
              },
              {
                "name": "maxTokens",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "responseType",
                "type": {
                  "kind": "ENUM",
                  "name": "AiResponseType",
                  "ofType": null
                }
              },
              {
                "name": "responseJSONSchema",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "requestLinkSync",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "requestRemoteLinkSync",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "NsaCard",
        "fields": [
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "name",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "nsaName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "nsaIcon",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "cardNumber",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "code",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "OperativeClauseVote",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paperId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "clauseId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "votingSessionId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "vote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "OperativeClauseVoteOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "clauseId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "votingSessionId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "OperativeClauseVoteOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "OperativeClauseVoteWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "clauseId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votingSessionId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paper",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "vote",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingSessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "OperativeClauseVoteWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "OperativeClauseVoteWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "OperativeClauseVoteWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "PaperContentSnapshot",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paperId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "content",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "trigger",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SnapshotTriggerEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PaperContentSnapshotOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "content",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "trigger",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperContentSnapshotOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PaperContentSnapshotWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "content",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "trigger",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SnapshotTriggerEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paper",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperContentSnapshotWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperContentSnapshotWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperContentSnapshotWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "PaperEditor",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paperId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceUser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PaperEditorOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperEditorOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PaperEditorWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paper",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperEditorWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperEditorWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperEditorWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "PaperShareCode",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paperId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "code",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "permission",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ShareCodePermissionEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PaperShareCodeOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "code",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "permission",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperShareCodeOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PaperShareCodeWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "code",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "permission",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ShareCodePermissionEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paper",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperShareCodeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperShareCodeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperShareCodeWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "PaperSponsor",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paperId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteeMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PaperSponsorOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperSponsorOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "PaperSponsorStats",
        "fields": [
          {
            "name": "representationId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "representationName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "sponsorships",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PaperSponsorWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paper",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperSponsorWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperSponsorWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperSponsorWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "PaperStatusEnum",
        "enumValues": [
          {
            "name": "WORKING_PAPER"
          },
          {
            "name": "SUBMITTED"
          },
          {
            "name": "DRAFT_RESOLUTION"
          },
          {
            "name": "AMENDMENT_PHASE"
          },
          {
            "name": "VOTING_PHASE"
          },
          {
            "name": "FINAL"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PaperStatusEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "PaperStatusEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "PaperStatusEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperStatusEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperStatusEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperStatusEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PaperStatusEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperStatusEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "SCALAR",
        "name": "PersonName"
      },
      {
        "kind": "OBJECT",
        "name": "PersonalActivityStats",
        "fields": [
          {
            "name": "papersSponsored",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "amendmentsProposed",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "amendmentsAccepted",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "PersonalAttendanceStats",
        "fields": [
          {
            "name": "totalSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeesCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "PersonalSpeakingStats",
        "fields": [
          {
            "name": "totalSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speechCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "commentCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "avgSpeechSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Float",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "longestSpeechSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "avgWaitSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Float",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speakingPercentile",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Float",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speakingToAttendanceRatio",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Float",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "PersonalStats",
        "fields": [
          {
            "name": "speaking",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PersonalSpeakingStats",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "attendance",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PersonalAttendanceStats",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "voting",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PersonalVotingStats",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "activity",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PersonalActivityStats",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "PersonalVotingStats",
        "fields": [
          {
            "name": "pro",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "con",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "abstain",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "total",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "SCALAR",
        "name": "PhoneNumber"
      },
      {
        "kind": "OBJECT",
        "name": "PresenceEvent",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "triggeredByConferenceUserId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "rollCallSessionId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "timestamp",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "present",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "type",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PresenceEventMarkerEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "note",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceUser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "triggeredBy",
            "type": {
              "kind": "OBJECT",
              "name": "ConferenceUser",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "rollCallSession",
            "type": {
              "kind": "OBJECT",
              "name": "RollCallSession",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "PresenceEventMarkerEnum",
        "enumValues": [
          {
            "name": "AUTO_SWITCH"
          },
          {
            "name": "ROLL_CALL"
          },
          {
            "name": "NSA_SCAN"
          },
          {
            "name": "MANUAL"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PresenceEventMarkerEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "PresenceEventMarkerEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "PresenceEventMarkerEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PresenceEventMarkerEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PresenceEventMarkerEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PresenceEventMarkerEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PresenceEventMarkerEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceEventMarkerEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PresenceEventOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "triggeredByConferenceUserId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "rollCallSessionId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "timestamp",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "present",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "note",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceEventOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PresenceEventWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "triggeredByConferenceUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "rollCallSessionId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "timestamp",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "present",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceEventMarkerEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "note",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committee",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "triggeredBy",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "rollCallSession",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RollCallSessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PresenceEventWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PresenceEventWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceEventWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Query",
        "fields": [
          {
            "name": "agendaItems",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AgendaItem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "agendaItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AgendaItem",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "committees",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Committee",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "committeeMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "CommitteeMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteeMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "conferenceMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "conferences",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Conference",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conference",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conference",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "conferenceUsers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceUser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceUser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "displayDevices",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "DisplayDevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "displayDevice",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DisplayDevice",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "representations",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Representation",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "representation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Representation",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "speakersLists",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SpeakersList",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakersListWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakersListOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "speakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakersList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "speakerOnLists",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SpeakerOnList",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerOnListWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerOnListOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "speakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakerOnList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "users",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "User",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "user",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "User",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PresenceEvent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "presenceEvent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PresenceEvent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "rollCallSessions",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RollCallSession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "rollCallSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RollCallSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "votingSessions",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingSession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "votingSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "votingVotes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingVote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingVoteWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingVoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "votingVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingVote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "resolutionPapers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionPaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "resolutionPaper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "paperEditors",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperEditor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperEditorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperEditorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperEditor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperEditor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "paperSponsors",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperSponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperSponsorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperSponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperSponsor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperSponsor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "paperShareCodes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperShareCode",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperShareCodeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperShareCodeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperShareCode",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperShareCode",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "paperContentSnapshots",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperContentSnapshot",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperContentSnapshotWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperContentSnapshotOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperContentSnapshot",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperContentSnapshot",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "resolutionComments",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionComment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "resolutionComment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionComment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "amendments",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Amendment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "amendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "amendmentSponsors",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentSponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentSponsorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentSponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "amendmentSponsor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentSponsor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "amendmentReviewItems",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentReviewItem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentReviewItemWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentReviewItemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "amendmentReviewItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentReviewItem",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "operativeClauseVotes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "OperativeClauseVote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeClauseVoteWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeClauseVoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "operativeClauseVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "OperativeClauseVote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "requestTypes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RequestType",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestTypeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestTypeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "requestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RequestType",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "requests",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Request",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "request",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Request",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "instanceLinks",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "InstanceLink",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "InstanceLinkWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "InstanceLinkOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "instanceLink",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "InstanceLink",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "serverTime",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "isGlobalAdmin",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "isDisplayKiosk",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "currentUserClaims",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "UserClaims",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "identityKeys",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "IdentityKeys",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "hasAiProviders",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "myStats",
            "type": {
              "kind": "OBJECT",
              "name": "PersonalStats",
              "ofType": null
            },
            "args": [
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "conferenceStats",
            "type": {
              "kind": "OBJECT",
              "name": "ConferenceStats",
              "ofType": null
            },
            "args": [
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "missionControlPulse",
            "type": {
              "kind": "OBJECT",
              "name": "MissionControlPulse",
              "ofType": null
            },
            "args": [
              {
                "name": "conferenceId",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              },
              {
                "name": "timezone",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "RecentAdoption",
        "fields": [
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeName",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeAbbreviation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "paperTitle",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "documentNumber",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "agendaItemTitle",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "adoptedAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "RegionalGroupEnum",
        "enumValues": [
          {
            "name": "AFRICA"
          },
          {
            "name": "ASIA_PACIFIC"
          },
          {
            "name": "EASTERN_EUROPE"
          },
          {
            "name": "LATIN_AMERICA_CARIBBEAN"
          },
          {
            "name": "WESTERN_EUROPE_OTHERS"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RegionalGroupEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "RegionalGroupEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "RegionalGroupEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RegionalGroupEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RegionalGroupEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RegionalGroupEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RegionalGroupEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RegionalGroupEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "RegionalStats",
        "fields": [
          {
            "name": "group",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "delegationCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speechCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "Representation",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "name",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "alpha3Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "type",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RepresentationTypeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "icon",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "regionalGroup",
            "type": {
              "kind": "ENUM",
              "name": "RegionalGroupEnum",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conference",
            "type": {
              "kind": "OBJECT",
              "name": "Conference",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committeeMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "CommitteeMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RepresentationOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "alpha2Code",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "alpha3Code",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "icon",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "regionalGroup",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RepresentationOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "RepresentationTypeEnum",
        "enumValues": [
          {
            "name": "DELEGATION"
          },
          {
            "name": "NSA"
          },
          {
            "name": "UN"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RepresentationTypeEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "RepresentationTypeEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "RepresentationTypeEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RepresentationTypeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RepresentationTypeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RepresentationTypeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RepresentationTypeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RepresentationTypeEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "RepresentationTypeSpeakingEntry",
        "fields": [
          {
            "name": "representationType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "delegationCount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RepresentationWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "alpha2Code",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "alpha3Code",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RepresentationTypeEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "icon",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "regionalGroup",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RegionalGroupEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "managedByDelegator",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conference",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceMembers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMembers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RepresentationWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RepresentationWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RepresentationWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Request",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "requestTypeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RequestStatusEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "resolvedByConferenceUserId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "resolvedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "requestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RequestType",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestTypeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestTypeOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "OBJECT",
              "name": "ConferenceUser",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "OBJECT",
              "name": "CommitteeMember",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceMember",
            "type": {
              "kind": "OBJECT",
              "name": "ConferenceMember",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "resolvedBy",
            "type": {
              "kind": "OBJECT",
              "name": "ConferenceUser",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RequestOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "requestTypeId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "resolvedByConferenceUserId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "resolvedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "RequestStatusEnum",
        "enumValues": [
          {
            "name": "PENDING"
          },
          {
            "name": "RESOLVED"
          },
          {
            "name": "WITHDRAWN"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RequestStatusEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "RequestStatusEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "RequestStatusEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequestStatusEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequestStatusEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequestStatusEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequestStatusEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestStatusEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "RequestType",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "name",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "icon",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "priority",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "enabled",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "delegatesOnly",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "showOnPresentation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conference",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conference",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "requests",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Request",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RequestTypeOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "icon",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "priority",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "enabled",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "delegatesOnly",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "showOnPresentation",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestTypeOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RequestTypeWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "name",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "icon",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "priority",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "enabled",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "delegatesOnly",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "showOnPresentation",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conference",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "requests",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequestTypeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequestTypeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestTypeWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RequestWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "requestTypeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestStatusEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "resolvedByConferenceUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "resolvedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committee",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "requestType",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestTypeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "resolvedBy",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequestWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequestWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "ResolutionComment",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paperId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "clauseId",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "authorConferenceUserId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "content",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "visibility",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommentVisibilityEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "parentCommentId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "author",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceUser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "parent",
            "type": {
              "kind": "OBJECT",
              "name": "ResolutionComment",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "replies",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionComment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ResolutionCommentOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "clauseId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "authorConferenceUserId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "content",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "visibility",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "parentCommentId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionCommentOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ResolutionCommentWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "clauseId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "authorConferenceUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "content",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "visibility",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommentVisibilityEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "parentCommentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paper",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "author",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "parent",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionCommentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "replies",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionCommentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ResolutionCommentWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ResolutionCommentWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionCommentWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "ResolutionFunnelEntry",
        "fields": [
          {
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "count",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "ResolutionPaper",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "agendaItemId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "creatorCommitteeMemberId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperStatusEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "title",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "documentNumber",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "voteVotingSessionId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "delegatorPaperId",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "delegatorVersion",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "detachedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "agendaItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AgendaItem",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "creatorCommitteeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteeMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "vote",
            "type": {
              "kind": "OBJECT",
              "name": "VotingSession",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "snapshots",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperContentSnapshot",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperContentSnapshotWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperContentSnapshotOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "sponsors",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperSponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperSponsorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperSponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "editors",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperEditor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperEditorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperEditorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "shareCodes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperShareCode",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperShareCodeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperShareCodeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "comments",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionComment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "amendments",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Amendment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "operativeClauseVotes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "OperativeClauseVote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeClauseVoteWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeClauseVoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ResolutionPaperOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "agendaItemId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "creatorCommitteeMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "title",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "documentNumber",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "voteVotingSessionId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "delegatorPaperId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "delegatorVersion",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "detachedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ResolutionPaperWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "agendaItemId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "creatorCommitteeMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperStatusEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "title",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "documentNumber",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "voteVotingSessionId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "delegatorPaperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "delegatorVersion",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "detachedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committee",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "agendaItem",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaItemWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "creatorCommitteeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "vote",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingSessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "snapshots",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperContentSnapshotWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "sponsors",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperSponsorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "editors",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperEditorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "shareCodes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PaperShareCodeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "comments",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionCommentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "amendments",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "operativeClauseVotes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "OperativeClauseVoteWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ResolutionPaperWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ResolutionPaperWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionPaperWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "RollCallSession",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "startedByConferenceUserId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "currentMemberIndex",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "completedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "startedBy",
            "type": {
              "kind": "OBJECT",
              "name": "ConferenceUser",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PresenceEvent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RollCallSessionOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "startedByConferenceUserId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "currentMemberIndex",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "completedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RollCallSessionOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RollCallSessionWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "startedByConferenceUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "currentMemberIndex",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "completedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committee",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "startedBy",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceEventWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RollCallSessionWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RollCallSessionWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RollCallSessionWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "ShareCodePermissionEnum",
        "enumValues": [
          {
            "name": "SPONSOR"
          },
          {
            "name": "EDIT"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ShareCodePermissionEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "ShareCodePermissionEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "ShareCodePermissionEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ShareCodePermissionEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ShareCodePermissionEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ShareCodePermissionEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ShareCodePermissionEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ShareCodePermissionEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "SigningKey",
        "fields": [
          {
            "name": "kid",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "publicKey",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "SnapshotTriggerEnum",
        "enumValues": [
          {
            "name": "SUBMITTED"
          },
          {
            "name": "AMENDMENT_APPLIED"
          },
          {
            "name": "VOTE_CONCLUDED"
          },
          {
            "name": "MANUAL"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SnapshotTriggerEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "SnapshotTriggerEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "SnapshotTriggerEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SnapshotTriggerEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SnapshotTriggerEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SnapshotTriggerEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SnapshotTriggerEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SnapshotTriggerEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "SortingParameter",
        "enumValues": [
          {
            "name": "asc"
          },
          {
            "name": "desc"
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "SpeakerOnList",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "speakersListId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "position",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "overwriteName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "speakersList",
            "type": {
              "kind": "OBJECT",
              "name": "SpeakersList",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakersListWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakersListOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "OBJECT",
              "name": "CommitteeMember",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceMember",
            "type": {
              "kind": "OBJECT",
              "name": "ConferenceMember",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SpeakerOnListOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "speakersListId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "position",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "overwriteName",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakerOnListOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SpeakerOnListWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "speakersListId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "position",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "overwriteName",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "speakersList",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakersListWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakerOnListWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakerOnListWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakerOnListWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "SpeakersList",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "agendaItemId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "type",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakersListCategoryEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "speakingTime",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "timeLeft",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "startTimestamp",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "isClosed",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "phase",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakersListPhaseEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "agendaItem",
            "type": {
              "kind": "OBJECT",
              "name": "AgendaItem",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "speakers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SpeakerOnList",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerOnListWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerOnListOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "SpeakersListCategoryEnum",
        "enumValues": [
          {
            "name": "SPEAKERS_LIST"
          },
          {
            "name": "COMMENT_LIST"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SpeakersListCategoryEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "SpeakersListCategoryEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "SpeakersListCategoryEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListCategoryEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListCategoryEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListCategoryEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListCategoryEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakersListCategoryEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SpeakersListOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "agendaItemId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "speakingTime",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "timeLeft",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "startTimestamp",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "isClosed",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "phase",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakersListOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "SpeakersListPhaseEnum",
        "enumValues": [
          {
            "name": "SPEECH"
          },
          {
            "name": "SPEECH_DONE"
          },
          {
            "name": "QUESTION"
          },
          {
            "name": "ANSWER"
          },
          {
            "name": "ANSWER_DONE"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SpeakersListPhaseEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "SpeakersListPhaseEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "SpeakersListPhaseEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListPhaseEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListPhaseEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListPhaseEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListPhaseEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakersListPhaseEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SpeakersListWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "agendaItemId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakersListCategoryEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "speakingTime",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "timeLeft",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "startTimestamp",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "isClosed",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "phase",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakersListPhaseEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "agendaItem",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaItemWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "speakers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakerOnListWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakersListWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakersListWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "SpeakingFairness",
        "fields": [
          {
            "name": "gini",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Float",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "stdDevSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Float",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "SpeakingTimelineBucket",
        "fields": [
          {
            "name": "bucket",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "totalSeconds",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "StringWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "String",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "String",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "gt",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "gte",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "lt",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "lte",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "like",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "ilike",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "notLike",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "notIlike",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "StringWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "StringWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Subscription",
        "fields": [
          {
            "name": "agendaItems",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AgendaItem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaItemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "agendaItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AgendaItem",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "committees",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Committee",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "committeeMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "CommitteeMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteeMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "conferenceMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceMember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceMemberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "conferences",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Conference",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conference",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conference",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "conferenceUsers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceUser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceUser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "displayDevices",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "DisplayDevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "displayDevice",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DisplayDevice",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "representations",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Representation",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "representation",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Representation",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "speakersLists",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SpeakersList",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakersListWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakersListOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "speakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakersList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "speakerOnLists",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "SpeakerOnList",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerOnListWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerOnListOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "speakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakerOnList",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "users",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "User",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "user",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "User",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PresenceEvent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceEventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "presenceEvent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PresenceEvent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "rollCallSessions",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RollCallSession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollCallSessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "rollCallSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RollCallSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "votingSessions",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingSession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "votingSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "votingVotes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingVote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingVoteWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingVoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "votingVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingVote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "resolutionPapers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionPaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionPaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "resolutionPaper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionPaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "paperEditors",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperEditor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperEditorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperEditorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperEditor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperEditor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "paperSponsors",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperSponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperSponsorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperSponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperSponsor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperSponsor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "paperShareCodes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperShareCode",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperShareCodeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperShareCodeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperShareCode",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperShareCode",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "paperContentSnapshots",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "PaperContentSnapshot",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperContentSnapshotWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PaperContentSnapshotOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "paperContentSnapshot",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperContentSnapshot",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "resolutionComments",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ResolutionComment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionCommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "resolutionComment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ResolutionComment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "amendments",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Amendment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "amendment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "amendmentSponsors",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentSponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentSponsorWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentSponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "amendmentSponsor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentSponsor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "amendmentReviewItems",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmentReviewItem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentReviewItemWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentReviewItemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "amendmentReviewItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentReviewItem",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "operativeClauseVotes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "OperativeClauseVote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeClauseVoteWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeClauseVoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "operativeClauseVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "OperativeClauseVote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "requestTypes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RequestType",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestTypeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestTypeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "requestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RequestType",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "requests",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Request",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "request",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Request",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "instanceLinks",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "InstanceLink",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "InstanceLinkWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "InstanceLinkOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "instanceLink",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "InstanceLink",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "id",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ID",
                    "kind": "SCALAR",
                    "ofType": null
                  }
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "User",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "email",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "familyName",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "givenName",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "locale",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "preferredUsername",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "conferenceMemberships",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceUser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "provisionedDisplayDevices",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "DisplayDevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplayDeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "UserClaims",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "givenName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "familyName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "email",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "preferredUsername",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "locale",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "UserOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "email",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "familyName",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "givenName",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "locale",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "preferredUsername",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "UserOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "UserWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "email",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "familyName",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "givenName",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "locale",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "preferredUsername",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceMemberships",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "provisionedDisplayDevices",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplayDeviceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "UserWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "UserWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "UserWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "VoteChoiceEnum",
        "enumValues": [
          {
            "name": "PRO"
          },
          {
            "name": "CON"
          },
          {
            "name": "ABSTAIN"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VoteChoiceEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "VoteChoiceEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "VoteChoiceEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VoteChoiceEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VoteChoiceEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VoteChoiceEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VoteChoiceEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VoteChoiceEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "VoteOutcomeEntry",
        "fields": [
          {
            "name": "outcome",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "count",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "VotingAlignmentStats",
        "fields": [
          {
            "name": "representation1Id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "representation1Name",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "representation1Alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "representation2Id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "String",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "representation2Name",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "representation2Alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "agreementRate",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Float",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "votesCompared",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "VotingMajorityTypeEnum",
        "enumValues": [
          {
            "name": "SIMPLE"
          },
          {
            "name": "ABSOLUTE"
          },
          {
            "name": "TWO_THIRDS"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingMajorityTypeEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "VotingMajorityTypeEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "VotingMajorityTypeEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingMajorityTypeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingMajorityTypeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingMajorityTypeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingMajorityTypeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingMajorityTypeEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "VotingModeEnum",
        "enumValues": [
          {
            "name": "SHOW_OF_HANDS"
          },
          {
            "name": "ROLL_CALL"
          },
          {
            "name": "DEVICE_BASED"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingModeEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "VotingModeEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "VotingModeEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingModeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingModeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingModeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingModeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingModeEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "VotingOutcomeEnum",
        "enumValues": [
          {
            "name": "ADOPTED"
          },
          {
            "name": "REJECTED"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingOutcomeEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "VotingOutcomeEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "VotingOutcomeEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingOutcomeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingOutcomeEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingOutcomeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingOutcomeEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingOutcomeEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "VotingSession",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "startedByConferenceUserId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "mode",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingModeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "voteName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "majority",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingMajorityTypeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "withAbstentions",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Boolean",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "majorityAmount",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "currentStage",
            "type": {
              "kind": "ENUM",
              "name": "VotingStageEnum",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "votesPro",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "votesCon",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "votesAbstain",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "currentMemberIndex",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Int",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "completedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "outcome",
            "type": {
              "kind": "ENUM",
              "name": "VotingOutcomeEnum",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "deviceVotingWindowSeconds",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "deviceVotingStartedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "committee",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committee",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "startedBy",
            "type": {
              "kind": "OBJECT",
              "name": "ConferenceUser",
              "ofType": null
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceUserOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "votes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingVote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingVoteWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingVoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "limit",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "offset",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingSessionOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "startedByConferenceUserId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "mode",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "voteName",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "majority",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "withAbstentions",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "majorityAmount",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "currentStage",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "votesPro",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "votesCon",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "votesAbstain",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "currentMemberIndex",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "completedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "outcome",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "deviceVotingWindowSeconds",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "deviceVotingStartedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingSessionOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingSessionWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "startedByConferenceUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "mode",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingModeEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "voteName",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "majority",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingMajorityTypeEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "withAbstentions",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "majorityAmount",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "currentStage",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingStageEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votesPro",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votesCon",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votesAbstain",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "currentMemberIndex",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "completedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "outcome",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingOutcomeEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "deviceVotingWindowSeconds",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "deviceVotingStartedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committee",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "startedBy",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceUserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingVoteWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingSessionWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingSessionWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingSessionWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "VotingStageEnum",
        "enumValues": [
          {
            "name": "PRO"
          },
          {
            "name": "CON"
          },
          {
            "name": "ABSTAIN"
          },
          {
            "name": "EVALUATION"
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingStageEnumWhereInputArgument",
        "inputFields": [
          {
            "name": "eq",
            "type": {
              "kind": "ENUM",
              "name": "VotingStageEnum",
              "ofType": null
            }
          },
          {
            "name": "ne",
            "type": {
              "kind": "ENUM",
              "name": "VotingStageEnum",
              "ofType": null
            }
          },
          {
            "name": "in",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingStageEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "notIn",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingStageEnum",
                  "kind": "ENUM",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingStageEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingStageEnumWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingStageEnumWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "VotingVote",
        "fields": [
          {
            "name": "id",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DateTime",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "votingSessionId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ID",
                "kind": "SCALAR",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "vote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VoteChoiceEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "votingSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingSession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingSessionOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteeMember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberWhereInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeMemberOrderInputArgument",
                  "ofType": null
                }
              }
            ]
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingVoteOrderInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "votingSessionId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "vote",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "THEN",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingVoteOrderInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingVoteWhereInputArgument",
        "inputFields": [
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votingSessionId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMemberId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "vote",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VoteChoiceEnumWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votingSession",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingSessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeMemberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingVoteWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingVoteWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingVoteWhereInputArgument",
              "ofType": null
            }
          }
        ]
      }
    ],
    "directives": []
  }
} as IntrospectionQuery;
