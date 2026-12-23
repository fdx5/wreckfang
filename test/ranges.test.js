import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Circuit } from "../src/race.js";
import {
  columns,
  rings,
  lightHeight,
  lightWidth,
  rangeNames,
  radiusAt,
  reliefRows,
} from "../src/range-layout.js";

test("Each terrain field fits its lighting atlas and stays outside the driving surface", () => {
  assert.equal(rangeNames.length, 6);
  assert.equal(columns % 8, 0);
  for (const [id, name] of rangeNames.entries()) {
    const data = readFileSync(
      new URL("../src/ranges/" + name + ".bin", import.meta.url),
    );
    const offset = 2 * columns * rings;
    assert.equal(data.length, offset + 2 * lightWidth * lightHeight);
    const track = new Circuit(id, true);
    const roadRadius =
      Math.max(
        ...track.frames.map(({ p }) => Math.hypot(p.x - 298, p.z + 123)),
      ) + 13;
    const roadFloor = Math.min(...track.frames.map(({ p }) => p.y)) - 3;
    let highest = -Infinity;
    for (let j = 0; j < rings; j++) {
      const r = radiusAt(j / (rings - 1));
      for (let i = 0; i < columns; i++) {
        const altitude = data.readInt16LE(2 * (j * columns + i)) / 16;
        highest = Math.max(highest, altitude);
        if (r <= roadRadius + 22)
          assert.ok(altitude < roadFloor, name + " intersects road");
      }
    }
    assert.ok(highest > 150);
    assert.ok(data.subarray(offset).some((value) => value > 140));
  }
});

test("Tablet range mesh retains more relief at the same vertex budget across all six courses", () => {
  let baseline = 0,
    adaptive = 0;
  for (const name of rangeNames) {
    const bytes = readFileSync(
      new URL("../src/ranges/" + name + ".bin", import.meta.url),
    );
    const h = new Int16Array(bytes.buffer, bytes.byteOffset, columns * rings);
    const rows = reliefRows(h, 40);
    assert.equal(rows.length, 40);
    assert.equal(rows[0], 0);
    assert.equal(rows.at(-1), rings - 1);
    function error(indices) {
      let sum = 0;
      for (let i = 1; i < indices.length; i++) {
        const a = indices[i - 1],
          b = indices[i];
        assert.ok(b > a && b - a <= 4);
        const r = (j) => radiusAt(j / (rings - 1));
        for (let j = a + 1; j < b; j++) {
          const t = (r(j) - r(a)) / (r(b) - r(a));
          for (let k = 0; k < columns; k++)
            sum +=
              (h[j * columns + k] -
                (1 - t) * h[a * columns + k] -
                t * h[b * columns + k]) **
              2;
        }
      }
      return sum;
    }
    baseline += error(
      rows.map((_, j) => Math.round((j * (rings - 1)) / (rows.length - 1))),
    );
    adaptive += error(rows);
  }
  assert.ok(
    adaptive < baseline,
    "squared height errors " + [adaptive, baseline],
  );
});
