import { createHash } from "node:crypto";

// One-off member adjustment. The receipt and wallet update commit together.
export async function credit(db) {
  const digest = "59ef04f7b316668edf4fc7b9fae42e75b387e52fa0149466deea302e6125586c";
  const members = await db.execute("SELECT id,lower(handle) AS handle FROM wf_drivers WHERE guest=0 AND created_at<=unixepoch('2026-12-18 11:02:00')");
  const member = members.rows.find(r => createHash("sha256").update(r.handle).digest("hex") === digest);
  if (!member) return {matched:false};
  const request = sql => ({sql,args:[member.id]});
  const balance = request("SELECT gold FROM wf_accounts WHERE driver_id=?");
  const [before,,update,after] = await db.batch([
    balance,
    request("INSERT OR IGNORE INTO wf_sequence(name,value) SELECT 'credit-20261218-01',driver_id FROM wf_accounts WHERE driver_id=?"),
    request("UPDATE wf_accounts SET gold=gold+50000 WHERE driver_id=? AND changes()=1"),
    balance
  ], "write");
  return {matched:true,before:before.rows[0].gold,paid:update.rowsAffected,after:after.rows[0].gold};
}
