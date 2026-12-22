import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { batchPanels } from "../src/panel-batches.js";
import { impactPoint } from "../src/salvage.js";
import { debrisCopy } from "../src/wreck.js";
import { casterShape } from "../src/chassis-shadow.js";

test("Tablet panels retain surface precision and leave a single removable shadow", () => {
  const shell = new T.Group(),
    parts = {},
    car = new T.Group();
  const paint = new T.MeshStandardMaterial();
  car.userData = { shell, parts, mats: { paint }, wheels: [] };
  car.add(shell);
  for (const x of [-1, 1]) {
    const pivot = new T.Group();
    pivot.position.x = x;
    const g = new T.PlaneGeometry(1, 1).toNonIndexed().rotateY(-0.537);
    const skin = g.attributes.position.clone();
    skin.applyMatrix4(new T.Matrix4().makeTranslation(x, 0, 0));
    g.setAttribute("skin", skin);
    pivot.add(new T.Mesh(g, paint));
    shell.add(pivot);
    parts[x] = pivot;
  }
  const sync = batchPanels(car, true);
  sync();
  const geometry = shell.getObjectByName("factory-panels").children[0].geometry;
  const { normal, position, skin, uv } = geometry.attributes;
  assert.ok(normal.array instanceof Int16Array && normal.normalized);
  assert.equal(position, skin);
  assert.ok(uv.array instanceof Float32Array);
  assert.ok(Math.abs(normal.getX(0) - Math.sin(-0.537)) < 0.00002);
  assert.ok(Math.abs(normal.getZ(0) - Math.cos(-0.537)) < 0.00002);
  const shadow = casterShape(car);
  assert.equal(shadow.drawRange.count, 12);
  parts[1].visible = false;
  sync();
  shadow.userData.syncPanels();
  assert.equal(shadow.drawRange.count, 6);
  assert.equal(geometry.drawRange.count, 6);
  parts[1].visible = true;
  sync(true);
  shadow.userData.syncPanels();
  assert.equal(shadow.drawRange.count, 12);
});

test("Intact panels share a draw but still dent, pivot, detach and rejoin independently", () => {
  const shell = new T.Group(),
    parts = {};
  const material = new T.MeshStandardMaterial({ side: T.DoubleSide });
  for (const x of [-1, 0, 1]) {
    const pivot = new T.Group();
    pivot.position.x = x;
    const g = new T.PlaneGeometry(0.9, 1).toNonIndexed();
    const skin = g.attributes.position.clone();
    skin.applyMatrix4(new T.Matrix4().makeTranslation(x, 0, 0));
    g.setAttribute("skin", skin);
    const panel = new T.Mesh(g, material);
    panel.castShadow = panel.receiveShadow = true;
    pivot.add(panel);
    parts[x] = pivot;
    shell.add(pivot);
  }
  const sync = batchPanels({ userData: { shell, parts } });
  const merged = shell.getObjectByName("factory-panels").children[0];
  const center = parts[0].children[0],
    right = parts[1].children[0];
  sync();
  shell.updateMatrixWorld(true);
  const geo = merged.geometry;
  assert.equal(geo.drawRange.count, 18);
  assert.equal(center.layers.mask, 0);
  assert.ok(merged.castShadow && merged.receiveShadow);
  const version = geo.index.version;
  sync();
  assert.equal(geo.index.version, version);
  const target = new T.Vector3(0, 0, 1),
    inside = new T.Vector3(0, 0, -1);
  assert.ok(Math.abs(impactPoint(shell, target, inside).z) < 1e-6);
  center.geometry.attributes.position.needsUpdate = true;
  parts[1].rotation.y = 0.1;
  sync();
  assert.equal(center.layers.mask, 1);
  assert.equal(right.layers.mask, 1);
  assert.equal(geo.drawRange.count, 6);
  assert.equal(geo.attributes.position.count, 12);
  assert.equal(
    geo.attributes.position.getX(geo.index.getX(0)),
    Math.fround(-1.45),
  );
  const debris = debrisCopy(parts[-1]);
  assert.equal(debris.children[0].layers.mask, 1);
  parts[-1].visible = false;
  sync();
  assert.equal(merged.visible, false);
  parts[1].rotation.y = 0;
  parts[-1].visible = true;
  sync(true);
  assert.equal(geo.drawRange.count, 18);
  assert.equal(center.layers.mask, 0);
  assert.equal(merged.visible, true);
});
