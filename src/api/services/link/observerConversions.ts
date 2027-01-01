import { getCountryData } from '#api/db/seedUtils';
import { committeeMemberId, type Mirror } from './mirror';

/**
 * Observer states of a linked DELEGATOR (`docs/plans/delegator-link.md`): DELEGATOR knows them only
 * as non-state actors, so CHASE keeps which NSAs it converted, into which country, and the
 * committee each of their people sits in (`observerConversion`, `observerSeat`). Applied to every
 * mirror before it is written, so a sync finds the converted rows as they are and leaves them:
 *
 * - the NSA's representation becomes the country, as an `OBSERVER`;
 * - its conference seat (the NSA's conference member) goes;
 * - each of its people is a `DELEGATE` on the seat of the committee picked for them, a spectator
 *   until one is picked;
 * - the observer state has a seat in each committee one of its people sits in, under the same id
 *   every time (`committeeMemberId`), so presence, speeches and requests stay with it.
 *
 * Pure, so it is unit tested; the reconcile reads the conversions and writes what comes out.
 */

export interface ObserverConversion {
	/** The NSA's representation, DELEGATOR's role id. */
	id: string;
	alpha2Code: string;
	alpha3Code: string;
	/** The committee picked per person (their conference user id), null while none is. */
	seats: readonly { id: string; committeeId: string | null }[];
}

export function applyObserverConversions({
	mirror,
	conversions
}: {
	mirror: Mirror;
	conversions: readonly ObserverConversion[];
}) {
	const committeeIds = new Set(mirror.committees.map((c) => c.id));
	let representations = mirror.representations;
	let committeeMembers = mirror.committeeMembers;
	let conferenceMembers = mirror.conferenceMembers;
	let conferenceUsers = mirror.conferenceUsers;
	/** Per conversion applied, the people it holds now: their seats are kept, others go. */
	const people = new Map<string, string[]>();
	/** Conversions left out, and why: their NSA stays as DELEGATOR has it. */
	const skipped: { id: string; reason: 'notAnNsa' | 'countryTaken' }[] = [];

	for (const conversion of conversions) {
		const representation = representations.find((r) => r.id === conversion.id);
		if (representation?.type !== 'NSA') {
			skipped.push({ id: conversion.id, reason: 'notAnNsa' });
			continue;
		}
		// a country takes part once: DELEGATOR may have seated it as a nation since
		const taken = representations.some(
			(r) =>
				r.id !== conversion.id &&
				r.alpha2Code === conversion.alpha2Code &&
				r.alpha3Code === conversion.alpha3Code
		);
		if (taken) {
			skipped.push({ id: conversion.id, reason: 'countryTaken' });
			continue;
		}

		representations = representations.map((r) =>
			r.id === conversion.id
				? {
						...r,
						type: 'OBSERVER' as const,
						alpha2Code: conversion.alpha2Code,
						alpha3Code: conversion.alpha3Code,
						regionalGroup: regionalGroupOf(conversion.alpha2Code),
						name: null,
						icon: null
					}
				: r
		);

		const nsaSeats = new Set(
			conferenceMembers.filter((m) => m.representationId === conversion.id).map((m) => m.id)
		);
		conferenceMembers = conferenceMembers.filter((m) => !nsaSeats.has(m.id));

		const committeeOf = new Map(
			conversion.seats
				.filter((seat) => seat.committeeId && committeeIds.has(seat.committeeId))
				.map((seat) => [seat.id, seat.committeeId!])
		);
		const seatedIn = new Set<string>();
		const held: string[] = [];
		conferenceUsers = conferenceUsers.map((user) => {
			if (!user.conferenceMemberId || !nsaSeats.has(user.conferenceMemberId)) return user;
			held.push(user.id);
			const committeeId = committeeOf.get(user.id);
			if (!committeeId) {
				return {
					...user,
					conferenceUserType: 'SPECTATOR' as const,
					conferenceMemberId: null,
					committeeMemberId: null
				};
			}
			seatedIn.add(committeeId);
			return {
				...user,
				conferenceUserType: 'DELEGATE' as const,
				conferenceMemberId: null,
				committeeMemberId: committeeMemberId({ roleId: conversion.id, committeeId })
			};
		});
		people.set(conversion.id, held);

		committeeMembers = [
			...committeeMembers,
			...[...seatedIn].map((committeeId) => ({
				id: committeeMemberId({ roleId: conversion.id, committeeId }),
				committeeId,
				representationId: conversion.id
			}))
		];
	}

	return {
		mirror: { ...mirror, representations, committeeMembers, conferenceMembers, conferenceUsers },
		people,
		skipped
	};
}

function regionalGroupOf(alpha2Code: string) {
	try {
		return getCountryData(alpha2Code).regionalGroup ?? null;
	} catch {
		return null;
	}
}

/** For the link's status: the observer states a sync could not apply, and why. */
export function skippedConversionsWarning({
	title,
	skipped
}: {
	title: string;
	skipped: readonly { id: string; reason: 'notAnNsa' | 'countryTaken' }[];
}) {
	if (skipped.length === 0) return undefined;
	const reasons = {
		notAnNsa: 'DELEGATOR no longer has it as a non-state actor',
		countryTaken: 'its country takes part as a delegation already'
	};
	const parts = skipped.map((s) => `${s.id} (${reasons[s.reason]})`);
	return `${title}: observer states left as non-state actors: ${parts.join('; ')}`;
}
