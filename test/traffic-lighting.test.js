import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { fleet } from "../src/civilian.js";
import { garage, unpackMotor } from "../src/showroom.js";
import { civilianBody } from "../src/motorpool.js";
import { trafficShadow, tyreFootprint } from "../src/traffic-contact.js";
import { trafficLenses, updateLampPower } from "../src/traffic-lamps.js";
import { bodyFinish } from "../src/impact.js";
import { deposits } from "../src/deposits.js";
import { rivalHistory } from "../src/temporal.js";

function load(key) {
  const b = readFileSync(
    new URL(`../src/motors/fleet-${key}.bin`, import.meta.url),
  );
  return unpackMotor(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength));
}

test("Traffic contact and lamp fits cover the full and compact fleets", () => {
  for (const spec of fleet) {
    const [key] = garage[spec.name];
    for (const compact of [false, true]) {
      const geo = compact ? civilianBody(spec) : load(key);
      const { patches, spray } = tyreFootprint(geo);
      assert.ok([2, 3].includes(patches.length), spec.name);
      assert.ok(spray.x < 0 && spray.y > 0 && spray.w > 0.2, spec.name);
      for (const tyre of patches) {
        assert.ok(tyre.x > 0.45 && tyre.z > 0 && tyre.w > 0, spec.name);
        assert.ok(Math.abs(tyre.y) < spec.length / 2, spec.name);
      }
      if (!compact && key === "mixer") assert.equal(patches.length, 3);
      const soil = deposits(spray);
      assert.deepEqual(soil.uniforms.soilAxle.value.toArray(), spray.toArray());
      const pair = trafficLenses(geo, spec, compact ? null : key);
      for (const lens of pair) {
        assert.ok(lens.x > 0 && lens.x <= spec.width / 2, spec.name);
        assert.ok(lens.y > 0.25 && lens.y < spec.height, spec.name);
        assert.ok(
          lens.z > 0.32 * spec.length && lens.z < 0.53 * spec.length,
          spec.name,
        );
      }
      geo.dispose();
    }
  }
});

test("A bus follows a crest without shifting its shadow across the axles", () => {
  const spec = fleet.find((c) => c.name === "City 32");
  const c = {
    spec,
    halfLength: spec.length / 2,
    halfWidth: spec.width / 2,
    s: 0,
    yaw: Math.PI,
  };
  const root = new T.Group();
  root.rotation.y = -c.yaw;
  const track = {
    at(s) {
      const x = Math.floor(s);
      return {
        p: new T.Vector3(0, -0.008 * x * x, -x),
        u: new T.Vector3(0, 1, -0.016 * x).normalize(),
      };
    },
  };
  const card = trafficShadow(c, []);
  const pos = card.geometry.attributes.position;
  const xy = pos.array.slice();
  card.userData.conform(track, root);
  for (let i = 0; i < pos.count; i++) {
    assert.equal(pos.getX(i), xy[3 * i]);
    assert.equal(pos.getY(i), xy[3 * i + 1]);
    assert.ok(Math.abs(pos.getZ(i) + 0.008 * pos.getY(i) ** 2) < 0.003);
  }
  card.geometry.dispose();
  card.material.dispose();
});

test("Traffic damage dims only the struck lamp and resets on repair", () => {
  const spec = fleet.find((c) => c.name === "City 32");
  const pair = trafficLenses(load("town"), spec, "town");
  const finish = bodyFinish({}, null, false, null, pair);
  const power = new T.Vector4();
  finish.hit(new T.Vector3(1, 0.87, -2), "gun", 35);
  finish.hit(new T.Vector3(-pair[0].x, pair[0].y, -pair[0].z), "gun", 29);
  finish.hit(new T.Vector3(pair[1].x, pair[1].y, pair[1].z), "gun", 19);
  updateLampPower(power, finish.glow, 1);
  assert.deepEqual(power.toArray(), [0, 1, 1, 0.5]);
  finish.reset();
  updateLampPower(power, finish.glow, 0.75);
  assert.deepEqual(power.toArray(), [0.75, 0.75, 0.75, 0.75]);
});

test("Traffic reprojection follows the same vehicle across depth swaps, cuts and occlusion", () => {
  const history = rivalHistory();
  const { movingCount, movingSpace, movingClip, movingExtent } =
    history.uniforms;
  const camera = new T.PerspectiveCamera();
  const previous = camera.projectionMatrix.clone();
  const cars = [-18, -16].map((z, i) => {
    const root = new T.Group(),
      car = new T.Mesh();
    root.add(car);
    root.position.z = z;
    return {
      root,
      car,
      c: { height: i ? 1.4 : 3, halfLength: i ? 2 : 5.7, halfWidth: 1 },
    };
  });
  function update(valid = true) {
    for (const { root } of cars) root.updateMatrixWorld();
    history.update(null, camera, previous, valid, cars);
    return movingCount.value;
  }
  assert.equal(update(false), 0);
  assert.equal(update(), 2);
  assert.ok(movingExtent.value[0].z < 3);
  const point = new T.Vector3(1, 0.7, 5);
  const expected = point
    .clone()
    .applyMatrix4(cars[0].car.matrixWorld)
    .applyMatrix4(previous);
  cars[0].root.position.z = -14;
  cars[0].root.rotation.y = 0.1;
  assert.equal(update(), 2);
  assert.ok(movingExtent.value[0].z > 5);
  point
    .applyMatrix4(cars[0].car.matrixWorld)
    .applyMatrix4(movingSpace.value[0])
    .applyMatrix4(movingClip.value[0]);
  assert.ok(point.distanceTo(expected) < 1e-6);
  cars[0].root.visible = false;
  assert.equal(update(), 1);
  cars[0].root.visible = true;
  cars[1].root.position.z = -58;
  assert.equal(update(), 0);
  assert.equal(update(), 2);
  assert.equal(update(false), 0);
});
