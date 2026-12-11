-- Sister Tutor licence database. Run this once in the D1 console.
create table if not exists licences (
  code        text primary key,
  learner     text,
  phone       text,
  stage       text,
  status      text default 'active',
  expires_at  text,
  created_at  text default current_timestamp
);

create table if not exists devices (
  device_id   text primary key,
  code        text references licences(code),
  label       text,
  first_seen  text default current_timestamp,
  last_seen   text
);

create table if not exists checkins (
  id          integer primary key autoincrement,
  code        text,
  device_id   text,
  at          text default current_timestamp
);

create index if not exists idx_devices_code on devices(code);
create index if not exists idx_checkins_code on checkins(code);

-- Compact per-question progress, synchronised across the two authorised devices.
-- No patient data is stored. State is limited to attempt counts and timestamps.
create table if not exists learner_progress (
  licence_code       text not null references licences(code) on delete cascade,
  device_id          text not null,
  item_key           text not null,
  state_json         text not null,
  client_updated_at  integer not null,
  updated_at         text default current_timestamp,
  primary key (licence_code, device_id, item_key)
);
create index if not exists idx_learner_progress_updated on learner_progress(licence_code, client_updated_at);
create index if not exists idx_learner_progress_device on learner_progress(licence_code, device_id);
