-- Sister Tutor reviewer workspace migration. Run once against the same D1 database.
-- Keep this separate from schema.sql so existing licence/progress tables are untouched.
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
