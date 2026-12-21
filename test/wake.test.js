import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { wake } from "../src/wake.js";

test("Wake uploads births once, snapshots vectors, and resets after expiry", () => {
  const scene = new T.Scene();
  const fx = wake(scene, { id: 0 }, new T.Texture());
  const mesh = scene.getObjectByName("wake");
  const geo = mesh.geometry;
  const { birth, drift } = geo.attributes;
  const pos = new T.Vector3(1, 2, 3),
    v = new T.Vector3(-1, 4, 12);
  fx.draw(0);
  assert.equal(mesh.visible, false);
  fx.puff(pos, v, 1, 0.7, 0x778899, 1);
  pos.setScalar(0);
  v.setScalar(0);
  fx.draw(0.125);
  assert.equal(mesh.visible, true);
  assert.deepEqual([...birth.array.slice(0, 4)], [1, 2, 3, 0]);
  assert.deepEqual([...drift.array.slice(0, 4)], [-1, 4, 12, 1]);
  const version = birth.version;
  fx.draw(0.25);
  assert.equal(birth.version, version);
  assert.equal(mesh.material.uniforms.seconds.value, 0.375);
  fx.draw(0.625);
  assert.equal(mesh.visible, false);
  fx.puff(pos, v, 1, 0.7, 0xffffff, 0.5);
  fx.draw(0.125);
  assert.equal(geo.instanceCount, 1);
  assert.equal(birth.getW(0), 1);
});

test("Smoke and dust share a bounded ring with exact wrapped uploads", () => {
  const scene = new T.Scene(),
    fx = wake(scene, { id: 5 }, new T.Texture());
  const geo = scene.getObjectByName("wake").geometry;
  const { birth } = geo.attributes;
  const point = new T.Vector3();
  const emit = (x) => fx.puff(point.setX(x), point, 2, 0.5, 0xffffff, 2);
  for (let i = 0; i < birth.count - 1; i++) emit(i);
  fx.draw(0.01);
  for (let i = 0; i < 3; i++) emit(-10 - i);
  fx.draw(0.01);
  assert.equal(geo.instanceCount, birth.count);
  assert.equal(birth.getX(birth.count - 1), -10);
  assert.equal(birth.getX(0), -11);
  assert.equal(birth.getX(1), -12);
  for (const name of ["birth", "drift", "props", "plume"]) {
    const attr = geo.attributes[name],
      width = attr.itemSize;
    assert.deepEqual(attr.updateRanges, [
      { start: (birth.count - 1) * width, count: width },
      { start: 0, count: 2 * width },
    ]);
  }
});
