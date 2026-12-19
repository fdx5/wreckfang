import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { Circuit } from "../src/race.js";
import { viaduct } from "../src/bridge.js";
import { textures } from "../src/scenery.js";
import { spans } from "../src/regions.js";
import { firGeometry } from "../src/woodland.js";
import { steelwork } from "../src/steel.js";

function checkGeometry(g) {
  for (const a of Object.values(g.attributes)) {
    assert.equal(a.count, g.attributes.position.count);
    assert.ok(a.array.every(Number.isFinite));
  }
  assert.ok(g.index.array.every((i) => i < g.attributes.position.count));
}

test("the suspension spans use one textured batch with normalized cable and plate normals", (t) => {
  textures.bridgeSteel = { map: new T.Texture(), normalMap: new T.Texture() };
  t.after(() => {
    delete textures.bridgeSteel;
  });
  for (const id of [0, 5]) {
    const track = new Circuit(id);
    for (const [start, end] of spans[id]) {
      const group = new T.Group();
      viaduct(group, track, start, end, 0xcc4422);
      assert.equal(group.children.length, 1);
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
