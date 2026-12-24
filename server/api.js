import { createClient } from "@libsql/client";
import { createHash, randomBytes } from "node:crypto";
import { readFileSync, mkdirSync } from "node:fs";
import { restoreKeys } from "../src/controls.js";

import {
  requireValid,
  requireCar,
  stmt,
  signIn,
  sessionQuery,
  inventory,
  walletQueries,
  trade,
} from "./accounts.js";
import { ownsCar, paintCount, rates, rewardFor } from "../src/catalog.js";
const schema = readFileSync("server/schema.sql", "utf8");
const digest = (s) => createHash("sha256").update(s).digest("hex");
const sessionAge = 60 * 60 * 24 * 30;

const integer = (n, low, high) => Number.isInteger(n) && n >= low && n <= high;

function settings(s) {
  requireValid(s && typeof s === "object");
  const difficulty = s.difficulty === undefined ? 0 : s.difficulty;
  requireValid(integer(difficulty, 0, 3));
  const result = { keys: restoreKeys(s.keys), difficulty };
  if (s.mixVersion === 1) result.mixVersion = 1;
  for (const [k, max] of Object.entries({
    music: 100,
    sfx: 100,
    kit: 7,
    color: paintCount - 1,
    course: 5,
    quality: 3,
    aimSpeed: 160,
    steering: 145,
  })) {
    requireValid(
      integer(s[k], k === "aimSpeed" ? 40 : k === "steering" ? 65 : 0, max),
    );
    result[k] = s[k];
  }
  for (const k of ["mute", "shake", "automatic"]) {
    requireValid(typeof s[k] === "boolean");
    result[k] = s[k];
  }
  for (const k of ["buttons", "assist"]) {
    if (s[k] === undefined) continue;
    requireValid(typeof s[k] === "boolean");
    result[k] = s[k];
  }
  return JSON.stringify(result);
}
function championship(cup) {
  if (!cup) return null;
  requireValid(
    integer(cup.round, 0, 5) &&
      Array.isArray(cup.points) &&
      cup.points.length === 8 &&
      cup.points.every((v) => integer(v, 0, 90)),
  );
  return JSON.stringify({ round: cup.round, points: cup.points });
}
function raceRow(id, r) {
  requireValid(
    typeof r.id === "string" &&
      /^[a-f0-9-]{32,36}$/.test(r.id) &&
      integer(r.kit, 0, 7) &&
      integer(r.color, 0, paintCount - 1) &&
      integer(r.course, 0, 5) &&
      integer(r.place, 1, 8) &&
      typeof r.cup === "boolean" &&
      integer(r.clean, 0, 10000) &&
      integer(r.wrecks, 0, 10000),
  );
  requireValid(
    Array.isArray(r.laps) &&
      r.laps.length === 3 &&
      r.laps.every((n) => integer(n, 1, 86400000)),
  );
  requireValid(
    Array.isArray(r.standings) &&
      r.standings.length === 8 &&
      r.standings.every(
        (v) => integer(v.kit, 0, 7) && integer(v.ms, 1, 259200000),
      ),
  );
  requireValid(
    new Set(r.standings.map((v) => v.kit)).size === 8 &&
      r.standings.every((v, i) => !i || v.ms >= r.standings[i - 1].ms),
  );
  const ms = r.laps.reduce((a, b) => a + b, 0);
  requireValid(
    r.standings[r.place - 1].kit === r.kit &&
      Math.abs(ms - r.standings[r.place - 1].ms) <= 2,
  );
  return stmt(
    `INSERT INTO wf_races(driver_id,race_id,course,kit,paint,cup,place,finish_ms,lap1_ms,lap2_ms,lap3_ms,clean,wrecks,standings)
    VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(driver_id,race_id) DO NOTHING`,
    id,
    r.id,
    r.course,
    r.kit,
    r.color < 8 ? r.color : 0,
    +r.cup,
    r.place,
    r.standings[r.place - 1].ms,
    ...r.laps,
    r.clean,
    r.wrecks,
    JSON.stringify(r.standings),
  );
}

