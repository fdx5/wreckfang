import { landmarks, levelFrame, crossings } from "../src/landmarks.js";
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { Circuit } from "../src/race.js";
import { viaduct } from "../src/bridge.js";
import { textures } from "../src/scenery.js";
import { spans } from "../src/regions.js";
import { districts } from "../src/vistas.js";
import { firGeometry, woodland } from "../src/woodland.js";
import { steelwork } from "../src/steel.js";

function checkGeometry(g) {
  for (const a of Object.values(g.attributes)) {
    assert.equal(a.count, g.attributes.position.count);
    assert.ok(a.array.every(Number.isFinite));
  }
  assert.ok(g.index.array.every((i) => i < g.attributes.position.count));
}

test("Tower lighting shades inward faces and the deck end without changing the steel profile", (t) => {
  textures.bridgeSteel = { map: new T.Texture(), normalMap: new T.Texture() };
  t.after(() => delete textures.bridgeSteel);
  const column = (head) => {
    const steel = steelwork();
    steel.bar(
      new T.Vector3(3, 0, 0),
      new T.Vector3(3, 16, 0),
      1,
      1,
      0xffffff,
      "column",
      new T.Vector3(0, 1, 0),
      head,
    );
    return steel.finish().geometry;
  };
  const plain = column();
  const shaded = column(new T.Vector3(0, 16, 0));
  checkGeometry(shaded);
  for (const key of ["position", "normal", "uv", "flangeWidth"])
    assert.deepEqual(shaded.attributes[key].array, plain.attributes[key].array);
  const { color, normal, position } = shaded.attributes;
  const light = (x, y) => {
    for (let i = 0; i < normal.count; i++)
      if (normal.getX(i) === x && position.getY(i) === y) return color.getX(i);
    assert.fail("Missing column face");
  };
  assert.ok(light(-1, 0) < light(1, 0));
  assert.ok(light(1, 16) < light(1, 0));
});

test("the suspension spans use one textured batch with normalized cable and plate normals", (t) => {
  textures.bridgeSteel = { map: new T.Texture(), normalMap: new T.Texture() };
  t.after(() => {
    delete textures.bridgeSteel;
  });
  for (const id of [0, 5]) {
    const track = new Circuit(id, true);
    for (const [start, end] of spans[id]) {
      const group = new T.Group();
      viaduct(group, track, start, end, 0xcc4422);
      assert.equal(group.children.length, 1);
      assert.equal(group.children[0].userData.trackStrip, true);
      const { geometry: g, material: m } = group.children[0];
      assert.equal(m.normalMap, textures.bridgeSteel.normalMap);
      checkGeometry(g);
      const n = new T.Vector3();
      for (let i = 0; i < g.attributes.normal.count; i++) {
        n.fromBufferAttribute(g.attributes.normal, i);
        assert.ok(Math.abs(n.length() - 1) < 1e-5);
      }
    }
  }
});

test("Splice relief is optional and does not add bridge geometry", (t) => {
  textures.bridgeSteel = { map: new T.Texture(), normalMap: new T.Texture() };
  t.after(() => {
    delete textures.splice;
    delete textures.bridgeSteel;
  });
  const make = () => {
    const part = steelwork();
    part.bar(
      new T.Vector3(),
      new T.Vector3(0, 12, 0),
      1.4,
      1.4,
      0x999999,
      "column",
    );
    const mesh = part.finish();
    const shader = { ...T.ShaderLib.standard, uniforms: {} };
    mesh.material.onBeforeCompile(shader);
    return { mesh, shader };
  };
  const fallback = make();
  assert.equal(fallback.shader.uniforms.spliceMap, undefined);
  assert.equal(fallback.mesh.material.defines.STEEL_SPLICE, undefined);
  textures.splice = { map: new T.Texture() };
  const fitted = make();
  assert.equal(fitted.shader.uniforms.spliceMap.value, textures.splice.map);
  assert.equal(fitted.mesh.material.defines.STEEL_SPLICE, 1);
  assert.deepEqual(
    fitted.mesh.geometry.index.array,
    fallback.mesh.geometry.index.array,
  );
});

test("swept cable rings close and the texture follows the arc length through a bend", (t) => {
  textures.concrete = { map: new T.Texture(), normalMap: new T.Texture() };
  t.after(() => {
    delete textures.concrete;
  });
  const steel = steelwork();
  const path = [
    new T.Vector3(),
    new T.Vector3(0, 3, 0),
    new T.Vector3(4, 3, 0),
  ];
  steel.tube(path, 0.2, 0xffffff, 8);
  const g = steel.finish().geometry;
  const { position: p, uv } = g.attributes;
  assert.equal(p.count, 27);
  for (let j = 0; j < 3; j++) {
    const a = new T.Vector3().fromBufferAttribute(p, j * 9);
    const b = new T.Vector3().fromBufferAttribute(p, j * 9 + 8);
    assert.ok(a.distanceTo(b) < 1e-5);
    assert.ok(Math.abs(a.distanceTo(path[j]) - 0.2) < 1e-5);
    assert.ok(Math.abs(uv.getY(j * 9) * 3.4 - [0, 3, 7][j]) < 1e-5);
  }
});

