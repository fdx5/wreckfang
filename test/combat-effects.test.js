import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { fireballs } from "../src/fireball.js";
import { Audio } from "../src/audio.js";

test("explosions share a bounded batch, sort back to front and release their volume", () => {
  let mesh;
  const fx = fireballs((...args) => (mesh = new T.InstancedMesh(...args)));
  const eye = new T.Vector3();
  const puff = (z, age = 0) => ({
    p: new T.Vector3(0, 0, z),
    age,
    dir: new T.Vector3(),
    size: 1,
    duration: 1,
  });
  fx.emit(puff(4));
  fx.emit(puff(8));
  fx.emit(puff(6, -0.5));
  fx.draw(0.1, eye);
  assert.equal(mesh.count, 2);
  const m = new T.Matrix4();
  mesh.getMatrixAt(0, m);
  assert.equal(m.elements[14], 8);
  fx.draw(0.5, eye);
  assert.equal(mesh.count, 3);
  for (let i = 0; i < 90; i++) fx.emit(puff(i));
  fx.draw(0.1, eye);
  assert.equal(mesh.count, 52);
  fx.draw(1, eye);
  assert.equal(mesh.visible, false);
  let disposed = false;
  mesh.material.uniforms.volume.value.addEventListener(
    "dispose",
    () => (disposed = true),
  );
  mesh.material.dispose();
  mesh.geometry.dispose();
  mesh.dispose();
  assert.ok(disposed);
});
test("near and distant blasts differ in delay, pan and level, with a second burst for tankers", () => {
  const plays = [];
  const audio = {
    ac: { currentTime: 0 },
    play(key, level, rate, loop, time, fx, pan) {
      plays.push({ key, level, time, pan });
    },
  };
  const event = (k, e) => Audio.prototype.event.call(audio, k, e);
  event("blast", { dist: 0, lateral: 0 });
  const first = plays[0];
  const count = plays.length;
  plays.length = 0;
  event("blast", { dist: 34.3, lateral: -7, tanker: true });
  assert.equal(plays.length, count + 1);
  assert.ok(plays[0].level < first.level);
  assert.ok(Math.abs(plays[0].time - 0.1) < 0.00001);
  assert.ok(plays[0].pan < 0);
  plays.length = 0;
  event("damage", { amount: 32, part: "right" });
  assert.ok(plays[0].pan > 0);
  assert.ok(plays.some((e) => e.key === "rip"));
  plays.length = 0;
  event("strike", {
    c: { id: 12 },
    distance: 8,
    lateral: 1.4,
    kind: "gun",
    part: "front",
    amount: 4,
  });
  assert.ok(plays.length > 0 && plays.every((e) => Number.isFinite(e.pan)));
});
