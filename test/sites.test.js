import { scannedBole, crownGeometry } from "../src/woodland.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { unpackSite } from "../src/sites.js";
import { vehicle } from "../src/car.js";
import { vertices } from "../src/contact.js";
import contacts from "../src/contact-data.js";

test("Every scenery part has a valid indexed surface with UVs and reusable source bytes", () => {
  for (const [name, parts] of [
    ["block", 1],
    ["bole", 1],
    ["ledge", 1],
    ["strand", 1],
    ["headland", 1],
    ["moss", 3],
    ["mesa", 1],
    ["works", 7],
  ]) {
    const source = readFileSync(
      new URL("../src/sites/" + name + ".bin", import.meta.url),
    );
    const bytes = source
      .slice()
      .buffer.slice(source.byteOffset, source.byteOffset + source.length);
    const list = unpackSite(bytes);
    assert.equal(list.length, parts);
    for (const { key, geometry, far } of list) {
      const { position, normal, uv } = geometry.attributes;
      assert.equal(position.count, normal.count);
      assert.equal(position.count, uv.count);
      assert.ok(position.data.array.every(Number.isFinite), key);
      assert.ok(
        geometry.index.array.every((i) => i < position.count),
        key,
      );
      assert.equal(geometry.index.count % 3, 0);
      assert.ok(geometry.index.count <= 3 * 7300);
      assert.equal(far.attributes.position, position);
      assert.ok(far.index.array.every((i) => i < position.count));
      assert.equal(far.index.count % 3, 0);
      const limit = name === "works" ? 0.85 : name === "strand" ? 0.38 : 1 / 3;
      assert.ok(
        far.index.count > 0 && far.index.count < geometry.index.count * limit,
      );
      assert.equal(geometry.boundingBox.isEmpty(), false);
    }
    assert.ok(source.equals(Buffer.from(bytes)));
  }
});
test("Baked visibility matches the body panels on both levels of detail", () => {
  globalThis.document = {
    createElement: () => ({
      getContext: () => new Proxy({}, { get: () => () => {} }),
    }),
  };
  try {
    for (let kit = 0; kit < 8; kit++)
      for (const id of [0, 1]) {
        const { shell, mats, parts } = vehicle(kit, id).userData;
        for (const part of ["front", "rear", "hood", "left", "right", "wing"])
          assert.ok(parts[part]?.children.length, kit + " " + part);
        const [expected, data] = contacts[kit][2 + id];
        let total = 0;
        const hash = vertices(shell, mats, (index) => {
          if (index === total) total++;
        });
        assert.equal(
          hash,
          expected,
          "Run node scripts/bake-body.mjs after editing body " + kit,
        );
        assert.equal(Math.ceil(total / 2), atob(data).length);
      }
  } finally {
    delete globalThis.document;
  }
});

test("Tree detail levels share a curved trunk and every leaf slice uses one atlas cell", () => {
  const [source] = unpackSite(
    Uint8Array.from(
      readFileSync(new URL("../src/sites/bole.bin", import.meta.url)),
    ).buffer,
  );
  for (let i = 0; i < 3; i++) {
    const { wood, trunk } = scannedBole(source, i);
    assert.equal(wood.attributes.position, trunk.attributes.position);
    assert.ok(wood.attributes.position.data.array.every(Number.isFinite));
    assert.ok(wood.boundingBox.max.y > 19.9 && wood.boundingBox.min.y <= 0);
    assert.ok(trunk.index.count < 900);
  }
  const g = crownGeometry();
  assert.equal(g.index.count, 16 * 6);
  const uv = g.attributes.uv;
  for (let k = 0; k < uv.count; k++) {
    const slot = Math.floor(k / 4);
    assert.equal(uv.getX(k) * 4, (slot % 4) + (k % 2));
    assert.equal(
      uv.getY(k) * 4,
      Math.floor(slot / 4) + 1 - Math.floor((k % 4) / 2),
    );
  }
});
