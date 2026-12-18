import test from "node:test";
import assert from "node:assert/strict";
import { Race, Circuit, arsenal } from "../src/race.js";
import { advanceSpecial } from "../src/special.js";
import { catalog, parts, finishAt, paintCount } from "../src/catalog.js";
import { openStore, initializeSchema } from "../server/api.js";
import { signIn, trade } from "../server/accounts.js";

const course = new Circuit(0);
test("Catalog entries, paints and fitted parts carry into the player vehicle only", () => {
  assert.equal(parts.length, 50);
  assert.equal(new Set(catalog.map((i) => i.id)).size, 53);
  assert.equal(paintCount, 368);
  for (let i = 8; i < paintCount; i++)
    assert.doesNotMatch(finishAt(i).preview, /undefined|NaN/);
  const race = new Race(course, 0, undefined, undefined, 3, {
    engine: "engine-4",
    tire: "tire-3",
    bumper: "bumper-8",
    armor: "armor-1",
    wing: "wing-1",
    turbo: "turbo-3",
  });
  const normal = new Race(course);
  assert.equal(race.player.hp, normal.player.hp + 73);
  assert.equal(race.player.top, normal.player.top * 1.08);
  assert.equal(race.player.boostScale, 1.24);
  assert.equal(race.player.grip, normal.player.grip * 1.1);
  assert.equal(race.cars[1].top, normal.cars[1].top);
});
for (const [special, count, seconds, mult, barrels] of [
  ["avenger", 325, 5, 3, 1],
  ["swarm", 4, 0, 4, 4],
  ["prism", 140, 7, 3, 2],
]) {
  test(
    special + " emits from the mounted barrels and locks for 30 seconds",
    () => {
      const rounds = [];
      const g = new Race(
        course,
        2,
        (name, b) => {
          if (name === "shot") rounds.push(b);
        },
        undefined,
        3,
        { special },
      );
      g.t = 1;
      const c = g.player,
        s = c.special,
        f = course.at(c.s).f;
      g.switchWeapon(c);
      assert.ok(g.fire(c, f));
      assert.equal(s.active, seconds);
      assert.equal(g.bullets.length, barrels);
      for (const [i, b] of g.bullets.entries()) {
        assert.deepEqual(b.p, g.socket(c, i));
        assert.equal(b.weapon.power, arsenal[c.weapon].power * mult);
        if (special === "swarm") assert.ok(b.target);
      }
      if (special === "prism") {
        const target = g.cars[1];
        g.projectiles(0.01);
        assert.ok(target.hp < target.maxHP);
      }
      for (let i = 0; i < seconds * 100; i++) advanceSpecial(g, c, 0.01);
      assert.equal(rounds.length, count);
      assert.equal(s.selected, false);
      assert.ok(Math.abs(s.cool - 30) < 0.0001);
      advanceSpecial(g, c, 29.99);
      assert.equal(g.switchWeapon(c), false);
      advanceSpecial(g, c, 0.01);
      assert.equal(g.switchWeapon(c), true);
    },
  );
}
test("Legacy grants are applied once, session ownership is respected and purchases are atomic", async (t) => {
  const db = await openStore({ url: "file::memory:" });
  t.after(() => db.close());
  await db.execute(
    "INSERT INTO wf_drivers(handle,guest) VALUES('Member',0),('Guest003',1),('Racer',0)",
  );
  await db.execute("INSERT INTO wf_sessions VALUES('old',1,unixepoch()+100)");
  await initializeSchema(db);
  const gold = async () =>
    (
      await db.execute("SELECT gold FROM wf_accounts ORDER BY driver_id")
    ).rows.map((r) => r.gold);
  assert.deepEqual(await gold(), [1000, 0, 1000]);
  const credentials = { handle: "Member", password: "1234" };
  const auth = (data, previous = "") =>
    signIn(db, data, Math.random().toString(), previous, 300);
  await assert.rejects(auth({ handle: "Member" }), { status: 400 });
  await assert.rejects(auth({ ...credentials, password: "123" }), {
    status: 400,
  });
  await assert.rejects(auth(credentials), { status: 428 });
  await assert.rejects(auth({ ...credentials, setup: true }), { status: 403 });
  assert.equal((await auth({ ...credentials, setup: true }, "old")).id, 1);
  assert.notEqual(
    (await db.execute("SELECT secret FROM wf_accounts WHERE driver_id=1"))
      .rows[0].secret,
    credentials.password,
  );
  await assert.rejects(
    auth({ ...credentials, password: "wrong", setup: true }),
    { status: 401 },
  );
  await assert.rejects(auth({ ...credentials, register: true }), {
    status: 409,
  });
  assert.equal((await auth(credentials)).id, 1);
  assert.equal(
    (await auth({ ...credentials, handle: "Racer", setup: true })).id,
    3,
  );
  const buy = (item) => trade(db, 1, { action: "buy", item });
  await assert.rejects(buy("avenger"), { status: 402 });
  await assert.rejects(trade(db, 1, { action: "equip", item: "prism" }), {
    status: 403,
  });
  await Promise.all([buy("decal-1"), buy("decal-1")]);
  await initializeSchema(db);
  assert.deepEqual(await gold(), [750, 0, 1000]);
  await db.execute("UPDATE wf_accounts SET gold=25000 WHERE driver_id=1");
  await buy("swarm");
  assert.equal((await buy("avenger")).equipped.special, "avenger");
  assert.equal(
    (await trade(db, 1, { action: "remove", item: "avenger" })).equipped
      .special,
    undefined,
  );
  const w = await trade(db, 1, { action: "equip", item: "swarm" });
  assert.equal(w.gold, 0);
  assert.equal(w.equipped.special, "swarm");
  assert.equal(w.equipped.decal, "decal-1");
});
