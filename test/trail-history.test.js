import test from "node:test";
import assert from "node:assert/strict";
import {
  BoxGeometry,
  Mesh,
  Group,
  Float32BufferAttribute,
  Vector3,
} from "three";
import {
  TrailHistory,
  lampEmitter,
  wingEmitter,
} from "../src/trail-history.js";

test("trail length follows elapsed time at 30, 60, 90 and 120 Hz", () => {
  for (const [size, window] of [
    [18, 0.071],
    [30, 0.071],
    [18, 0.31],
    [30, 0.31],
  ]) {
    for (const rate of [30, 60, 90, 120]) {
      const h = new TrailHistory(size, window),
        tip = new Vector3();
      for (let i = 0; i <= rate; i++) {
        tip.z = (i * 95) / rate;
        h.push(tip, 1, 1 / rate);
        if (i / rate > window) {
          for (let j = 1; j < size; j++) {
            const age = h.time + (j - 1) * h.step;
            assert.ok(Math.abs(tip.z - h.history[j].z - 95 * age) < 1e-5);
          }
        }
      }
      assert.ok(h.strength > 0.99);
      h.push(tip.set(0, 1, -150), 1, 1 / 60);
      assert.ok(h.history.every((p) => p.equals(tip)));
      assert.ok(h.power.slice(1).every((p) => p === 0));
      h.reset();
      assert.equal(h.strength, 0);
    }
  }
});
function setup() {
  const car = new Group(),
    shell = new Group(),
    wing = new Group();
  car.userData = { shell, parts: { wing }, finish: { glow: [0, 0, 30, 0] } };
  car.add(shell);
  shell.add(wing);
  car.position.set(3, 4, 5);
  car.rotation.y = 0.2;
  shell.rotation.x = 0.09;
  shell.position.y = 0.12;
  const a = (car.userData.lensAnchors = new Float32BufferAttribute(
    new Float32Array(16 * 3),
    3,
  ));
  a.setXYZ(4, -0.83, 0.7, 2.1);
  a.setXYZ(12, 0.83, 0.7, 2.1);
  wing.position.set(0, 1.4, 1.71);
  wing.add(new Mesh(new BoxGeometry(2, 0.12, 0.3)));
  car.updateMatrixWorld(true);
  return car;
}
test("a broken left lens suppresses only its own light while the body pitches", () => {
  const model = setup(),
    v = new Vector3();
  for (const side of [0, 1]) {
    assert.equal(lampEmitter(model, {}, side, v), side);
    const ref = model.userData.shell.localToWorld(
      new Vector3(side ? 0.83 : -0.83, 0.7, 2.1),
    );
    assert.ok(ref.distanceTo(v) < 1e-6);
  }
});
test("wing tips follow the mounted span, suspension and detachment", () => {
  const model = setup(),
    v = new Vector3(),
    wing = model.userData.parts.wing;
  for (const scale of [1, 1.4]) {
    wing.scale.x = scale;
    model.userData.shell.rotation.z = 0.07 * scale;
    model.updateMatrixWorld(true);
    assert.ok(wingEmitter(model, {}, 0, v));
    assert.ok(
      wing.worldToLocal(v).distanceTo(new Vector3(-1, 0.016, 0.128)) < 1e-6,
    );
  }
  wing.visible = false;
  assert.equal(wingEmitter(model, {}, 1, v), false);
});

test("a shared central rear light gets a single luminous trail", () => {
  const model = setup(),
    v = new Vector3(),
    d = model.userData;
  d.lensAnchors.setX(4, 0);
  d.lensAnchors.setX(12, 0);
  d.finish.glow[2] = 0;
  assert.equal(lampEmitter(model, {}, 0, v) + lampEmitter(model, {}, 1, v), 1);
  d.finish.glow[3] = 30;
  assert.equal(lampEmitter(model, {}, 0, v), 1);
  assert.equal(lampEmitter(model, {}, 1, v), 0);
});
