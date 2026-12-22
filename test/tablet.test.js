import { test } from "node:test";
import assert from "node:assert/strict";
import { gearbox, traction } from "../src/drivetrain.js";
import {
  initialLevel,
  tabletGovernor,
  reflectionBudget,
  tabletProfile,
  isTablet,
} from "../src/device.js";
import { Audio } from "../src/audio.js";

test("A fast grid and intermittent long frames cannot trigger a resolution increase", () => {
  const governor = tabletGovernor();
  for (let i = 0; i < 8; i++)
    assert.equal(governor.sample(60, 0, false), false);
  for (let i = 0; i < 8; i++) assert.equal(governor.sample(60, 0.075), false);
  assert.equal(governor.sample(61, 0.18), false);
  assert.equal(governor.sample(61, 0.18), true);
  assert.equal(governor.level, initialLevel - 1);
  assert.equal(tabletProfile(governor.level, 0, 1180 * 820).pixels, 1728000);
});

test("Tablet quality sheds optional passes before pixels and recovers gradually", () => {
  const controller = tabletGovernor();
  const profile = () => tabletProfile(controller.level, 0, 1180 * 820);
  const start = profile();
  assert.equal(controller.level, initialLevel);
  assert.ok(start.probe > 0);
  assert.equal(controller.sample(19), false);
  controller.reset();
  assert.equal(controller.sample(27), false);
  assert.equal(controller.sample(44), true);
  assert.equal(profile().pixels, start.pixels);
  assert.equal(profile().probe, 0);
  assert.ok(profile().reach < start.reach);
  for (let i = 0; i < 20; i++) controller.sample(30);
  assert.equal(controller.level, 0);
  assert.ok(profile().pixels >= 1152000);
  for (let i = 0; i < 4; i++) assert.equal(controller.sample(60), false);
  assert.equal(controller.sample(60), true);
  assert.equal(controller.level, 1);
  for (let i = 0; i < 40; i++) controller.sample(60);
  assert.equal(profile().pixels, 2764800);
});

test("A single slow sample does not lower resolution and promotions have a cooldown", () => {
  const controller = tabletGovernor();
  for (const fps of [60, 30, 56, 60, 45, 54])
    assert.equal(controller.sample(fps), false);
  controller.sample(29);
  controller.sample(29);
  for (let i = 0; i < 8; i++) assert.equal(controller.sample(60), false);
  assert.equal(controller.sample(60), true);
  assert.equal(controller.level, initialLevel);
});

test("Tablet presets respect large viewports in both orientations and ignore automatic changes", () => {
  for (const [w, h] of [
    [1180, 820],
    [1024, 1366],
    [1376, 1032],
    [768, 1024],
  ]) {
    const area = w * h;
    for (let level = 0; level <= 5; level++) {
      const presets = [0, 1, 2, 3].map((q) => tabletProfile(level, q, area));
      for (const preset of presets) assert.ok(preset.pixels >= area);
      assert.ok(presets[1].pixels < presets[2].pixels);
      assert.ok(presets[2].pixels < presets[3].pixels);
      assert.equal(presets[3].shadows, true);
      for (const q of [1, 2, 3])
        assert.deepEqual(presets[q], tabletProfile(0, q, area));
    }
  }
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

test("A fine pointer desktop can report touch support without being an iPad", () => {
  const pc = {
    width: 1920,
    height: 1080,
    coarse: false,
    touches: 1,
    userAgent: "Windows NT",
  };
  assert.equal(isTablet(pc), false);
  assert.equal(isTablet({ ...pc, coarse: true, fine: true }), false);
  assert.equal(isTablet({ ...pc, userAgent: "Macintosh", touches: 5 }), true);
  assert.equal(isTablet({ ...pc, userAgent: "Macintosh", touches: 0 }), false);
  assert.equal(isTablet({ ...pc, coarse: true, width: 820 }), true);
  assert.equal(isTablet({ ...pc, coarse: true, width: 390 }), false);
});

test("Sustained near misses shed reflection load before pixels and avoid a premature promotion", () => {
  const g = tabletGovernor();
  for (const fps of [57, 56, 54]) assert.equal(g.sample(fps), false);
  assert.equal(g.sample(57), true);
  assert.equal(g.level, initialLevel - 1);
  for (let i = 0; i < 14; i++) assert.equal(g.sample(59, 0.01), false);
  for (let i = 0; i < 7; i++) assert.equal(g.sample(60, 0.03), false);
  for (let i = 0; i < 4; i++) assert.equal(g.sample(60), false);
  assert.equal(g.sample(60), true);
});

test("A steady browser cadence keeps the original pixel budget after a reflection trial", () => {
  const g = tabletGovernor();
  for (let i = 0; i < 25; i++) {
    g.sample(56.6 + Math.sin(i) * 0.25, 0);
    assert.ok(g.level >= initialLevel - 1);
    if (i === 3) assert.equal(g.level, initialLevel - 1);
  }
  assert.equal(g.level, initialLevel);
  for (let i = 0; i < 4; i++) g.sample(44, 0.21);
  assert.equal(g.level, initialLevel - 2);
});
test("Repeated late frames at the same mean rate still trigger load shedding", () => {
  const g = tabletGovernor();
  for (let i = 0; i < 10; i++) g.sample(56);
  for (let i = 0; i < 5; i++) g.sample(56, 0.2);
  assert.equal(g.level, initialLevel - 2);
});

test("Reflection scheduling yields on an expensive frame and avoids starvation", () => {
  const budget = reflectionBudget();
  assert.equal(budget(30, 1 / 60, 3), 30);
  assert.equal(budget(30, 1 / 60, 10), -1);
  assert.equal(budget(30, 0.036, 2), -1);
  assert.equal(budget(30, 1 / 60, 3), 12);
  for (let i = 0; i < 40; i++) budget(30, 1 / 60, 3);
  assert.equal(budget(30, 1 / 60, 3), 30);
  let available = 0;
  for (let i = 0; i < 30; i++) if (budget(18, 0.033, 9) > 0) available++;
  assert.equal(available, 6);
});
