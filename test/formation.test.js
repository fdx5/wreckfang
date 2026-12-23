import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { Circuit } from "../src/race.js";
import { openEdges, closeRock } from "../src/rock-shell.js";
import { shadeIce } from "../src/icefall.js";
import { formBank, splitIce } from "../src/formation.js";
import { reducedRock } from "../src/scenery.js";
import { millWindow, unpackSite } from "../src/sites.js";

test("Ice edge refinement keeps both UV charts watertight", () => {
  const p = [
    new T.Vector3(),
    new T.Vector3(4, 0, 0),
    new T.Vector3(1, 2, 0),
    new T.Vector3(0, 0, 5),
  ];
  const ids = [0, 2, 1, 0, 1, 3, 0, 3, 2, 1, 2, 3];
  const data = {
    pos: [],
    colors: [],
    uv: [],
    joints: new Map(p.map((v) => [v, []])),
    index: [],
  };
  ids.forEach((j, i) => {
    data.pos.push(...p[j].toArray());
    data.colors.push(1, 1, 1);
    data.uv.push(i, 0);
    data.joints.get(p[j]).push(i);
    data.index.push(i);
  });
  const initial = data.index;
  splitIce(data);
  const pos = new T.Float32BufferAttribute(data.pos, 3);
  assert.equal(openEdges(pos, data.index).length, 0);
  assert.equal(pos.count * 2, data.uv.length);
  assert.equal(data.colors.length, data.pos.length);
  assert.ok(data.index.length > ids.length);
  assert.ok(data.index.every((i) => i >= 0 && i < pos.count));
  for (const [point, indices] of data.joints) {
    for (const i of indices)
      assert.ok(
        point.distanceTo(new T.Vector3().fromBufferAttribute(pos, i)) < 1e-5,
      );
    if (!p.includes(point)) {
      assert.equal(indices.length, 2);
      assert.notEqual(data.uv[indices[0] * 2], data.uv[indices[1] * 2]);
    }
  }
  const firstPass = data.index.length;
  splitIce(data, true);
  const refined = new T.Float32BufferAttribute(data.pos, 3);
  assert.ok(data.index.length > firstPass);
  assert.equal(openEdges(refined, data.index).length, 0);
  assert.equal(openEdges(refined, initial).length, 0);
  assert.equal(refined.count * 2, data.uv.length);
  assert.equal(data.colors.length, data.pos.length);
  assert.ok(data.pos.every(Number.isFinite));
});

function scan(name) {
  if (name === "headland") {
    const bytes = readFileSync(
      new URL("../src/sites/headland.bin", import.meta.url),
    );
    return unpackSite(
      bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength),
    )[0];
  }
  const data = readFileSync(
    new URL("../public/surface/" + name + ".bin", import.meta.url),
  );
  const b = data.buffer.slice(
      data.byteOffset,
      data.byteOffset + data.byteLength,
    ),
    n = data.readUInt32LE();
  const block = new T.InterleavedBuffer(new Float32Array(b, 4, n * 8), 8);
  const geometry = new T.BufferGeometry();
  for (const [key, len, offset] of [
    ["position", 3, 0],
    ["normal", 3, 3],
    ["uv", 2, 6],
  ])
    geometry.setAttribute(
      key,
      new T.InterleavedBufferAttribute(block, len, offset),
    );
  geometry.setIndex(new T.BufferAttribute(new Uint16Array(b, 4 + n * 32), 1));
  geometry.computeBoundingBox();
  const mid = geometry.boundingBox.getCenter(new T.Vector3());
  geometry.translate(-mid.x, -geometry.boundingBox.min.y, -mid.z);
  return { geometry, far: reducedRock(name, geometry) };
}

