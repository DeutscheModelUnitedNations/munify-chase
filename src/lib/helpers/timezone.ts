/** Whether `timezone` is an IANA name this runtime knows */
export function isKnownTimezone(timezone: string): boolean {
	try {
		new Intl.DateTimeFormat('en', { timeZone: timezone });
		return true;
	} catch {
		return false;
	}
}

/**
 * `timezone` when this runtime knows it, else undefined for the runtime's own. Formatting with a
 * name it doesn't know throws, which would take a whole display down: a display's zone comes from
 * another browser's list, or straight from the API.
 */
export function knownTimezone(timezone: string | null | undefined): string | undefined {
	return timezone && isKnownTimezone(timezone) ? timezone : undefined;
}
