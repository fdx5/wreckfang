import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { groundWreck, plantShadow, scrape } from "../src/rollover.js";

function body() {
  const car = new T.Group();
  const contactShadow = new T.Mesh(new T.PlaneGeometry(3, 6));
  contactShadow.position.y = 0.057;
  contactShadow.rotation.x = -Math.PI / 2;
  contactShadow.userData.tumble = new T.Vector2();
  const shell = new T.Group(),
    paint = new T.MeshBasicMaterial();
  const roof = new T.Mesh(new T.BoxGeometry(1.1, 0.5, 2), paint);
  roof.position.y = 1.05;
  shell.add(roof);
  const broken = roof.clone();
  broken.position.y = 1.25;
  broken.visible = false;
  shell.add(broken);
  const wheels = [-1, 1].map((s) => {
    const w = new T.Group();
    w.position.set(0.93 * s, 0.4, -1.5);
    return w;
  });
  car.add(shell, contactShadow, ...wheels);
  Object.assign(car.userData, {
    shell,
    contactShadow,
    wheels,
    mats: { paint },
  });
  return car;
}
test("Rollover keeps its shadow on the road throughout a tumble on either bank", () => {
  for (const hand of [-1, 1]) {
    const obj = body();
    const contact = obj.userData.contactShadow;
    const pose = new T.Quaternion().setFromEuler(
      new T.Euler(0.26, 1.45, hand * 0.56),
    );
    const up = new T.Vector3(0, 1, 0).applyQuaternion(pose);
    const origin = new T.Vector3(15, 27, -34);
    const c = {
      hitSide: hand,
      air: 0,
      height: 1.6,
      halfWidth: 1.1,
      wreck: { roll: 0, air: 0 },
    };
    for (let i = 0; i <= 120; i++) {
      c.wreck.roll = i / 120;
      c.wreck.air = i === 120 ? 0 : Math.sin((i * Math.PI) / 120) * 1.42;
      obj.quaternion.copy(pose);
      obj.position.copy(origin);
      groundWreck(obj, c);
      assert.ok(contact.getWorldDirection(new T.Vector3()).dot(up) > 0.9999999);
      const ground = contact.getWorldPosition(new T.Vector3()).sub(origin);
      assert.ok(ground.distanceTo(up.clone().multiplyScalar(0.057)) < 1e-6);
    }
    assert.ok(Math.abs(obj.position.clone().sub(origin).dot(up) - 1.3) < 1e-6);
    plantShadow(obj, 0.03);
    assert.ok(Math.abs(contact.position.y - 0.027) < 1e-6);
    assert.deepEqual(contact.userData.tumble.toArray(), [0, 0]);
    assert.equal(obj.userData.rollProfile, null);
  }
});

test("Side and roof contacts fire once each, substituting powder on snow and skipping air", () => {
  const frame = {
    r: new T.Vector3(1, 0, 0),
    f: new T.Vector3(0, 0, -1),
    u: new T.Vector3(0, 1, 0),
  };
  function run(id, flight = false) {
    const track = {
      id,
      at: () => frame,
      point: (s, x, h) => new T.Vector3(x, h, -s),
    };
    const c = {
      flight,
      air: 0,
      hitSide: 1,
      wreck: { x: 1, s: 34, yaw: 0, air: 0 },
    };
    const obj = body();
    let sparks = 0,
      mist = 0;
    const debris = {
      chip(p, v, s, type) {
        assert.ok(p.y > 0 && v.y > 0);
        assert.equal(type, "spark");
        sparks++;
      },
    };
    const plume = {
      puff() {
        mist++;
      },
    };
    for (const roll of [0.16, 0.52, 0.52, 0.58, 0.79, 0.99, 1, 1, 1]) {
      c.wreck.roll = roll;
      scrape(obj, c, track, debris, plume);
    }
    return [sparks, mist];
  }
  assert.deepEqual(run(0), [31, 0]);
  assert.deepEqual(run(2), [14, 6]);
  assert.deepEqual(run(3), [0, 6]);
  assert.deepEqual(run(0, true), [0, 0]);
});
