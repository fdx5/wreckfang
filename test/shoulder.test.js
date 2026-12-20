import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PNG } from "pngjs";
import * as T from "three";
import { Circuit } from "../src/race.js";
import {
  makeShoulder,
  bankChart,
  roadWidth,
  stripWidth,
} from "../src/shoulder.js";
import { glacier, spans } from "../src/regions.js";
import { cutProfile } from "../src/trackside.js";
import { stripVisibility } from "../src/sightlines.js";

test("A single linear sun atlas contains separate road and bank lighting with guard texels", () => {
  for (const count of [6, 8]) {
    for (const side of [-1, 1]) {
      for (let n = 0; n < count; n++) {
        const [a, y, b, z] = bankChart(77, side, n, count);
        assert.equal(z - y, 1);
        assert.ok(
          a * side >= roadWidth / 2 + 4 && b * side <= stripWidth / 2 - 4,
        );
        assert.ok(b * side > a * side);
        if (n < count - 1)
          assert.equal(b, bankChart(77, side, n + 1, count)[0]);
      }
    }
  }
  for (let i = 0; i < 6; i++) {
    const { width, height, data } = PNG.sync.read(
      readFileSync(new URL("../src/sun-" + i + ".png", import.meta.url)),
    );
    assert.equal(width, 8 * stripWidth);
    assert.ok(height <= 2048);
    const values = [new Set(), new Set(), new Set()];
    for (let y = 0; y < height; y += 7)
      for (let x = 0; x < width; x += 5) {
        const p = x % stripWidth;
        const region = p < 32 ? 0 : p >= 224 ? 2 : 1;
        values[region].add(data[(y * width + x) * 4]);
      }
    assert.ok(values.every((set) => set.size > 5));
  }
});

test("Glacial stones rest in the current cambered snowbank, including steep drop-offs", () => {
  const t = new Circuit(3),
    { profiles } = cutProfile(t, spans[3]);
  let samples = 0;
  for (const side of [-1, 1]) {
    const { bank, ground } = makeShoulder(
      t,
      side,
      profiles[side > 0 ? 1 : 0],
      () => 0.53,
    );
    for (let i = 88; i < t.length - 86; i++) {
      const a = bank(i, 3);
      assert.equal(bank(i, 3), a);
      const w = 26 + 5 * Math.sin(i * 0.033) + 3 * Math.cos(i * 0.071);
      const x = 9.29 + w * 0.17;
      assert.ok(Math.abs(t.roadside(i, x * side, ground(i, x)).y - a.y) < 1e-5);
      assert.ok(
        Math.abs(t.roadside(i, 46 * side, ground(i, 46)).y + 9.3) < 1e-5,
      );
      glacier(
        i,
        side,
        {
          add(key, z, offset, y, rotation, sx, sy) {
            const base = ground(z, Math.abs(offset));
            assert.ok(y < base);
            if (key === "granite") {
              assert.ok(y + 1.87 * sy > base);
              samples++;
            }
          },
        },
        ground,
      );
    }
  }
  assert.ok(samples > 250);
});

test("Index windows keep the camera, reflection face and every offscreen sun caster", () => {
  const g = new T.BufferGeometry(),
    positions = [],
    index = [];
  for (const x of [-60, 10, 40, 70]) {
    const j = positions.length / 3;
    positions.push(x, 0, -5, x + 0.3, 1, -5, x + 0.5, 0, -5);
    for (let i = 0; i < 256; i++) index.push(j, j + 1, j + 2);
  }
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setIndex(index);
  const strip = stripVisibility(g);
  const face = (x) =>
    new T.Box3(new T.Vector3(x - 1, -1, -6), new T.Vector3(x + 1, 2, -4));
  strip(face(10), null, false);
  assert.deepEqual(g.drawRange, { start: 768, count: 768 });
  strip(face(40), face(-60), false);
  assert.deepEqual(g.drawRange, { start: 0, count: 2304 });
  strip(face(0), null, false);
  assert.equal(g.drawRange.count, 0);
  strip(face(0), null, true);
  assert.deepEqual(g.drawRange, { start: 0, count: g.index.count });
  assert.equal(g.index.version, 0);
});
