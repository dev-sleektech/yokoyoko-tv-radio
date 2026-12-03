-- D1 database "yokoyoko-security" (separate from the Neon content database).
-- One row per throttled key: "ip:<address>" or "account" (the single admin login).
CREATE TABLE IF NOT EXISTS login_guard (
  key          TEXT PRIMARY KEY,
  failures     INTEGER NOT NULL DEFAULT 0,  -- failed attempts in the current window
  window_start INTEGER NOT NULL DEFAULT 0,  -- epoch seconds the window opened
  locked_until INTEGER NOT NULL DEFAULT 0,  -- epoch seconds; 0 = not locked
  lock_count   INTEGER NOT NULL DEFAULT 0   -- consecutive locks, doubles the next one
);
