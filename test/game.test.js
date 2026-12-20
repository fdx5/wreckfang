import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race, time, clamp, arsenal, builds } from "../src/race.js";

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
  assert.equal(p.rockets, 2);
  assert(r.fire(p, aim(), true));
  assert(r.fire(p, aim(), true));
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
  r.hit(target, target.hp, "right", p);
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
for (let i = 0; i < 6; i++)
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
test("Manual shield absorbs a finite pool, then breaks and passes residual damage", () => {
  const { r, p, target } = grid();
  assert(!r.tryItem(p));
  r.t = 1;
  assert(r.tryItem(p));
  assert(!p.item);
  r.hit(p, 44, "rear", target);
  assert.equal(p.hp, p.maxHP);
  assert.equal(p.shield, 18);
  r.hit(p, 25, "rear", target);
  assert.equal(p.shield, 0);
  assert.equal(p.hp, p.maxHP - 7);
});
test("Pickups require crossing the lane with a free slot. EMP disables opponents only in range", () => {
  const { r, p, target } = grid();
  r.t = 1;
  const pad = r.pads.find((pad) => pad.type === "emp");
  p.x = pad.x;
  p.s = pad.s + 0.1;
  r.collect(p, p.s - 1);
  assert.equal(p.item, "shield");
  p.item = null;
  p.x = 0;
  r.collect(p, p.s - 1);
  assert.equal(p.item, null);
  p.x = pad.x;
  r.collect(p, p.s - 1);
  assert.equal(p.item, "emp");
  target.s = p.s + 12;
  r.tryItem(p);
  assert(target.jam);
  assert(!r.cars[3].jam);
  assert(!r.fire(target, track.at(target.s).f, true));
  assert(!p.jam);
});
test("Repair restores armour, extinguishes fire and clears heat without resetting distance", () => {
  const { r, p } = grid();
  r.t = 1;
  p.item = "repair";
  r.hit(p, p.maxHP - 25, "rear", null);
  p.hot = true;
  assert(p.burn);
  assert(r.tryItem(p));
  assert.equal(p.hp, 67);
  assert(!p.hot && !p.burn);
  assert.equal(p.s, 10);
});
test("Brake warning responds to entry speed. A clean apex earns an exit boost", () => {
  const { r, p } = grid();
  r.t = 1;
  const turn = track.turns[0];
  p.s = turn.s - 42;
  p.v = 77;
  assert(r.corner(p).brake);
  p.v = r.corner(p).speed * 0.94;
  assert(!r.corner(p).brake);
  p.boost = 0;
  for (let n = 0; n < 300 && p.s < turn.s + 22; n++) {
    const k = track.at(p.s + 3).k;
    r.advance(p, 0.01, {
      steer: (k * p.v ** 2) / 50 - p.x * 0.17 - p.side * 0.063,
    });
  }
  assert.equal(p.clean, 1);
  assert(p.kick > 0 && p.boost >= 17);
});
test("Unsteered acceleration runs wide while overspeed exhausts grip", () => {
  const { r, p } = grid();
  r.t = 1;
  p.s = track.turns[0].s - 42;
  p.v = 77;
  let slip = false;
  for (let n = 0; n < 240; n++) {
    r.advance(p, 0.01, { gas: true });
    slip ||= p.slide > 0.15;
  }
  assert(slip);
  assert(p.wallHits > 0);
  assert(p.hp < p.maxHP);
});
// Compare identical steering over the same 3 laps without traffic, pickups or weapons.
for (let id = 0; id < 6; id++)
  test("Braking before bends beats holding throttle on course " + id, () => {
    const track = new Circuit(id);
    function trial(steering, braking) {
      const r = new Race(track, 0, undefined, () => 0.5);
      const p = r.player;
      r.cars.slice(1).forEach((c) => (c.finish = 500));
      for (let n = 0; n < 20000 && !p.finish; n++) {
        const a = r.corner(p),
          b = track.at(p.s + 6);
        const steer = clamp(
          (b.k * p.v ** 2) / (b.dirt ? 38 : 50) - p.x * 0.19 - p.side * 0.05,
          -1,
          1,
        );
        r.step(0.01, {
          gas: true,
          brake: braking && a.brake,
          steer: steering ? steer : 0,
        });
      }
      return p;
    }
    const straight = trial(false, false),
      flat = trial(true, false),
      braked = trial(true, true);
    assert(straight.wallHits > 10);
    assert(flat.finish && braked.finish);
    assert(braked.finish < flat.finish);
    assert(braked.clean > flat.clean);
  });
