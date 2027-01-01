/** What the identity provider says about a person, as the user row stores it. */
type NormalizedOIDCClaims = {
	sub: string;
	email?: string;
	locale?: string;
	preferred_username?: string;
	given_name?: string;
	family_name?: string;
};

function asString(value: unknown): string | undefined {
	return typeof value === 'string' ? value : undefined;
}

/**
 * Normalize OIDC claims from different providers into a consistent shape.
 * Logto uses `username` instead of `preferred_username` and `name` instead of `family_name`/`given_name`.
 */
export function normalizeOIDCClaims(claims: Record<string, unknown>): NormalizedOIDCClaims {
	const sub = asString(claims.sub);
	if (!sub) {
		throw new Error('OIDC claim "sub" is missing or invalid');
	}
	const normalized: NormalizedOIDCClaims = {
		sub,
		email: asString(claims.email),
		locale: asString(claims.locale),
		preferred_username: asString(claims.preferred_username),
		given_name: asString(claims.given_name),
		family_name: asString(claims.family_name)
	};

	// Logto: username → preferred_username
	if (!normalized.preferred_username) {
		const username = asString(claims.username);
		if (username) normalized.preferred_username = username;
	}

	// Logto: name → family_name + given_name (split on last space)
	const name = asString(claims.name);
	if ((!normalized.family_name || !normalized.given_name) && name) {
		const parts = name.trim().split(/\s+/);
		if (parts.length >= 2) {
			normalized.given_name = parts.slice(0, -1).join(' ');
			normalized.family_name = parts[parts.length - 1];
		} else {
			normalized.given_name = name;
			normalized.family_name = name;
		}
	}

	return normalized;
}

type ClaimSource = Record<string, unknown> | undefined;

/**
 * Whether the provider says the person's address is not confirmed. The tokens may name different
 * addresses, so only what they say about the one we use counts.
 */
export function emailUnverified({
	user,
	tokens
}: {
	user: { email?: unknown; email_verified?: unknown };
	tokens: ClaimSource[];
}): boolean {
	return [user, ...tokens].some(
		(claims) => claims?.email_verified === false && claims.email === user.email
	);
}

/**
 * The user row a login writes (its id and the fields it refreshes), and the full name the person's conference users take over.
 * Throws when the provider sends no email, which every row needs, or says it is not confirmed: roles
 * and seats go by it.
 */
export function userRowOfClaims({
	claims,
	defaultLocale
}: {
	claims: Record<string, unknown>;
	defaultLocale: string;
}) {
	const normalized = normalizeOIDCClaims(claims);
	if (!normalized.email) {
		throw new Error('OIDC claim "email" is missing');
	}
	if (claims.email_verified === false) {
		throw new Error('The email address is not verified');
	}
	// In lower case, as conference users are stored: the provider may keep the typed spelling
	const email = normalized.email.toLowerCase();
	const fields = {
		locale: normalized.locale ?? defaultLocale,
		preferredUsername: normalized.preferred_username ?? email,
		email,
		familyName: normalized.family_name ?? '',
		givenName: normalized.given_name ?? ''
	};
	const fullName =
		[normalized.given_name, normalized.family_name].filter(Boolean).join(' ').trim() || null;
	return { id: normalized.sub, fields, fullName };
}
