import { readFileSync } from "node:fs";
import { decodePeaks } from "../src/peak-mesh.js";
import { coast } from "../src/regions.js";
import { bankCover } from "../src/verge.js";
import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import {
  staticBatch,
  landscapeVisibility,
  inSkyline,
} from "../src/sightlines.js";
import { foothills } from "../src/landscape.js";
import { mountainRange } from "../src/ranges.js";
import { textures } from "../src/scenery.js";
import { Circuit } from "../src/race.js";
import { columns, rings } from "../src/range-layout.js";

function facing(camera, direction) {
  camera.lookAt(direction);
  camera.updateMatrixWorld(true);
  return new T.Frustum().setFromProjectionMatrix(
    new T.Matrix4().multiplyMatrices(
      camera.projectionMatrix,
      camera.matrixWorldInverse,
    ),
  );
}

test("Batch culling preserves transforms, colours and a rear-view reversal without a redundant upload", () => {
  const mesh = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshBasicMaterial(),
    4,
  );
  [15, -45, 250, -320].forEach((z, i) => {
    mesh.setMatrixAt(i, new T.Matrix4().makeTranslation(0, 0, z));
    mesh.setColorAt(i, new T.Color((i + 1) * 0.25, 0, 0));
  });
  mesh.userData.caster = { count: 4 };
  const update = staticBatch(mesh);
  const camera = new T.PerspectiveCamera(56, 1, 0.15, 900);
  const forward = facing(camera, new T.Vector3(0, 0, -1));
  update(forward, camera.position, 0);
  const check = (z, tint) => {
    assert.equal(mesh.count, z.length);
    assert.equal(mesh.userData.caster.count, z.length);
    z.forEach((value, i) => {
      assert.equal(mesh.instanceMatrix.array[16 * i + 14], value);
      assert.equal(mesh.instanceColor.array[3 * i], tint[i]);
    });
  };
  check([-45, -320], [0.5, 1]);
  const version = mesh.instanceMatrix.version;
  update(forward, camera.position, 0);
  assert.equal(mesh.instanceMatrix.version, version);
  update(forward, camera.position, 143);
  check([15, -45, -320], [0.25, 0.5, 1]);
  update(facing(camera, new T.Vector3(0, 0, 1)), camera.position, 0);
  check([15, 250], [0.25, 0.75]);
  update(facing(camera, new T.Vector3(1, 0, 0)), camera.position, 0);
  check([], []);
  update(forward, camera.position, 0);
  check([-45, -320], [0.5, 1]);
});

test("Mirror and shadow draws retain off-screen trees without submitting them in the driving view", () => {
  const scene = new T.Scene();
  const sun = new T.DirectionalLight();
  sun.position.set(0, 45, 0);
  sun.shadow.camera.up.set(0, 0, -1);
  Object.assign(sun.shadow.camera, {
    left: -12,
    right: 12,
    top: 12,
    bottom: -12,
    far: 100,
  });
  sun.shadow.camera.updateProjectionMatrix();
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 100);
  const rear = camera.clone();
  rear.rotateY(Math.PI);
  rear.updateMatrixWorld();
  const tree = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshBasicMaterial(),
    4,
  );
  tree.name = "evergreen";
  tree.layers.enable(2);
  tree.castShadow = true;
  for (const [i, x, z] of [
    [0, 0, 40],
    [1, 8, 0],
    [2, 0, -9],
    [3, 50, 0],
  ]) {
    tree.setMatrixAt(i, new T.Matrix4().makeTranslation(x, 0, z));
    tree.setColorAt(i, new T.Color(i / 4, 0, 0));
  }
  scene.add(tree);
  const update = landscapeVisibility(scene, sun);
  const restore = update(camera, true, rear);
  assert.equal(tree.count, 3);
  assert.equal(tree.instanceMatrix.array[46], 40);
  restore();
  assert.equal(tree.count, 1);
  assert.equal(tree.instanceColor.array[0], 0.5);
  tree.onBeforeShadow();
  assert.equal(tree.count, 2);
  assert.equal(tree.instanceMatrix.array[28], 8);
  tree.onAfterShadow();
  assert.equal(tree.count, 1);
  const version = tree.instanceMatrix.version;
  update(camera, true, false);
  assert.equal(tree.instanceMatrix.version, version);
  tree.castShadow = false;
  tree.userData.caster = { visible: true };
  update(camera, true, false);
  assert.equal(tree.userData.caster.count, 2);
  update(camera, false, false);
  assert.equal(tree.userData.caster.count, 1);
});

