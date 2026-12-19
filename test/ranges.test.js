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
    const track = new Circuit(id);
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
