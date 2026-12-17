import { createClient } from "@libsql/client";
import { createHash, randomBytes } from "node:crypto";
import { readFileSync, mkdirSync } from "node:fs";
import { restoreKeys } from "../src/controls.js";

const schema = readFileSync("server/schema.sql", "utf8");
const digest = (s) => createHash("sha256").update(s).digest("hex");
const sessionAge = 60 * 60 * 24 * 30;
function requireValid(ok, status = 400) {
  if (!ok) throw Object.assign(new Error("Invalid request"), { status });
}
const integer = (n, low, high) => Number.isInteger(n) && n >= low && n <= high;
const stmt = (sql, ...args) => ({ sql, args });
function settings(s) {
  requireValid(s && typeof s === "object");
  const result = { keys: restoreKeys(s.keys) };
  for (const [k, max] of Object.entries({
    music: 100,
    sfx: 100,
    kit: 7,
    color: 7,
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
      integer(r.color, 0, 7) &&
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
    r.color,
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
  // SQLite cannot widen a CHECK in place. Copy inside one transaction,
  // including rowids used to break ties in the history. An error rolls back.
  const existing = await db.execute(
    "SELECT sql FROM sqlite_master WHERE type='table' AND name='wf_races'",
  );
  if (/course BETWEEN 0 AND 2/i.test(existing.rows[0]?.sql || "")) {
    const create = statements.find((s) =>
      s.startsWith("CREATE TABLE IF NOT EXISTS wf_races"),
    );
    await db.batch(
      [
        "ALTER TABLE wf_races RENAME TO wf_races_pre6",
        create,
        "INSERT INTO wf_races(rowid,driver_id,race_id,course,kit,paint,cup,place,finish_ms,lap1_ms,lap2_ms,lap3_ms,clean,wrecks,standings,finished_at) SELECT rowid,* FROM wf_races_pre6",
        "DROP TABLE wf_races_pre6",
        ...statements,
      ],
      "write",
    );
  } else await db.batch(statements, "write");
}

const sessionQuery = `SELECT d.* FROM wf_sessions s JOIN wf_drivers d ON s.driver_id=d.id
 WHERE token_hash=? AND expires_at>unixepoch()`;
async function records(db, driver, data) {
  requireValid(driver, 401);
  requireValid(
    typeof data.mine === "boolean" &&
      integer(data.course, -1, 5) &&
      integer(data.page, 0, 1000000) &&
      ["fast", "latest"].includes(data.order),
  );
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
    FROM wf_races WHERE (?=-1 OR course=?)
  ), podium AS (
    SELECT seq,rank() OVER (PARTITION BY course ORDER BY finish_ms) AS position
    FROM attempts WHERE personal=1
  )
  SELECT d.handle,a.course,a.kit,a.place,a.finish_ms,a.finished_at,a.best_lap,p.position
  FROM attempts a JOIN wf_drivers d ON d.id=a.driver_id
  LEFT JOIN podium p ON p.seq=a.seq
  WHERE (?=0 OR a.driver_id=?)
  ORDER BY ${order} LIMIT 9 OFFSET ?`,
      data.course,
      data.course,
      +data.mine,
      driver.id,
      data.page * 8,
    ),
  );
  return { runs: result.rows.slice(0, 8), more: result.rows.length > 8 };
}
async function profile(db, d) {
  const [best] = await db.batch(
    [
      stmt(
        `SELECT course,min(finish_ms) AS race,min(min(lap1_ms,lap2_ms,lap3_ms)) AS lap,
    sum(place=1) AS wins FROM wf_races WHERE driver_id=? GROUP BY course`,
        d.id,
      ),
    ],
    "read",
  );
  const records = {};
  let wins = 0;
  for (const row of best.rows) {
    records[row.course] = { race: row.race / 1000, lap: row.lap / 1000 };
    wins += row.wins;
  }
  return {
    handle: d.handle,
    guest: !!d.guest,
    state: {
      ...JSON.parse(d.settings),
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
        const guest = data.guest === true;
        const name =
          typeof data.handle === "string"
            ? data.handle.trim().normalize("NFC")
            : "";
        if (!guest)
          requireValid(
            /^[\p{L}\p{N}_-]{4,24}$/u.test(name) &&
              !/^guest[0-9]+$/i.test(name),
          );
        const raw = randomBytes(32).toString("hex");
        const hash = digest(raw);
        const queries = [
          stmt(
            "DELETE FROM wf_sessions WHERE expires_at<=unixepoch() OR token_hash=?",
            digest(token || ""),
          ),
        ];
        if (guest)
          queries.push(
            "UPDATE wf_sequence SET value=value+1 WHERE name='guest'",
          );
        const expression = guest
          ? "(SELECT printf('Guest%03d',value) FROM wf_sequence WHERE name='guest')"
          : "?";
        const args = guest ? [] : [name];
        queries.push(
          stmt(
            `INSERT INTO wf_drivers(handle,guest) VALUES(${expression},?) ON CONFLICT(handle) DO UPDATE SET last_seen=unixepoch()`,
            ...args,
            +guest,
          ),
          stmt(
            `INSERT INTO wf_sessions(token_hash,driver_id,expires_at) SELECT ?,id,unixepoch()+? FROM wf_drivers WHERE handle=${expression}`,
            hash,
            sessionAge,
            ...args,
          ),
          stmt(sessionQuery, hash),
        );
        // libSQL write batch is atomic, including guest allocation and the new cookie.
        const rows = await db.batch(queries, "write");
        const driver = rows.at(-1).rows[0];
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
      if (path === "session")
        return send(driver ? await profile(db, driver) : {});
      requireValid(driver && driver.handle === data.handle, 401);
      if (path === "records") return send(await records(db, driver, data));
      requireValid(path === "save", 404);
      const queries = [
        stmt(
          "UPDATE wf_drivers SET settings=?,championship=?,last_seen=unixepoch() WHERE id=?",
          settings(data.state),
          championship(data.state.cup),
          driver.id,
        ),
      ];
      if (data.race) queries.push(raceRow(driver.id, data.race));
      await db.batch(queries, "write");
      send({ ok: true });
    } catch (error) {
      if (!error.status)
        console.error("Driver API error", error.code || error.name);
      send({ error: true }, error.status || 503);
    }
  };
}
