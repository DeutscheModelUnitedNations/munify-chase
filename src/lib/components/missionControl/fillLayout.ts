import { createContext } from 'svelte';

/**
 * Set by a grid that fits the screen (the display kiosk, which nobody can scroll): its tiles then
 * fill their cell instead of growing with their content. Absent means the page's masonry layout.
 */
const [getFillLayout, setFillLayout] = createContext<() => boolean>();

export { setFillLayout };

/** Whether the surrounding grid fits the screen, false outside of one */
export function fillsCell(): boolean {
	try {
		return getFillLayout()();
	} catch {
		return false;
	}
}
