import { weatherEdges } from "../src/formation.js";
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { Circuit } from "../src/race.js";
import { escarpment } from "../src/escarpment.js";

const bounds = new T.Box3(new T.Vector3(-10, 0, -3), new T.Vector3(10, 7, 3));
test("Cliffs have closed rims, a buried foot and clearance even beside another leg", () => {
  for (const id of [0, 3]) {
    const track = new Circuit(id, true);
    let sampled = 0;
    for (let s = 128; s < track.length - 100; s += 131) {
      const origin = track.roadside(s, sampled % 2 ? 35 : -35, -4);
      const matrix = new T.Matrix4()
        .makeRotationY(s)
        .scale(new T.Vector3(4, 5, 3))
        .setPosition(origin);
      const ids = new Map(),
        edges = new Map();
      let lowest = Infinity;
      const generated = escarpment(track, matrix, bounds, (...face) => {
        for (let j = 0; j < 4; j++) {
          const v = face[j];
          if (!ids.has(v)) ids.set(v, ids.size);
          lowest = Math.min(lowest, v.y);
        }
        for (let j = 0; j < 4; j++) {
          const u = ids.get(face[j]),
            v = ids.get(face[(j + 1) % 4]);
          assert.notEqual(u, v);
          const key = Math.min(u, v) * 100000 + Math.max(u, v);
          edges.set(key, [...(edges.get(key) || []), u < v ? 1 : -1]);
        }
      });
      if (!generated) continue;
      assert.ok(lowest <= (id === 3 ? -11 : -44));
      assert.ok(edges.size > 0);
      for (const pair of edges.values()) {
        assert.equal(pair.length, 2);
        assert.equal(pair[0] + pair[1], 0);
      }
      const radius = Math.max(
        ...[...ids.keys()].map((v) =>
          Math.hypot(v.x - origin.x, v.z - origin.z),
        ),
      );
      for (const { p } of track.frames)
        assert.ok(Math.hypot(p.x - origin.x, p.z - origin.z) > radius + 11);
      sampled++;
    }
    assert.ok(sampled >= 8);
  }
});
test("Small scans and placements with no room for a cliff keep the original geometry", () => {
  const track = new Circuit(0, true);
  const small = new T.Matrix4().setPosition(track.roadside(238, 45, 0));
  assert.equal(escarpment(track, small, bounds, assert.fail), false);
  const close = new T.Matrix4()
    .makeScale(5, 6, 6)
    .setPosition(track.roadside(230, 8, 0));
  assert.equal(escarpment(track, close, bounds, assert.fail), false);
});

test("Weathering joins normals across texture seams but keeps opposite faces separate", () => {
  const normals = new T.Float32BufferAttribute(
    [1, 0, 0, 0.8, 0.6, 0, 0, -1, 0, 0, 1, 0],
    3,
  );
  weatherEdges(normals, [
    [0, 1],
    [2, 3],
  ]);
  const vec = (i) => new T.Vector3().fromBufferAttribute(normals, i);
  assert.ok(vec(0).dot(vec(1)) > 0.97);
  assert.ok(vec(0).y > 0 && vec(1).y < 0.6);
  assert.equal(vec(2).dot(vec(3)), -1);
  for (let i = 0; i < 4; i++) assert.ok(Math.abs(vec(i).length() - 1) < 1e-6);
});
