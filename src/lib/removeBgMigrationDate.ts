/**
 * Shared date constants for the remove.bg shutdown migration content.
 *
 * Per ticket-20261117 v6.2/v7 (工单 4): these export DATE VALUES ONLY.
 * Display strings (e.g. "Closes tomorrow — …", "Updated … — 1 day to shutdown")
 * are assembled by each consuming page — never store full copy here.
 */

/** The remove.bg shutdown date, in long human form. */
export const REMOVE_BG_SHUTDOWN_DATE = "December 1, 2026";

/** The date this migration content was last reviewed/updated (工单 4: 2026-11-30). */
export const REMOVE_BG_PAGE_UPDATED = "November 30, 2026";
