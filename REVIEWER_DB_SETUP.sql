-- ============================================================
--  SISTER TUTOR : reviewer database setup
--  Paste this whole file into the Cloudflare D1 console and press Run.
--  Run it ONCE. It only ADDS reviewer tables and two columns.
--  It does NOT touch licences, checkins, devices or learner_progress,
--  so no student data is changed or deleted.
-- ============================================================

-- ---------- PART 1 of 3 : reviewer tables ----------

create table if not exists reviewers (
  id             text primary key,
  email          text not null unique,
  name           text not null,
  role           text not null check (role in ('academic','clinical','lead')),
  password_salt  text not null,
  password_hash  text not null,
  status         text not null default 'active' check (status in ('active','disabled')),
  created_at     text default current_timestamp,
  last_login     text,
  failed_attempts integer not null default 0,
  locked_until   text
);

create table if not exists reviewer_invites (
  token_hash  text primary key,
  email       text not null,
  name        text not null,
  role        text not null check (role in ('academic','clinical','lead')),
  expires_at  text not null,
  used_at     text,
  created_at  text default current_timestamp
);

create table if not exists review_decisions (
  question_id  text not null,
  review_type  text not null check (review_type in ('academic','clinical')),
  decision     text not null check (decision in ('approve','revise','reject')),
  comments     text not null default '',
  reviewer_id  text not null references reviewers(id),
  created_at   text default current_timestamp,
  primary key (question_id, review_type, reviewer_id)
);
create index if not exists idx_review_decisions_question on review_decisions(question_id, review_type);
create index if not exists idx_review_decisions_reviewer on review_decisions(reviewer_id, created_at);

create table if not exists review_audit (
  id           integer primary key autoincrement,
  question_id  text not null,
  review_type  text not null,
  decision     text not null,
  comments     text not null default '',
  reviewer_id  text not null references reviewers(id),
  created_at   text default current_timestamp
);
create index if not exists idx_review_audit_question on review_audit(question_id, created_at);

-- ---------- PART 2 of 3 : reviewer licences ----------
-- NOTE: SQLite has no "ADD COLUMN IF NOT EXISTS". On a second run these two
-- lines may report "duplicate column name". That is harmless: skip them.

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

-- ---------- PART 3 of 3 : check it worked ----------
-- Expected: reviewers, reviewer_invites, reviewer_licenses, review_decisions,
-- review_audit all appear in the list below.
select name from sqlite_master where type = 'table' order by name;
