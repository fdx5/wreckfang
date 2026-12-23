import test from "node:test";
import assert from "node:assert/strict";
import {
  Controls,
  TouchDrive,
  wheelInput,
  actionFor,
  defaults,
  rebind,
  restoreKeys,
  steerAt,
  aimDelta,
  touchLayout,
  pedalAt,
} from "../src/controls.js";
test("Device-specific thumb layout is bounded and ignores invalid storage", () => {
  assert.deepEqual(touchLayout(null), {
    size: 100,
    lift: 0,
    right: false,
    dragFire: false,
    autoAim: true,
  });
  assert.deepEqual(
    touchLayout({ size: 5, lift: Infinity, right: true, dragFire: "yes" }),
    { size: 85, lift: 0, right: true, dragFire: false, autoAim: true },
  );
  assert.deepEqual(
    touchLayout({
      size: 400,
      lift: 120,
      right: false,
      dragFire: true,
      autoAim: false,
    }),
    { size: 125, lift: 100, right: false, dragFire: true, autoAim: false },
  );
});
test("A sliding thumb changes pedals only inside the next button", () => {
  const row = ["brake", "gas", "boost"].map((key, i) => ({
    key,
    box: { left: i * 60, right: i * 60 + 55, top: 20, bottom: 70 },
  }));
  assert.equal(pedalAt(25, 23, row).key, "brake");
  assert.equal(pedalAt(62, 40, row), undefined);
  assert.equal(pedalAt(72, 40, row).key, "gas");
  assert.equal(pedalAt(130, 68, row).key, "boost");
  assert.equal(pedalAt(130, 92, row), undefined);
});
test("Large touch pads resist jitter across the centre seam and scale drift travel", () => {
  const p = {
    key: "steer",
    x: 70,
    y: 120,
    box: { left: 0, width: 300, height: 124 },
  };
  const options = { buttons: true };
  assert.deepEqual(wheelInput(70, 120, p, options), { steer: -1 });
  assert.deepEqual(wheelInput(154, 75, p, options), { steer: 0 });
  assert.deepEqual(wheelInput(161, 67, p, options), { steer: 1, drift: true });
  assert.deepEqual(wheelInput(175, 100, p, options), { steer: 1 });
});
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
const touch = { buttons: true, assist: true, automatic: true, steering: 100 };
test("Thumb zones reverse across the seam and drift only on a deliberate upward swipe", () => {
  const p = { key: "steer", x: 34, y: 80, box: { left: 10, width: 180 } };
  assert.deepEqual(wheelInput(34, 80, p, touch), { steer: -1 });
  assert.deepEqual(wheelInput(111, 53, p, touch), { steer: 1 });
  assert.deepEqual(wheelInput(155, 34, p, touch), { steer: 1, drift: true });
  assert.deepEqual(wheelInput(72, 55, p, touch), { steer: -1, drift: true });
  assert.deepEqual(wheelInput(100, 65, p, touch), { steer: 0 });
  assert.deepEqual(wheelInput(100, 60, { ...p, key: "drift", x: 100 }, touch), {
    drift: true,
  });
  assert.equal(steerAt(189, p.box, 65), 1);
  assert.equal(steerAt(11, p.box, 65), -1);
});
test("Touch taps survive a skipped render, ramp with time and release on reset", () => {
  const g = new Race(new Circuit(0));
  const pad = new TouchDrive();
  const opts = { ...touch, assist: false };
  const next = (input = {}) => pad.sample(g, input, opts, 0.01);
  pad.tapDirection(-1);
  assert.ok(next().steer < -0.15);
  for (let i = 0; i < 9; i++) next();
  assert.equal(next().steer, 0);
  pad.tapDirection(1);
  pad.reset();
  assert.equal(next().steer, 0);
  const short = next({ steer: 1 }).steer;
  // The first touch is gentle, a straight keeps lock in reserve, and a long
  // hold still reaches the stop.
  assert.ok(short > 0.1 && short < 0.3);
  for (let i = 0; i < 48; i++) next({ steer: 1 });
  const straight = next({ steer: 1 }).steer;
  assert.ok(straight > 0.6 && straight < 0.75);
  for (let i = 0; i < 70; i++) next({ steer: 1 });
  assert.equal(next({ steer: 1 }).steer, 1);
  g.player.side = 4;
  assert.equal(next({ steer: -1 }).steer, -1);
  assert.equal(
    pad.sample(g, { steer: 0.27 }, { ...opts, buttons: false }, 0.01).steer,
    0.27,
  );
});
test("Corner assist brakes only on auto throttle, leaving manual, boost and drift in control", () => {
  const g = new Race(new Circuit(0));
  g.t = 10;
  const pad = new TouchDrive();
  Object.assign(g.player, { s: g.track.turns[0].s - 16, v: 72 });
  const input = { gas: true, fire: true };
  const assisted = pad.sample(g, input, touch, 0.01);
  assert.equal(assisted.brake, true);
  assert.equal(assisted.gas, false);
  assert.equal(assisted.fire, true);
  assert.equal(assisted.turnIntent, 0);
  assert.deepEqual(input, { gas: true, fire: true });
  for (const opts of [
    { ...touch, automatic: false },
    { ...touch, assist: false },
  ])
    assert.equal(pad.sample(g, input, opts, 0.01).brake, false);
  for (const override of [{ boost: true }, { drift: true }])
    assert.equal(
      pad.sample(g, { ...input, ...override }, touch, 0.01).brake,
      false,
    );
});
test("All eight cars settle earlier after releasing touch steering and reverse promptly", () => {
  const circuit = new Circuit(0);
  for (let kit = 0; kit < 8; kit++) {
    const run = (mobile, reverse) => {
      const g = new Race(circuit, kit),
        p = g.player,
        pad = new TouchDrive();
      Object.assign(p, { s: 24, x: 0, v: 32 });
      g.t = 8;
      for (let i = 0; i < (reverse ? 42 : 90); i++) {
        const input = { gas: true, steer: i < 26 ? 1 : reverse ? -1 : 0 };
        g.advance(p, 0.01, mobile ? pad.sample(g, input, touch, 0.01) : input);
      }
      return p;
    };
    const normal = run(false, false),
      assisted = run(true, false);
    assert.ok(assisted.x > 0.4 && assisted.x < normal.x * 0.8);
    assert.ok(run(true, true).side < run(false, true).side);
  }
});
test("A steering release or reversal settles promptly without steering the car by itself", () => {
  const track = new Circuit(0);
  for (const fps of [60, 100]) {
    for (let kit = 0; kit < 8; kit++) {
      for (const direction of [-1, 1]) {
        const g = new Race(track, kit);
        const p = g.player;
        g.t = 5;
        Object.assign(p, { s: 24, x: 0, v: 40 });
        const drive = (steer) => g.advance(p, 1 / fps, { gas: true, steer });
        for (let i = 0; i < fps * 0.25; i++) drive(direction);
        assert.ok(p.side * direction > 4);
        for (let i = 0; i < fps * 0.21; i++) drive(-direction);
        assert.ok(p.side * direction < 0);
        for (let i = 0; i < fps * 0.5; i++) drive(0);
        assert.ok(Math.abs(p.steer) < 0.001 && Math.abs(p.side) < 1);
      }
    }
  }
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
