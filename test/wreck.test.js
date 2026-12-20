import assert from "node:assert/strict";
import test from "node:test";
import * as T from "three";
import { bodyFinish } from "../src/impact.js";
import { straighten } from "../src/salvage.js";
import { buckleAxle, debrisCopy, panelFailure } from "../src/wreck.js";

function panel(name, x, z) {
  const p = new T.Group();
  p.name = name;
  p.position.set(x, 0.72, z);
  return p;
}

test("The last local hit seeds the fire and repair clears heat, age and marks", () => {
  const paint = new T.MeshPhysicalMaterial();
  const finish = bodyFinish({ paint }, new T.Texture());
  const shader = { ...T.ShaderLib.physical, uniforms: {} };
  paint.onBeforeCompile(shader);
  const { wreckSource, wreckAge, activeMarks, scars, energy } = shader.uniforms;
  assert.equal(wreckSource.value.w, 0);
  const point = new T.Vector3(0.89, 0.71, 0.05);
  finish.hit(point, "contact", 49, 1);
  const size = scars.value[0].w;
  const angle = energy.value[0].z;
  finish.hit(point, "contact", 3, -1);
  assert.equal(activeMarks.value, 1);
  assert.ok(scars.value[0].w >= size);
  assert.ok(energy.value[0].z < angle);
  for (let i = 0; i < 12; i++)
    finish.hit(point.set(0.82, 0.64, i * 0.15), "gun", 4);
  assert.equal(activeMarks.value, 8);
  assert.deepEqual(finish.wreck("rocket"), point);
  finish.tick({ v: 0, dead: 1 }, 0.25, false);
  assert.equal(wreckAge.value, 0.25);
  assert.equal(wreckSource.value.z, point.z);
  assert.equal(wreckSource.value.w, 1);
  finish.reset();
  assert.equal(activeMarks.value + wreckSource.value.w + wreckAge.value, 0);
  assert.ok(finish.wreck("burn").length() > 0);
});

test("Breached armour can hang on a hinge, then detach close to a lethal blow", () => {
  const near = panel("right", 1, 0),
    far = panel("left", -1, 0);
  const point = new T.Vector3(0.93, 0.78, 0.62);
  assert.equal(panelFailure(near, point, "contact", 34, false), false);
  assert.ok(near.rotation.z < 0);
  assert.equal(panelFailure(near, point, "contact", 34, true), true);
  assert.equal(panelFailure(far, point, "contact", 0, true), false);
  assert.equal(
    panelFailure(panel("rear", 0, 2.24), point, "rocket", 0, true),
    false,
  );
  assert.equal(
    panelFailure(
      panel("rear", 0, 2.24),
      new T.Vector3(0.76, 0.8, 2.39),
      "rocket",
      0,
      true,
    ),
    true,
  );
});

test("Even a six-wheel rig sheds only the struck wheel and restores suspension on respawn", () => {
  const wheels = [-1, 1].flatMap((x) =>
    [-1.6, 0.56, 1.77].map((z) => panel("wheel", x, z)),
  );
  assert.equal(buckleAxle(wheels, new T.Vector3(0, 2, 0), "rail"), null);
  const wheel = buckleAxle(wheels, new T.Vector3(-0.96, 0.59, 0.47), "contact");
  assert.equal(wheel, wheels[1]);
  wheel.visible = false;
  wheel.rotation.z = wheel.userData.bend;
  assert.ok(wheel.rotation.z < 0);
  const knuckle = new T.Group();
  const bent = panel("right", 1, 0);
  bent.userData.buckled = true;
  bent.rotation.z = 0.08;
  straighten({
    userData: { knuckle, wheels, parts: { right: bent }, shell: new T.Group() },
  });
  assert.ok(
    wheels.every((w) => w.visible && !w.userData.bend && !w.rotation.z),
  );
  assert.equal(knuckle.visible, false);
  assert.equal(bent.userData.buckled, false);
  assert.equal(bent.rotation.z, 0);
});

test("Detached parts reuse buffers and never serialise deformation history", () => {
  const source = panel("hood", 0, -1.7);
  const mesh = new T.Mesh(new T.BoxGeometry(), new T.MeshStandardMaterial());
  mesh.userData.initial = new Float32Array(1000);
  mesh.userData.circular = mesh.userData;
  mesh.position.set(1, 2, 3);
  source.add(mesh);
  const part = debrisCopy(source);
  assert.equal(part.children[0].geometry, mesh.geometry);
  assert.equal(part.children[0].material, mesh.material);
  assert.deepEqual(part.children[0].position, mesh.position);
  assert.deepEqual(part.children[0].userData, {});
});
