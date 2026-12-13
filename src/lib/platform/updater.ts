import { isTauri } from './index';
import type { Update } from '@tauri-apps/plugin-updater';
import toast from 'svelte-french-toast';
import { alertDialog } from '#lib/components/Alert/alert';
import { m } from '#lib/paraglide/messages';

/** A long-running app (a whole conference day) should still hear of a release */
const PERIODIC_CHECK_MS = 4 * 60 * 60 * 1000;

/**
 * Checks GitHub Releases for a newer version. Returns the update handle (with
 * `.version`/`.currentVersion` and `.downloadAndInstall()`) if one is
 * available, else null. No-op outside Tauri.
 */
export async function checkForUpdate(): Promise<Update | null> {
	if (!isTauri()) return null;

	const { check } = await import('@tauri-apps/plugin-updater');
	return await check();
}

/** Restarts the app to apply an already-installed update. */
export async function relaunchApp(): Promise<void> {
	const { relaunch } = await import('@tauri-apps/plugin-process');
	await relaunch();
}

/** Versions the user said "Later" to in this run, not offered again until a restart */
const postponed = new Set<string>();
let busy = false;

async function install(update: Update) {
	let total = 0;
	let downloaded = 0;
	const id = toast.loading(m.appUpdateDownloading());
	try {
		await update.downloadAndInstall((event) => {
			if (event.event === 'Started') total = event.data.contentLength ?? 0;
			if (event.event === 'Progress') {
				downloaded += event.data.chunkLength;
				if (total) {
					const percent = Math.round((downloaded / total) * 100);
					toast.loading(m.appUpdateDownloadingProgress({ percent }), { id });
				}
			}
		});
		toast.success(m.appUpdateInstalled(), { id });
	} catch (e) {
		toast.error(m.appUpdateFailed(), { id });
		throw e;
	}
	await relaunchApp();
}

/**
 * Looks for an update and, if there is one, asks before downloading it: on Linux,
 * installing can trigger a native pkexec/sudo prompt, so the user needs to know why it
 * shows up. `manual` is a check the user asked for, which also reports "up to date" and
 * failures, and offers a version postponed earlier.
 */
export async function promptForUpdate({ manual = false } = {}): Promise<void> {
	if (!isTauri() || busy) return;
	busy = true;
	try {
		let update: Update | null;
		try {
			update = await checkForUpdate();
		} catch (e) {
			console.error('[updater] check failed:', e);
			if (manual) toast.error(m.appUpdateCheckFailed());
			return;
		}
		if (!update) {
			if (manual) toast.success(m.appUpdateUpToDate());
			return;
		}
		if (!manual && postponed.has(update.version)) return;

		const proceed = await alertDialog({
			title: m.appUpdateTitle(),
			description: m.appUpdateDescription({
				version: update.version,
				currentVersion: update.currentVersion
			}),
			cancelText: m.appUpdateLater(),
			confirmText: m.appUpdateNow()
		});
		if (!proceed) {
			postponed.add(update.version);
			return;
		}
		await install(update).catch((e) => console.error('[updater] install failed:', e));
	} finally {
		busy = false;
	}
}

/** Checks now and every few hours after. */
export function startUpdateChecks() {
	if (!isTauri()) return;
	void promptForUpdate();
	setInterval(() => void promptForUpdate(), PERIODIC_CHECK_MS);
}
