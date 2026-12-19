import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { nextBay } from "../src/bays.js";
import { treeShape } from "../src/canopy.js";
import { combustion } from "../src/combustion.js";

test("All three backdrops are reachable and neither subsequent choice repeats", () => {
  assert.deepEqual(
    [0, 0.45, 0.9999].map((x) => nextBay(null, () => x)),
    [0, 1, 2],
  );
  for (let i = 0; i < 3; i++) {
    const choices = [0, 0.9999].map((x) => nextBay(i, () => x));
    assert.deepEqual(new Set([i, ...choices]), new Set([0, 1, 2]));
  }
});

test("Near and distant vegetation share buffers, have valid faces and stay within budget", () => {
  for (let i = 0; i < 6; i++) {
    const { near, far } = treeShape(i);
    assert.ok(near.index.count / 3 <= 300);
    assert.ok(far.index.count * 3 < near.index.count);
    for (const [key, a] of Object.entries(near.attributes)) {
      assert.equal(a, far.attributes[key]);
      assert.ok(a.array.every(Number.isFinite));
      assert.equal(a.count, near.attributes.position.count);
    }
    for (const g of [near, far])
      assert.ok(g.index.array.every((x) => x < g.attributes.position.count));
  }
});

function exhaust(hp, ignite, v = 0, hz = 60) {
  const c = {
    id: 0,
    s: 0,
    kit: 0,
    maxHP: 100,
    hp,
    ignite,
    burn: hp < 28,
    v,
    side: 0,
    height: 1.4,
  };
  const frame = {
    f: new T.Vector3(0, 0, -1),
    r: new T.Vector3(1, 0, 0),
    u: new T.Vector3(0, 1, 0),
  };
  const puffs = [];
  const race = {
    cars: [c],
    bullets: [],
    player: c,
    track: { at: () => frame },
    pos: (_, y) => new T.Vector3(0, y, 0),
  };
  const fx = combustion(new T.Scene(), race, { puff: (...p) => puffs.push(p) });
  for (let i = 0; i < hz; i++) fx.render(1 / hz, [{ visible: true }]);
  return puffs;
}
test("Ignition emits even at full health, damage darkens and lengthens smoke, repairs clear it", () => {
  assert.equal(exhaust(100, 0).length, 0);
  const light = exhaust(100, 1),
    mid = exhaust(25, 0),
    heavy = exhaust(4, 0);
  assert.ok(light.length > 0 && heavy.length > light.length);
  assert.ok(heavy[0][4] < mid[0][4] && mid[0][4] < light[0][4]);
  assert.ok(heavy[0][5] > mid[0][5] && mid[0][5] > light[0][5]);
  assert.ok(heavy.every(([p, v]) => p.y > 1.4 && v.y > 0 && v.z === 0));
  const moving = exhaust(4, 0, 48, 30);
  assert.ok(moving.every(([, v]) => v.z < 0 && v.z > -48));
  assert.ok(Math.abs(moving.length - heavy.length) <= 1);
});
