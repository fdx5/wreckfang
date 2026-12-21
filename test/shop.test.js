import test from "node:test";
import assert from "node:assert/strict";
import { Race, Circuit, arsenal } from "../src/race.js";
import { advanceSpecial, applyRecoil } from "../src/special.js";
import { catalog, parts, finishAt, paintCount } from "../src/catalog.js";
import { openStore, initializeSchema } from "../server/api.js";
import { signIn, trade } from "../server/accounts.js";

const course = new Circuit(0);
test("One special burst loses 10% progressively at any frame rate without undoing braking", () => {
  for (const [special, duration] of [
    ["avenger", 5],
    ["swarm", 1],
    ["prism", 7],
  ]) {
    for (const fps of [30, 60, 120]) {
      const race = new Race(
        course,
        0,
        () => {},
        () => 0.5,
        3,
        { special },
      );
      const c = race.player;
      c.v = 60;
      race.t = 2;
      race.switchWeapon(c);
      assert.ok(race.fire(c, course.at(c.s).f));
      for (let i = 1; i <= fps * duration; i++) {
        c.v += 22 / fps;
        applyRecoil(c, 1 / fps);
        if (i === (fps * duration) / 2) assert.ok(Math.abs(c.v - 57) < 1e-6);
      }
      assert.ok(Math.abs(c.v - 54) < 1e-6);
      assert.equal(c.special.recoil, null);
      c.v += 1;
      applyRecoil(c, 1 / fps);
      assert.ok(c.v > 54.99);
    }
  }
  const race = new Race(
    course,
    0,
    () => {},
    () => 0.5,
    3,
    { special: "swarm" },
  );
  const c = race.player;
  race.t = 30;
  c.v = 50;
  race.switchWeapon(c);
  race.fire(c, course.at(c.s).f);
  race.advance(c, 1 / 60, { gas: true, boost: true });
  assert.ok(c.v < 50 && c.v > 49);
  c.v = 15;
  applyRecoil(c, 0.5);
  assert.equal(c.v, 15);
});
test("Upper tiers mount upgrades and fire staggered specials from physical sockets", () => {
  for (const [difficulty, count] of [0, 0, 3, 7].entries()) {
    const race = new Race(
      course,
      0,
      () => {},
      () => 0.5,
      3,
      {},
      difficulty,
    );
    assert.equal(race.cars.filter((c) => c.special).length, count);
    assert.equal(race.player.special, undefined);
    assert.equal(
      race.cars.filter((c) => c.equipped).length,
      difficulty >= 2 ? 7 : 0,
    );
    if (!count) continue;
    race.t = 40;
    const [p, laser] = race.cars;
    for (const c of race.cars) {
      c.s = 120 - c.id * 12;
      c.x = 0;
      c.ghost = 0;
    }
    race.brain(laser, 0.1);
    assert.ok(laser.special.lock > 0);
    assert.equal(race.bullets.length, 0);
    for (let j = 0; j < 13; j++) race.brain(laser, 0.1);
    assert.equal(laser.special.active, 7);
    assert.equal(race.bullets.length, 2);
    assert.deepEqual(race.bullets[0].p, race.socket(laser, 0));
    advanceSpecial(race, laser, 7);
    assert.equal(laser.special.cool, 30);
    assert.equal(race.bullets.length, 140);
    race.bullets = [];
    for (const idx of [4, 7]) {
      race.t += 8;
      const bot = race.cars[idx];
      for (let j = 0; j < 13; j++) race.brain(bot, 0.1);
      assert.equal(race.bullets.length, idx === 4 ? 4 : 1);
      assert.ok(
        race.bullets.every(
          (b) => b.owner === bot && b.special === bot.equipped.special,
        ),
      );
      race.bullets = [];
    }
    assert.equal(p.boostScale, 1);
  }
});
test("Upgraded CPUs react earlier while player stats and default AI remain unchanged", () => {
  let previous = Infinity;
  for (let level = 0; level < 4; level++) {
    const race = new Race(
      course,
      0,
      () => {},
      () => 0.5,
      3,
      {},
      level,
    );
    const cpu = race.cars[1];
    cpu.decision = 0;
    race.brain(cpu, 1 / 60);
    if (!level) assert.equal(cpu.decision, 0.55 + 0.5 * 0.62);
    assert.ok(cpu.decision < previous);
    previous = cpu.decision;
    assert.equal(race.player.top, 76);
  }
});
test("A saved legacy build remains on its original car without bypassing ownership", async (t) => {
  const db = await openStore({ url: "file::memory:" });
  t.after(() => db.close());
  await db.batch(
    [
      "DELETE FROM wf_sequence WHERE name='garage-v1'",
      "ALTER TABLE wf_starts DROP COLUMN difficulty",
      `INSERT INTO wf_drivers(handle,guest,settings) VALUES('OldDriver',0,'{"kit":5,"color":177}')`,
      "INSERT INTO wf_accounts(driver_id,gold) VALUES(1,20000)",
      "INSERT INTO wf_owned VALUES(1,'engine-2')",
      "INSERT INTO wf_equipped VALUES(1,'engine','engine-2')",
    ],
    "write",
  );
  await initializeSchema(db);
  await assert.rejects(
    trade(db, 1, { action: "equip", item: "engine-2", kit: 5 }),
    { status: 403 },
  );
  const purchased = await trade(db, 1, {
    action: "buy",
    item: "car-5",
    kit: 5,
  });
  assert.deepEqual(purchased.garage[5], {
    color: 177,
    equipped: { engine: "engine-2" },
  });
  await trade(db, 1, { action: "remove", item: "engine-2", kit: 5 });
  await initializeSchema(db);
  assert.equal(
    (await db.execute("SELECT count(*) FROM wf_fittings")).rows[0][0],
    0,
  );
});
test("Catalog entries, paints and fitted parts carry into the player vehicle only", () => {
  assert.equal(parts.length, 53);
  assert.equal(new Set(catalog.map((i) => i.id)).size, 56);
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
  ["swarm", 12, 1, 4, 4],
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
test("Each press spends one of three rockets independently of the selected special", () => {
  const g = new Race(course, 0, undefined, undefined, 3, { special: "swarm" });
  const c = g.player;
  g.t = 1;
  g.switchWeapon(c);
  assert.ok(g.fire(c, course.at(c.s).f, true));
  assert.equal(g.bullets.length, 1);
  assert.equal(g.bullets[0].weapon.power, 56);
  assert.equal(c.rocket, 5.5);
  assert.equal(c.special.cool, 0);
  assert.ok(c.special.selected);
  assert.equal(c.rockets, 2);
  assert.ok(g.fire(c, course.at(c.s).f, true));
  assert.ok(g.fire(c, course.at(c.s).f, true));
  assert.equal(g.fire(c, course.at(c.s).f, true), false);
  assert.equal(c.rockets, 0);
  assert.equal(g.bullets.length, 3);
});
test("Missiles reacquire live targets every four rounds and stop when jammed", () => {
  for (const fps of [30, 60, 120]) {
    const g = new Race(course, 0, undefined, undefined, 3, {
      special: "swarm",
    });
    const c = g.player;
    g.t = 2;
    g.switchWeapon(c);
    assert.ok(g.fire(c, course.at(c.s).f));
    const previous = g.bullets[0].target;
    previous.dead = 1;
    for (let i = 1; i <= fps / 3; i++) advanceSpecial(g, c, 1 / fps);
    assert.equal(g.bullets.length, 8);
    assert.ok(
      g.bullets.slice(4).every((b) => b.target && b.target !== previous),
    );
    c.jam = 1;
    advanceSpecial(g, c, 1);
    assert.equal(g.bullets.length, 8);
    assert.equal(c.special.cool, 30);
  }
});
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