test("A narrow light and an empty mirror trim shared instances without reordering the road", () => {
  const mesh = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshBasicMaterial(),
    3,
  );
  for (let i = 0; i < 3; i++)
    mesh.setMatrixAt(i, new T.Matrix4().makeTranslation(0, 0, -12 - 20 * i));
  mesh.userData.caster = {};
  const trim = staticBatch(mesh);
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 80);
  const front = facing(camera, new T.Vector3(0, 0, -1));
  const rear = facing(camera, new T.Vector3(0, 0, 1));
  const light = new T.Box3(new T.Vector3(-4, -4, -18), new T.Vector3(4, 4, -5));
  assert.equal(trim(front, camera.position, 0, rear, light), 3);
  assert.equal(mesh.count, 0);
  assert.equal(mesh.userData.caster.count, 1);
  mesh.onBeforeShadow();
  assert.equal(mesh.count, 1);
  assert.equal(mesh.instanceMatrix.array[14], -12);
  mesh.onAfterShadow();
  assert.equal(mesh.count, 3);
  trim(front, camera.position, 0, light, rear);
  assert.equal(mesh.count, 1);
  assert.equal(mesh.userData.caster.count, 0);
  assert.equal(mesh.instanceMatrix.version, 0);
});

test("Gravel trims whole roadside blocks and recovers a partial last block on a turn", () => {
  const scene = new T.Scene(),
    parent = new T.Group();
  const mesh = new T.InstancedMesh(
    new T.IcosahedronGeometry(1),
    new T.MeshBasicMaterial(),
    65,
  );
  mesh.name = "loose-gravel";
  parent.position.set(0, 0, -10);
  parent.add(mesh);
  scene.add(parent);
  for (let i = 0; i < mesh.count; i++)
    mesh.setMatrixAt(i, new T.Matrix4().makeTranslation(0, 0, i < 32 ? 2 : 40));
  const trim = landscapeVisibility(scene);
  const camera = new T.PerspectiveCamera(60, 1, 0.1, 80);
  trim(camera, false, false);
  assert.equal(mesh.count, 32);
  facing(camera, new T.Vector3(1, 0, 0));
  trim(camera, false, false);
  assert.equal(mesh.count, 0);
  facing(camera, new T.Vector3(0, 0, 1));
  trim(camera, false, false);
  assert.equal(mesh.count, 65);
  assert.equal(mesh.instanceMatrix.version, 0);
});

test("Skyline culling ignores far depth, keeps all reflection faces, and covers every triangle", () => {
  const camera = new T.PerspectiveCamera(56, 1.45, 0.15, 900);
  const frustum = facing(camera, new T.Vector3(0, 0, -1));
  const distant = new T.Box3(
    new T.Vector3(-200, -40, -2240),
    new T.Vector3(100, 390, -1890),
  );
  assert.ok(!frustum.intersectsBox(distant));
  assert.ok(inSkyline(distant, frustum.planes));
  const scene = new T.Scene();
  scene.fog = new T.FogExp2();
  const old = textures.range,
    existing = textures.vault;
  try {
    textures.range = { heights: new Int16Array(columns * rings), field: null };
    textures.vault = { map: null };
    mountainRange(scene, 0, new T.Vector3(0, 1, 0));
    const update = landscapeVisibility(scene);
    camera.position.set(298, 12, -123);
    facing(camera, new T.Vector3(298, 12, -223));
    update(camera, false, true);
    const visible = scene.children.filter((m) => m.layers.isEnabled(0)).length;
    assert.ok(visible > 0 && visible < scene.children.length);
    for (const m of scene.children) {
      assert.ok(m.layers.isEnabled(2));
      assert.equal(m.geometry.drawRange.count, m.geometry.index.count);
      const { bandStarts, rangeCells } = m.userData;
      for (let i = 0; i < rangeCells.length; i++) {
        const v = new T.Vector3();
        for (let j = bandStarts[i]; j < bandStarts[i + 1]; j++) {
          v.fromBufferAttribute(
            m.geometry.attributes.position,
            m.geometry.index.array[j],
          );
          assert.ok(rangeCells[i].containsPoint(v));
        }
      }
      const p = m.geometry.attributes.position;
      const idx = m.geometry.index.array;
      const tri = [new T.Vector3(), new T.Vector3(), new T.Vector3()];
      for (let i = 0; i < idx.length; i += 3) {
        for (let j = 0; j < 3; j++) tri[j].fromBufferAttribute(p, idx[i + j]);
        assert.ok(
          m.userData.rangeCells.some((cell) =>
            tri.every((v) => cell.containsPoint(v)),
          ),
        );
      }
    }
  } finally {
    textures.range = old;
    textures.vault = existing;
  }
});

