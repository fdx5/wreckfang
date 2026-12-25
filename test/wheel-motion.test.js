import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { markWheels, wheelHistory } from "../src/wheel-motion.js";

test("Wheel tags stop at the rotating parts, even on a six-wheel chassis", () => {
  const mats = {
    trim: new T.MeshStandardMaterial(),
    tire: new T.MeshStandardMaterial(),
  };
  const wheels = Array.from({ length: 6 }, () =>
    new T.Group().add(
      ...[mats.trim, mats.tire, new T.MeshStandardMaterial()].map(
        (m) => new T.Mesh(new T.BoxGeometry(), m),
      ),
    ),
  );
  markWheels({ wheels, mats });
  wheels.forEach((w, i) => {
    for (const m of w.children.slice(0, 2)) {
      assert.ok(
        m.geometry.attributes.hubIndex.array.every((tag) => tag === i + 1),
      );
    }
    assert.equal(w.children[2].geometry.attributes.hubIndex, undefined);
  });
  assert.deepEqual(mats.trim.defaultAttributeValues.hubIndex, [0]);
});

test("The same tread point reprojects through changes in steering, suspension and camera", () => {
  const h = wheelHistory(),
    cam = new T.PerspectiveCamera(62, 16 / 9, 0.1, 100);
  const car = new T.Group(),
    w = new T.Group();
  car.add(w);
  car.userData.wheels = [w];
  w.userData.rollRate = -50;
  car.position.z = -6;
  w.scale.set(0.81, 0.9, 0.9);
  car.updateMatrixWorld();
  const point = new T.Vector4(0.13, 0.35, 0.18, 1);
  const prior = cam.projectionMatrix.clone();
  const expected = point
    .clone()
    .applyMatrix4(w.matrixWorld)
    .applyMatrix4(prior);
  const { hubSpace, hubClip, sweepAngle } = h.uniforms;
  h.update(car, cam, prior, false, 1 / 60);
  assert.equal(sweepAngle.value[0], 0);
  cam.position.set(2, 0.5, 1);
  cam.lookAt(car.position);
  cam.updateMatrixWorld();
  w.rotation.set(0.82, 0.24, 0, "YXZ");
  w.position.y = 0.08;
  car.position.z += 0.4;
  car.updateMatrixWorld();
  h.update(car, cam, prior, true, 0.005);
  assert.equal(sweepAngle.value[0], 0.25);
  const pixel = point
    .clone()
    .applyMatrix4(w.matrixWorld)
    .applyMatrix4(cam.matrixWorldInverse)
    .applyMatrix4(hubSpace.value[0])
    .applyMatrix4(hubClip.value[0]);
  assert.ok(pixel.sub(expected).length() < 1e-9);
  w.userData.rollRate = 500;
  h.update(car, cam, prior, true, 0.02);
  assert.ok(Math.abs(sweepAngle.value[0] - 1.52) < 1e-6);
  car.userData.wheels = [w.clone()];
  h.update(car, cam, prior, true, 0.02);
  assert.equal(sweepAngle.value[0], 0);
  h.update(car, cam, prior, false, 0.02);
  assert.equal(sweepAngle.value[0], 0);
});
