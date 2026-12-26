import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 } from "three";
import { pickupCase, pickupClearance } from "../src/pickup-case.js";

test("only nearby pickups in the player's path lower their displays", () => {
  assert.equal(pickupClearance(0, 0), 0);
  for (const side of [-1, 1]) {
    assert.equal(pickupClearance(9 * side, 0), 1);
    assert.equal(pickupClearance(0, 2.32 * side), 1);
    assert.equal(pickupClearance(0, 4.7 * side), 1);
    assert.ok(pickupClearance(1, 1.6 * side) > pickupClearance(1, 0));
    let prev = 0;
    for (let cm = 0; cm <= 900; cm++) {
      const now = pickupClearance((cm / 100) * side, 0);
      assert.ok(now >= prev && now <= 1 && now - prev < 0.002);
      prev = now;
    }
  }
});

test("the pickup housing is closed, has two outward caps and clears the display", () => {
  const g = pickupCase();
  const { position, normal, color } = g.attributes;
  assert.equal(color.count, position.count);
  const edges = new Map();
  const v = new Vector3();
  const points = Array.from({ length: position.count }, (_, i) =>
    v.fromBufferAttribute(position, i).toArray().join(","),
  );
  for (let i = 0; i < position.count; i++) {
    assert.ok(Math.abs(v.fromBufferAttribute(normal, i).length() - 1) < 1e-5);
    assert.ok(position.getZ(i) < 0.288);
    if (position.getX(i) === 0 && position.getY(i) === 0)
      assert.equal(Math.sign(position.getZ(i)), Math.sign(normal.getZ(i)));
    const a = points[i],
      b = points[i % 3 === 2 ? i - 2 : i + 1];
    const key = a < b ? a + " " + b : b + " " + a;
    const edge = edges.get(key) ?? { count: 0, orientation: 0 };
    edge.count++;
    edge.orientation += a < b ? 1 : -1;
    edges.set(key, edge);
  }
  for (const edge of edges.values())
    assert.deepEqual(edge, { count: 2, orientation: 0 });
  g.dispose();
});
