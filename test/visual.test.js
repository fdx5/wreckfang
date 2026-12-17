import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { builds, Circuit } from "../src/race.js";
import { vehicle } from "../src/car.js";
import { roadMesh } from "../src/road.js";
import { crumple, straighten } from "../src/salvage.js";

test("Every mesh stays inside its chassis envelope, including after swapping all eight weapons", () => {
  // Decal painting needs a canvas. The geometry checks require no GL context.
  const paint = {
    fillRect() {},
    fillText() {},
    translate() {},
    rotate() {},
    save() {},
    restore() {},
  };
  globalThis.document = { createElement: () => ({ getContext: () => paint }) };
  try {
    for (let kit = 0; kit < 8; kit++) {
      const car = vehicle(kit, 0, 0, new T.Texture());
      const { shell, finish, equip, guns } = car.userData;
      const spec = builds[kit];
      const bounds = new T.Box3().setFromObject(shell, true);
      // The upper element on the formula rear wing sits 20 cm above the cockpit.
      assert.ok(
        bounds.min.y > -0.07 &&
          bounds.max.y < spec.height + (kit === 3 ? 0.21 : 0.19),
        "height " + kit,
      );
      assert.ok(
        bounds.min.z > -2.69 &&
          bounds.max.z < 2.69 &&
          bounds.min.x > -1.53 &&
          bounds.max.x < 1.53,
        "body " + kit,
      );
      for (let i = 0; i < 8; i++) {
        equip(i);
        for (const barrel of Object.values(guns)) {
          const tip = barrel.getObjectByName("muzzle");
          assert.ok(tip);
          assert.equal(
            barrel.children.filter((c) => c.name === "muzzle").length,
            1,
          );
          car.updateMatrixWorld(true);
          const z = new T.Box3().setFromObject(tip, true).min.z;
          assert.ok(Math.abs(z + 2.35) < 0.037, "muzzle " + kit + " / " + i);
        }
      }
      const hit = new T.Vector3(0.72, 0.72, 2.28);
      const mesh = shell.children.find(
        (m) => m.isMesh && m.geometry.attributes.skin,
      );
      const positions = mesh.geometry.attributes.position.array.slice();
      const normals = mesh.geometry.attributes.normal.array.slice();
      finish.hit(hit, "gun", 6);
      assert.deepEqual([...finish.glow], [0, 0, 0, 6]);
      crumple(car, hit, 44, "rear");
      straighten(car);
      finish.reset();
      assert.deepEqual([...finish.glow], [0, 0, 0, 0]);
      assert.deepEqual(mesh.geometry.attributes.position.array, positions);
      assert.deepEqual(mesh.geometry.attributes.normal.array, normals);
    }
  } finally {
    delete globalThis.document;
  }
});
test("Road segments meet at the same height and with the same normal on every course", () => {
  for (let i = 0; i < 3; i++) {
    const course = new Circuit(i);
    const segment = (s, t) => roadMesh(course, null, s, t).geometry;
    for (let j = 84; j < course.length; j += 84) {
      const left = segment(j - 1, j),
        right = segment(j, j + 1);
      for (const key of ["position", "normal", "uv", "surface"]) {
        const a = left.attributes[key].array,
          b = right.attributes[key].array;
        assert.deepEqual(a.slice(a.length / 2), b.slice(0, b.length / 2));
      }
    }
  }
});
