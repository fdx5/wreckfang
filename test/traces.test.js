import test from "node:test";
import assert from "node:assert/strict";
import { builds } from "../src/race.js";
import { wheelTraces } from "../src/traces.js";

function drive(
  positions,
  { dirt = true, id = 0, scrub = 0, limit = 4096 } = {},
) {
  const track = { id, length: 48, at: () => ({ dirt }) };
  const car = { id: 0, kit: 0, x: 0, yaw: 0, v: 30, scrub };
  const { map, update } = wheelTraces(track, limit);
  for (const point of positions) {
    const [rear, extra] = Array.isArray(point) ? point : [point];
    update({ cars: [{ ...car, s: rear + builds[0].axle, ...extra }] });
  }
  return map;
}

test("soil tracks are continuous at different frame rates, in reverse and across the lap seam", () => {
  const run = drive([46, 2]);
  assert.deepEqual(run.image.data, drive([46, 47, 0, 1, 2]).image.data);
  assert.deepEqual(run.image.data, drive([2, 46]).image.data);
  const { data, width, height } = run.image;
  assert.equal(height, 96);
  assert.ok(data.some((x, i) => i % 4 === 0 && x > 0));
  assert.ok(data.some((x, i) => i % 4 === 1 && x > 0));
  assert.equal(run.updateRanges.length, 8);
  for (const { start, count } of run.updateRanges) {
    assert.ok(start >= 0 && start + count <= data.length);
    assert.ok(count < width * 4 && (start % (width * 4)) + count <= width * 4);
    const row = Math.floor(start / (4 * width));
    assert.ok(row < 4 || row >= height - 4);
  }
});

test("tyres displace snow and only leave rubber on tarmac under load", () => {
  const paved = { dirt: false };
  assert.equal(drive([2, 5], paved).updateRanges.length, 0);
  const skid = drive([2, 5], { ...paved, scrub: 1 }).image;
  assert.ok(skid.data.some((x, i) => i % 4 === 2 && x > 0));
  assert.ok(skid.data.every((x, i) => i % 4 === 2 || x === 0));
  const snow = drive([2, 5], { ...paved, id: 3, limit: 64 });
  assert.equal(snow.image.height, 48);
  assert.equal(snow.updateRanges.length, 3);
});

test("airborne, respawning and teleporting cars do not join unrelated tracks", () => {
  for (const state of [{ flight: {} }, { ghost: 2 }, { dead: true }, { v: 0 }])
    assert.equal(drive([1, [2, state], 3]).updateRanges.length, 0);
  assert.equal(drive([1, 12]).updateRanges.length, 0);
  assert.equal(drive([1, [2, { x: 5 }]]).updateRanges.length, 0);
});
