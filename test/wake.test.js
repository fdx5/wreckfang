import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { wake } from "../src/wake.js";

test("Detailed wake follows each live tail lamp and releases its density volume", () => {
  const scene = new T.Scene();
  const frame = {
    f: new T.Vector3(0, 0, -1),
    r: new T.Vector3(1, 0, 0),
    u: new T.Vector3(0, 1, 0),
    dirt: true,
    cave: true,
  };
  const track = {
    id: 0,
    at: () => frame,
    point: (s, x, h) => new T.Vector3(x, h, -s),
  };
  const fx = wake(scene, track, new T.Texture(), true);
  const mesh = scene.getObjectByName("wake");
  const { tail, densityField } = mesh.material.uniforms;
  let released = false;
  densityField.value.addEventListener("dispose", () => {
    released = true;
  });
  const model = new T.Group();
  const anchors = new T.Float32BufferAttribute(new Float32Array(48), 3);
  anchors.setXYZ(4, -0.75, 0.5, 2);
  anchors.setXYZ(12, 0.75, 0.5, 2);
  model.position.set(4, 1, 3);
  model.userData = { lensAnchors: anchors, finish: { glow: [0, 0, 0, 29] } };
  const car = {
    id: 0,
    kit: 0,
    v: 42,
    yaw: 0,
    side: 0,
    s: 4,
    x: 2,
    braking: true,
  };
  fx.tyres(car, 0.02, model);
  fx.draw(0.02);
  assert.deepEqual(tail.value[0].toArray(), [3.25, 1.5, 5, 2.4]);
  assert.equal(tail.value[1].w, 0);
  const { props, plume } = mesh.geometry.attributes;
  assert.deepEqual([props.getW(0), props.getW(1)], [1, 2]);
  assert.equal(plume.getW(0), 0);
  car.braking = false;
  car.v = 0;
  fx.tyres(car, 0.01, model);
  assert.ok(tail.value[0].w < 1);
  car.dead = 1;
  fx.tyres(car, 0.01, model);
  assert.equal(tail.value[0].w, 0);
  mesh.material.dispose();
  assert.equal(released, true);
});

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

test("An oncoming truck throws spray behind its own axle and lights only the intact side", (t) => {
  const scene = new T.Scene();
  const frame = {
    f: new T.Vector3(0, 0, -1),
    r: new T.Vector3(1, 0, 0),
    u: new T.Vector3(0, 1, 0),
  };
  const track = {
    id: 2,
    at: () => frame,
    point: (s, x, h) => new T.Vector3(x, h, -s),
  };
  const fx = wake(scene, track, new T.Texture(), true);
  const c = {
    id: 25,
    s: 15,
    x: 1,
    side: 0,
    yaw: Math.PI,
    v: -28,
    braking: true,
  };
  const root = new T.Group(),
    player = new T.Group();
  root.position.set(1, 0, -15);
  root.rotation.y = -Math.PI;
  const fleet = [
    {
      c,
      root,
      car: { material: { opacity: 1 } },
      rear: new T.Vector4(0.89, 2.8, 0.23, 0.51),
      lenses: [null, new T.Vector4(0.86, 1.04, 4, 0)],
      power: new T.Vector4(1, 1, 0, 1),
    },
  ];
  const random = t.mock.method(Math, "random");
  for (let j = 0; j < 12; j++) {
    fx.traffic(fleet, player, 1 / 60);
    fx.draw(1 / 60);
  }
  const cloud = scene.getObjectByName("wake");
  const { birth, props, drift } = cloud.geometry.attributes;
  assert.ok(cloud.geometry.instanceCount >= 2);
  assert.ok(Math.abs(birth.getX(0) - 1.89) < 0.001);
  assert.ok(Math.abs(birth.getZ(0) + 17.8) < 0.001);
  assert.ok(drift.getX(0) > 0 && drift.getX(1) < 0 && drift.getZ(0) > 0);
  assert.deepEqual([props.getW(0), props.getW(1)], [51, 52]);
  const lamps = cloud.material.uniforms.tail.value;
  assert.equal(lamps[50].w, 0);
  assert.ok(lamps[51].w > 1);
  const drops = scene.getObjectByName("wheel-spray").geometry;
  assert.ok(drops.instanceCount > 0);
  const { startPoint, ejection } = drops.attributes;
  for (let i = 0; i < drops.instanceCount; i++) {
    assert.ok(ejection.getZ(i) > 0);
    assert.equal(ejection.getW(i) < 0, startPoint.getX(i) < 1);
  }
  assert.equal(random.mock.callCount(), 0);
  root.visible = false;
  fx.traffic(fleet, player, 1 / 60);
  fx.draw(1);
  assert.equal(lamps[51].w, 0);
  assert.equal(cloud.visible, false);
  assert.equal(drops.instanceCount, 0);
  cloud.material.dispose();
});

test("Storm tunnels taper spray at both portals without sheltering the skyway", () => {
  const frame = {
    f: new T.Vector3(0, 0, -1),
    r: new T.Vector3(1, 0, 0),
    u: new T.Vector3(0, 1, 0),
  };
  const track = {
    id: 2,
    at: () => frame,
    point: (s, x, h) => new T.Vector3(x, h, -s),
    groundAt: (s) => (s >= 1942 ? null : s),
  };
  function sample(s) {
    const scene = new T.Scene();
    const fx = wake(scene, track, new T.Texture());
    const car = { id: 0, kit: 0, v: 45, x: 0, yaw: 0, side: 0, s };
    for (let i = 0; i < 18; i++) {
      fx.tyres(car, 1 / 60);
      fx.draw(1 / 60);
    }
    const cloud = scene.getObjectByName("wake");
    const { plume, props } = cloud.geometry.attributes;
    assert.ok(cloud.geometry.instanceCount > 0);
    const v = {
      count: cloud.geometry.instanceCount,
      sun: plume.getW(0),
      opacity: props.getY(0),
    };
    cloud.material.dispose();
    return v;
  }
  const open = sample(36),
    mid = sample(646),
    edge = sample(621.5);
  assert.equal(open.sun, 1);
  assert.equal(mid.sun, 0);
  assert.equal(edge.sun, 0.5);
  assert.ok(open.count > mid.count);
  assert.ok(mid.opacity < edge.opacity && edge.opacity < open.opacity);
  assert.deepEqual(sample(670.5), edge);
  assert.deepEqual(sample(1256), mid);
  assert.deepEqual(sample(1866), mid);
  assert.deepEqual(sample(2476), open);
  assert.deepEqual(sample(682), open);
});
