import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { vehicle } from "../src/car.js";
import { divide } from "../src/bodyshell.js";
import { fitBuggyCabin } from "../src/refine.js";
import { seatDriver } from "../src/driver.js";
import { unpackMotor } from "../src/showroom.js";

const load = (key) => {
  const b = readFileSync(
    new URL(`../src/motors/fleet-${key}.bin`, import.meta.url),
  );
  return unpackMotor(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
};
const ctx = Object.fromEntries(
  ["fillRect", "fillText", "translate", "rotate", "save", "restore"].map(
    (name) => [name, () => {}],
  ),
);

test("Player tyres stand on the ground, and every rim colour has its own shape", () => {
  globalThis.document = { createElement: () => ({ getContext: () => ctx }) };
  try {
    // A road tyre and the mud tyres, whose blocks stand proud of the carcass.
    for (const [kit, key] of [
      [0, "goblin"],
      [1, "lightbody"],
      [4, "buggy"],
    ]) {
      const model = {
        pieces: divide(load(key), kit),
        probe: { texture: new T.CubeTexture(), weight: { value: 0.65 } },
        map: new T.Texture(),
        finishMap: new T.Texture(),
      };
      const shapes = new Set();
      for (const level of kit ? [0, 3] : [0, 1, 2, 3, 4, 5, 6]) {
        const equipped = level ? { rim: "rim-" + level } : {};
        const car = vehicle(kit, 0, 0, new T.Texture(), equipped, model);
        car.updateMatrixWorld(true);
        const { wheels, mats } = car.userData;
        const v = new T.Vector3();
        for (const w of wheels) {
          let low = 9;
          for (const m of w.children) {
            const p = m.geometry.attributes.position;
            for (let i = 0; i < p.count; i++)
              low = Math.min(
                low,
                v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld).y,
              );
          }
          assert.ok(Math.abs(low) < 0.002, `kit ${kit} tyre at ${low}`);
        }
        const rim = wheels[0].children.find((m) => m.material === mats.trim);
        const p = rim.geometry.attributes.position;
        assert.ok(p.array.every(Number.isFinite));
        shapes.add(p.count);
      }
      assert.equal(shapes.size, kit ? 2 : 7);
    }
  } finally {
    delete globalThis.document;
  }
});

test("The Dust Jack driver reaches the wheel with normal arms and has legs down to the pedals", () => {
  const geo = fitBuggyCabin(load("buggy"));
  const before = geo.attributes.position.array.slice();
  fitBuggyCabin(geo);
  assert.deepEqual(geo.attributes.position.array, before);
  const box = new T.Box3(),
    v = new T.Vector3();
  let longest = 0;
  seatDriver(4, {
    add(g) {
      g.computeBoundingBox();
      longest = Math.max(longest, g.boundingBox.getSize(v).length());
      box.union(g.boundingBox);
    },
  });
  assert.ok(Math.abs(box.min.x + box.max.x) < 0.02, "one central seat");
  assert.ok(longest < 0.85, "no limb is longer than the trunk: " + longest);
  assert.ok(box.min.y > 0.16 && box.min.y < 0.26, "boots at " + box.min.y);
  assert.ok(box.min.z < -0.88 && box.min.z > -1.0, "toes at " + box.min.z);
});
