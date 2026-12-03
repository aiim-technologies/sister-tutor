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
