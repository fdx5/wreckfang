import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { distanceField, steepest, waveChart } from "../src/water.js";
import { rangeNormals } from "../src/ranges.js";

test("The shore distance field matches a brute-force search", () => {
  const n = 24,
    mark = new Uint8Array(n * n);
  for (const p of [3, 77, 78, 300, 451, 575]) mark[p] = 1;
  const field = distanceField(mark, n);
  for (let j = 0; j < n; j++)
    for (let i = 0; i < n; i++) {
      let best = Infinity;
      mark.forEach((m, p) => {
        if (m)
          best = Math.min(
            best,
            (i - (p % n)) ** 2 + (j - Math.floor(p / n)) ** 2,
          );
      });
      assert.equal(field[j * n + i], best);
    }
  // Open water without any shore must stay far away, never turn into NaN.
  assert.ok(distanceField(new Uint8Array(64), 8).every((d) => d >= 1e8));
});

test("The wave chart tiles and keeps its slopes level and in range", () => {
  const { data, width: n } = waveChart().image;
  const mean = [0, 0];
  let energy = 0,
    seam = 0,
    inside = 0;
  for (let p = 0; p < n * n; p++) {
    for (const c of [0, 1]) {
      const slope = ((data[p * 4 + c] / 255) * 2 - 1) * steepest;
      mean[c] += slope / (n * n);
      energy += slope ** 2 / (n * n);
    }
  }
  assert.ok(mean.every((m) => Math.abs(m) < 0.01));
  assert.ok(Math.abs(Math.sqrt(energy) - 0.2) < 0.03);
  for (let j = 0; j < n; j++) {
    const h = (i) => data[(j * n + i) * 4 + 2];
    seam += Math.abs(h(n - 1) - h(0));
    inside += Math.abs(h(100) - h(101));
  }
  assert.ok(seam < inside * 2);
});

test("Range normals are unit length and agree across wedge seams", () => {
  const wedge = (points) => {
    const g = new T.BufferGeometry();
    g.setAttribute(
      "position",
      new T.BufferAttribute(new Float32Array(points), 3),
    );
    g.setIndex([0, 1, 2]);
    return g;
  };
  const a = wedge([0, 0, 0, 0, 0, 10, 10, 8, 0]),
    b = wedge([10, 8, 0, 0, 0, 10, 20, 0, 10]);
  rangeNormals([a, b]);
  const at = (g, i) =>
    new T.Vector3().fromBufferAttribute(g.attributes.normal, i);
  assert.ok(at(a, 2).distanceTo(at(b, 0)) < 1e-6);
  assert.ok(at(a, 1).distanceTo(at(b, 1)) < 1e-6);
  for (const g of [a, b])
    for (let i = 0; i < 3; i++)
      assert.ok(Math.abs(at(g, i).length() - 1) < 1e-5);
});