test("Distant foothills reuse the full crest, position and normal buffers with fewer faces", () => {
  for (const id of [0, 2, 3, 4, 5]) {
    const sectors = foothills(
      new Circuit(id, true),
      new T.Texture(),
    ).children.filter((p) => p.userData.lod);
    assert.ok(sectors.length);
    for (const sector of sectors) {
      const { near, far } = sector.userData.lod;
      assert.equal(far.attributes.position, near.attributes.position);
      assert.equal(far.attributes.normal, near.attributes.normal);
      assert.ok(far.index.count < near.index.count * 0.6);
      assert.ok(
        far.index.array.every((i) => i < far.attributes.position.count),
      );
      assert.equal(far.index.count % 3, 0);
      assert.equal(near.boundingBox.isEmpty(), false);
    }
  }
});

test("Roadside vegetation uses real bank rows and clears ramps and tunnels on all six courses", () => {
  for (let id = 0; id < 6; id++) {
    let count = 0;
    const bank = (s, j) => {
      assert.ok(
        Number.isInteger(j) && j > 0 && j <= (id === 3 || id === 5 ? 6 : 8),
      );
      return new T.Vector3(j, 0, s);
    };
    const emit = (_, a, b, c, d, uv) => {
      assert.ok([a, b, c, d].every((p) => Number.isFinite(p.length())));
      assert.ok(uv.every((n) => n >= 0 && n <= 1));
      assert.ok(c.y > 0 && a.y < 0);
      count++;
    };
    for (let i = 100; i < 470; i++) {
      for (const flag of ["cave", "deck", "ramp", "gap", "works", "landing"])
        bankCover(id, i, -1, bank, { [flag]: true }, null, assert.fail, true);
      bankCover(id, i, 1, bank, {}, null, emit, true);
    }
    assert.ok(count > 0);
  }
});

test("Rear probe and front camera use separate strip ranges and restore shadow casters", () => {
  const scene = new T.Scene(),
    geometry = new T.BufferGeometry(),
    vertices = [],
    indices = [];
  for (const z of [-15, 15]) {
    const n = vertices.length / 3;
    vertices.push(-1, 0, z, 1, 0, z, 0, 1, z);
    for (let j = 0; j < 256; j++) indices.push(n, n + 1, n + 2);
  }
  geometry.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  const mesh = new T.Mesh(geometry);
  scene.add(mesh);
  mesh.layers.enable(2);
  mesh.userData.trackStrip = true;
  mesh.castShadow = true;
  const update = landscapeVisibility(scene);
  const main = new T.PerspectiveCamera(60, 1, 0.1, 100),
    rear = main.clone();
  rear.rotateY(Math.PI);
  rear.updateMatrixWorld();
  for (const shadows of [false, true]) {
    const restore = update(main, shadows, rear);
    assert.deepEqual(geometry.drawRange, { start: 768, count: 768 });
    restore();
    assert.deepEqual(geometry.drawRange, {
      start: 0,
      count: shadows ? 1536 : 768,
    });
    assert.equal(geometry.index.version, 0);
  }
  // A mirror renders the reduced geometry even next to a detailed bank.
  const far = geometry.clone();
  mesh.userData.lod = { near: geometry, far };
  const cull = landscapeVisibility(scene);
  const restore = cull(main, false, rear);
  assert.deepEqual(far.drawRange, { start: 768, count: 768 });
  assert.deepEqual(geometry.drawRange, { start: 0, count: 768 });
  restore();
  assert.deepEqual(far.drawRange, { start: 0, count: 1536 });
});

test("Sunlit strips use their own index range and restore the driving view", () => {
  const sun = new T.DirectionalLight();
  sun.position.set(0, 25, 20);
  sun.target.position.set(0, 0, 20);
  sun.shadow.camera.up.set(0, 0, -1);
  const geo = new T.BufferGeometry(),
    indices = [],
    pos = [];
  for (const z of [-15, 20, 50]) {
    const n = pos.length / 3;
    pos.push(-1, 0, z, 1, 0, z, 0, 1, z);
    for (let i = 0; i < 256; i++) indices.push(n, n + 1, n + 2);
  }
  geo.setIndex(indices);
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  const mesh = new T.Mesh(geo);
  mesh.castShadow = mesh.userData.trackStrip = true;
  const scene = new T.Scene();
  scene.add(mesh);
  const update = landscapeVisibility(scene, sun);
  update(new T.PerspectiveCamera(60, 1, 0.1, 100), true, false);
  assert.deepEqual(geo.drawRange, { start: 0, count: 768 });
  mesh.onBeforeShadow();
  assert.deepEqual(geo.drawRange, { start: 768, count: 768 });
  mesh.onAfterShadow();
  assert.deepEqual(geo.drawRange, { start: 0, count: 768 });
  assert.equal(geo.index.version, 0);
});

