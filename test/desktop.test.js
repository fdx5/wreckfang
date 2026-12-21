import test from "node:test";
import assert from "node:assert/strict";
import { desktopGovernor } from "../src/device.js";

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