test("Armour absorbs sustained fire, broken panels expose only their own hit area", () => {
  const { p, target, r, events } = grid();
  assert.deepEqual(
    r.cars.slice(0, 3).map((c) => c.hp),
    [405, 559.5, 330],
  );
  r.t = 2;
  const hit = (part) => r.hit(target, 6, part, p, r.pos(target));
  for (let i = 0; i < 4; i++) hit("rear");
  assert.deepEqual(target.parts, []);
  hit("rear");
  assert.deepEqual(target.parts, ["rear"]);
  assert.equal(target.hp, 529.5);
  hit("rear");
  assert.equal(target.hp, 521.5);
  hit("front");
  assert.equal(target.hp, 515.5);
  assert.equal(events.filter(([k, e]) => k === "hit" && e.breach).length, 1);
  assert.equal(events.filter(([k]) => k === "shed").length, 1);
  target.shield = 12;
  hit("rear");
  assert.equal(target.hp, 515.5);
  assert.equal(target.shield, 6);
});
test("Unique grids and independent default loadouts for every selection", () => {
  for (let i = 0; i < 8; i++) {
    const r = new Race(track, i);
    for (const key of ["kit", "maxHP", "top", "weapon"])
      assert.equal(new Set(r.cars.map((c) => c[key])).size, 8);
    assert.equal(r.player.kit, i);
    assert.equal(r.player.weapon, builds[i].weapon);
  }
});
test("Weapon sight uses actual reach without causing damage, emitting events or selecting targets", () => {
  const { p, r, target, events } = grid();
  r.t = 1;
  for (let i = 0; i < arsenal.length; i++) {
    p.weapon = i;
    const aim = () =>
      r.pos(target, 0.85).sub(r.muzzle(p, p.barrel)).normalize();
    target.s = 22;
    assert.equal(r.sight(aim()), target, arsenal[i].kind);
    const d = aim();
    target.x = 5;
    assert.equal(r.sight(d), null);
    target.x = 0;
    target.ghost = 1;
    assert.equal(r.sight(aim()), null);
    target.ghost = 0;
    target.s = 35;
    assert.equal(!!r.sight(aim()), i !== 1);
  }
  assert.equal(target.hp, target.maxHP);
  assert.equal(events.length, 0);
  assert.equal(r.bullets.length, 0);
});
test("Flamer has a short reach, high close damage and lingering fire", () => {
  const { r, p, target } = grid();
  r.t = 1;
  p.weapon = 1;
  const shoot = () => {
    p.gun = 0;
    r.fire(p, r.pos(target).sub(r.muzzle(p, p.barrel)));
    for (let i = 0; i < 35; i++) r.projectiles(0.01);
  };
  shoot();
  assert.equal(target.maxHP, target.hp);
  target.s = 22;
  shoot();
  assert.equal(target.hp, target.maxHP - 11);
  assert(target.ignite > 0);
  assert(
    arsenal[1].power / arsenal[1].interval >
      (2 * arsenal[0].power) / arsenal[0].interval,
  );
  for (let i = 0; i < 36; i++) r.advance(target, 0.01, {});
  assert(target.hp < target.maxHP - 11);
});
test("Brake-only turns do not drift, commanded slides unwind and boost stays on while held", () => {
  const { r, p, events } = grid();
  r.t = 1;
  p.v = 44;
  for (let i = 0; i < 24; i++) r.advance(p, 0.01, { steer: 0.61, brake: true });
  assert(!p.drift);
  assert.equal(p.scrub, 0);
  for (let i = 0; i < 30; i++) r.advance(p, 0.01, { steer: 0.61, drift: true });
  assert(p.drift && p.tail > 0.12 && p.scrub > 0.13);
  p.boost = 3;
  for (let i = 0; i < 200; i++) {
    p.x = 0;
    p.s = 10;
    r.advance(p, 0.01, { boost: true });
    assert(p.turbo);
  }
  assert.equal(p.boost, 0);
  assert.equal(events.filter(([k]) => k === "boost").length, 1);
  assert(Math.abs(p.tail) < 0.001);
});