export async function openStore({ url, authToken } = {}) {
  if (!url) {
    mkdirSync(".tmp", { recursive: true });
    url = "file:.tmp/drivers.db";
  }
  const db = createClient({ url, authToken });
  await initializeSchema(db);
  return db;
}
export async function initializeSchema(db) {
  const statements = schema
    .split(";")
    .map((v) => v.trim())
    .filter(Boolean);
  const starts = await db.execute("PRAGMA table_info(wf_starts)");
  if (starts.rows.length && !starts.rows.some((c) => c.name === "difficulty"))
    statements.push(
      "ALTER TABLE wf_starts ADD COLUMN difficulty INTEGER NOT NULL DEFAULT 0 CHECK(difficulty BETWEEN 0 AND 3)",
    );
  // Seed the last selected car once. Keep locked builds until purchased.
  statements.push(
    `INSERT OR IGNORE INTO wf_paints(driver_id,kit,color)
     SELECT d.id,json_extract(settings,'$.kit'),json_extract(settings,'$.color')
     FROM wf_drivers d JOIN wf_accounts a ON a.driver_id=d.id
     WHERE json_extract(settings,'$.kit') BETWEEN 0 AND 7 AND json_extract(settings,'$.color') BETWEEN 0 AND ${paintCount - 1}
     AND NOT EXISTS(SELECT 1 FROM wf_sequence WHERE name='garage-v1')`,
    `INSERT OR IGNORE INTO wf_fittings(driver_id,kit,slot,item)
     SELECT d.id,coalesce(json_extract(settings,'$.kit'),0),e.slot,e.item
     FROM wf_equipped e JOIN wf_drivers d ON e.driver_id=d.id
     WHERE NOT EXISTS(SELECT 1 FROM wf_sequence WHERE name='garage-v1')`,
    "INSERT OR IGNORE INTO wf_sequence(name,value) VALUES('garage-v1',1)",
  );
  // Requested by the owner on 2026-12-23 and again on 2026-12-25: clear this
  // one driver's runs, once per request. The marker is written in the same
  // transaction, so later runs are kept.
  for (const marker of ["clear-fdx5-v1", "clear-fdx5-v2"])
    statements.push(
      `DELETE FROM wf_races WHERE driver_id=(SELECT id FROM wf_drivers WHERE handle='fdx5' AND guest=0)
     AND NOT EXISTS(SELECT 1 FROM wf_sequence WHERE name='${marker}')`,
      `INSERT OR IGNORE INTO wf_sequence(name,value) VALUES('${marker}',1)`,
    );
  // A wallet is created in the same transaction as every new account. Only
  // pre-store drivers lack one. The primary key makes redeploys idempotent.
  statements.push(
    "INSERT OR IGNORE INTO wf_accounts(driver_id,gold) SELECT id,0 FROM wf_drivers WHERE guest=1",
    "INSERT OR IGNORE INTO wf_accounts(driver_id,gold) SELECT id,1000 FROM wf_drivers WHERE guest=0",
  );
  // SQLite cannot widen a CHECK in place. Copy inside one transaction,
  // including rowids used to break ties in the history. An error rolls back.
  const existing = await db.execute(
    "SELECT sql FROM sqlite_master WHERE type='table' AND name='wf_races'",
  );
  if (/course BETWEEN 0 AND 2/i.test(existing.rows[0]?.sql || "")) {
    const create = statements.find((s) =>
      s.startsWith("CREATE TABLE IF NOT EXISTS wf_races"),
    );
    const migration = await db.batch(
      [
        "ALTER TABLE wf_races RENAME TO wf_races_pre6",
        create,
        "INSERT INTO wf_races(rowid,driver_id,race_id,course,kit,paint,cup,place,finish_ms,lap1_ms,lap2_ms,lap3_ms,clean,wrecks,standings,finished_at) SELECT rowid,* FROM wf_races_pre6",
        "DROP TABLE wf_races_pre6",
        ...statements,
      ],
      "write",
    );
    reportGrant(migration);
  } else reportGrant(await db.batch(statements, "write"));
}
function reportGrant(rows) {
  if (process.env.RENDER)
    console.log(
      "Store migration: " +
        rows.at(-1).rowsAffected +
        " existing members credited 1000 G each",
    );
  if (process.env.RENDER)
    console.log(
      "Owner request: " + rows.at(-4).rowsAffected + " fdx5 runs cleared",
    );
}

