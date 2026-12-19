import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { reducedRock, setSceneryDetail, shadowLayer } from "../src/scenery.js";
import { foothills } from "../src/landscape.js";
import { Circuit } from "../src/race.js";
import { vehicle } from "../src/car.js";
import { trafficBody } from "../src/traffic.js";
import { trackProbe } from "../src/reflections.js";

test("The low-poly rock indices refer to the original scan and preserve shared attributes", () => {
  for (const key of ["crag", "granite", "bluff"]) {
    const bytes = readFileSync(
      new URL("../public/surface/" + key + ".bin", import.meta.url),
    );
    const count = bytes.readUInt32LE();
    const mesh = new T.BufferGeometry();
    mesh.setAttribute(
      "position",
      new T.BufferAttribute(new Float32Array(3 * count), 3),
    );
    const other = reducedRock(key, mesh);
    assert.equal(other.attributes.position, mesh.attributes.position);
    assert.ok(
      other.index.count > 0 &&
        other.index.count < (bytes.length - 4 - count * 32) / 10,
    );
    assert.equal(other.index.count % 3, 0);
    assert.ok(other.index.array.every((i) => i < count));
  }
});

test("Secondary terrain stays clear of every leg of each circuit", () => {
  for (const id of [0, 2, 3, 4, 5]) {
    const track = new Circuit(id);
    const [mesh] = foothills(track).children;
    const g = mesh.geometry;
    const { position, normal } = g.attributes;
    assert.ok(g.index.array.every((i) => i < position.count));
    assert.ok(
      position.array.every(Number.isFinite) &&
        normal.array.every(Number.isFinite),
    );
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i),
        z = position.getZ(i);
      for (let j = 0; j < track.length; j += 8) {
        const p = track.frames[j].p;
        if ((x - p.x) ** 2 + (z - p.z) ** 2 < 19 * 19)
          assert.fail("Road clearance " + id + " / " + j);
      }
    }
  }
});
test("Static batches keep full detail while only the sun sees their reduced shadow", () => {
  const near = new T.BoxGeometry(),
    far = new T.TetrahedronGeometry();
  const mesh = new T.InstancedMesh(near, new T.MeshStandardMaterial(), 4);
  mesh.userData.lod = { near, far };
  mesh.castShadow = true;
  setSceneryDetail(mesh, true, false);
  assert.equal(mesh.children.length, 0);
  setSceneryDetail(mesh, true, true);
  const [caster] = mesh.children;
  assert.equal(mesh.geometry, near);
  assert.equal(caster.geometry, far);
  assert.equal(caster.instanceMatrix, mesh.instanceMatrix);
  assert.ok(caster.castShadow && !mesh.castShadow);
  assert.ok(caster.layers.isEnabled(shadowLayer));
  assert.ok(!caster.layers.isEnabled(0) && !caster.layers.isEnabled(2));
  setSceneryDetail(mesh, false, true);
  assert.equal(mesh.geometry, far);
  assert.ok(!caster.visible);
  setSceneryDetail(mesh, true, false);
  assert.ok(!caster.visible);
  setSceneryDetail(mesh, true, true);
  assert.ok(caster.visible && mesh.children.length === 1);
});
test("Each intact rival switches to a compact body without replacing its damage hierarchy", () => {
  globalThis.document = {
    createElement: () => ({
      getContext: () => new Proxy({}, { get: () => () => {} }),
    }),
  };
  try {
    for (let kit = 0; kit < 8; kit++) {
      const car = vehicle(kit, 1);
      const update = trafficBody(car);
      const { shell, parts, mats } = car.userData;
      const wheels = car.userData.wheels;
      const compact = wheels[0].children.at(-1);
      assert.ok(compact.geometry.index.count < 1000 && !compact.visible);
      update(32, true);
      for (const wheel of wheels) {
        assert.equal(wheel.children.at(-1).geometry, compact.geometry);
        assert.equal(wheel.children.filter((m) => m.visible).length, 1);
      }
      update(28, false);
      assert.ok(compact.visible);
      update(25, false);
      assert.ok(!compact.visible && wheels[0].children[0].visible);
      update(28, true);
      assert.ok(!compact.visible);
      const far = car.getObjectByName("distant-body");
      update(53, true);
      assert.ok(!shell.visible && far.visible);
      assert.ok(far.children.length >= 2 && far.children.length <= 4);
      for (const mesh of far.children) {
        assert.ok(Object.values(mats).includes(mesh.material));
        const { position, normal, color } = mesh.geometry.attributes;
        assert.equal(position.count, normal.count);
        assert.equal(position.count, color.count);
        assert.ok(position.array.every(Number.isFinite));
      }
      update(48, true);
      assert.ok(far.visible);
      update(44, true);
      assert.ok(shell.visible);
      update(48, true);
      assert.ok(shell.visible);
      update(70, true);
      parts.rear.visible = false;
      update(70, false);
      assert.ok(shell.visible && !parts.rear.visible && !far.visible);
    }
  } finally {
    delete globalThis.document;
  }
});
test("A failed probe capture restores the original mesh, render target and shadow updates", () => {
  const scene = new T.Scene(),
    sky = new T.Group(),
    group = new T.Group();
  const near = new T.BoxGeometry(),
    far = new T.BoxGeometry();
  const mesh = new T.Mesh(near);
  mesh.userData.lod = { near, far };
  group.add(mesh);
  scene.add(group, sky);
  let target;
  const gl = {
    extensions: { has: () => false },
    shadowMap: { autoUpdate: true },
    setRenderTarget: (t) => (target = t),
    render() {
      assert.equal(mesh.geometry, far);
      assert.equal(gl.shadowMap.autoUpdate, false);
      throw Error("test interruption");
    },
  };
  const probe = trackProbe(gl, scene, { sky, chunks: [{ group }] }, []);
  assert.throws(
    () => probe.capture(new T.Vector3(), true),
    /test interruption/,
  );
  assert.equal(target, null);
  assert.equal(mesh.geometry, near);
  assert.ok(gl.shadowMap.autoUpdate);
  probe.dispose();
});
