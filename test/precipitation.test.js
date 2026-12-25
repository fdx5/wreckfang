import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { Circuit, Race } from "../src/race.js";
import { wheelSpray } from "../src/wheel-spray.js";
import { precipitation } from "../src/precipitation.js";
import { bodyFinish } from "../src/impact.js";

test("Wheel spray stays on the ground, wraps in two uploads, and goes idle", () => {
  const scene = new T.Scene();
  assert.equal(wheelSpray(scene, { id: 5 }), null);
  for (const id of [2, 3]) {
    const track = new Circuit(id),
      race = new Race(track),
      c = race.player;
    const fx = wheelSpray(scene, track),
      mesh = scene.children.at(-1),
      geo = mesh.geometry;
    const { startPoint, ejection } = geo.attributes;
    assert.equal(mesh.userData.skipProbe, true);
    c.v = 72;
    c.flight = 1;
    fx.emit(c, 1 / 60, 1);
    fx.draw(1 / 60);
    assert.equal(geo.instanceCount, 0);
    c.flight = 0;
    c.braking = true;
    let wrapped = false;
    for (let i = 0; i < 143; i++) {
      startPoint.clearUpdateRanges();
      ejection.clearUpdateRanges();
      fx.emit(c, 0.02, 1);
      fx.draw(0.02);
      if (startPoint.updateRanges.length === 2) wrapped = true;
      assert.ok(startPoint.updateRanges.length <= 2);
      for (const { start, count } of startPoint.updateRanges)
        assert.ok(start >= 0 && start + count <= startPoint.array.length);
    }
    assert.ok(wrapped);
    assert.equal(geo.instanceCount, startPoint.count);
    assert.ok(startPoint.array.every(Number.isFinite));
    assert.ok(ejection.array.every(Number.isFinite));
    assert.ok(ejection.getW(0) < 0);
    c.dead = true;
    fx.emit(c, 0.63, 1);
    fx.draw(0.63);
    assert.equal(mesh.visible, false);
    assert.equal(geo.instanceCount, 0);
  }
});
test("Rain uses a lap-relative tunnel anchor and follows vehicle velocity", () => {
  const scene = new T.Scene(),
    track = new Circuit(2),
    c = new Race(track).player;
  const clock = precipitation(scene, track, { value: 0 });
  const { velocity, anchor, seconds } = scene.children[0].material.uniforms;
  c.s = track.length + 640;
  c.v = 46;
  c.side = 0;
  clock.updateWeather(c);
  assert.ok(Math.abs(anchor.value.w - 640) < 1e-4);
  assert.equal(clock.rainfall, 0);
  clock.updateWeather(c, track.at(c.s), true);
  assert.equal(clock.rainfall, 1);
  assert.ok(Math.abs(velocity.value.length() - 46) < 0.02);
  c.s = -1;
  clock.updateWeather(c);
  assert.ok(Math.abs(anchor.value.w - track.length + 1) < 1e-4);
  assert.equal(clock.rainfall, 1);
  c.v = 0;
  clock.updateWeather(c);
  assert.equal(clock.rainfall, 0);
  assert.equal(seconds, clock);
});
test("Panel water integrates airflow without jumping when the car stops", () => {
  const paint = new T.MeshPhysicalMaterial();
  const obj = bodyFinish({ paint }, null, true);
  const shader = { vertexShader: "", fragmentShader: "", uniforms: {} };
  paint.onBeforeCompile(shader);
  const travel = shader.uniforms.travel;
  obj.tick({ v: 60 }, 1, false, false);
  assert.equal(travel.value, 0);
  obj.tick({ v: 60 }, 1, false, true);
  const fast = travel.value;
  obj.tick({ v: 0 }, 1, false, true);
  assert.ok(travel.value > fast && travel.value < fast * 2);
  obj.reset();
  assert.equal(travel.value, 0);
});
