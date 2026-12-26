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

test("rain refills only older tyre paths, even across the phase wrap, without erasing rubber", () => {
  const track = { id: 2, length: 48, at: () => ({ dirt: false }) };
  const { update, map, phase } = wheelTraces(track, 4096, true);
  const tick = (t, s, scrub = 0) =>
    update({
      t,
      cars:
        s == null
          ? []
          : [
              {
                id: 0,
                kit: 0,
                x: 0,
                yaw: 0,
                v: 36,
                s: s + builds[0].axle,
                scrub,
              },
            ],
    });
  const channel = (c) => map.image.data.filter((v, i) => i % 4 === c);
  tick(7.7, 46);
  tick(7.8, 2, 1);
  assert.ok(phase.y < 0);
  const rubber = channel(2),
    initial = channel(3);
  assert.ok(rubber.some(Boolean) && initial.some(Boolean));
  tick(8.01);
  assert.ok(phase.y > 0);
  tick(9.8, 0);
  tick(9.85, 2);
  tick(10.4);
  const partial = channel(3);
  assert.ok(partial.some(Boolean));
  assert.ok(partial.some((x, i) => x === 0 && initial[i] > 0));
  tick(12.5);
  tick(15.8);
  assert.ok(channel(3).every((v) => v === 0));
  assert.deepEqual(channel(2), rubber);
});

test("wet track mode leaves loose soil intact, and ignores air and stationary wheels", () => {
  for (const dirt of [false, true]) {
    const { update, map } = wheelTraces(
      { id: 2, length: 48, at: () => ({ dirt }) },
      4096,
      true,
    );
    for (const [t, v, flight] of [
      [1, 0, null],
      [2, 25, {}],
      [3, 25, null],
      [4, 25, null],
    ]) {
      update({
        t,
        cars: [{ id: 0, kit: 0, x: 0, yaw: 0, v, s: t, flight, scrub: 0 }],
      });
      assert.equal(map.image.data.some(Boolean), t === 4);
    }
    update({ t: 18, cars: [] });
    assert.equal(map.image.data.some(Boolean), dirt);
  }
});

test("Traffic displaces a tread-width strip in reverse and leaves gaps after fading", () => {
  const c = { s: 12, x: 0, yaw: Math.PI, v: -26, id: 25, alpha: 1 };
  const race = { cars: [], traffic: [c], gap: () => 3, t: 0 };
  const rear = { x: 1, y: 2, z: 0.29 },
    fleet = [{ rear }];
  const track = { id: 2, length: 48, at: () => ({ dirt: false }) };
  const { map, update } = wheelTraces(track, 4096, true);
  update(race, fleet);
  c.s = 10;
  update(race, fleet);
  const { data, width } = map.image;
  const wet = (row, x) =>
    data[4 * (row * width + Math.floor(width / 2 + x * 14)) + 3];
  assert.ok(wet(25, 1) && wet(25, -1.2));
  assert.equal(wet(25, 0), 0);
  assert.equal(wet(20, 1), 0);
  c.alpha = 0;
  c.s = 9;
  update(race, fleet);
  c.alpha = 1;
  c.s = 8;
  update(race, fleet);
  assert.equal(wet(22, 1), 0);
  c.dead = 1;
  race.t = 4;
  update(race, fleet);
  assert.ok(data.every((v) => v === 0));
});