test("fir silhouettes vary without changing the trunk and spray indices used for LOD", () => {
  const base = firGeometry();
  for (const variant of [1, 2]) {
    const pair = firGeometry(variant);
    for (let i = 0; i < 2; i++) {
      checkGeometry(pair[i]);
      assert.deepEqual(pair[i].index.array, base[i].index.array);
      assert.notDeepEqual(
        pair[i].attributes.position.array,
        base[i].attributes.position.array,
      );
    }
  }
});

test("Compact roadside stands use two instanced batches and omit the fern scan", () => {
  const pack = { bark: new T.Texture(), sprays: new T.Texture() };
  for (const id of [2, 4]) {
    const scene = new T.Group();
    const stand = woodland(new Circuit(id, true), pack, { value: 0 });
    stand(scene, 95, 137);
    assert.deepEqual(
      scene.children.map((m) => m.name),
      ["timber", "evergreen"],
    );
    const [wood, needles] = scene.children;
    assert.equal(wood.count, needles.count);
    assert.ok(wood.count > 0 && wood.count <= 8);
    for (const mesh of scene.children) {
      assert.ok(mesh.userData.skipProbe);
      assert.ok(
        mesh.userData.lod.far.index.count < mesh.userData.lod.near.index.count,
      );
      assert.ok(mesh.instanceMatrix.array.every(Number.isFinite));
    }
  }
});

test("Tablet industrial skyline keeps the beacons while reducing submitted triangles", () => {
  const track = new Circuit(1, true);
  function count(compact) {
    const scene = new T.Scene(),
      stacks = [];
    districts(scene, track, { value: 0 }, stacks, new T.Texture(), compact);
    assert.ok(stacks.length > 0);
    assert.equal(scene.children.length, 2);
    assert.ok(
      scene.children.every((mesh) => mesh.userData.skipProbe === compact),
    );
    return scene.children.reduce(
      (sum, m) => sum + (m.count * m.geometry.index.count) / 3,
      0,
    );
  }
  assert.ok(count(true) < count(false) * 0.3);
});

test("Rail beds and moving loads stay level on banked track and stop updating off screen", (t) => {
  textures.bridgeSteel = { map: new T.Texture(), normalMap: new T.Texture() };
  t.after(() => {
    delete textures.bridgeSteel;
  });
  for (const [id, s] of crossings.entries()) {
    const track = new Circuit(id, true),
      scene = new T.Scene(),
      chunks = [];
    const { basis, point } = levelFrame(track, s);
    assert.ok(Math.abs(basis.determinant() - 1) < 1e-6);
    assert.equal(point(s - 2, 41, 10).y, point(s + 2, -41, 10).y);
    const update = landmarks(scene, track, chunks);
    const [{ group }] = chunks;
    const [fleet] = group.children;
    assert.equal(fleet.count, 6);
    const before = fleet.instanceMatrix.array.slice();
    update(4);
    assert.notDeepEqual(fleet.instanceMatrix.array, before);
    group.visible = false;
    const version = fleet.instanceMatrix.version;
    update(5);
    assert.equal(fleet.instanceMatrix.version, version);
    group.visible = true;
    update(0);
    assert.deepEqual(fleet.instanceMatrix.array, before);
  }
});

test("Each course keeps static batches and moving loads within their bounds and outside the road", (t) => {
  textures.bridgeSteel = { map: new T.Texture(), normalMap: new T.Texture() };
  t.after(() => {
    delete textures.bridgeSteel;
  });
  for (let id = 0; id < 6; id++) {
    const track = new Circuit(id, true),
      scene = new T.Scene(),
      chunks = [];
    const update = landmarks(scene, track, chunks);
    scene.updateMatrixWorld(true);
    assert.ok(chunks.length >= 1);
    for (const { group } of chunks) {
      assert.equal(group.name, "track-landmark");
      assert.ok(group.children.length <= 2);
      for (const mesh of group.children) {
        assert.equal(mesh.userData.launchDraw, true);
        const g = mesh.geometry;
        checkGeometry(g);
        const p = new T.Vector3();
        if (mesh.isInstancedMesh) {
          assert.equal(mesh.userData.movingScenery, true);
          assert.equal(mesh.castShadow, false);
          g.computeBoundingBox();
          const m = new T.Matrix4();
          for (let t = 0; t < 36; t += 0.25) {
            update(t);
            for (let i = 0; i < mesh.count; i++) {
              mesh.getMatrixAt(i, m);
              const box = g.boundingBox.clone().applyMatrix4(m);
              assert.ok(box.min.y > 8);
              assert.ok(
                mesh.boundingSphere.containsPoint(box.min) &&
                  mesh.boundingSphere.containsPoint(box.max),
              );
            }
          }
        } else {
          for (let i = 0; i < g.attributes.position.count; i++) {
            p.fromBufferAttribute(g.attributes.position, i).applyMatrix4(
              mesh.matrixWorld,
            );
            for (let j = 0; j < track.length; j += 3) {
              const q = track.frames[j].p;
              if (Math.abs(p.y - q.y - 2) < 5)
                assert.ok((q.x - p.x) ** 2 + (q.z - p.z) ** 2 > 11 ** 2);
            }
          }
        }
      }
    }
  }
});
