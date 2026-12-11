-- Stage32 reviewer licence migration (re-runnable on a fresh Stage30 database).
-- NOTE: SQLite/D1 has no "ADD COLUMN IF NOT EXISTS". If you see "duplicate column name",
-- the column already exists and that statement can safely be skipped; run the rest.
-- Statement 1 and 2: run each ONCE. If either errors with 'duplicate column name', ignore it.
ALTER TABLE reviewer_invites ADD COLUMN reviewer_id TEXT;
ALTER TABLE reviewer_invites ADD COLUMN licence_days INTEGER NOT NULL DEFAULT 30;

CREATE TABLE IF NOT EXISTS reviewer_licenses (
  id TEXT PRIMARY KEY,
  reviewer_id TEXT NOT NULL REFERENCES reviewers(id),
  code_hash TEXT NOT NULL UNIQUE,
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','revoked')),
  issued_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TEXT NOT NULL,
  revoked_at TEXT,
  revoked_by TEXT
);
CREATE INDEX IF NOT EXISTS idx_reviewer_licenses_reviewer ON reviewer_licenses(reviewer_id,status,expires_at);
