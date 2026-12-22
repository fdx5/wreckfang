import test from "node:test";
import assert from "node:assert/strict";
import { desktopGovernor } from "../src/device.js";

test("Desktop auto distinguishes a steady cap from recurring missed frames", () => {
  const g = desktopGovernor();
  for (let i = 0; i < 16; i++)
    assert.equal(g.sample(50, 0, true, 1440000), false);
  for (const fps of [54, 52, 60, 53, 52])
    assert.equal(g.sample(fps, 0.07, true, 1440000), false);
  assert.equal(g.sample(53, 0.07, true, 1440000), true);
  assert.equal(g.pixels, 1267200);
});

test("Sustained 40 FPS at the floor uses lean mode, then recovers on a steady 56 Hz display", () => {
  const g = desktopGovernor();
  g.sample(40, 0.2, true, 1100000);
  assert.equal(g.pixels, 1036800);
  for (const fps of [40, 39, 48, 41, 42])
    assert.equal(g.sample(fps, 0.2, true, g.pixels), false);
  assert.equal(g.sample(39, 0.2, true, g.pixels), true);
  assert.equal(g.pixels, 884736);
  for (let i = 0; i < 12; i++) g.sample(56.6, 0, false, g.pixels);
  assert.equal(g.pixels, 884736);
  for (let i = 0; i < 11; i++)
    assert.equal(g.sample(56.6, 0.01, true, g.pixels), false);
  g.reset();
  for (let i = 0; i < 11; i++)
    assert.equal(g.sample(56.6, 0, true, g.pixels), false);
  assert.equal(g.sample(56.6, 0, true, g.pixels), true);
  assert.equal(g.pixels, 1036800);
});

test("An even 56Hz desktop or one uneven window stays at native size", () => {
  const g = desktopGovernor();
  for (let i = 0; i < 30; i++) {
    assert.equal(g.sample(56.7, i % 4 === 0 ? 0.12 : 0, true, 1440000), false);
  }
  assert.equal(g.pixels, 2880000);
  g.sample(61, 0.2, true, 1440000);
  g.reset();
  assert.equal(g.sample(61, 0.2, true, 1440000), false);
});

test("Recurring late frames shed load at high average FPS and delay reallocation", () => {
  const g = desktopGovernor();
  assert.equal(g.sample(66, 0.11, true, 1440000), false);
  assert.equal(g.sample(65, 0.13, true, 1440000), true);
  assert.equal(g.pixels, 1267200);
  for (let i = 0; i < 5; i++)
    assert.equal(g.sample(60, 0, true, 1267200), false);
  assert.equal(g.sample(60, 0, true, 1267200), true);
  assert.ok(g.pixels > 1267200 && g.pixels < 1440000);
});

test("Only sustained low throughput crosses the desktop shadow floor", () => {
  const g = desktopGovernor();
  g.sample(31, 0.7, true, 1360000);
  assert.equal(g.pixels, 1036800);
  for (let i = 0; i < 5; i++) g.sample(55, 0.13, true, 1036800);
  assert.equal(g.pixels, 1036800);
  assert.equal(g.sample(31, 0.7, true, 1036800), true);
  assert.equal(g.pixels, 884736);
  for (let i = 0; i < 15; i++)
    assert.equal(g.sample(60, 0, false, 884736), false);
  for (let i = 0; i < 9; i++)
    assert.equal(g.sample(60, 0, true, 884736), false);
  assert.equal(g.sample(60, 0, true, 884736), true);
  assert.equal(g.pixels, 1036800);
});
