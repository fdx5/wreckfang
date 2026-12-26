import test from "node:test";
import assert from "node:assert/strict";
import { caves, Circuit } from "../src/race.js";
import {
  clearPortal,
  joinPortal,
  echoGate,
  caveShade,
} from "../src/cave-mouth.js";

test("The lining stitches every rock and arch edge once on both detail levels", () => {
  for (const n of [36, 84]) {
    const ring = (prefix, count) =>
      Array.from({ length: count + 1 }, (_, i) => prefix + i);
    const bore = ring("b", n),
      arch = ring("a", 33);
    const edges = [];
    let last;
    joinPortal(bore, arch, (a, b, c, d, uv) => {
      assert.equal(uv.length, 4);
      assert.ok(uv.every((u) => Number.isFinite(u) && u >= 0 && u <= 33));
      if (last) assert.deepEqual([a, d], last);
      assert.ok(new Set([a, b, c, d]).size >= 3);
      if (a !== b) edges.push([a, b]);
      if (c !== d) edges.push([d, c]);
      last = [b, c];
    });
    const pairs = (r) => r.slice(1).map((b, i) => [r[i], b]);
    assert.deepEqual(edges.sort(), [...pairs(bore), ...pairs(arch)].sort());
  }
});
test("Echo Woods portals admit daylight and stay clear of overhead signs", () => {
  const circuit = new Circuit(4),
    ground = circuit.ground;
  const signs = [];
  for (let s = 1; s < ground.length - 160; s++) {
    if (!echoGate(s)) continue;
    signs.push(s);
    for (const [a, b] of caves) assert.ok(s < a - 20 || s > b + 20);
  }
  assert.ok(signs.length >= 3);
  for (const [a, b] of caves) {
    assert.equal(caveShade(a), 0);
    assert.equal(caveShade(b), 0);
    assert.equal(caveShade(a + 17), 0.5);
    assert.equal(caveShade(b - 17), 0.5);
    assert.equal(caveShade((a + b) / 2), 1);
  }
  assert.equal(caveShade(circuit.groundAt(circuit.sky.start + 50)), 0);
});

test("Both verges keep the closed scan behind the aperture for either rotation", () => {
  const box = { min: { x: -4, y: -2, z: -6 }, max: { x: 4, y: 8, z: 2 } };
  const sx = 1.8,
    sy = 1.7,
    sz = 0.51;
  assert.ok(
    clearPortal(box, 0, 0, sx, sy, sz) + box.min.y * sy >= 10.38 - 1e-9,
  );
  for (const side of [-1, 1])
    for (const yaw of [-1.55, -0.28, 0.84, 1.6]) {
      const offset = clearPortal(box, side, yaw, sx, sy, sz);
      for (const x of [-4, 4])
        for (const z of [-6, 2]) {
          const dx = x * sx * Math.cos(yaw) + z * sz * Math.sin(yaw);
          assert.ok(offset + side * dx >= 13.35 - 1e-9);
        }
    }
});
