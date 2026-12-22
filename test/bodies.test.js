import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const folder = new URL("../src/motors/", import.meta.url);
const files = readdirSync(folder);
const keys = files.filter((f) => f.endsWith(".bin")).map((f) => f.slice(6, -4));

test("Every modelled vehicle ships its mesh, both charts and a credit", () => {
  assert.equal(keys.length, 29);
  const credits = readFileSync(
    new URL("../public/licenses/Vehicles.md", import.meta.url),
    "utf8",
  );
  for (const key of keys) {
    for (const chart of ["color", "finish"])
      assert.ok(files.includes(`fleet-${key}-${chart}.avif`), key + chart);
    assert.match(credits, new RegExp(`fleet-${key}\\b`), key);
  }
});

test("Race kits and traffic only name bodies that exist", () => {
  const source = readFileSync(
    new URL("../src/bodyshell.js", import.meta.url),
    "utf8",
  );
  const named = [...source.matchAll(/(?:key|body): "([a-z0-9]+)"/g)].map(
    (m) => m[1],
  );
  assert.ok(named.length >= 8, "found " + named.length);
  for (const key of named) assert.ok(keys.includes(key), key);
});

test("Vehicle meshes stay out of the packages that are close to their limit", () => {
  const pattern = /const isNature = \(path\) =>\s*(\/.*\/)\.test/;
  const route = readFileSync(
    new URL("../scripts/static.mjs", import.meta.url),
    "utf8",
  ).match(pattern)[1];
  const nature = new RegExp(route.slice(1, -1));
  assert.ok(nature.test("dist/assets/fleet-racer-Ab12.bin"));
  assert.ok(!nature.test("dist/assets/fleet-racer-color-Ab12.avif"));
  const config = readFileSync(
    new URL("../vite.config.js", import.meta.url),
    "utf8",
  );
  assert.ok(config.includes(route), "the build must use the same route");
});
