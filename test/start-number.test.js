import test from "node:test";
import assert from "node:assert/strict";
import { parts, startNumber } from "../src/catalog.js";

test("Every decal carries its own start number, never one of the rivals'", () => {
  const rivals = ["16", "88", "31", "07", "44", "63", "92"];
  const numbers = [
    startNumber(),
    startNumber({}),
    ...parts
      .filter((p) => p.slot === "decal")
      .map((p) => startNumber({ decal: p.id })),
  ];
  assert.equal(numbers[0], "27");
  assert.equal(numbers[1], "27");
  assert.equal(new Set(numbers).size, 11);
  for (const n of numbers) {
    assert.match(n, /^\d\d$/);
    assert.ok(!rivals.includes(n));
  }
});
