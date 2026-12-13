/**
 * What makes the webview behave like a desktop app instead of a browser tab. Runs once
 * at start in the native client (root layout).
 */

import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import { dev } from '$app/env';
import { isTauri, openExternal } from './index';
import { startSessionMaintenance } from './oidc';
import { promptForUpdate, startUpdateChecks } from './updater';
import { commandPalette } from '#lib/commands/palette.svelte';

function isExternalUrl(href: string): boolean {
	try {
		const url = new URL(href, window.location.href);
		if (url.origin === window.location.origin) return false;
		return ['http:', 'https:', 'mailto:', 'tel:'].includes(url.protocol);
	} catch {
		return false;
	}
}

/**
 * Links to other sites open in the system browser. In the webview they would replace the
 * app (a plain link) or do nothing at all (target=_blank, window.open).
 */
function openLinksInSystemBrowser() {
	document.addEventListener(
		'click',
		(event) => {
			if (event.defaultPrevented || event.button > 1) return;
			const anchor = (event.target as Element | null)?.closest?.('a[href]');
			if (!(anchor instanceof HTMLAnchorElement) || anchor.hasAttribute('download')) return;
			if (!isExternalUrl(anchor.href)) return;
			event.preventDefault();
			void openExternal(anchor.href);
		},
		// Capture, so it also catches links inside components that stop propagation
		true
	);
	// The middle button sends auxclick, not click
	document.addEventListener('auxclick', (event) => {
		const anchor = (event.target as Element | null)?.closest?.('a[href]');
		if (anchor instanceof HTMLAnchorElement && isExternalUrl(anchor.href)) {
			event.preventDefault();
			void openExternal(anchor.href);
		}
	});

	const nativeOpen = window.open.bind(window);
	window.open = (url?: string | URL, target?: string, features?: string) => {
		if (url && isExternalUrl(String(url))) {
			void openExternal(String(url));
			return null;
		}
		return nativeOpen(url, target, features);
	};
}

/**
 * The webview's own context menu (Back, Reload, Inspect Element) gives away that this is
 * a web page. Keep it only where it is useful: text fields, editors and selected text.
 */
function limitContextMenu() {
	if (dev) return;
	document.addEventListener('contextmenu', (event) => {
		const target = event.target as HTMLElement | null;
		if (target?.closest('input, textarea, [contenteditable=""], [contenteditable="true"]')) return;
		if (window.getSelection()?.toString()) return;
		event.preventDefault();
	});
}

/**
 * The window starts hidden (tauri.conf.json), so it doesn't flash white before the app
 * has painted, especially in dark mode. Shown after the first frame; the Rust side shows
 * it anyway after a few seconds in case this never runs.
 */
async function showWindow() {
	const { getCurrentWebviewWindow } = await import('@tauri-apps/api/webviewWindow');
	const win = getCurrentWebviewWindow();
	if (await win.isVisible()) return;
	await win.show();
	await win.setFocus();
}

/** Items of the native menu (macOS) send their id here, see src-tauri/src/menu.rs */
async function handleMenuEvents() {
	const { listen } = await import('@tauri-apps/api/event');
	await listen<string>('menu', ({ payload }) => {
		switch (payload) {
			case 'check-for-updates':
				void promptForUpdate({ manual: true });
				break;
			case 'command-palette':
				commandPalette.open = true;
				break;
			case 'user-manual':
				void goto(resolve('/(pages)/docs/[...slug]', { slug: '' }));
				break;
			case 'report-issue':
				void openExternal('https://github.com/DeutscheModelUnitedNations/munify-chase/issues');
				break;
		}
	});
}

let started = false;

export async function initNativeShell() {
	if (!isTauri() || started) return;
	started = true;

	requestAnimationFrame(() => {
		void showWindow().catch((e) => console.error('[window] show failed:', e));
	});

	openLinksInSystemBrowser();
	limitContextMenu();

	// The presentation window follows the main window's session (storage events) and
	// leaves menus and updates to it.
	const { getCurrentWebviewWindow } = await import('@tauri-apps/api/webviewWindow');
	if (getCurrentWebviewWindow().label !== 'main') return;

	startSessionMaintenance();
	void handleMenuEvents().catch((e) => console.error('[menu] listen failed:', e));

	// Activate the deep-link plugin's D-Bus listener so the OS can deliver
	// munify-chase:// URIs to this already-running instance at any time.
	const { register } = await import('@tauri-apps/plugin-deep-link');
	await register('munify-chase').catch((e) => console.error('[deep-link] register failed:', e));

	startUpdateChecks();
}
