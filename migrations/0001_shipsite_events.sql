-- shipsite_events stores POST /api/_site/events.
-- Columns: id, name, path, props, occurred_at, and sid.
-- Route ids are evt_ plus 16 lowercase hex characters.
-- This file is not applied by itself.

CREATE TABLE IF NOT EXISTS shipsite_events (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  path TEXT,
  props TEXT,
  occurred_at TEXT NOT NULL,
  sid TEXT
);

CREATE INDEX IF NOT EXISTS shipsite_events_occurred_at_idx
  ON shipsite_events (occurred_at);
