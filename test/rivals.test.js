import test from "node:test";
import assert from "node:assert/strict";
import { Race, Circuit } from "../src/race.js";

const track = new Circuit(0);
function scenario(level = 2) {
  const r = new Race(
    track,
    0,
    () => {},
    () => 0.5,
    3,
    {},
    level,
  );
  r.t = 21;
  const c = r.cars[2];
  for (const car of r.cars)
    Object.assign(car, { s: 500 + car.id * 64, x: 0, v: 42, ghost: 0 });
  r.traffic = [];
  Object.assign(c, { s: 70, lane: 0, boost: 0, item: "shield" });
  return { r, c, p: r.player };
}
test("Upper tiers can hold depleted nitro on a clear straight but lift for a slower car", () => {
  for (const level of [0, 1, 2, 3]) {
    const { r, c, p } = scenario(level);
    assert.equal(!!r.brain(c, 0.01).boost, level >= 2);
    r.advance(c, 0.01, {});
    assert.equal(c.turbo, level >= 2);
    p.s = c.s + 5;
    p.v = 22;
    assert.ok(!r.brain(c, 0.01).boost);
  }
});
test("Expert braking uses each car's tyres, the upcoming bend and the racing surface", () => {
  const { r, c } = scenario(3);
  const apex = track.turns.reduce((a, b) => (a.curve > b.curve ? a : b));
  c.s = apex.s - 12;
  c.v = 95;
  assert.ok(r.brain(c, 0.01).brake);
  const limit = c.cornerPace;
  c.grip *= 0.75;
  c.decision = 0;
  assert.ok(r.brain(c, 0.01).brake);
  assert.ok(c.cornerPace < limit);
});
test("A closing rival commits to the available side and defends against rear threats", () => {
  for (const side of [-1, 1]) {
    const { r, c, p } = scenario();
    Object.assign(p, { s: c.s + 10, v: 23 });
    Object.assign(r.cars[5], { s: c.s - 3, x: side * 3 });
    r.brain(c, 0.01);
    assert.ok(c.lane * side < -2.7);
    assert.ok(c.shield > 0);
    assert.equal(c.item, null);
  }
});
test("Short-range guns hold fire beyond reach and rounds lead according to muzzle velocity", () => {
  const { r, c, p } = scenario();
  p.s = c.s + 26;
  c.gun = 0;
  c.weapon = 1;
  r.rivalAttack(c, p, 26, 0.01);
  assert.equal(r.bullets.length, 0);
  const aim = [];
  r.fire = (_, dir) => {
    aim.push(dir.clone().normalize());
    return true;
  };
  p.side = 3;
  for (const weapon of [4, 6]) {
    c.weapon = weapon;
    r.rivalAttack(c, p, 26, 0.01);
  }
  assert.equal(aim.length, 2);
  assert.ok(aim[1].dot(track.at(c.s).r) > aim[0].dot(track.at(c.s).r));
});
