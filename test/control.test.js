import test from "node:test";
import assert from "node:assert/strict";
import {
  Controls,
  actionFor,
  defaults,
  rebind,
  restoreKeys,
  steerAt,
  aimDelta,
} from "../src/controls.js";
test("Fine aim and flicks scale with pointer velocity, not pixel ratio", () => {
  const slow = aimDelta(2, -1, 32, 390, 844, 100);
  const fast = aimDelta(20, -10, 16, 390, 844, 100);
  assert.ok(fast.x > slow.x * 20 && slow.y < 0);
  assert.ok(aimDelta(20, -10, 16, 390, 844, 100, true).x < fast.x);
  assert.equal(aimDelta(20, -10, 16, 390, 844, 50).x, fast.x / 2);
});
import { Race, builds, Circuit } from "../src/race.js";

test("Remapping swaps occupied bindings, preserves arrows and protects shortcuts", () => {
  const keys = defaults();
  assert.equal(rebind(keys, "gas", "KeyS"), true);
  assert.equal(keys.brake, "KeyW");
  assert.equal(actionFor(keys, "ArrowUp"), "gas");
  assert.equal(actionFor(keys, "ShiftRight"), "boost");
  for (const key of ["Escape", "KeyM", "ArrowLeft", "Tab"])
    assert.equal(rebind(keys, "gas", key), false);
  assert.deepEqual(restoreKeys(JSON.parse(JSON.stringify(keys))), keys);
  assert.deepEqual(restoreKeys({ ...keys, fire: "KeyW" }), defaults());
});
test("Two thumbs can steer and shoot. Braking overrides boost and auto throttle until released", () => {
  const c = new Controls();
  c.automatic = true;
  c.press(11, { steer: -0.4, drift: true });
  c.press(12, { fire: true });
  c.press(13, { boost: true });
  assert.equal(c.held.gas, true);
  c.press(14, { brake: true });
  assert.equal(c.held.gas, false);
  assert.equal(c.held.boost, false);
  assert.equal(c.held.fire, true);
  c.release(14);
  c.release(12);
  assert.equal(c.held.steer, -0.4);
  assert.equal(c.held.drift, true);
  assert.equal(c.held.boost, true);
  assert.ok(!c.held.fire);
  c.automatic = false;
  c.reset();
  assert.deepEqual(c.held, {});
  c.press("KeyW", { gas: true });
  c.press("ArrowUp", { gas: true });
  c.release("ArrowUp");
  c.reset(true);
  assert.equal(c.held.gas, true);
  c.release("KeyW");
  assert.ok(!c.held.gas);
  const box = { left: 10, width: 180 };
  assert.deepEqual(
    [10, 99, 101, 190].map((x) => steerAt(x, box, 100)),
    [-1, 0, 0, 1],
  );
  assert.ok(steerAt(122, box, 70) < steerAt(122, box, 130));
});
test("Only a crossed crate unlocks one alternate weapon and respawn restores the original", () => {
  for (let i = 0; i < 6; i++) {
    const track = new Circuit(i);
    for (let kit = 0; kit < 8; kit++) {
      const r = new Race(track, kit);
      r.t = 1;
      const c = r.player,
        own = builds[kit].weapon;
      const pads = r.pads.filter((p) => p.type === "weapon");
      assert.equal(pads.length, 3);
      assert.equal(r.switchWeapon(c), false);
      const available = new Set();
      for (let lap = 1; lap <= 3; lap++)
        for (const pad of pads) available.add(r.crate(c, pad, lap));
      assert.equal(available.size, 7);
      assert.ok(!available.has(own));
      const pass = (pad) => {
        c.s = pad.s + 0.01;
        r.collect(c, c.s - 0.5);
      };
      c.x = 4;
      pass(pads[0]);
      assert.equal(c.pickupWeapon, null);
      c.x = 0;
      pass(pads[0]);
      const found = c.pickupWeapon;
      assert.notEqual(found, null);
      assert.equal(c.weapon, own);
      assert.equal(c.item, "shield");
      assert.equal(r.switchWeapon(c), true);
      assert.equal(c.weapon, found);
      c.x = pads[1].x;
      pass(pads[1]);
      assert.notEqual(c.pickupWeapon, found);
      assert.equal(c.weapon, c.pickupWeapon);
      c.x = 0;
      pass(pads[0]);
      assert.notEqual(c.pickupWeapon, found);
      assert.equal(r.switchWeapon(c), true);
      assert.equal(c.weapon, own);
      r.switchWeapon(c);
      c.dead = 0.005;
      r.step(0.01);
      assert.equal(c.pickupWeapon, null);
      assert.equal(c.weapon, own);
      assert.equal(r.switchWeapon(c), false);
    }
  }
});
test("Roadside mesh follows the drivable width and cars keep their own collision widths", () => {
  for (let id = 0; id < 6; id++) {
    const t = new Circuit(id);
    const widths = t.frames.map((f, s) => {
      const half = t.roadside(s, 9.3).distanceTo(f.p);
      assert.ok(Math.abs(half - 9.3 - f.widthDelta) < 0.0001);
      return half;
    });
    assert.ok(Math.max(...widths) - Math.min(...widths) > 3);
    for (let i = 1; i < widths.length; i++)
      assert.ok(Math.abs(widths[i] - widths[i - 1]) < 0.2);
    const r = new Race(t);
    assert.ok(r.cars[6].halfWidth > r.cars[7].halfWidth);
  }
});
