import type { schema } from '#api/db/db';

type Member =
	typeof schema.conferenceMember.$inferSelect | typeof schema.committeeMember.$inferSelect;
type Representation = typeof schema.representation.$inferSelect;
type DefaultRepresentation = Pick<Representation, 'id' | 'createdAt' | 'updatedAt' | 'type'>;
type DelegationRepresentation = Pick<Representation, 'icon' | 'name' | 'conferenceId'> & {
	type: (typeof schema.representationType.enumValues)[2];
} & DefaultRepresentation;
type UNRepresentation = Pick<
	Representation,
	'alpha2Code' | 'alpha3Code' | 'regionalGroup' | 'name'
> & {
	type: (typeof schema.representationType.enumValues)[0];
} & DefaultRepresentation;

export function isDelegationMember<
	T extends Partial<Member> & { representation: Partial<Representation> }
>(input: T): input is T & { representation: DelegationRepresentation } {
	// observer states sit and answer the roll call like delegations
	return input.representation.type === 'DELEGATION' || input.representation.type === 'OBSERVER';
}

export function isUNMember<T extends Partial<Member> & { representation: Partial<Representation> }>(
	input: T
): input is T & { representation: UNRepresentation } {
	return input.representation.type === 'UN';
}
