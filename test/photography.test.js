import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { gridCamera } from "../src/grid-camera.js";
import { Circuit, builds } from "../src/race.js";
import { weatherSlopes } from "../scripts/bake-relief.mjs";
import { roadMesh } from "../src/road.js";
import { talus } from "../src/formation.js";
import { landscapeVisibility } from "../src/sightlines.js";

test("The continuous launch shot clears the wall and settles before launch on every grid", () => {
  for (let i = 0; i < 6; i++) {
    const track = new Circuit(i, true);
    for (const { height } of builds) {
      const player = { height, s: -32.75, x: 2.35 };
      const rest = track.point(player.s - 8.04, player.x, 3.53);
      const aim = track.point(player.s + 11, player.x, 0.39);
      const center = track.point(player.s, player.x);
      let prev;
      for (let frame = 0; frame <= 186; frame++) {
        const from = rest.clone(),
          to = aim.clone();
        const shot = gridCamera(
          track,
          player,
          -3.6 + frame / 60,
          1.43,
          from,
          to,
        );
        assert.ok(shot.focus > 4 && shot.weight >= 0 && shot.weight <= 1);
        const right = track.at(player.s).r;
        assert.ok(Math.abs(from.clone().sub(center).dot(right) + player.x) < 9);
        assert.ok(from.distanceTo(center) > 4);
        if (prev) assert.ok(prev.distanceTo(from) < 0.26);
        if (frame === 186) {
          assert.ok(from.distanceTo(rest) < 0.0001);
          assert.ok(to.distanceTo(aim) < 0.0001);
        }
        prev = from;
      }
    }
  }
});

test("Every pavement transition is watertight with consistent winding, including mixed row strides", () => {
  for (let id = 0; id < 6; id++) {
    const track = new Circuit(id, true);
    const g = roadMesh(track, null, 0, track.length).geometry;
    const uv = g.attributes.uv,
      indices = g.index.array;
    const area = new Float64Array(track.length);
    for (let i = 0; i < indices.length; i += 3) {
      const a = indices[i],
        b = indices[i + 1],
        c = indices[i + 2];
      const row = uv.getY(a);
      const twice =
        (uv.getX(b) - uv.getX(a)) * (uv.getY(c) - row) -
        (uv.getX(c) - uv.getX(a)) * (uv.getY(b) - row);
      assert.ok(twice > 0);
      area[row] += twice * 0.5;
    }
    for (let i = 0; i < area.length; i++)
      assert.ok(Math.abs(area[i] - (track.at(i).gap ? 0 : 18.94)) < 0.0001);
    assert.ok(indices.length < 34 * 6 * track.length * 0.9);
    g.dispose();
  }
});

test("The rock fans close around their anchors and skip man-made decks", () => {
  for (const id of [0, 2, 3, 4, 5]) {
    let count = 0;
    for (let s = 108; s < 240; s += 3) {
      const bank = (k, j) => new T.Vector3(j * 1.92, 0.4 * j + 0.23 * k, k);
      talus(id, s, 1, bank, { deck: true }, assert.fail);
      const edges = new Map();
      talus(id, s, 1, bank, {}, (a, b, c, d, uv) => {
        count++;
        assert.ok(uv.every(Number.isFinite));
        for (const [p, q] of [
          [a, b],
          [b, c],
          [c, d],
          [d, a],
        ]) {
          if (p === q) continue;
          assert.ok(p.x > 0);
          const k = p.toArray().join(),
            l = q.toArray().join();
          const pair = [k, l].sort().join("/");
          edges.set(pair, (edges.get(pair) || 0) + (k < l ? 1 : -1));
        }
      });
      for (const value of edges.values()) assert.equal(value, 0);
    }
    assert.ok(count > 0);
  }
});

test("One visible set covers the active cube face and the driver, then shrinks between updates", () => {
  const scene = new T.Scene();
  const mesh = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshBasicMaterial(),
    3,
  );
  mesh.name = "site-headland0";
  mesh.layers.enable(2);
  for (const [i, x, z] of [
    [0, 0, -20],
    [1, 24, 0],
    [2, -42, 0],
  ])
    mesh.setMatrixAt(i, new T.Matrix4().makeTranslation(x, 0, z));
  scene.add(mesh);
  const cull = landscapeVisibility(scene);
  const main = new T.PerspectiveCamera(56, 1, 0.15, 900);
  const probe = new T.PerspectiveCamera(90, 1, 0.28, 125);
  probe.lookAt(1, 0, 0);
  probe.updateMatrixWorld(true);
  cull(main, false, probe);
  assert.equal(mesh.count, 2);
  assert.equal(mesh.instanceMatrix.array[28], 24);
  cull(main, false, false);
  assert.equal(mesh.count, 1);
  probe.lookAt(-1, 0, 0);
  probe.updateMatrixWorld(true);
  cull(main, false, probe);
  assert.equal(mesh.count, 2);
  assert.equal(mesh.instanceMatrix.array[28], -42);
  cull(main, true, false);
  assert.equal(mesh.count, 3);
});

test("Relief bake preserves flats and coastlines and carves converging runoff deterministically", () => {
  const w = 48;
  const field = Float32Array.from(
    { length: w * w },
    (_, i) =>
      Math.max(0, 28 - ((i / w) | 0)) * (3 + Math.abs((i % w) - 24) * 0.27),
  );
  const a = field.slice(),
    b = field.slice();
  weatherSlopes(a, 4, 5, w);
  weatherSlopes(b, 4, 5, w);
  assert.deepEqual(a, b);
  assert.ok(a.every(Number.isFinite));
  assert.ok(a[11 * w + 24] < field[11 * w + 24]);
  assert.deepEqual(a.slice(w * 28), field.slice(w * 28));
});
