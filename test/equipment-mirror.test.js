import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { equipmentMirror } from "../src/equipment-mirror.js";

test("fittings follow moving mounts without rebaking or reflecting detached parts", () => {
  const model = new T.Group(),
    shell = new T.Group(),
    barrel = new T.Group();
  const wing = new T.Mesh(new T.BoxGeometry(2, 0.12, 0.4));
  const tip = new T.Mesh(new T.BoxGeometry(0.16, 0.16, 1.2).toNonIndexed());
  tip.position.z = -0.6;
  tip.name = "muzzle";
  barrel.add(tip);
  shell.add(barrel, wing);
  model.add(shell);
  model.userData = { shell, guns: { 1: barrel }, parts: { wing } };
  const mirror = equipmentMirror(model);
  const tex = mirror.uniforms.wfFittings.value;
  const matrices = mirror.uniforms.wfPartSpace.value;
  const section = tex.image.data.length / 3;
  const coverage = (i) =>
    tex.image.data.slice(i * section, (i + 1) * section).some(Boolean);
  assert.deepEqual([0, 1, 2].map(coverage), [false, true, true]);
  const version = tex.version;
  model.position.set(50, 38, -720);
  shell.rotation.y = 1.33;
  barrel.position.z = 0.1;
  barrel.scale.z = 0.68;
  mirror.update();
  const center = new T.Vector3(0.5, 0.5, 0.5);
  assert.ok(
    tip
      .getWorldPosition(new T.Vector3())
      .applyMatrix4(matrices[1])
      .distanceTo(center) < 1e-6,
  );
  assert.equal(tex.version, version);
  wing.visible = false;
  mirror.update();
  assert.equal(matrices[2].elements[15], 0);
  wing.visible = true;
  mirror.update();
  assert.ok(matrices[2].elements[15] > 0.99);
  model.attach(wing);
  barrel.remove(tip);
  mirror.update();
  assert.equal(matrices[2].elements[15], 0);
  assert.equal(coverage(1), false);
  barrel.add(tip.clone());
  for (let i = 0; i < 20 && !coverage(1); i++) mirror.update();
  assert.ok(coverage(1));
  let released = false;
  tex.addEventListener("dispose", () => {
    released = true;
  });
  mirror.dispose();
  assert.ok(released);
});