// The skyways were laid out again with vertical faces and free flight.
// Runs before their release stay stored and still count as wins, but they
// are not comparable, so rankings and best times start from this moment.
const season = 1798008346;
async function records(db, driver, data) {
  requireValid(driver, 401);
  requireValid(
    typeof data.mine === "boolean" &&
      integer(data.course, -1, 5) &&
      integer(data.page, 0, 1000000) &&
      ["fast", "latest"].includes(data.order),
  );
  const pageSize = 20;
  const order =
    data.order === "fast"
      ? "finish_ms ASC,finished_at ASC,a.seq ASC"
      : "finished_at DESC,a.seq DESC";
  // Rank only the fastest run of each driver on a course. History still
  // includes every run, even when the user filters or pages through it.
  const result = await db.execute(
    stmt(
      `WITH attempts AS (
    SELECT rowid AS seq,driver_id,course,kit,place,finish_ms,finished_at,
      min(lap1_ms,lap2_ms,lap3_ms) AS best_lap,
      row_number() OVER (PARTITION BY course,driver_id ORDER BY finish_ms,finished_at,rowid) AS personal
    FROM wf_races WHERE finished_at>=? AND (?=-1 OR course=?)
  ), podium AS (
    SELECT seq,rank() OVER (PARTITION BY course ORDER BY finish_ms) AS position
    FROM attempts WHERE personal=1
  )
  SELECT d.handle,a.course,a.kit,a.place,a.finish_ms,a.finished_at,a.best_lap,p.position,count(*) OVER () AS total
  FROM attempts a JOIN wf_drivers d ON d.id=a.driver_id
  LEFT JOIN podium p ON p.seq=a.seq
  WHERE (?=0 OR a.driver_id=?)
  ORDER BY ${order} LIMIT ? OFFSET ?`,
      season,
      data.course,
      data.course,
      +data.mine,
      driver.id,
      pageSize,
      data.page * pageSize,
    ),
  );
  const total = result.rows[0]?.total ?? 0;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return {
    runs: result.rows.map(({ total, ...run }) => run),
    total,
    pages,
    more: data.page + 1 < pages,
  };
}
async function profile(db, d) {
  const [best, ...wallet] = await db.batch(
    [
      stmt(
        `SELECT course,min(CASE WHEN finished_at>=? THEN finish_ms END) AS race,
    min(CASE WHEN finished_at>=? THEN min(lap1_ms,lap2_ms,lap3_ms) END) AS lap,
    sum(place=1) AS wins FROM wf_races WHERE driver_id=? GROUP BY course`,
        season,
        season,
        d.id,
      ),
      ...walletQueries(d.id),
    ],
    "read",
  );
  const records = {};
  let wins = 0;
  for (const row of best.rows) {
    if (row.race !== null)
      records[row.course] = { race: row.race / 1000, lap: row.lap / 1000 };
    wins += row.wins;
  }
  const state = JSON.parse(d.settings);
  // Only the legacy music default falls back to the new client default.
  // A player can still choose 39 again after the upgrade.
  if (state.mixVersion === undefined && state.music === 39) delete state.music;
  const cars = inventory(wallet);
  if (d.guest) {
    cars.gold = 0;
    cars.owned = [];
    cars.garage = [
      { color: 1, equipped: {} },
      { color: 1, equipped: {} },
    ];
  }
  if (!ownsCar(cars.owned, state.kit)) state.kit = 0;
  const active = cars.garage[state.kit];
  return {
    handle: d.handle,
    guest: !!d.guest,
    ...cars,
    equipped: active.equipped,
    state: {
      ...state,
      color: active.color,
      cup: JSON.parse(d.championship),
      records,
      wins,
    },
  };
}

