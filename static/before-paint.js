// Runs before the first paint (src/app.html), as a file because the Content-Security-Policy allows
// no inline scripts of ours.

// Set data-theme before first paint to avoid a flash of the wrong theme.
// Mirrors the logic in src/lib/utils/theme.svelte.ts.
// fallow-ignore-next-line complexity -- runs in the browser before anything of the app loads
(function () {
	try {
		var stored = localStorage.getItem('theme');
		var theme =
			!stored || stored === 'system' || stored === 'undefined'
				? window.matchMedia('(prefers-color-scheme: dark)').matches
					? 'dark'
					: 'light'
				: stored;
		document.documentElement.setAttribute('data-theme', theme);
		document
			.querySelector('meta[name="theme-color"]')
			.setAttribute('content', theme === 'dark' ? '#1B1837' : '#FFFFFF');
	} catch {
		document.documentElement.setAttribute('data-theme', 'light');
	}
})();

// High contrast before the first paint, so the page never flashes in the other look.
// Mirrors contrastIsMore in src/lib/helpers/contrast.ts
try {
	var choice = localStorage.getItem('contrast');
	if (
		choice === 'more' ||
		(choice !== 'normal' && matchMedia('(prefers-contrast: more)').matches)
	) {
		document.documentElement.dataset.contrast = 'more';
	}
} catch {
	// no storage: the default look
}
