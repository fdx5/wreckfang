import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { seatDriver } from "../src/driver.js";

// Underside of each roof, or the top of the roll hoop on open cars.
const roof = [1.17, 1.58, 1.08, 1.05, 1.5, 1.54, 2.1, 1.56];

test("Every car seats a driver below its roof and inside its body, at a lower cost for rivals", () => {
  for (const [kit, top] of roof.entries()) {
    const totals = [];
    for (const fine of [true, false]) {
      const box = new T.Box3(),
        point = new T.Vector3();
      let corners = 0;
      const add = (g) => {
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
          point.fromBufferAttribute(p, i);
          assert.ok(Number.isFinite(point.x + point.y + point.z));
          box.expandByPoint(point);
        }
        corners += g.index ? g.index.count : p.count;
      };
      seatDriver(kit, { add }, fine);
      assert.ok(box.max.y < top, `kit ${kit} head at ${box.max.y}`);
      assert.ok(Math.max(box.max.x, -box.min.x) < 0.8, "kit " + kit);
      totals.push(corners / 3);
    }
    assert.ok(totals[0] < 9000 && totals[1] < totals[0] * 0.5, totals.join());
  }
});
