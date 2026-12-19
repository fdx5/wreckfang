import { test } from "node:test";
import assert from "node:assert/strict";
import { gearbox, traction } from "../src/drivetrain.js";
import { tabletBudget } from "../src/device.js";
import { Audio } from "../src/audio.js";

test("Tablet scale drops rapidly under 31 FPS and waits for sustained recovery", () => {
  let budget = tabletBudget(884736, 27, 0);
  assert.equal(budget, 460800);
  assert.equal(tabletBudget(budget, 19, 0), 320000);
  assert.equal(tabletBudget(320000, 24, 0), 320000);
  assert.equal(tabletBudget(budget, 60, 5), budget);
  assert.equal(tabletBudget(budget, 60, 6), 640000);
  assert.equal(tabletBudget(884736, 60, 8), 884736);
  assert.equal(tabletBudget(640000, 42, 0), 460800);
});

test("Shift lockout and downshift hysteresis prevent hunting without altering speed", () => {
  const car = {
    v: 22,
    top: 100,
    gear: 1,
    shift: 0,
    throttle: 1,
    rev: 1,
    scrub: 0,
  };
  assert.equal(gearbox(car, 0.01), 1);
  assert.equal(car.gear, 2);
  assert.equal(car.v, 22);
  assert.ok(car.rev < 1);
  car.v = 17;
  assert.equal(gearbox(car, 0.01), 0);
  car.shift = 0;
  car.v = 20;
  assert.equal(gearbox(car, 0.01), 0);
  car.v = 18;
  assert.equal(gearbox(car, 0.01), -1);
  assert.equal(car.gear, 1);
});

test("Torque dips then recovers without costing full-throttle pace", () => {
  const car = { throttle: 1, upswing: true };
  const samples = Array.from({ length: 19 }, (_, i) =>
    traction({ ...car, shift: (19 - i) * 0.01 }),
  );
  assert.ok(samples[5] < 0.8 && samples[14] > 1.2);
  assert.ok(Math.abs(samples.reduce((a, b) => a + b, 0) - 19) < 1e-6);
});

test("Unavailable or denied Web Audio does not block sign-in or play", () => {
  const sound = new Audio({});
  sound.startAudio = () => {
    throw Error("Audio disabled");
  };
  assert.doesNotThrow(() => sound.unlock());
  assert.doesNotThrow(() => sound.update(null, false));
  assert.equal(sound.disabled, true);
});