test("Cliff, crag and headland are closed volumes at both distances with the original face charts", () => {
  for (const key of ["crag", "bluff", "headland"]) {
    const { geometry, far } = scan(key);
    const before = geometry.attributes.uv,
      first = geometry.index.array;
    const depth = geometry.boundingBox.getSize(new T.Vector3()).z;
    for (const item of [geometry, far])
      assert.ok(
        openEdges(item.attributes.position, item.index.array).length > 0,
      );
    closeRock(geometry, far);
    assert.equal(geometry.attributes.position, far.attributes.position);
    assert.deepEqual(geometry.index.array.subarray(0, first.length), first);
    for (let i = 0; i < before.count; i++) {
      assert.equal(geometry.attributes.uv.getX(i), before.getX(i));
      assert.equal(geometry.attributes.uv.getY(i), before.getY(i));
    }
    const volumes = [];
    for (const item of [geometry, far]) {
      const { position, normal, rockReturn } = item.attributes;
      assert.equal(openEdges(position, item.index.array).length, 0, key);
      assert.ok(item.boundingBox.getSize(new T.Vector3()).z > depth * 1.4);
      assert.ok(normal.array.every(Number.isFinite));
      assert.ok(item.index.array.every((i) => i < position.count));
      const a = new T.Vector3(),
        b = new T.Vector3(),
        c = new T.Vector3();
      let volume = 0;
      for (let j = 0; j < item.index.count; j += 3) {
        const [i, k, l] = item.index.array.subarray(j, j + 3);
        assert.ok(
          rockReturn.getX(i) === rockReturn.getX(k) &&
            rockReturn.getX(i) === rockReturn.getX(l),
        );
        a.fromBufferAttribute(position, i);
        b.fromBufferAttribute(position, k);
        c.fromBufferAttribute(position, l);
        volume += a.dot(b.cross(c)) / 6;
      }
      assert.ok(volume > 0);
      volumes.push(volume);
    }
    assert.ok(Math.abs(1 - volumes[0] / volumes[1]) < 0.06, key);
  }
});
test("New rock shelves are solid and clear of the drivable envelope on every course", () => {
  for (const id of [0, 2, 3, 4, 5]) {
    const t = new Circuit(id, true);
    let total = 0;
    for (let s = 0; s < t.length; s++)
      for (const side of [-1, 1]) {
        if ((s + (side > 0 ? 11 : 0)) % [31, 1, 26, 28, 24, 29][id]) continue;
        const sides = new Map(),
          ids = new Map();
        function index(v) {
          if (!ids.has(v)) {
            ids.set(v, ids.size);
            // The shoulder is represented in the bank's local frame.
            const d = new T.Vector3();
            for (let i = s - 24; i <= s + 24; i++) {
              const f = t.at(i);
              d.subVectors(v, f.p);
              if (
                Math.abs(d.dot(f.f)) < 0.52 &&
                d.dot(f.u) > -1 &&
                d.dot(f.u) < 8
              )
                assert.ok(
                  Math.abs(d.dot(f.r)) - f.widthDelta > 10.6,
                  "Road overlap at " + s,
                );
            }
          }
          return ids.get(v);
        }
        formBank(t, s, side, (a, b, c, d, uv) => {
          total++;
          assert.ok(uv.length === 8 && uv.every(Number.isFinite));
          const vs = [a, b, c, d].map(index);
          for (let j = 0; j < 4; j++) {
            const l = vs[j],
              r = vs[(j + 1) % 4];
            assert.notEqual(l, r);
            const key = Math.min(l, r) * 10000 + Math.max(l, r);
            sides.set(key, (sides.get(key) || 0) + (l < r ? 1 : -1));
          }
        });
        assert.ok(
          [...sides.values()].every((n) => n === 0),
          "Exposed rim at " + s,
        );
      }
    assert.ok(total > 1500 && total < 50000, "Check density for " + id);
  }
});

test("The compact industrial window stays in its opening with fewer faces than the distant scan", () => {
  const data = readFileSync(new URL("../src/sites/works.bin", import.meta.url));
  const { geometry, far } = unpackSite(
    data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength),
  ).find((o) => o.key === "casement" && o.material === 1);
  const frame = millWindow();
  frame.computeBoundingBox();
  assert.ok(frame.index.count < far.index.count * 0.2);
  const original = geometry.boundingBox;
  const size = frame.boundingBox.getSize(new T.Vector3());
  assert.ok(
    original.clone().expandByScalar(0.12).containsBox(frame.boundingBox),
  );
  assert.ok(size.x > 2.1 && size.y > 1.7 && size.z > 0.1);
});

test("Ice crowns stay bright and recessed vertices share occlusion across UV seams", () => {
  const joints = new Map([
    [new T.Vector3(0, 0, 0), [0, 1]],
    [new T.Vector3(-1, 4, 0), [2]],
    [new T.Vector3(1, 5, 0), [3]],
    [new T.Vector3(0, 7, 0), [4]],
  ]);
  const colors = Array(15).fill(1);
  shadeIce({ joints, colors });
  assert.deepEqual(colors.slice(0, 3), colors.slice(3, 6));
  assert.ok(colors[0] < 0.87 && colors[2] > colors[0]);
  assert.deepEqual(colors.slice(-3), [1, 1, 1]);
  assert.ok(colors.every((v) => Number.isFinite(v) && v >= 0 && v <= 1));
});