test("Palm roots follow steep banks and avoid submerged ground", () => {
  const point = (z, x, y) => new T.Vector3(x, y, z);
  const trunks = {},
    leaves = {};
  let trees = 0;
  for (let i = 120; i < 400; i++) {
    let root;
    coast(
      i,
      1,
      point,
      (m, a) => {
        if (m === trunks) root ??= a.y;
      },
      trunks,
      leaves,
      () => -2.1,
    );
    if (root !== undefined) {
      trees++;
      assert.ok(root < -2.1 && root > -3);
    }
    coast(i, 1, point, assert.fail, trunks, leaves, () => -3.7);
  }
  assert.ok(trees > 5);
});

test("Opposite reflection faces use a reduced ridge mesh without leaking their draw window", () => {
  const old = textures.range,
    stone = textures.vault;
  try {
    const scene = new T.Scene();
    scene.fog = new T.FogExp2();
    const heights = new Int16Array(
      Uint8Array.from(
        readFileSync(new URL("../src/ranges/zion.bin", import.meta.url)),
      ).buffer,
      0,
      columns * rings,
    );
    const peaks = decodePeaks(
      Uint8Array.from(
        readFileSync(new URL("../src/peaks/zion_hi.bin", import.meta.url)),
      ).buffer,
    );
    textures.range = { peaks, heights, field: null };
    textures.vault = { map: null };
    mountainRange(scene, 0, new T.Vector3(0, 1, 0));
    const cull = landscapeVisibility(scene);
    const main = new T.PerspectiveCamera(60, 1.77, 0.2, 900),
      face = new T.PerspectiveCamera(90, 1, 0.28, 125);
    main.position.set(298, 20, -123);
    face.position.copy(main.position);
    facing(main, new T.Vector3(298, 0, -1000));
    facing(face, new T.Vector3(298, 0, 1000));
    cull(main, false, false);
    const stored = scene.children.map((m) => ({ ...m.geometry.drawRange }));
    const restore = cull(main, false, face);
    let total = 0,
      reflected = 0;
    for (const [i, m] of scene.children.entries()) {
      const { near, far } = m.userData.lod;
      assert.equal(near, m.geometry);
      assert.deepEqual(near.drawRange, stored[i]);
      assert.equal(
        far.attributes.skyAccess.count,
        far.attributes.position.count,
      );
      assert.equal(far.index.count, m.userData.mirrorBands[8]);
      total += far.index.count / 3;
      if (m.layers.isEnabled(2)) {
        reflected++;
        assert.ok(far.drawRange.count > 0);
        assert.ok(far.drawRange.start + far.drawRange.count <= far.index.count);
      }
      const prev = scene.children[(i + 7) % 8].userData.lod.far;
      for (let row = 0; row < 33; row++) {
        const p = row * 65;
        for (const k of ["position", "skyAccess"]) {
          const a = far.attributes[k],
            b = prev.attributes[k];
          for (let j = 0; j < a.itemSize; j++)
            assert.equal(a.getComponent(p, j), b.getComponent(p + 64, j));
        }
      }
    }
    assert.ok(reflected > 0 && reflected < 8);
    assert.equal(total, 32768);
    restore();
    for (const mesh of scene.children)
      assert.equal(mesh.userData.lod.far.drawRange.count, Infinity);
  } finally {
    textures.range = old;
    textures.vault = stone;
  }
});
test("Palm bark uses the frond batch and a closed angular seam", () => {
  const map = textures.palm;
  try {
    textures.palm = new T.Texture();
    const point = (s, x, y) => new T.Vector3(x, y, s);
    const fronds = {},
      trunk = {};
    let rings = 0;
    for (let i = 0; i < 200; i++) {
      const bark = [];
      coast(
        i,
        1,
        point,
        (m, a, b, c, d, uv) => {
          assert.equal(m, fronds);
          if (uv[1] > 2) bark.push({ a, b, uv });
        },
        trunk,
        fronds,
        () => 0,
      );
      if (!bark.length) continue;
      assert.equal(bark.length, 120);
      for (let k = 0; k < bark.length; k += 8) {
        assert.ok(bark[k].a.equals(bark[k + 7].b));
        assert.ok(Math.abs(bark[k + 7].uv[2] - bark[k].uv[0] - 1) < 0.0001);
        rings++;
      }
    }
    assert.ok(rings >= 15);
  } finally {
    textures.palm = map;
  }
});
