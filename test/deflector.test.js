import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { deflector } from "../src/deflector.js";

function fixture() {
  const vehicle = new T.Group();
  const fx = deflector(new T.SphereGeometry(), new T.Vector3(0, 1, 0));
  vehicle.add(fx.bubble);
  vehicle.position.set(-1, 1, 7);
  vehicle.rotation.set(0.31, -0.76, -0.26);
  return { fx, vehicle, u: fx.bubble.material.uniforms };
}

test("Deflections stay in the car frame across bank and yaw even before the next draw", () => {
  const { fx, vehicle, u } = fixture();
  const origin = new T.Vector3(28, 12, 65);
  const direction = new T.Vector3(-0.56, 0.2, 0.82).normalize();
  const hit = direction
    .clone()
    .multiply(fx.bubble.scale)
    .multiplyScalar(0.72)
    .add(fx.bubble.position)
    .applyQuaternion(vehicle.quaternion)
    .add(origin);
  const copy = hit.clone();
  fx.block(origin, hit, 12.1);
  const first = u.hit.value[0];
  assert.deepEqual(hit, copy);
  assert.ok(new T.Vector3().copy(first).distanceTo(direction) < 1e-6);
  assert.equal(first.w, 12.1);
  vehicle.rotation.y += Math.PI;
  fx.update({ shield: 12 }, 12.2, false);
  assert.ok(new T.Vector3().copy(first).distanceTo(direction) < 1e-6);
});
test("Successive blocks share a bounded history and never persist across shield deployment or death", () => {
  const { fx, u } = fixture();
  const origin = new T.Vector3();
  for (let i = 0; i < 5; i++) fx.block(origin, new T.Vector3(i, 0, 3), i);
  assert.deepEqual(
    u.hit.value.map((x) => x.w),
    [3, 4, 2],
  );
  fx.arm(5);
  assert.ok(u.hit.value.every((x) => x.w < 0));
  fx.block(origin, new T.Vector3(3, 2, 1), 5.01);
  fx.update({ deflect: 0.2, shield: 0 }, 5.06, false);
  assert.equal(fx.bubble.visible, true);
  assert.equal(u.charge.value, 0);
  fx.update({ shield: 62 }, 5.1, true);
  assert.equal(fx.bubble.visible, false);
  fx.update({ jam: 1 }, 5.12, false);
  assert.equal(u.jammer.value, 1);
  assert.equal(fx.bubble.visible, true);
  fx.update({ dead: 1, shield: 12 }, 5.15, false);
  assert.equal(fx.bubble.visible, false);
  assert.ok(u.hit.value.every((x) => x.w < 0));
});
