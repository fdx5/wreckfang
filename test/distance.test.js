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
      const update = trafficBody(car, true);
      const { shell, parts, mats } = car.userData;
      const wheels = car.userData.wheels;
      const compact = car.children.find((o) => o.isInstancedMesh);
      assert.equal(compact.count, wheels.length);
      assert.ok(compact.geometry.index.count < 1000 && !compact.visible);
      const replica = car.getObjectByName("reflected-rival");
      update(8, true);
      assert.ok(replica.visible && replica.children.length);
      for (const p of replica.children) {
        assert.ok(p.layers.isEnabled(2) && !p.layers.isEnabled(0));
        assert.ok(p.material.isMeshBasicMaterial && !p.material.envMap);
      }
      update(8, false, true);
      assert.ok(!replica.visible);
      update(56, true);
      assert.ok(!replica.visible);
      update(8, true);
      update(32, true);
      car.userData.updateRims();
      assert.ok(compact.visible && wheels.every((w) => !w.visible));
      for (let i = 0; i < wheels.length; i++) {
        const matrix = new T.Matrix4();
        compact.getMatrixAt(i, matrix);
        assert.ok(matrix.elements.every(Number.isFinite));
        assert.deepEqual(
          matrix.elements,
          wheels[i].matrix.elements.map(Math.fround),
        );
      }
      update(28, false);
      assert.ok(compact.visible);
      update(25, false);
      assert.ok(!compact.visible && wheels.every((w) => w.visible));
      update(28, true);
      assert.ok(!compact.visible);
      const far = car.getObjectByName("distant-body");
      update(53, true);
      assert.ok(!shell.visible && far.visible);
      assert.ok(far.children.length >= 2 && far.children.length <= 4);
      let fullVertices = 0;
      shell.traverse((o) => {
        fullVertices += o.geometry?.attributes.skin?.count || 0;
      });
      const distantVertices = far.children.reduce(
        (sum, o) => sum + o.geometry.attributes.position.count,
        0,
      );
      assert.ok(distantVertices < fullVertices * 0.75);
      for (const mesh of far.children) {
        assert.ok(Object.values(mats).includes(mesh.material));
        const { position, normal, color } = mesh.geometry.attributes;
        assert.equal(position.count, normal.count);
        assert.equal(position.count, color.count);
        assert.equal(position, mesh.geometry.attributes.skin);
        assert.ok(position.count > 0);
        for (const attr of Object.values(mesh.geometry.attributes)) {
          assert.equal(attr.count, position.count);
          assert.ok(attr.array.every(Number.isFinite));
        }
      }
      const mid = far.children.map((m) => m.geometry);
      update(160, true);
      const reduced = far.children.reduce(
        (n, m) => n + m.geometry.attributes.position.count,
        0,
      );
      assert.ok(reduced < 0.78 * distantVertices);
      const low = far.children.map((m) => m.geometry);
      update(132, true);
      far.children.forEach((m, i) => assert.equal(m.geometry, low[i]));
      update(119, true);
      far.children.forEach((m, i) => assert.equal(m.geometry, mid[i]));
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
  assert.throws(() => probe.capture(new T.Vector3(), 36), /test interruption/);
  assert.equal(target, null);
  assert.equal(mesh.geometry, near);
  assert.ok(gl.shadowMap.autoUpdate);
  probe.dispose();
});

test("Moving reflections follow the selected rate and stop on the tablet fallback", () => {
  const scene = new T.Scene(),
    sky = new T.Group();
  const faces = [];
  const gl = {
    extensions: { has: () => false },
    shadowMap: { autoUpdate: true },
    setRenderTarget(target, face) {
      if (target) faces.push(face);
    },
    render() {},
  };
  const probe = trackProbe(gl, scene, { sky, chunks: [] }, []);
  const pos = new T.Vector3();
  const drive = (frames, frequency) => {
    faces.length = 0;
    for (let i = 0; i < frames; i++) {
      pos.x += 0.5;
      probe.capture(pos, frequency, 1 / 60);
    }
    return faces.length;
  };
  assert.equal(drive(12, 18), 12);
  assert.equal(probe.weight.value, 1);
  faces.length = 0;
  for (let i = 0; i < 6; i++) probe.capture(pos, 18, 0.04, undefined, true);
  assert.equal(faces.length, 0);
  assert.equal(probe.weight.value, 1);
  assert.equal(drive(120, 18), 36);
  assert.equal(drive(120, 36), 72);
  assert.equal(drive(60, 0), 0);
  assert.equal(probe.weight.value, 0);
  drive(6, 18);
  assert.deepEqual(faces, [0, 1, 2, 3, 4, 5]);
  probe.dispose();
});

test("Fine reflection sweeps favour moving vehicles and keep the whole cube current", () => {
  const faces = [],
    pos = new T.Vector3();
  const gl = {
    extensions: { has: () => false },
    shadowMap: { autoUpdate: true },
    setRenderTarget(t, i) {
      if (t) faces.push(i);
    },
    render() {},
  };
  const probe = trackProbe(
    gl,
    new T.Scene(),
    { sky: new T.Group(), chunks: [] },
    [],
    true,
  );
  for (let i = 0; i < 22; i++) {
    pos.z += 1;
    probe.capture(pos, 36, 1 / 36);
  }
  assert.deepEqual(faces.slice(0, 6), [0, 1, 2, 3, 4, 5]);
  const rolling = faces.slice(12);
  assert.deepEqual(
    [0, 1, 2, 3, 4, 5].map((id) => rolling.filter((i) => i === id).length),
    [2, 2, 1, 1, 2, 2],
  );
  assert.equal(probe.texture.image[0].width, 384);
  probe.dispose();
});
