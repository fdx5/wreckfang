import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Vector3, Group, Texture } from "three";
import { rangeNames } from "../src/range-layout.js";
import { decodePeaks } from "../src/peak-mesh.js";
import { Circuit } from "../src/race.js";
import { groundCover, understoryGeometry } from "../src/grass.js";
import { makeShoulder } from "../src/shoulder.js";

test("Adaptive ridges are watertight at cell boundaries and clear every road", () => {
  const p = new Vector3();
  for (const [id, name] of rangeNames.entries()) {
    const bytes = Uint8Array.from(
      readFileSync(
        new URL("../src/peaks/" + name + "_hi.bin", import.meta.url),
      ),
    );
    const track = new Circuit(id, true);
    const radius =
      Math.max(
        ...track.frames.map(({ p }) => Math.hypot(p.x - 298, p.z + 123)),
      ) + 35;
    const floor = Math.min(...track.frames.map(({ p }) => p.y)) - 3;
    const sectors = decodePeaks(bytes.buffer);
    let faces = 0;
    const edges = new Map();
    for (const { geometry, cells, bandStarts } of sectors) {
      const { position, uv, skyAccess } = geometry.attributes;
      assert.equal(position.count, skyAccess.count);
      assert.ok(position.count < 65536);
      assert.equal(bandStarts.length, 9);
      assert.equal(bandStarts[8], geometry.index.count);
      faces += geometry.index.count / 3;
      for (let b = 0; b < 8; b++) {
        const vertices = new Set(
          geometry.index.array.subarray(bandStarts[b], bandStarts[b + 1]),
        );
        for (const i of vertices) {
          p.fromBufferAttribute(position, i);
          assert.ok(cells[b].clone().expandByScalar(0.001).containsPoint(p));
          if (Math.hypot(p.x - 298, p.z + 123) <= radius)
            assert.ok(p.y < floor, name);
          const x = (uv.getX(i) * 1024) % 1024,
            y = uv.getY(i) * 256;
          if (x % 128 && y % 32) continue;
          const key = y * 1024 + x;
          const expected = edges.get(key);
          if (expected) {
            assert.ok(expected.p.equals(p));
            expected.n++;
          } else edges.set(key, { p: p.clone(), n: 1, x, y });
        }
      }
    }
    assert.ok(faces < 180000 && faces > 64000);
    for (const { x, y, n } of edges.values())
      assert.equal(
        n,
        (x % 128 ? 1 : 2) * (y % 32 || y === 0 || y === 256 ? 1 : 2),
      );
    assert.throws(() => decodePeaks(bytes.buffer.slice(0, -4)));
  }
});

test("Extra verge plants share one instanced layer anchored to each shoulder", () => {
  const track = new Circuit(4, true);
  const shoulders = [-1, 1].map((s) =>
    makeShoulder(track, s, new Float32Array(track.length + 1), () => 0.43),
  );
  const make = groundCover(track, { value: 0 }, false, new Texture());
  const group = new Group();
  make(group, 140, 182, shoulders);
  make(group, 140, 182, shoulders);
  assert.equal(group.children.length, 4);
  const [, a, , b] = group.children;
  assert.ok(a.count > 35);
  assert.equal(a.geometry, b.geometry);
  assert.deepEqual(a.instanceMatrix.array, b.instanceMatrix.array);
  assert.ok(a.instanceMatrix.array.every(Number.isFinite));
  for (let i = 0; i < a.count; i++)
    assert.ok(a.instanceColor.getX(i) >= 0 && a.instanceColor.getX(i) < 16);
  assert.equal(understoryGeometry().index.count, 36);
});
