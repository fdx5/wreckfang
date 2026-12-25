import { stripWidth } from "../src/shoulder.js";
import { readFileSync } from "node:fs";
import { PNG } from "pngjs";
import { axleStations } from "../src/underframe.js";
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { builds, Circuit } from "../src/race.js";
import { bodyFinish } from "../src/impact.js";
import { vehicle } from "../src/car.js";
import { roadMesh } from "../src/road.js";
import {
  crumple,
  straighten,
  impactPoint,
  prepareImpacts,
  dentQueue,
} from "../src/salvage.js";

test("Aggregate data has neutral mean slopes and visible ungraded mineral variation", () => {
  const { width, height, data } = PNG.sync.read(
    readFileSync(new URL("../src/chip-bed.png", import.meta.url)),
  );
  assert.equal(width, height);
  let x = 0,
    y = 0,
    mineral = 0,
    bright = 0,
    dark = 0;
  for (let i = 0; i < data.length; i += 4) {
    x += data[i];
    y += data[i + 1];
    mineral += data[i + 2];
    if (data[i + 2] > 155) bright++;
    if (data[i + 2] < 80) dark++;
  }
  const pixels = width * height;
  assert.ok(Math.abs(x / pixels - 127.5) < 1);
  assert.ok(Math.abs(y / pixels - 127.5) < 1);
  assert.ok(Math.abs(mineral / pixels / 255 - 0.452) < 0.015);
  assert.ok(Math.min(bright, dark) > 0.02 * pixels);
});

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
      // The jet origin must land on a real exhaust lip outside the bumper.
      const { nozzle, mats } = car.userData;
      assert.ok(nozzle > 2.4 && nozzle < 2.55);
      const [offset, y] = spec.exhaust;
      for (const side of [-1, 1]) {
        const origin = new T.Vector3(offset * side, y, nozzle);
        const v = new T.Vector3();
        let rim = 0;
        for (const mesh of shell.children) {
          if (mesh.material !== mats.trim) continue;
          const pos = mesh.geometry.attributes.skin;
          for (let j = 0; j < pos.count; j++) {
            v.fromBufferAttribute(pos, j);
            if (Math.abs(v.z - nozzle) < 0.0001 && v.distanceTo(origin) < 0.12)
              rim++;
          }
        }
        assert.ok(rim >= 32, "detached jet on kit " + kit);
      }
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
      // Closest face must match the original full traversal, including
      // detached panels and local-space dents, for all eight chassis.
      prepareImpacts(shell);
      const verifyHit = () => {
        car.updateMatrixWorld(true);
        const center = shell.localToWorld(new T.Vector3(0, 0.69, 0));
        for (const [x, y, z] of [
          [0.67, 0.67, 2.2],
          [-0.28, 0.81, -2.16],
          [1.14, 0.7, 0.17],
          [0, spec.height, 0.05],
        ]) {
          const target = shell.localToWorld(new T.Vector3(x, y, z));
          const inward = center.clone().sub(target).normalize();
          const old = new T.Raycaster(
            target.clone().addScaledVector(inward, -0.86),
            inward,
            0,
            3.6,
          );
          const expected =
            old
              .intersectObject(shell, true)
              .find(
                (h) =>
                  h.object.visible &&
                  h.object.parent.visible &&
                  h.object.geometry.attributes.skin,
              )?.point || target;
          assert.ok(
            impactPoint(shell, target, center).distanceTo(expected) < 1e-5,
            "impact mismatch " + kit,
          );
        }
      };
      verifyHit();
      const hit = new T.Vector3(0.72, 0.72, 2.28);
      const mesh = shell.children.find(
        (m) => m.isMesh && m.geometry.attributes.skin,
      );
      const positions = mesh.geometry.attributes.position.array.slice();
      const normals = mesh.geometry.attributes.normal.array.slice();
      finish.hit(hit, "gun", 6);
      assert.deepEqual([...finish.glow], [0, 0, 0, 6]);
      crumple(car, hit, 44, "rear");
      const dent = mesh.geometry.attributes.position.array.slice();
      straighten(car);
      const queue = dentQueue();
      crumple(car, hit, 44, "rear", "contact", queue);
      queue.draw(10000);
      assert.deepEqual(mesh.geometry.attributes.position.array, dent);
      crumple(car, hit, 44, "rear", "contact", queue);
      queue.reset(car);
      queue.draw(10000);
      assert.deepEqual(mesh.geometry.attributes.position.array, dent);
      if (car.userData.parts.rear) car.userData.parts.rear.visible = false;
      car.rotation.y = 0.73;
      car.position.set(21, 5, -12);
      verifyHit();
      straighten(car);
      verifyHit();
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
  for (let i = 0; i < 6; i++) {
    const course = new Circuit(i, true);
    const segment = (s, t) => roadMesh(course, null, s, t).geometry;
    for (let j = 84; j < course.length; j += 84) {
      const left = segment(j - 1, j),
        right = segment(j, j + 1);
      // Paved and rutted rows have different vertex counts. Find the
      // common boundary by its metre coordinate rather than halving a buffer.
      const boundary = left.attributes.uv.array.findIndex(
        (v, k) => k % 2 === 1 && v === j,
      );
      assert.ok(boundary > 0);
      const start = (boundary - 1) / 2;
      const count = left.attributes.uv.count - start;
      assert.equal(right.attributes.uv.getY(count - 1), j);
      assert.equal(right.attributes.uv.getY(count), j + 1);
      for (const key of ["position", "normal", "uv", "surface", "roadWidth"]) {
        const a = left.attributes[key].array,
          b = right.attributes[key].array;
        const size = left.attributes[key].itemSize;
        assert.deepEqual(a.slice(start * size), b.slice(0, count * size));
      }
    }
  }
});

