import test from "node:test";
import assert from "node:assert/strict";
import { Game } from "../src/game.js";

function seeded(n = 103) {
  return () => {
    n = (n * 16807) % 2147483647;
    return n / 2147483647;
  };
}
test("all loadouts can finish a full run including upgrades and boss phase two", () => {
  for (let kit = 0; kit < 3; kit++) {
    const events = new Set();
    const g = new Game(kit, (name) => events.add(name), seeded());
    let breaks = 0;
    for (let i = 0; !g.over && i < 15000; i++) {
      if (g.intermission) {
        const d = g.d;
        g.step(1 / 60, { boost: true });
        assert.equal(g.d, d);
        g.upgrade(breaks === 0 ? 2 : 0);
        breaks++;
      }
      const dir = (g.boss || g.enemies[0] || g).x - g.x;
      const boost = g.bombs.some((a) => a.fuse - a.age < 0.24);
      g.step(1 / 60, {
        boost,
        left: dir < -0.7,
        right: dir > 0.7,
        rocket: true,
      });
      assert.ok(
        g.hp <= g.max &&
          g.boost >= 0 &&
          g.boost <= 100 &&
          Math.abs(g.x) <= 6.45,
      );
    }
    assert.equal(breaks, 2);
    assert.equal(g.over, "won");
    for (const k of ["boss", "rage", "gun", "rocket", "blast", "boost", "pit"])
      assert.ok(events.has(k), k);
  }
});
test("without steering or firing a stopped run cannot progress after destruction", () => {
  const g = new Game(0, undefined, seeded());
  for (let i = 0; i < 22000 && !g.over; i++) {
    if (g.intermission) g.upgrade(0);
    g.step(1 / 90, {});
  }
  assert.equal(g.over, "lost");
  const d = g.d;
  g.step(1, { boost: true });
  assert.equal(d, g.d);
});
test("ram protects during boost and scores only once", () => {
  const g = new Game(0);
  g.spawn = 8;
  const e = g.enemy(2, 0, 11);
  g.step(0.01, { boost: true });
  assert.equal(g.kills, 1);
  assert.equal(g.hp, 100);
  g.strike(e, 100);
  assert.equal(g.kills, 1);
});
test("damage grace period, repair cap, cooldown and boost lockout", () => {
  const g = new Game(0);
  g.hurt(17);
  g.hurt(30);
  assert.equal(g.hp, 83);
  g.drops.push({ x: 0, z: 10 });
  g.step(0.01, { rocket: true });
  assert.equal(g.hp, 100);
  assert.ok(g.cd > 4.9);
  g.boost = 0.01;
  g.step(0.01, { boost: true });
  g.step(0.01, { boost: true });
  assert.ok(g.lock > 0);
  assert.equal(g.boosting, false);
});
test("steering and travel agree across refresh rates", () => {
  function trace(hz) {
    const g = new Game(0, undefined, seeded());
    g.spawn = 4;
    for (let i = 0; i < hz / 2; i++)
      g.step(1 / hz, { left: true, boost: true });
    return g;
  }
  const a = trace(90),
    b = trace(144);
  assert.ok(Math.abs(a.x - b.x) < 0.07);
  assert.ok(Math.abs(a.d - b.d) < 0.25);
});
