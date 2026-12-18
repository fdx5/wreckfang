import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { byId, carId, carPrices } from "../src/catalog.js";
const derive = promisify(scrypt);
export function requireValid(ok, status = 400) {
  if (!ok) throw Object.assign(new Error("Invalid request"), { status });
}
export const stmt = (sql, ...args) => ({ sql, args });
export const sessionQuery = `SELECT d.*, a.secret IS NOT NULL AS protected FROM wf_sessions s
 JOIN wf_drivers d ON s.driver_id=d.id JOIN wf_accounts a ON a.driver_id=d.id
 WHERE token_hash=? AND expires_at>unixepoch()`;
export async function signIn(db, data, hash, previous, age) {
  const guest = data.guest === true;
  const handle =
    typeof data.handle === "string" ? data.handle.trim().normalize("NFC") : "";
  const queries = ["DELETE FROM wf_sessions WHERE expires_at<=unixepoch()"];
  let condition, args;
  if (guest) {
    queries.push(
      "UPDATE wf_sequence SET value=value+1 WHERE name='guest'",
      "INSERT INTO wf_drivers(handle,guest) SELECT printf('Guest%03d',value),1 FROM wf_sequence WHERE name='guest'",
      "INSERT INTO wf_accounts(driver_id) VALUES(last_insert_rowid())",
    );
    condition =
      "d.handle=(SELECT printf('Guest%03d',value) FROM wf_sequence WHERE name='guest') AND d.guest=1";
    args = [];
  } else {
    requireValid(
      /^[\p{L}\p{N}_-]{4,24}$/u.test(handle) && !/^guest[0-9]+$/i.test(handle),
    );
    const pw = data.password;
    requireValid(
      typeof pw === "string" && [...pw.trim()].length >= 4 && pw.length <= 128,
    );
    const row = (
      await db.execute(
        stmt(
          "SELECT d.id,a.secret FROM wf_drivers d JOIN wf_accounts a ON d.id=a.driver_id WHERE handle=? AND guest=0",
          handle,
        ),
      )
    ).rows[0];
    const register = data.register === true;
    if (register) requireValid(!row, 409);
    else requireValid(row, 401);
    const legacy = row && !row.secret;
    if (legacy) requireValid(data.setup === true, 428);
    const salt = row?.secret?.split(":")[0] || randomBytes(16).toString("hex");
    const key = await derive(pw, salt, 32, {
      N: 32768,
      r: 8,
      p: 3,
      maxmem: 64 * 1024 * 1024,
    });
    const secret = salt + ":" + key.toString("hex");
    if (register) {
      queries.push(
        stmt(
          "INSERT OR IGNORE INTO wf_drivers(handle,guest) VALUES(?,0)",
          handle,
        ),
        stmt(
          "INSERT INTO wf_accounts(driver_id,secret) SELECT last_insert_rowid(),? WHERE changes()=1",
          secret,
        ),
      );
    } else if (legacy) {
      // Only the first claim wins. Protect IDs that still have a live pre-upgrade cookie.
      queries.push(
        stmt(
          `UPDATE wf_accounts SET secret=? WHERE driver_id=? AND secret IS NULL AND
       (NOT EXISTS(SELECT 1 FROM wf_sessions WHERE driver_id=?) OR
        EXISTS(SELECT 1 FROM wf_sessions WHERE driver_id=? AND token_hash=?))`,
          secret,
          row.id,
          row.id,
          row.id,
          previous,
        ),
        stmt(
          "DELETE FROM wf_sessions WHERE driver_id=? AND changes()=1",
          row.id,
        ),
      );
    } else
      requireValid(
        timingSafeEqual(key, Buffer.from(row.secret.split(":")[1], "hex")),
        401,
      );
    condition = "d.handle=? AND a.secret=? AND d.guest=0";
    args = [handle, secret];
  }
  queries.push(
    stmt(
      `INSERT INTO wf_sessions(token_hash,driver_id,expires_at) SELECT ?,d.id,unixepoch()+?
   FROM wf_drivers d JOIN wf_accounts a ON d.id=a.driver_id WHERE ${condition}`,
      hash,
      age,
      ...args,
    ),
    stmt(
      "DELETE FROM wf_sessions WHERE token_hash=? AND changes()=1 AND driver_id IN (SELECT driver_id FROM wf_sessions WHERE token_hash=?)",
      previous,
      hash,
    ),
    stmt(
      "UPDATE wf_drivers SET last_seen=unixepoch() WHERE id=(SELECT driver_id FROM wf_sessions WHERE token_hash=?)",
      hash,
    ),
    stmt(sessionQuery, hash),
  );
  const driver = (await db.batch(queries, "write")).at(-1).rows[0];
  requireValid(driver, data.register ? 409 : data.setup ? 403 : 401);
  return driver;
}
export const walletQueries = (id) => [
  stmt("SELECT gold FROM wf_accounts WHERE driver_id=?", id),
  stmt("SELECT item FROM wf_owned WHERE driver_id=?", id),
  stmt("SELECT kit,slot,item FROM wf_fittings WHERE driver_id=?", id),
  stmt("SELECT kit,color FROM wf_paints WHERE driver_id=?", id),
];
export function inventory([wallet, owned, fitted, paints], kit = 0) {
  const garage = carPrices.map(() => ({ color: 1, equipped: {} }));
  for (const r of paints.rows) garage[r.kit].color = r.color;
  for (const r of fitted.rows) garage[r.kit].equipped[r.slot] = r.item;
  return {
    gold: wallet.rows[0].gold,
    owned: owned.rows.map((r) => r.item),
    garage,
    equipped: garage[kit].equipped,
  };
}
export async function requireCar(db, id, kit) {
  requireValid(Number.isInteger(kit) && kit >= 0 && kit < carPrices.length);
  if (carPrices[kit])
    requireValid(
      (
        await db.execute(
          stmt(
            "SELECT 1 FROM wf_owned WHERE driver_id=? AND item=?",
            id,
            carId(kit),
          ),
        )
      ).rows.length,
      403,
    );
}
export async function trade(db, id, data) {
  const { item, action, kit = 0 } = data;
  const car = carPrices.findIndex((price, k) => price && carId(k) === item);
  requireValid(
    typeof item === "string" &&
      (car >= 0
        ? action === "buy" && kit === car
        : Object.hasOwn(byId, item) &&
          ["buy", "equip", "remove"].includes(action)),
  );
  if (car < 0) await requireCar(db, id, kit);
  const { slot, price } = car >= 0 ? { price: carPrices[car] } : byId[item],
    queries = [];
  if (action === "buy") {
    queries.push(
      stmt(
        `INSERT OR IGNORE INTO wf_owned(driver_id,item)
   SELECT driver_id,? FROM wf_accounts WHERE driver_id=? AND gold>=?`,
        item,
        id,
        price,
      ),
      stmt(
        "UPDATE wf_accounts SET gold=gold-? WHERE driver_id=? AND changes()=1",
        price,
        id,
      ),
    );
  }
  if (car < 0) {
    if (action === "remove")
      queries.push(
        stmt(
          "DELETE FROM wf_fittings WHERE driver_id=? AND kit=? AND slot=? AND item=?",
          id,
          kit,
          slot,
          item,
        ),
      );
    else
      queries.push(
        stmt(
          `INSERT OR REPLACE INTO wf_fittings(driver_id,kit,slot,item)
      SELECT driver_id,?,?,item FROM wf_owned WHERE driver_id=? AND item=?`,
          kit,
          slot,
          id,
          item,
        ),
      );
  }
  const results = await db.batch([...queries, ...walletQueries(id)], "write");
  const value = inventory(results.slice(-4), kit);
  requireValid(value.owned.includes(item), action === "buy" ? 402 : 403);
  return value;
}