export function api(db, secure = false) {
  const attempts = new Map();
  return async (req, res, next) => {
    if (!req.url.startsWith("/api/")) return next();
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    const send = (value, status = 200) => {
      res.statusCode = status;
      res.end(JSON.stringify(value));
    };
    const token = /\bwf_session=([a-f0-9]{64})\b/.exec(
      req.headers.cookie || "",
    )?.[1];
    const cookie = (v, age) =>
      res.setHeader(
        "Set-Cookie",
        "wf_session=" +
          v +
          "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" +
          age +
          (secure ? "; Secure" : ""),
      );
    try {
      const path = req.url.slice(5);
      let data;
      if (req.method === "POST") {
        requireValid(
          req.headers["content-type"]?.split(";")[0] === "application/json" &&
            (!req.headers.origin ||
              new URL(req.headers.origin).host === req.headers.host),
          403,
        );
        let body = "";
        req.setEncoding("utf8");
        for await (const chunk of req) {
          body += chunk;
          requireValid(body.length <= 16384, 413);
        }
        try {
          data = JSON.parse(body);
        } catch {
          requireValid(false);
        }
        requireValid(data && typeof data === "object");
      } else requireValid(req.method === "GET" && path === "session", 405);
      if (path === "login") {
        const ip =
          req.headers["x-forwarded-for"]?.split(",").at(-1).trim() ||
          req.socket.remoteAddress;
        const now = Date.now();
        for (const [key, v] of attempts)
          if (v.until < now) attempts.delete(key);
        const limit = attempts.get(ip) || { n: 0, until: now + 60000 };
        attempts.set(ip, limit);
        requireValid(++limit.n <= 40, 429);
        const raw = randomBytes(32).toString("hex");
        const driver = await signIn(
          db,
          data,
          digest(raw),
          digest(token || ""),
          sessionAge,
        );
        const value = await profile(db, driver);
        cookie(raw, sessionAge);
        return send(value);
      }
      if (path === "logout") {
        if (token)
          await db.execute(
            stmt("DELETE FROM wf_sessions WHERE token_hash=?", digest(token)),
          );
        cookie("", 0);
        return send({});
      }
      const driver = token
        ? (await db.execute(stmt(sessionQuery, digest(token)))).rows[0]
        : null;
      if (driver && !driver.guest && !driver.protected) {
        if (path === "session") return send({ legacy: driver.handle });
        requireValid(false, 401);
      }
      if (path === "session")
        return send(driver ? await profile(db, driver) : {});
      requireValid(driver && driver.handle === data.handle, 401);
      if (path === "shop") {
        requireValid(!driver.guest, 403);
        return send(await trade(db, driver.id, data));
      }
      if (path === "start") {
        requireValid(
          typeof data.id === "string" &&
            /^[a-f0-9]{32}$/.test(data.id) &&
            integer(data.course, 0, 5) &&
            integer(data.kit, 0, 7),
        );
        const difficulty = data.difficulty === undefined ? 0 : data.difficulty;
        requireValid(integer(difficulty, 0, 3));
        if (driver.guest) requireValid(data.kit < 2, 403);
        await requireCar(db, driver.id, data.kit);
        await db.execute(
          stmt(
            `INSERT INTO wf_starts(driver_id,race_id,course,kit,difficulty) VALUES(?,?,?,?,?)
             ON CONFLICT(driver_id) DO UPDATE SET race_id=excluded.race_id,
             course=excluded.course,kit=excluded.kit,difficulty=excluded.difficulty,started=excluded.started
             WHERE wf_starts.race_id<>excluded.race_id`,
            driver.id,
            data.id,
            data.course,
            data.kit,
            difficulty,
          ),
        );
        return send({ ok: true });
      }
      if (path === "records") return send(await records(db, driver, data));
      requireValid(path === "save", 404);
      const saved = settings(data.state);
      if (driver.guest)
        requireValid(
          data.state.kit < 2 && (!data.race || data.race.kit < 2),
          403,
        );
      await requireCar(db, driver.id, data.state.kit);
      if (data.race && data.race.kit !== data.state.kit)
        await requireCar(db, driver.id, data.race.kit);
      const queries = [
        stmt(
          "INSERT OR REPLACE INTO wf_paints(driver_id,kit,color) VALUES(?,?,?)",
          driver.id,
          data.state.kit,
          data.state.color,
        ),
        stmt(
          "UPDATE wf_drivers SET settings=?,championship=?,last_seen=unixepoch() WHERE id=?",
          saved,
          championship(data.state.cup),
          driver.id,
        ),
      ];
      if (driver.guest) {
        if (data.race) queries.push(raceRow(driver.id, data.race));
        await db.batch(queries, "write");
        return send({ ok: true, gold: 0, reward: 0 });
      }
      if (data.race) {
        const r = data.race;
        queries.push(
          raceRow(driver.id, r),
          stmt(
            `UPDATE wf_accounts SET gold=gold+(SELECT json_extract(?, '$['||difficulty||']') FROM wf_starts WHERE driver_id=wf_accounts.driver_id) WHERE driver_id=? AND changes()=1 AND EXISTS
          (SELECT 1 FROM wf_starts WHERE driver_id=? AND race_id=? AND course=? AND kit=?
            AND unixepoch()-started>=? AND unixepoch()-started<86400)`,
            JSON.stringify(rates.map((_, i) => rewardFor(r.place, i))),
            driver.id,
            driver.id,
            r.id,
            r.course,
            r.kit,
            Math.max(49, Math.floor(r.laps.reduce((a, b) => a + b) / 1000) - 4),
          ),
          stmt(
            "SELECT gold,changes() AS paid,(SELECT difficulty FROM wf_starts WHERE driver_id=wf_accounts.driver_id) AS difficulty FROM wf_accounts WHERE driver_id=?",
            driver.id,
          ),
        );
      }
      const rows = await db.batch(queries, "write");
      if (data.race) {
        const { gold, paid, difficulty } = rows.at(-1).rows[0];
        return send({
          ok: true,
          gold,
          reward: paid ? rewardFor(data.race.place, difficulty) : 0,
        });
      }
      send({ ok: true });
    } catch (error) {
      if (!error.status)
        console.error("Driver API error", error.code || error.name);
      send({ error: true }, error.status || 503);
    }
  };
}
