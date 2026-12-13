//! The native menu bar. Only macOS gets one: there every app has an app menu, and without
//! an Edit menu Cmd+C / Cmd+V don't reach the webview. On Windows and Linux a classic
//! menu bar above the app would look dated; the command palette (Ctrl+K) covers it.
//!
//! App specific items don't act here: their id goes to the main window as a `menu`
//! event, handled in `src/lib/platform/native.ts`.

use tauri::menu::{AboutMetadata, Menu, MenuItemBuilder, PredefinedMenuItem, SubmenuBuilder};
use tauri::{AppHandle, Emitter, Runtime};

/// Menu item ids forwarded to the frontend
const FORWARDED: &[&str] = &[
    "check-for-updates",
    "command-palette",
    "user-manual",
    "report-issue",
];

pub fn build<R: Runtime>(app: &AppHandle<R>) -> tauri::Result<Menu<R>> {
    let about = PredefinedMenuItem::about(
        app,
        Some("About MUNify CHASE"),
        Some(AboutMetadata {
            name: Some("MUNify CHASE".into()),
            copyright: Some("Deutsche Model United Nations (DMUN) e.V.".into()),
            website: Some("https://munify.cloud".into()),
            ..Default::default()
        }),
    )?;

    let app_menu = SubmenuBuilder::new(app, "MUNify CHASE")
        .item(&about)
        .item(&MenuItemBuilder::with_id("check-for-updates", "Check for Updates…").build(app)?)
        .separator()
        .services()
        .separator()
        .hide()
        .hide_others()
        .show_all()
        .separator()
        .quit()
        .build()?;

    let edit = SubmenuBuilder::new(app, "Edit")
        .undo()
        .redo()
        .separator()
        .cut()
        .copy()
        .paste()
        .select_all()
        .build()?;

    let view = SubmenuBuilder::new(app, "View")
        .item(&MenuItemBuilder::with_id("command-palette", "Command Palette…").build(app)?)
        .separator()
        .fullscreen()
        .build()?;

    let window = SubmenuBuilder::new(app, "Window")
        .minimize()
        .maximize()
        .separator()
        .close_window()
        .build()?;

    let help = SubmenuBuilder::new(app, "Help")
        .item(&MenuItemBuilder::with_id("user-manual", "MUNify CHASE User Manual").build(app)?)
        .item(&MenuItemBuilder::with_id("report-issue", "Report an Issue…").build(app)?)
        .build()?;

    Menu::with_items(app, &[&app_menu, &edit, &view, &window, &help])
}

/// Sends the id of an app specific item to the main window
pub fn forward<R: Runtime>(app: &AppHandle<R>, id: &str) {
    if FORWARDED.contains(&id) {
        let _ = app.emit_to("main", "menu", id);
    }
}
