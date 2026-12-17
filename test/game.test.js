import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race, time } from "../src/race.js";

const track = new Circuit(0);
function grid() {
  const events = [];
  const r = new Race(
    track,
    0,
    (name, e) => events.push([name, e]),
    () => 0.5,
  );
  const [p, target, ...rest] = r.cars;
  for (const car of rest) car.s += 125;
  p.s = 10;
  target.s = 35;
  target.x = p.x = 0;
  return { r, p, target, events };
}
test("Countdown and throttle do not pull the trigger", () => {
  const { r, p, events } = grid();
  assert.equal(r.fire(p, track.at(0).f), false);
  for (let i = 0; i < 580; i++) r.step(0.01, { gas: true });
  assert(p.v > 0);
  assert.deepEqual(
    events.filter(([n]) => n === "count").map(([, e]) => e),
    [3, 2, 1, 0],
  );
  assert(!events.some(([n, e]) => n === "shot" && e.owner === p));
});
test("Flight takes time. Shots miss after a lane change, direct hits damage the rear", () => {
  const { r, p, target, events } = grid();
  r.t = 1;
  const aim = () => r.pos(target).sub(r.muzzle(p, p.barrel));
  assert(r.fire(p, aim()));
  assert(!r.fire(p, aim()));
  r.projectiles(0.01);
  assert.equal(target.hp, target.maxHP);
  for (let i = 0; i < 25; i++) r.projectiles(0.01);
  assert.equal(target.hp, target.maxHP - 6);
  assert.equal(events.find(([n]) => n === "hit")[1].part, "rear");
  assert(r.fire(p, r.pos(target).sub(r.muzzle(p, 0)), true));
  target.x = 5;
  for (let i = 0; i < 40; i++) r.projectiles(0.01);
  assert.equal(target.hp, target.maxHP - 6);
  assert(!r.fire(p, aim(), true));
});
test("Barrels alternate, heat locks the gun, cooling restores it", () => {
  const { r, p } = grid();
  r.t = 1;
  for (let i = 0; i < 20 && !p.hot; i++) {
    assert(r.fire(p, track.at(p.s).f));
    assert.equal(r.bullets.at(-1).side, i % 2 ? -1 : 1);
    for (let j = 0; j < 10; j++) r.advance(p, 0.01, {});
  }
  assert(p.hot);
  assert(!r.fire(p, track.at(p.s).f));
  for (let j = 0; j < 230; j++) r.advance(p, 0.01, {});
  assert(r.fire(p, track.at(p.s).f));
});
test("Contact, part loss, destruction and respawn preserve driver and distance", () => {
  const { r, p, target, events } = grid();
  r.t = 1;
  target.s = p.s + 4;
  p.v = 55;
  target.v = 22;
  r.bump(p, target);
  assert(p.hp < p.maxHP && target.hp < target.maxHP);
  assert(target.parts.includes("rear"));
  r.hit(target, 45, "left", p);
  assert(target.parts.includes("left"));
  r.hit(target, 99, "right", p);
  assert.equal(new Set(target.parts).size, 6);
  assert.equal(events.filter(([n]) => n === "wreck").length, 1);
  const s = target.s;
  for (let i = 0; i < 225; i++) r.advance(target, 0.01, {});
  if (target.dead) r.advance(target, 0.01, {});
  assert.equal(target.s, s);
  assert(target.ghost > 0);
  assert.equal(target.respawns, 1);
  r.hit(target, 55, "left", p);
  assert.equal(target.hp, target.maxHP);
  assert.deepEqual(target.parts, []);
  assert.equal(r.cars[1], target);
  assert.equal(r.cars.length, 8);
});
test("Race clock rounds through a minute", () =>
  assert.equal(time(59.999), "1:00.00"));
for (let i = 0; i < 3; i++)
  test("Eight original cars finish three laps on circuit " + i, () => {
    const c = new Circuit(i);
    assert(c.frames.some((f) => f.dirt) && c.frames.some((f) => !f.dirt));
    assert(c.frames.some((f) => f.p.y > 20));
    let seed = 2450;
    const r = new Race(
      c,
      i,
      undefined,
      () => (seed = (seed * 16807) % 2147483647) / 2147483647,
    );
    const starters = r.cars.slice();
    for (let j = 0; j < 22000 && r.results.length < 8; j++) {
      const p = r.player,
        b = c.at(p.s + 12);
      r.step(1 / 70, {
        gas: true,
        steer: b.k * p.v * p.v * 0.012 - p.x * 0.12,
        boost: Math.abs(b.k) < 0.003,
        brake: Math.abs(b.k) > 0.017 && p.v > 50,
      });
    }
    assert.equal(r.results.length, 8);
    assert.deepEqual(r.order, r.results);
    starters.forEach((car) => {
      assert(r.results.includes(car));
      assert.equal(car.splits.length, 3);
      assert(car.s >= r.goal);
    });
  });
