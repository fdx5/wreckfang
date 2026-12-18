CREATE TABLE IF NOT EXISTS wf_sequence (
  name TEXT PRIMARY KEY,
  value INTEGER NOT NULL CHECK(value >= 0)
);
INSERT OR IGNORE INTO wf_sequence(name,value) VALUES ('guest',0);

CREATE TABLE IF NOT EXISTS wf_drivers (
  id INTEGER PRIMARY KEY,
  handle TEXT NOT NULL UNIQUE COLLATE NOCASE,
  guest INTEGER NOT NULL CHECK(guest IN (0,1)),
  settings TEXT NOT NULL DEFAULT '{}',
  championship TEXT,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  last_seen INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE TABLE IF NOT EXISTS wf_sessions (
  token_hash TEXT PRIMARY KEY,
  driver_id INTEGER NOT NULL REFERENCES wf_drivers(id) ON DELETE CASCADE,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS wf_expiry ON wf_sessions(expires_at);

CREATE TABLE IF NOT EXISTS wf_races (
  driver_id INTEGER NOT NULL REFERENCES wf_drivers(id) ON DELETE CASCADE,
  race_id TEXT NOT NULL,
  course INTEGER NOT NULL CHECK(course BETWEEN 0 AND 5),
  kit INTEGER NOT NULL CHECK(kit BETWEEN 0 AND 7),
  paint INTEGER NOT NULL CHECK(paint BETWEEN 0 AND 7),
  cup INTEGER NOT NULL CHECK(cup IN (0,1)),
  place INTEGER NOT NULL CHECK(place BETWEEN 1 AND 8),
  finish_ms INTEGER NOT NULL CHECK(finish_ms>0),
  lap1_ms INTEGER NOT NULL CHECK(lap1_ms>0),
  lap2_ms INTEGER NOT NULL CHECK(lap2_ms>0),
  lap3_ms INTEGER NOT NULL CHECK(lap3_ms>0),
  clean INTEGER NOT NULL,
  wrecks INTEGER NOT NULL,
  standings TEXT NOT NULL,
  finished_at INTEGER NOT NULL DEFAULT (unixepoch()),
  PRIMARY KEY(driver_id,race_id)
);
CREATE INDEX IF NOT EXISTS wf_recent ON wf_races(driver_id,finished_at DESC);
CREATE INDEX IF NOT EXISTS wf_best ON wf_races(driver_id,course,finish_ms);

CREATE TABLE IF NOT EXISTS wf_accounts (
  driver_id INTEGER PRIMARY KEY REFERENCES wf_drivers(id) ON DELETE CASCADE,
  secret TEXT,
  gold INTEGER NOT NULL DEFAULT 0 CHECK(gold>=0)
);
CREATE TABLE IF NOT EXISTS wf_owned (
  driver_id INTEGER NOT NULL REFERENCES wf_accounts(driver_id) ON DELETE CASCADE,
  item TEXT NOT NULL,
  PRIMARY KEY(driver_id,item)
);
CREATE TABLE IF NOT EXISTS wf_equipped (
  driver_id INTEGER NOT NULL,
  slot TEXT NOT NULL,
  item TEXT NOT NULL,
  PRIMARY KEY(driver_id,slot),
  FOREIGN KEY(driver_id,item) REFERENCES wf_owned(driver_id,item)
);
CREATE TABLE IF NOT EXISTS wf_paints (
  driver_id INTEGER NOT NULL REFERENCES wf_accounts(driver_id) ON DELETE CASCADE,
  kit INTEGER NOT NULL CHECK(kit BETWEEN 0 AND 7),
  color INTEGER NOT NULL,
  PRIMARY KEY(driver_id,kit)
);
CREATE TABLE IF NOT EXISTS wf_fittings (
  driver_id INTEGER NOT NULL,
  kit INTEGER NOT NULL CHECK(kit BETWEEN 0 AND 7),
  slot TEXT NOT NULL,
  item TEXT NOT NULL,
  PRIMARY KEY(driver_id,kit,slot),
  FOREIGN KEY(driver_id,item) REFERENCES wf_owned(driver_id,item)
);
CREATE TABLE IF NOT EXISTS wf_starts (
  driver_id INTEGER PRIMARY KEY REFERENCES wf_accounts(driver_id) ON DELETE CASCADE,
  race_id TEXT NOT NULL,
  course INTEGER NOT NULL,
  kit INTEGER NOT NULL,
  difficulty INTEGER NOT NULL DEFAULT 0 CHECK(difficulty BETWEEN 0 AND 3),
  started INTEGER NOT NULL DEFAULT (unixepoch())
);
