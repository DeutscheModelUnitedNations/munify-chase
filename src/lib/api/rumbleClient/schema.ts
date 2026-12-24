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
            "name": "countryCode",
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
            "name": "postalCode",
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
            "name": "streetAddress",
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
        "name": "AddressInput",
        "inputFields": [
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
            "name": "postalCode",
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
            "name": "streetAddress",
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
        "name": "Agendaitem",
        "fields": [
          {
            "name": "committee",
            "type": {
              "kind": "OBJECT",
              "name": "Committee",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "resolutionPapers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Resolutionpaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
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
                    "name": "Speakerslist",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerslistOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerslistWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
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
        "name": "AgendaitemOrderInputArgument",
        "inputFields": [
          {
            "name": "committeeId",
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
            "name": "id",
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
            "name": "title",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AgendaitemWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AgendaitemWhereInputArgument",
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
              "name": "AgendaitemWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AgendaitemWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "committeeId",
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "resolutionPapers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionpaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "speakersList",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakerslistWhereInputArgument",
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
            "name": "updatedAt",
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
        "name": "AiMessageInput",
        "inputFields": [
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
            "name": "role",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AiMessageRole",
                "kind": "ENUM",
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
            "name": "assistant"
          },
          {
            "name": "system"
          },
          {
            "name": "user"
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "AiResponseType",
        "enumValues": [
          {
            "name": "json"
          },
          {
            "name": "text"
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Amendment",
        "fields": [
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
            "name": "documentNumber",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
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
            "name": "newContent",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "obsoletedByAmendmentId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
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
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "presentedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "proposer",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committeemember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "reviewItemsAsSubject",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Amendmentreviewitem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentreviewitemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentreviewitemWhereInputArgument",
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
                    "name": "Amendmentsponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentsponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentsponsorWhereInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentstatusEnum",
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
              "name": "ID",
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
            "name": "targetPosition",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "type",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmenttypeEnum",
                "kind": "ENUM",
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "AmendmentActivityEntry",
        "fields": [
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
          },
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "AmendmentCountStats",
        "fields": [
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
        "kind": "INPUT_OBJECT",
        "name": "AmendmentOrderInputArgument",
        "inputFields": [
          {
            "name": "createdAt",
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
            "name": "id",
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
            "name": "obsoletedByAmendmentId",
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
            "name": "paperId",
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
            "name": "proposerCommitteeMemberId",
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
            "name": "targetPosition",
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
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
              "ofType": null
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "obsoletedByAmendmentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "paper",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionpaperWhereInputArgument",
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
            "name": "presentedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "proposer",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "reviewItemsAsSubject",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentreviewitemWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "sponsors",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentsponsorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "ENUM",
              "name": "AmendmentstatusEnum",
              "ofType": null
            }
          },
          {
            "name": "targetClauseId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "targetPosition",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "ENUM",
              "name": "AmendmenttypeEnum",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Amendmentreviewitem",
        "fields": [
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
            "name": "aiRewriteReason",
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
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "phase",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "AmendmentreviewphaseEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentreviewitemOrderInputArgument",
        "inputFields": [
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
            "name": "aiRewriteReason",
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
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "phase",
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
            "name": "triggerAmendmentId",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentreviewitemWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentreviewitemWhereInputArgument",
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
              "name": "AmendmentreviewitemWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentreviewitemWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "aiRewriteReason",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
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
              "name": "ResolutionpaperWhereInputArgument",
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
            "name": "phase",
            "type": {
              "kind": "ENUM",
              "name": "AmendmentreviewphaseEnum",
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
            "name": "subjectAmendmentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "triggerAmendmentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "AmendmentreviewphaseEnum",
        "enumValues": [
          {
            "name": "OBSOLESCENCE"
          },
          {
            "name": "RESOLVED"
          },
          {
            "name": "REWRITE"
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Amendmentsponsor",
        "fields": [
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committeemember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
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
        "name": "AmendmentsponsorOrderInputArgument",
        "inputFields": [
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
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "AmendmentsponsorWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentsponsorWhereInputArgument",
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
              "name": "AmendmentsponsorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "AmendmentsponsorWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "amendmentId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "AmendmentstatusEnum",
        "enumValues": [
          {
            "name": "ACCEPTED"
          },
          {
            "name": "CONSENSUS_ADOPTED"
          },
          {
            "name": "PENDING"
          },
          {
            "name": "REJECTED"
          },
          {
            "name": "SUBMITTED"
          },
          {
            "name": "WITHDRAWN"
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "AmendmenttypeEnum",
        "enumValues": [
          {
            "name": "ADD"
          },
          {
            "name": "ALTER_POSITION"
          },
          {
            "name": "ALTER_TEXT"
          },
          {
            "name": "DELETE"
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BigIntWhereInputArgument",
              "ofType": null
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
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "BigInt",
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
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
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
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "BigInt",
              "ofType": null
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
          }
        ]
      },
      {
        "kind": "SCALAR",
        "name": "Boolean"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "BooleanWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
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
            "name": "arrayContained",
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
            "name": "arrayContains",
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
            "name": "arrayOverlaps",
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
            "name": "eq",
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
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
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
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "BusiestCommittee",
        "fields": [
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
        "kind": "SCALAR",
        "name": "Bytes"
      },
      {
        "kind": "OBJECT",
        "name": "ClosestVote",
        "fields": [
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "CommentvisibilityEnum",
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
        "kind": "OBJECT",
        "name": "Committee",
        "fields": [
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
            "name": "activeAgendaItem",
            "type": {
              "kind": "OBJECT",
              "name": "Agendaitem",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "activeAmendment",
            "type": {
              "kind": "OBJECT",
              "name": "Amendment",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "activeDraftResolution",
            "type": {
              "kind": "OBJECT",
              "name": "Resolutionpaper",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "activeRollCallSession",
            "type": {
              "kind": "OBJECT",
              "name": "Rollcallsession",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "activeVotingSession",
            "type": {
              "kind": "OBJECT",
              "name": "Votingsession",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "agendaItems",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Agendaitem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "conference",
            "type": {
              "kind": "OBJECT",
              "name": "Conference",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "displayDevices",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Displaydevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "lastResolutionAdoptionDate",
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
            "name": "members",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Committeemember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                    "name": "Presenceevent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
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
                    "name": "Resolutionpaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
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
                    "name": "Rollcallsession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "stateOfDebate",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommitteestatusEnum",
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
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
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
                    "name": "Votingsession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionWhereInputArgument",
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "CommitteeActivityStats",
        "fields": [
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
        "kind": "INPUT_OBJECT",
        "name": "CommitteeOrderInputArgument",
        "inputFields": [
          {
            "name": "abbreviation",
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
            "name": "activeAmendmentId",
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
            "name": "amendmentSponsoringOpen",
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
            "name": "conferenceId",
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
            "name": "displayRegionalGroups",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "managedByDelegator",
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
            "name": "presentationResolutionFontSize",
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
            "name": "presentationShowRequests",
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
            "name": "stateOfDebate",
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
            "name": "supportReevaluationOpen",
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
            "name": "whiteboardContent",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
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
        "kind": "INPUT_OBJECT",
        "name": "CommitteeWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
              "ofType": null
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
            "name": "abbreviation",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "activeAgendaItem",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaitemWhereInputArgument",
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
            "name": "activeAmendment",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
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
            "name": "activeDraftResolution",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionpaperWhereInputArgument",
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
            "name": "activeRollCallSession",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RollcallsessionWhereInputArgument",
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
            "name": "activeVotingSession",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingsessionWhereInputArgument",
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
            "name": "agendaItems",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaitemWhereInputArgument",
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
            "name": "amendmentSponsoringOpen",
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
            "name": "conference",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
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
            "name": "displayDevices",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplaydeviceWhereInputArgument",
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "managedByDelegator",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "members",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "paperSupportThreshold",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceeventWhereInputArgument",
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
            "name": "presentationResolutionFontSize",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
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
            "name": "presentationShowRequests",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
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
            "name": "resolutionPapers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionpaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "rollCallSessions",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RollcallsessionWhereInputArgument",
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
            "name": "stateOfDebate",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "ENUM",
              "name": "CommitteestatusEnum",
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
            "name": "supportReevaluationOpen",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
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
            "name": "votingSessions",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingsessionWhereInputArgument",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Committeemember",
        "fields": [
          {
            "name": "amendmentSponsorships",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Amendmentsponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentsponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentsponsorWhereInputArgument",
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "createdPapers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Resolutionpaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
          },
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
            "name": "paperSponsorships",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Papersponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersponsorWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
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
                    "name": "Conferenceuser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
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
                    "name": "Votingvote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingvoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingvoteWhereInputArgument",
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
        "name": "CommitteememberOrderInputArgument",
        "inputFields": [
          {
            "name": "committeeId",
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
            "name": "id",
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
            "name": "representationId",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "CommitteememberWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteememberWhereInputArgument",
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
              "name": "CommitteememberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "CommitteememberWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "amendmentSponsorships",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentsponsorWhereInputArgument",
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
            "name": "committeeId",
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
            "name": "createdPapers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutionpaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "paperSponsorships",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PapersponsorWhereInputArgument",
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
            "name": "proposedAmendments",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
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
            "name": "representationId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "users",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "votingVotes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingvoteWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "CommitteestatusEnum",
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
        "kind": "OBJECT",
        "name": "Conference",
        "fields": [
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "displayDevices",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Displaydevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "location",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
            "name": "members",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Conferencemember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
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
                    "name": "Requesttype",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequesttypeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequesttypeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "uniqueConferenceMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Conferencemember",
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
                  "name": "ConferencememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "users",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Conferenceuser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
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
        "name": "ConferenceOrderInputArgument",
        "inputFields": [
          {
            "name": "createdAt",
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
            "name": "id",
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
            "name": "pressWebsite",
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
            "name": "title",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "ConferenceOverview",
        "fields": [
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "ConferenceStats",
        "fields": [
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
              "ofType": null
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
            "name": "committees",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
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
            "name": "displayDevices",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplaydeviceWhereInputArgument",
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "members",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferencememberWhereInputArgument",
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
              "name": "RequesttypeWhereInputArgument",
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
            "name": "title",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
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
            "name": "users",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Conferencemember",
        "fields": [
          {
            "name": "conference",
            "type": {
              "kind": "OBJECT",
              "name": "Conference",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "speakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Speakeronlist",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakeronlistOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakeronlistWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "users",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Conferenceuser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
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
        "name": "ConferencememberOrderInputArgument",
        "inputFields": [
          {
            "name": "conferenceId",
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
            "name": "id",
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
            "name": "representationId",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferencememberWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferencememberWhereInputArgument",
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
              "name": "ConferencememberWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferencememberWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "conferenceId",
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "representation",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RepresentationWhereInputArgument",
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
            "name": "speakerOnList",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakeronlistWhereInputArgument",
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
            "name": "users",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Conferenceuser",
        "fields": [
          {
            "name": "authoredComments",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Resolutioncomment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "committeeMember",
            "type": {
              "kind": "OBJECT",
              "name": "Committeemember",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "conferenceMember",
            "type": {
              "kind": "OBJECT",
              "name": "Conferencemember",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "conferenceUserType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceusertypeEnum",
                "kind": "ENUM",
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
            "name": "currentCheckedInSince",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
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
            "name": "name",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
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
                    "name": "Papereditor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapereditorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapereditorWhereInputArgument",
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
                    "name": "Presenceevent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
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
                    "name": "Presenceevent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "user",
            "type": {
              "kind": "OBJECT",
              "name": "User",
              "ofType": null
            },
            "args": []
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
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceuserOrderInputArgument",
        "inputFields": [
          {
            "name": "cardNumber",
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
            "name": "conferenceUserType",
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
            "name": "id",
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
            "name": "name",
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
            "name": "userEmail",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ConferenceuserWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceuserWhereInputArgument",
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
              "name": "ConferenceuserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ConferenceuserWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "authoredComments",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutioncommentWhereInputArgument",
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
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "conference",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceWhereInputArgument",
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
            "name": "conferenceMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferencememberWhereInputArgument",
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
            "name": "conferenceUserType",
            "type": {
              "kind": "ENUM",
              "name": "ConferenceusertypeEnum",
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "name",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "paperEditorships",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PapereditorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceeventWhereInputArgument",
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
            "name": "triggeredPresenceEvents",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceeventWhereInputArgument",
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
            "name": "user",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "UserWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "userEmail",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "ConferenceusertypeEnum",
        "enumValues": [
          {
            "name": "ADMIN"
          },
          {
            "name": "DELEGATE"
          },
          {
            "name": "NON_STATE_ACTOR"
          },
          {
            "name": "SPECTATOR"
          },
          {
            "name": "TEAM"
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "ContraryStats",
        "fields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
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
            "name": "arrayContained",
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
            "name": "arrayContains",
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
            "name": "arrayOverlaps",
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
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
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
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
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
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "DateWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateWhereInputArgument",
              "ofType": null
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
            "name": "arrayContained",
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
            "name": "arrayContains",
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
            "name": "arrayOverlaps",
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
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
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
            "name": "ilike",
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
                  "name": "Date",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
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
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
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
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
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
            "name": "notLike",
            "type": {
              "kind": "SCALAR",
              "name": "String",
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
            "name": "alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
            "name": "regionalGroup",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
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
            "name": "representationType",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
        "kind": "OBJECT",
        "name": "Displaydevice",
        "fields": [
          {
            "name": "committee",
            "type": {
              "kind": "OBJECT",
              "name": "Committee",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "conference",
            "type": {
              "kind": "OBJECT",
              "name": "Conference",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
              "name": "DisplaydevicelocaleEnum",
              "ofType": null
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
            "name": "name",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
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
            "name": "provisionedBy",
            "type": {
              "kind": "OBJECT",
              "name": "User",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "retiredSecretHashes",
            "type": {
              "kind": "SCALAR",
              "name": "JSON",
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
            "name": "secretHash",
            "type": {
              "kind": "SCALAR",
              "name": "String",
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
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "view",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "DisplaydeviceviewEnum",
                "kind": "ENUM",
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
        "name": "DisplaydeviceOrderInputArgument",
        "inputFields": [
          {
            "name": "committeeId",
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
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "missionControlTiles",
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
            "name": "provisionedByUserId",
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
            "name": "revoked",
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
            "name": "timezone",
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
            "name": "view",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "DisplaydeviceWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplaydeviceWhereInputArgument",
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
              "name": "DisplaydeviceWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "DisplaydeviceWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "committeeId",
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
            "name": "conferenceId",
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
            "name": "id",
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
              "kind": "ENUM",
              "name": "DisplaydevicelocaleEnum",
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
            "name": "name",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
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
            "name": "provisionedByUserId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "revoked",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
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
            "name": "timezone",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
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
            "name": "view",
            "type": {
              "kind": "ENUM",
              "name": "DisplaydeviceviewEnum",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "DisplaydevicelocaleEnum",
        "enumValues": [
          {
            "name": "de"
          },
          {
            "name": "en"
          },
          {
            "name": "pt"
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "DisplaydeviceviewEnum",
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
        "kind": "SCALAR",
        "name": "EmailAddress"
      },
      {
        "kind": "SCALAR",
        "name": "Float"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "FloatWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "FloatWhereInputArgument",
              "ofType": null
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
            "name": "arrayContained",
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
            "name": "arrayContains",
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
            "name": "arrayOverlaps",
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
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "Float",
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
            "name": "ilike",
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
                  "name": "Float",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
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
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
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
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "Float",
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
            "name": "notLike",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "HeartbeatStats",
        "fields": [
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "SCALAR",
        "name": "ID"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "IDWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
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
            "name": "arrayContained",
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
            "name": "arrayContains",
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
            "name": "arrayOverlaps",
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
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            }
          },
          {
            "name": "gt",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            }
          },
          {
            "name": "gte",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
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
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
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
            "name": "like",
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
              "name": "ID",
              "ofType": null
            }
          },
          {
            "name": "lte",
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
            "name": "notIlike",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
            "name": "notLike",
            "type": {
              "kind": "SCALAR",
              "name": "String",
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
            "name": "endDate",
            "type": {
              "kind": "SCALAR",
              "name": "Date",
              "ofType": null
            }
          },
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
            "name": "location",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
        "name": "ImportDataAgendaItem",
        "inputFields": [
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
            "name": "id",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataCommittee",
        "inputFields": [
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
          },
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataCommitteeMember",
        "inputFields": [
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
            "name": "conferenceUserType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "ConferenceusertypeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            }
          },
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
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataRepresentation",
        "inputFields": [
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
          },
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
            "name": "regionalGroup",
            "type": {
              "kind": "ENUM",
              "name": "RegionalgroupEnum",
              "ofType": null
            }
          },
          {
            "name": "representationType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RepresentationtypeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ImportDataRequestType",
        "inputFields": [
          {
            "name": "delegatesOnly",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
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
            "name": "icon",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            }
          },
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Instancelink",
        "fields": [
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
            "name": "lastError",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
            "name": "remoteSigningKeys",
            "type": {
              "kind": "SCALAR",
              "name": "JSON",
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
            "name": "updatedAt",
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
        "name": "InstancelinkOrderInputArgument",
        "inputFields": [
          {
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "remoteSigningKeys",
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
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "InstancelinkWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "InstancelinkWhereInputArgument",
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
              "name": "InstancelinkWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "InstancelinkWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "remoteSigningKeys",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "JSONWhereInputArgument",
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
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "SCALAR",
        "name": "Int"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "IntWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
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
            "name": "arrayContained",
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
            "name": "arrayContains",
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
            "name": "arrayOverlaps",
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
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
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
            "name": "ilike",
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
                  "name": "Int",
                  "kind": "SCALAR",
                  "ofType": null
                }
              }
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
            "name": "isNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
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
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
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
            "name": "notLike",
            "type": {
              "kind": "SCALAR",
              "name": "String",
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "JSONWhereInputArgument",
              "ofType": null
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
            "name": "arrayContained",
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
            "name": "arrayContains",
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
            "name": "arrayOverlaps",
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
            "name": "eq",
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
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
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
            "name": "ne",
            "type": {
              "kind": "SCALAR",
              "name": "JSON",
              "ofType": null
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
        "kind": "SCALAR",
        "name": "Locale"
      },
      {
        "kind": "OBJECT",
        "name": "LongestSpeechToday",
        "fields": [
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
            "name": "longestSpeechToday",
            "type": {
              "kind": "OBJECT",
              "name": "LongestSpeechToday",
              "ofType": null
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "MissionControlRegionSpeakingEntry",
        "fields": [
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
        "kind": "OBJECT",
        "name": "Mutation",
        "fields": [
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
                "name": "consensus",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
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
                "name": "Amendmentsponsor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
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
              },
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "addPaperEditor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Papereditor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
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
            "name": "addPaperSponsor",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Papersponsor",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "committeeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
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
            "name": "addSpeakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Speakeronlist",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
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
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "position",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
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
            "name": "assignDisplayDevice",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Displaydevice",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "committeeId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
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
                "name": "locale",
                "type": {
                  "kind": "ENUM",
                  "name": "DisplaydevicelocaleEnum",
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
                  "name": "DisplaydeviceviewEnum",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "castDeviceVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Votingvote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "committeeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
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
                    "name": "VotechoiceEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              }
            ]
          },
          {
            "name": "clearSpeakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Speakerslist",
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
                  "name": "VotingoutcomeEnum",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "concludeResolutionPaperVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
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
            "name": "createAgendaItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Agendaitem",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "commentListId",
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
                "name": "newContent",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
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
                  "name": "AmendmentstatusEnum",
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
                "name": "targetPosition",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "type",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "AmendmenttypeEnum",
                    "kind": "ENUM",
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
                "name": "abbreviation",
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
              }
            ]
          },
          {
            "name": "createCommitteeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committeemember",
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
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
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
            "name": "createConferenceMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conferencemember",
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
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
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
            "name": "createConferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conferenceuser",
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
                "name": "conferenceUserType",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceusertypeEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              },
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
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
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
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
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
            "name": "createManualSnapshot",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Papercontentsnapshot",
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
            "name": "createPaperShareCode",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Papersharecode",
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
                    "name": "SharecodepermissionEnum",
                    "kind": "ENUM",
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
                "name": "icon",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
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
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
              {
                "name": "type",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "RepresentationtypeEnum",
                    "kind": "ENUM",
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
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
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
            "name": "createRequestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Requesttype",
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
                "name": "delegatesOnly",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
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
            "name": "createResolutionComment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutioncomment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "clauseId",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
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
                  "name": "CommentvisibilityEnum",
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
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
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
                "name": "creatorCommitteeMemberId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "id",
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
                  "name": "PaperstatusEnum",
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
            "name": "deletePresenceEvent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Presenceevent",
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
            "name": "insertPresenceEvent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Presenceevent",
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
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "markerType",
                "type": {
                  "kind": "ENUM",
                  "name": "PresenceeventmarkerEnum",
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
                "name": "timestamp",
                "type": {
                  "kind": "SCALAR",
                  "name": "DateTime",
                  "ofType": null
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
            "name": "linkOperativeClauseVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Operativeclausevote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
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
            "name": "moveSpeakerToPosition",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Speakeronlist",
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
            "name": "recordNsaCheckIn",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Presenceevent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "code",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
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
                "name": "conferenceUserId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "id",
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
                "name": "Presenceevent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "code",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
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
                "name": "conferenceUserId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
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
            "name": "registerDisplayDevice",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Displaydevice",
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
            "name": "removeSpeakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Speakerslist",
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
          },
          {
            "name": "resetDisplayDevicePairing",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Displaydevice",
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
            "name": "restorePaperFromSnapshot",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Papercontentsnapshot",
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
            "name": "selfAddToSpeakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Speakeronlist",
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
                "name": "Speakerslist",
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
                "name": "amendmentId",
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
                "name": "amendmentSponsoringOpen",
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
                "name": "currentOperativeIndex",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "supportReevaluationOpen",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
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
                "name": "Displaydevice",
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
            "name": "setPresenceForCommitteeMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Committeemember",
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
            "name": "setRollCallSessionIndex",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Rollcallsession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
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
              },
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
            "name": "setVoteForMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Votingvote",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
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
                    "name": "VotechoiceEnum",
                    "kind": "ENUM",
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
                "name": "Rollcallsession",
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
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "startVotingSession",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Votingsession",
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
                "name": "currentStage",
                "type": {
                  "kind": "ENUM",
                  "name": "VotingstageEnum",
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
              },
              {
                "name": "id",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
              {
                "name": "majority",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingmajoritytypeEnum",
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
                "name": "mode",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "VotingmodeEnum",
                    "kind": "ENUM",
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
                "name": "withAbstentions",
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
                "name": "aiRewriteReason",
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
                "name": "phase",
                "type": {
                  "kind": "ENUM",
                  "name": "AmendmentreviewphaseEnum",
                  "ofType": null
                }
              },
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
                "name": "abbreviation",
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
                "name": "displayRegionalGroups",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
                  "ofType": null
                }
              },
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
                "name": "presentationLayout",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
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
                "name": "presentationRootFontSize",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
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
                "name": "stateOfDebate",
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
                  "name": "CommitteestatusEnum",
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
                "name": "whiteboardContent",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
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
                "name": "location",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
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
                "name": "startDate",
                "type": {
                  "kind": "SCALAR",
                  "name": "Date",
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
            "name": "updateConferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conferenceuser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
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
                "name": "conferenceUserType",
                "type": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "ConferenceusertypeEnum",
                    "kind": "ENUM",
                    "ofType": null
                  }
                }
              },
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
              }
            ]
          },
          {
            "name": "updatePresenceEvent",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Presenceevent",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "committeeId",
                "type": {
                  "kind": "SCALAR",
                  "name": "ID",
                  "ofType": null
                }
              },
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
                "name": "note",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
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
                "name": "timestamp",
                "type": {
                  "kind": "SCALAR",
                  "name": "DateTime",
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
                "name": "Requesttype",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "delegatesOnly",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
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
                "name": "icon",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
                  "ofType": null
                }
              },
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
                "name": "priority",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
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
            "name": "updateResolutionComment",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutioncomment",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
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
            "name": "updateResolutionPaper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "deployConfetti",
                "type": {
                  "kind": "SCALAR",
                  "name": "Boolean",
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
                "name": "status",
                "type": {
                  "kind": "ENUM",
                  "name": "PaperstatusEnum",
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
            "name": "updateSpeakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Speakeronlist",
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
            "name": "updateSpeakersList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Speakerslist",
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
                  "name": "SpeakerslistphaseEnum",
                  "ofType": null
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
                "name": "timeLeft",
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
                "name": "Votingsession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "currentMemberIndex",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
              {
                "name": "currentStage",
                "type": {
                  "kind": "ENUM",
                  "name": "VotingstageEnum",
                  "ofType": null
                }
              },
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
                "name": "votesAbstain",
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
                "name": "votesPro",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "NsaCard",
        "fields": [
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
            "name": "nsaIcon",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "Operativeclausevote",
        "fields": [
          {
            "name": "clauseId",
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
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "vote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Votingsession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "OperativeclausevoteOrderInputArgument",
        "inputFields": [
          {
            "name": "clauseId",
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
            "name": "id",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "OperativeclausevoteWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "OperativeclausevoteWhereInputArgument",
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
              "name": "OperativeclausevoteWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "OperativeclausevoteWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "clauseId",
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
            "name": "id",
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
              "name": "ResolutionpaperWhereInputArgument",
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
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "vote",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingsessionWhereInputArgument",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "PaperSponsorStats",
        "fields": [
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
        "kind": "OBJECT",
        "name": "Papercontentsnapshot",
        "fields": [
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
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "trigger",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SnapshottriggerEnum",
                "kind": "ENUM",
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PapercontentsnapshotOrderInputArgument",
        "inputFields": [
          {
            "name": "content",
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
            "name": "id",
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
            "name": "trigger",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PapercontentsnapshotWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PapercontentsnapshotWhereInputArgument",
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
              "name": "PapercontentsnapshotWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PapercontentsnapshotWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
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
              "name": "ResolutionpaperWhereInputArgument",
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
            "name": "trigger",
            "type": {
              "kind": "ENUM",
              "name": "SnapshottriggerEnum",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Papereditor",
        "fields": [
          {
            "name": "conferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conferenceuser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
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
        "name": "PapereditorOrderInputArgument",
        "inputFields": [
          {
            "name": "conferenceUserId",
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
            "name": "id",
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
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PapereditorWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PapereditorWhereInputArgument",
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
              "name": "PapereditorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PapereditorWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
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
              "name": "ResolutionpaperWhereInputArgument",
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
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Papersharecode",
        "fields": [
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
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "permission",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SharecodepermissionEnum",
                "kind": "ENUM",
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PapersharecodeOrderInputArgument",
        "inputFields": [
          {
            "name": "code",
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
            "name": "id",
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
            "name": "permission",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PapersharecodeWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PapersharecodeWhereInputArgument",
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
              "name": "PapersharecodeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PapersharecodeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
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
              "name": "ResolutionpaperWhereInputArgument",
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
            "name": "permission",
            "type": {
              "kind": "ENUM",
              "name": "SharecodepermissionEnum",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Papersponsor",
        "fields": [
          {
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committeemember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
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
        "name": "PapersponsorOrderInputArgument",
        "inputFields": [
          {
            "name": "committeeMemberId",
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
            "name": "id",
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
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PapersponsorWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PapersponsorWhereInputArgument",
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
              "name": "PapersponsorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PapersponsorWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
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
              "name": "ResolutionpaperWhereInputArgument",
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
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "PaperstatusEnum",
        "enumValues": [
          {
            "name": "AMENDMENT_PHASE"
          },
          {
            "name": "DRAFT_RESOLUTION"
          },
          {
            "name": "FINAL"
          },
          {
            "name": "SUBMITTED"
          },
          {
            "name": "VOTING_PHASE"
          },
          {
            "name": "WORKING_PAPER"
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "PersonalAttendanceStats",
        "fields": [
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
        "kind": "OBJECT",
        "name": "PersonalSpeakingStats",
        "fields": [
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
        "kind": "OBJECT",
        "name": "PersonalStats",
        "fields": [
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "PersonalVotingStats",
        "fields": [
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
        "name": "Presenceevent",
        "fields": [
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "conferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conferenceuser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "note",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
            "name": "rollCallSession",
            "type": {
              "kind": "OBJECT",
              "name": "Rollcallsession",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "triggeredBy",
            "type": {
              "kind": "OBJECT",
              "name": "Conferenceuser",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "type",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PresenceeventmarkerEnum",
                "kind": "ENUM",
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
        "name": "PresenceeventOrderInputArgument",
        "inputFields": [
          {
            "name": "committeeId",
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
            "name": "id",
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
            "name": "present",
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
            "name": "triggeredByConferenceUserId",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "PresenceeventWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PresenceeventWhereInputArgument",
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
              "name": "PresenceeventWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "PresenceeventWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceUser",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "present",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "rollCallSession",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RollcallsessionWhereInputArgument",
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
            "name": "triggeredBy",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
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
            "name": "type",
            "type": {
              "kind": "ENUM",
              "name": "PresenceeventmarkerEnum",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "PresenceeventmarkerEnum",
        "enumValues": [
          {
            "name": "AUTO_SWITCH"
          },
          {
            "name": "MANUAL"
          },
          {
            "name": "NSA_SCAN"
          },
          {
            "name": "ROLL_CALL"
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Query",
        "fields": [
          {
            "name": "agendaItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Agendaitem",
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
            "name": "agendaItems",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Agendaitem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemWhereInputArgument",
                  "ofType": null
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
                "name": "maxTokens",
                "type": {
                  "kind": "SCALAR",
                  "name": "Int",
                  "ofType": null
                }
              },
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
                "name": "responseJSONSchema",
                "type": {
                  "kind": "SCALAR",
                  "name": "String",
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
                "name": "temperature",
                "type": {
                  "kind": "SCALAR",
                  "name": "Float",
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
            "name": "amendmentReviewItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendmentreviewitem",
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
                    "name": "Amendmentreviewitem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentreviewitemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentreviewitemWhereInputArgument",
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
                "name": "Amendmentsponsor",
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
                    "name": "Amendmentsponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentsponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentsponsorWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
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
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committeemember",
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
                    "name": "Committeemember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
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
            "name": "conferenceMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conferencemember",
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
                    "name": "Conferencemember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberWhereInputArgument",
                  "ofType": null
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
            "name": "conferenceUser",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conferenceuser",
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
                    "name": "Conferenceuser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "displayDevice",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Displaydevice",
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
                    "name": "Displaydevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "instanceLink",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Instancelink",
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
                    "name": "Instancelink",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "InstancelinkOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "InstancelinkWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "operativeClauseVote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Operativeclausevote",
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
                    "name": "Operativeclausevote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeclausevoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeclausevoteWhereInputArgument",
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
                "name": "Papercontentsnapshot",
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
                    "name": "Papercontentsnapshot",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapercontentsnapshotOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapercontentsnapshotWhereInputArgument",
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
                "name": "Papereditor",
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
                    "name": "Papereditor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapereditorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapereditorWhereInputArgument",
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
                "name": "Papersharecode",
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
                    "name": "Papersharecode",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersharecodeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersharecodeWhereInputArgument",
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
                "name": "Papersponsor",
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
                    "name": "Papersponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersponsorWhereInputArgument",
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
                "name": "Presenceevent",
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
                    "name": "Presenceevent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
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
            "name": "requestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Requesttype",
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
                    "name": "Requesttype",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequesttypeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequesttypeWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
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
                "name": "Resolutioncomment",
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
                    "name": "Resolutioncomment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentWhereInputArgument",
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
                "name": "Resolutionpaper",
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
                    "name": "Resolutionpaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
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
                "name": "Rollcallsession",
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
                    "name": "Rollcallsession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionWhereInputArgument",
                  "ofType": null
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
            "name": "speakerOnList",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Speakeronlist",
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
                    "name": "Speakeronlist",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakeronlistOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakeronlistWhereInputArgument",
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
                "name": "Speakerslist",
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
                    "name": "Speakerslist",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerslistOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerslistWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserWhereInputArgument",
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
                "name": "Votingsession",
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
                    "name": "Votingsession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionWhereInputArgument",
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
                "name": "Votingvote",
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
                    "name": "Votingvote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingvoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingvoteWhereInputArgument",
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
            "name": "documentNumber",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "RegionalStats",
        "fields": [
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
        "kind": "ENUM",
        "name": "RegionalgroupEnum",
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
        "kind": "OBJECT",
        "name": "Representation",
        "fields": [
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
            "name": "committeeMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Committeemember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "conferenceMembers",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Conferencemember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "icon",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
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
            "name": "name",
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
              "name": "RegionalgroupEnum",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "type",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RepresentationtypeEnum",
                "kind": "ENUM",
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RepresentationOrderInputArgument",
        "inputFields": [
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
            "name": "conferenceId",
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
            "name": "icon",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "name",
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
            "name": "type",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "RepresentationTypeSpeakingEntry",
        "fields": [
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RepresentationWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RepresentationWhereInputArgument",
              "ofType": null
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
            "name": "committeeMembers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "conferenceId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "conferenceMembers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferencememberWhereInputArgument",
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
            "name": "icon",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "name",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "regionalGroup",
            "type": {
              "kind": "ENUM",
              "name": "RegionalgroupEnum",
              "ofType": null
            }
          },
          {
            "name": "type",
            "type": {
              "kind": "ENUM",
              "name": "RepresentationtypeEnum",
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
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "RepresentationtypeEnum",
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
        "kind": "OBJECT",
        "name": "Request",
        "fields": [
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "committeeMember",
            "type": {
              "kind": "OBJECT",
              "name": "Committeemember",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "conferenceMember",
            "type": {
              "kind": "OBJECT",
              "name": "Conferencemember",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "conferenceUser",
            "type": {
              "kind": "OBJECT",
              "name": "Conferenceuser",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "requestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Requesttype",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequesttypeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequesttypeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "resolvedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "resolvedBy",
            "type": {
              "kind": "OBJECT",
              "name": "Conferenceuser",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "RequeststatusEnum",
                "kind": "ENUM",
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RequestOrderInputArgument",
        "inputFields": [
          {
            "name": "committeeId",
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
            "name": "conferenceUserId",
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
            "name": "id",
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
            "name": "resolvedAt",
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
            "name": "status",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RequestWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequestWhereInputArgument",
              "ofType": null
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
            "name": "committee",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteeWhereInputArgument",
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
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "conferenceMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferencememberWhereInputArgument",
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
            "name": "conferenceUser",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "requestType",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "RequesttypeWhereInputArgument",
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
            "name": "resolvedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "resolvedBy",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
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
            "name": "status",
            "type": {
              "kind": "ENUM",
              "name": "RequeststatusEnum",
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
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "RequeststatusEnum",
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
        "kind": "OBJECT",
        "name": "Requesttype",
        "fields": [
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "icon",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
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
        "name": "RequesttypeOrderInputArgument",
        "inputFields": [
          {
            "name": "conferenceId",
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
            "name": "delegatesOnly",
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
            "name": "icon",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "priority",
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
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RequesttypeWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequesttypeWhereInputArgument",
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
              "name": "RequesttypeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RequesttypeWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "conferenceId",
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
            "name": "delegatesOnly",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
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
            "name": "icon",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "priority",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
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
            "name": "showOnPresentation",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "ResolutionFunnelEntry",
        "fields": [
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
          },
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "OBJECT",
        "name": "Resolutioncomment",
        "fields": [
          {
            "name": "author",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conferenceuser",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "clauseId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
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
            "name": "paper",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Resolutionpaper",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "parent",
            "type": {
              "kind": "OBJECT",
              "name": "Resolutioncomment",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "replies",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Resolutioncomment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "visibility",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "CommentvisibilityEnum",
                "kind": "ENUM",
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
        "name": "ResolutioncommentOrderInputArgument",
        "inputFields": [
          {
            "name": "authorConferenceUserId",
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
            "name": "content",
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
            "name": "id",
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
            "name": "parentCommentId",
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
            "name": "visibility",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ResolutioncommentWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ResolutioncommentWhereInputArgument",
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
              "name": "ResolutioncommentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ResolutioncommentWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "author",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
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
            "name": "clauseId",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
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
              "name": "ResolutionpaperWhereInputArgument",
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
            "name": "parent",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutioncommentWhereInputArgument",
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
            "name": "replies",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutioncommentWhereInputArgument",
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
            "name": "visibility",
            "type": {
              "kind": "ENUM",
              "name": "CommentvisibilityEnum",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Resolutionpaper",
        "fields": [
          {
            "name": "agendaItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Agendaitem",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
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
                    "name": "Resolutioncomment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentWhereInputArgument",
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "creatorCommitteeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committeemember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "delegatorPaperId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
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
            "name": "documentNumber",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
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
                    "name": "Papereditor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapereditorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapereditorWhereInputArgument",
                  "ofType": null
                }
              }
            ]
          },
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
            "name": "operativeClauseVotes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Operativeclausevote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeclausevoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeclausevoteWhereInputArgument",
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
                    "name": "Papersharecode",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersharecodeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersharecodeWhereInputArgument",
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
                    "name": "Papercontentsnapshot",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapercontentsnapshotOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapercontentsnapshotWhereInputArgument",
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
                    "name": "Papersponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersponsorWhereInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "status",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "PaperstatusEnum",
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
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "vote",
            "type": {
              "kind": "OBJECT",
              "name": "Votingsession",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionWhereInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "voteVotingSessionId",
            "type": {
              "kind": "SCALAR",
              "name": "ID",
              "ofType": null
            },
            "args": []
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ResolutionpaperOrderInputArgument",
        "inputFields": [
          {
            "name": "agendaItemId",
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
            "name": "createdAt",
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
            "name": "documentNumber",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "updatedAt",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "ResolutionpaperWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ResolutionpaperWhereInputArgument",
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
              "name": "ResolutionpaperWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "ResolutionpaperWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "agendaItem",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaitemWhereInputArgument",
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
            "name": "amendments",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AmendmentWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "comments",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ResolutioncommentWhereInputArgument",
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
            "name": "committeeId",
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
            "name": "creatorCommitteeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "delegatorPaperId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "documentNumber",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "editors",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PapereditorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "operativeClauseVotes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "OperativeclausevoteWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "shareCodes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PapersharecodeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "snapshots",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PapercontentsnapshotWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "sponsors",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PapersponsorWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "status",
            "type": {
              "kind": "ENUM",
              "name": "PaperstatusEnum",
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
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "vote",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingsessionWhereInputArgument",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Rollcallsession",
        "fields": [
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "completedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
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
            "name": "presenceEvents",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Presenceevent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventWhereInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "startedBy",
            "type": {
              "kind": "OBJECT",
              "name": "Conferenceuser",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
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
        "name": "RollcallsessionOrderInputArgument",
        "inputFields": [
          {
            "name": "committeeId",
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
            "name": "createdAt",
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
            "name": "id",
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
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "RollcallsessionWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RollcallsessionWhereInputArgument",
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
              "name": "RollcallsessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "RollcallsessionWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "presenceEvents",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "PresenceeventWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "startedBy",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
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
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "SharecodepermissionEnum",
        "enumValues": [
          {
            "name": "EDIT"
          },
          {
            "name": "SPONSOR"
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
        "name": "SnapshottriggerEnum",
        "enumValues": [
          {
            "name": "AMENDMENT_APPLIED"
          },
          {
            "name": "MANUAL"
          },
          {
            "name": "SUBMITTED"
          },
          {
            "name": "VOTE_CONCLUDED"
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
        "name": "Speakeronlist",
        "fields": [
          {
            "name": "committeeMember",
            "type": {
              "kind": "OBJECT",
              "name": "Committeemember",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "conferenceMember",
            "type": {
              "kind": "OBJECT",
              "name": "Conferencemember",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "overwriteName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
            "name": "speakersList",
            "type": {
              "kind": "OBJECT",
              "name": "Speakerslist",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerslistOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerslistWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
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
        "name": "SpeakeronlistOrderInputArgument",
        "inputFields": [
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
            "name": "createdAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "position",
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
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SpeakeronlistWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakeronlistWhereInputArgument",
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
              "name": "SpeakeronlistWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakeronlistWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "conferenceMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferencememberWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "position",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "speakersList",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakerslistWhereInputArgument",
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
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Speakerslist",
        "fields": [
          {
            "name": "agendaItem",
            "type": {
              "kind": "OBJECT",
              "name": "Agendaitem",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
                "name": "SpeakerslistphaseEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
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
                    "name": "Speakeronlist",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakeronlistOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakeronlistWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "startTimestamp",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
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
            "name": "type",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "SpeakerslistcategoryEnum",
                "kind": "ENUM",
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SpeakerslistOrderInputArgument",
        "inputFields": [
          {
            "name": "agendaItemId",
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
            "name": "id",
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
            "name": "speakingTime",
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
            "name": "timeLeft",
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
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "SpeakerslistWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakerslistWhereInputArgument",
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
              "name": "SpeakerslistWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "SpeakerslistWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "agendaItem",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "AgendaitemWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
              "kind": "ENUM",
              "name": "SpeakerslistphaseEnum",
              "ofType": null
            }
          },
          {
            "name": "speakers",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "SpeakeronlistWhereInputArgument",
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
            "name": "startTimestamp",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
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
            "name": "type",
            "type": {
              "kind": "ENUM",
              "name": "SpeakerslistcategoryEnum",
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
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "SpeakerslistcategoryEnum",
        "enumValues": [
          {
            "name": "COMMENT_LIST"
          },
          {
            "name": "SPEAKERS_LIST"
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "SpeakerslistphaseEnum",
        "enumValues": [
          {
            "name": "ANSWER"
          },
          {
            "name": "ANSWER_DONE"
          },
          {
            "name": "QUESTION"
          },
          {
            "name": "SPEECH"
          },
          {
            "name": "SPEECH_DONE"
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
        "kind": "SCALAR",
        "name": "String"
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "StringWhereInputArgument",
        "inputFields": [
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
              "ofType": null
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
            "name": "arrayContained",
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
            "name": "arrayContains",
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
            "name": "arrayOverlaps",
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
            "name": "eq",
            "type": {
              "kind": "SCALAR",
              "name": "String",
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
            "name": "ilike",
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
            "name": "isNotNull",
            "type": {
              "kind": "SCALAR",
              "name": "Boolean",
              "ofType": null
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
            "name": "like",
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
            "name": "ne",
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
            "name": "notLike",
            "type": {
              "kind": "SCALAR",
              "name": "String",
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
            "name": "agendaItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Agendaitem",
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
            "name": "agendaItems",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Agendaitem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AgendaitemWhereInputArgument",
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
            "name": "amendmentReviewItem",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Amendmentreviewitem",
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
                    "name": "Amendmentreviewitem",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentreviewitemOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentreviewitemWhereInputArgument",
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
                "name": "Amendmentsponsor",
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
                    "name": "Amendmentsponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentsponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentsponsorWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "AmendmentWhereInputArgument",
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
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committeemember",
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
                    "name": "Committeemember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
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
            "name": "conferenceMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Conferencemember",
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
                    "name": "Conferencemember",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferencememberWhereInputArgument",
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
                "name": "Conferenceuser",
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
                    "name": "Conferenceuser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceWhereInputArgument",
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
                "name": "Displaydevice",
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
                    "name": "Displaydevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceWhereInputArgument",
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
                "name": "Instancelink",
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
                    "name": "Instancelink",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "InstancelinkOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "InstancelinkWhereInputArgument",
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
                "name": "Operativeclausevote",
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
                    "name": "Operativeclausevote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeclausevoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "OperativeclausevoteWhereInputArgument",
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
                "name": "Papercontentsnapshot",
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
                    "name": "Papercontentsnapshot",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapercontentsnapshotOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapercontentsnapshotWhereInputArgument",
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
                "name": "Papereditor",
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
                    "name": "Papereditor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapereditorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapereditorWhereInputArgument",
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
                "name": "Papersharecode",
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
                    "name": "Papersharecode",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersharecodeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersharecodeWhereInputArgument",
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
                "name": "Papersponsor",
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
                    "name": "Papersponsor",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersponsorOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PapersponsorWhereInputArgument",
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
                "name": "Presenceevent",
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
                    "name": "Presenceevent",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "PresenceeventWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RepresentationWhereInputArgument",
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
            "name": "requestType",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Requesttype",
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
                    "name": "Requesttype",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequesttypeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequesttypeWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RequestWhereInputArgument",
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
                "name": "Resolutioncomment",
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
                    "name": "Resolutioncomment",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutioncommentWhereInputArgument",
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
                "name": "Resolutionpaper",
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
                    "name": "Resolutionpaper",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ResolutionpaperWhereInputArgument",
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
                "name": "Rollcallsession",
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
                    "name": "Rollcallsession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "RollcallsessionWhereInputArgument",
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
                "name": "Speakeronlist",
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
                    "name": "Speakeronlist",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakeronlistOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakeronlistWhereInputArgument",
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
                "name": "Speakerslist",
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
                    "name": "Speakerslist",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerslistOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "SpeakerslistWhereInputArgument",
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
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "UserWhereInputArgument",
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
                "name": "Votingsession",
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
                    "name": "Votingsession",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionWhereInputArgument",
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
                "name": "Votingvote",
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
                    "name": "Votingvote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingvoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingvoteWhereInputArgument",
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
        "name": "User",
        "fields": [
          {
            "name": "conferenceMemberships",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Conferenceuser",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "email",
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
            "name": "provisionedDisplayDevices",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Displaydevice",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "DisplaydeviceWhereInputArgument",
                  "ofType": null
                }
              }
            ]
          },
          {
            "name": "updatedAt",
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
        "kind": "OBJECT",
        "name": "UserClaims",
        "fields": [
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
            "name": "familyName",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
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
            "name": "createdAt",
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
            "name": "id",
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
            "name": "updatedAt",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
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
            "name": "NOT",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "UserWhereInputArgument",
              "ofType": null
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
            "name": "conferenceMemberships",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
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
            "name": "email",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "StringWhereInputArgument",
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
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "provisionedDisplayDevices",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DisplaydeviceWhereInputArgument",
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
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "VoteOutcomeEntry",
        "fields": [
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
          },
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "ENUM",
        "name": "VotechoiceEnum",
        "enumValues": [
          {
            "name": "ABSTAIN"
          },
          {
            "name": "CON"
          },
          {
            "name": "PRO"
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "VotingAlignmentStats",
        "fields": [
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
            "name": "representation1Alpha2Code",
            "type": {
              "kind": "SCALAR",
              "name": "String",
              "ofType": null
            },
            "args": []
          },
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
            "name": "representation2Alpha2Code",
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
        "name": "VotingmajoritytypeEnum",
        "enumValues": [
          {
            "name": "ABSOLUTE"
          },
          {
            "name": "SIMPLE"
          },
          {
            "name": "TWO_THIRDS"
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "VotingmodeEnum",
        "enumValues": [
          {
            "name": "DEVICE_BASED"
          },
          {
            "name": "ROLL_CALL"
          },
          {
            "name": "SHOW_OF_HANDS"
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "VotingoutcomeEnum",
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
        "kind": "OBJECT",
        "name": "Votingsession",
        "fields": [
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
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteeWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "completedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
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
            "name": "currentStage",
            "type": {
              "kind": "ENUM",
              "name": "VotingstageEnum",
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
            "name": "deviceVotingWindowSeconds",
            "type": {
              "kind": "SCALAR",
              "name": "Int",
              "ofType": null
            },
            "args": []
          },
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
            "name": "majority",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingmajoritytypeEnum",
                "kind": "ENUM",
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
            "name": "mode",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotingmodeEnum",
                "kind": "ENUM",
                "ofType": null
              }
            },
            "args": []
          },
          {
            "name": "outcome",
            "type": {
              "kind": "ENUM",
              "name": "VotingoutcomeEnum",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "startedBy",
            "type": {
              "kind": "OBJECT",
              "name": "Conferenceuser",
              "ofType": null
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "ConferenceuserWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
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
            "name": "votes",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "kind": "LIST",
                "ofType": {
                  "kind": "NON_NULL",
                  "ofType": {
                    "name": "Votingvote",
                    "kind": "OBJECT",
                    "ofType": null
                  }
                }
              }
            },
            "args": [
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
              },
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingvoteOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingvoteWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingsessionOrderInputArgument",
        "inputFields": [
          {
            "name": "committeeId",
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
            "name": "createdAt",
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
            "name": "currentStage",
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
            "name": "deviceVotingWindowSeconds",
            "type": {
              "kind": "ENUM",
              "name": "SortingParameter",
              "ofType": null
            }
          },
          {
            "name": "id",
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
            "name": "majorityAmount",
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
            "name": "outcome",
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
            "name": "updatedAt",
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
            "name": "votesAbstain",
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
            "name": "votesPro",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingsessionWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingsessionWhereInputArgument",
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
              "name": "VotingsessionWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingsessionWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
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
            "name": "committeeId",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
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
            "name": "currentStage",
            "type": {
              "kind": "ENUM",
              "name": "VotingstageEnum",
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
            "name": "deviceVotingWindowSeconds",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "majority",
            "type": {
              "kind": "ENUM",
              "name": "VotingmajoritytypeEnum",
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
            "name": "mode",
            "type": {
              "kind": "ENUM",
              "name": "VotingmodeEnum",
              "ofType": null
            }
          },
          {
            "name": "outcome",
            "type": {
              "kind": "ENUM",
              "name": "VotingoutcomeEnum",
              "ofType": null
            }
          },
          {
            "name": "startedBy",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "ConferenceuserWhereInputArgument",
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
            "name": "updatedAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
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
            "name": "votes",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingvoteWhereInputArgument",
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
            "name": "votesCon",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IntWhereInputArgument",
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
            "name": "withAbstentions",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "BooleanWhereInputArgument",
              "ofType": null
            }
          }
        ]
      },
      {
        "kind": "ENUM",
        "name": "VotingstageEnum",
        "enumValues": [
          {
            "name": "ABSTAIN"
          },
          {
            "name": "CON"
          },
          {
            "name": "EVALUATION"
          },
          {
            "name": "PRO"
          }
        ]
      },
      {
        "kind": "OBJECT",
        "name": "Votingvote",
        "fields": [
          {
            "name": "committeeMember",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "Committeemember",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "CommitteememberWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
            "name": "updatedAt",
            "type": {
              "kind": "SCALAR",
              "name": "DateTime",
              "ofType": null
            },
            "args": []
          },
          {
            "name": "vote",
            "type": {
              "kind": "NON_NULL",
              "ofType": {
                "name": "VotechoiceEnum",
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
                "name": "Votingsession",
                "kind": "OBJECT",
                "ofType": null
              }
            },
            "args": [
              {
                "name": "orderBy",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionOrderInputArgument",
                  "ofType": null
                }
              },
              {
                "name": "where",
                "type": {
                  "kind": "INPUT_OBJECT",
                  "name": "VotingsessionWhereInputArgument",
                  "ofType": null
                }
              }
            ]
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
          }
        ],
        "interfaces": []
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingvoteOrderInputArgument",
        "inputFields": [
          {
            "name": "committeeMemberId",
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
            "name": "id",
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
            "name": "vote",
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
          }
        ]
      },
      {
        "kind": "INPUT_OBJECT",
        "name": "VotingvoteWhereInputArgument",
        "inputFields": [
          {
            "name": "AND",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingvoteWhereInputArgument",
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
              "name": "VotingvoteWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "OR",
            "type": {
              "kind": "LIST",
              "ofType": {
                "kind": "NON_NULL",
                "ofType": {
                  "name": "VotingvoteWhereInputArgument",
                  "kind": "INPUT_OBJECT",
                  "ofType": null
                }
              }
            }
          },
          {
            "name": "committeeMember",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "CommitteememberWhereInputArgument",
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
            "name": "createdAt",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "DateTimeWhereInputArgument",
              "ofType": null
            }
          },
          {
            "name": "id",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "IDWhereInputArgument",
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
            "name": "vote",
            "type": {
              "kind": "ENUM",
              "name": "VotechoiceEnum",
              "ofType": null
            }
          },
          {
            "name": "votingSession",
            "type": {
              "kind": "INPUT_OBJECT",
              "name": "VotingsessionWhereInputArgument",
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
          }
        ]
      }
    ],
    "directives": []
  }
} as IntrospectionQuery;
