import { classificationTable, dataPolicy } from 'rumble-mcp';

/**
 * What an AI assistant reads of CHASE's API (`docs/mcp.md`). Simplified on purpose: committees,
 * speakers lists, votes and resolution texts are what it is for, so everything is visible except
 * what names or reaches a person (names, email addresses, free notes about someone) and secrets.
 */
export const mcpClassification = classificationTable({
	fallback: 'visible',
	types: {
		User: { redacted: ['email', 'givenName', 'familyName', 'preferredUsername', 'locale'] },
		Conferenceuser: { redacted: ['name', 'userEmail'] },
		Speakeronlist: { redacted: ['overwriteName'] },
		Presenceevent: { redacted: ['note'] },
		Papersharecode: { redacted: ['code'] }
	}
});

export const mcpPolicy = dataPolicy({
	classify: mcpClassification.classify,
	personalScalars: ['EmailAddress', 'PersonName', 'PhoneNumber'],
	personalInputs: ['AddressInput'],
	hiddenQueries: [
		// the caller's own figures and claims, which may be about another conference
		'myStats',
		'currentUserClaims',
		// names and email addresses of everybody, for the scanner
		'identityKeys',
		// an AI call of its own, with free text
		'aiCall',
		// the log is the admins' view of the assistants, not the assistants'
		'mcpAuditEntry',
		'mcpAuditEntries'
	]
});