test("Banked sun masks align through all eight folds and the lap seam", () => {
  for (let id = 0; id < 6; id++) {
    const track = new Circuit(id, true);
    const { width, height, data } = PNG.sync.read(
      readFileSync(new URL("../src/sun-" + id + ".png", import.meta.url)),
    );
    assert.equal(width, stripWidth * 8);
    assert.equal(height, Math.ceil((track.length * 6) / 8) + 16);
    const row = (tile, y) => {
      const from = 4 * (width * y + stripWidth * tile);
      return data.subarray(from, from + 4 * stripWidth);
    };
    for (let tile = 0; tile < 8; tile++) {
      for (let i = 0; i < 16; i++)
        assert.deepEqual(row(tile, height - 16 + i), row((tile + 1) % 8, i));
    }
    // Central lanes must contain daylight and soft tree/terrain cover.
    // A barrier-only mask still passes the seam test.
    let open = 0,
      soft = 0;
    for (let tile = 0; tile < 8; tile++) {
      for (let y = 8; y < height - 8; y += 6) {
        const r = row(tile, y);
        for (let x = stripWidth / 2 - 36; x <= stripWidth / 2 + 36; x += 9) {
          const shade = r[x * 4];
          if (!shade) open++;
          if (shade > 0 && shade < 255 && shade % 24 === 0) soft++;
        }
      }
    }
    assert.ok(
      open > 100 && soft > 100,
      "Missing sunlight or static scenery on course " + id,
    );
  }
});
test("The 6x6 chassis and wheel set share all three axles", () => {
  assert.deepEqual(axleStations(6, builds[6]), [-1.593, 0.56, builds[6].axle]);
  for (const [kit, spec] of builds.entries()) {
    const stations = axleStations(kit, spec);
    assert.equal(stations.length, kit === 6 ? 3 : 2);
    assert.equal(stations.at(-1), spec.axle);
  }
});

test("Wet paint stays on the player shader and responds to weather and speed", () => {
  const materials = [true, false].map((player) => {
    const paint = new T.MeshPhysicalMaterial({ clearcoat: 1 });
    const finish = bodyFinish({ paint }, new T.Texture(), player);
    const shader = {
      uniforms: {},
      vertexShader: T.ShaderLib.physical.vertexShader,
      fragmentShader: T.ShaderLib.physical.fragmentShader,
    };
    paint.onBeforeCompile(shader);
    assert.equal(shader.fragmentShader.includes("dropGlint"), player);
    finish.tick({ v: 64 }, 1, false, true);
    assert.equal(shader.uniforms.rain.value, 1);
    assert.equal(shader.uniforms.airflow.value, 1);
    finish.tick({ v: 0 }, 1, false, false);
    assert.equal(shader.uniforms.rain.value, 0);
    assert.equal(shader.uniforms.airflow.value, 0);
    return paint.customProgramCacheKey();
  });
  assert.notEqual(materials[0], materials[1]);
});
