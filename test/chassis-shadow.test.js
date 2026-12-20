import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { chassisShadow } from "../src/chassis-shadow.js";

test("Sprung chassis shadow reuses depth on translation and refreshes after panel loss", () => {
  const car = new T.Group(),
    shell = new T.Group(),
    road = new T.MeshStandardMaterial();
  const mats = Object.fromEntries(
    ["paint", "trim", "glass", "tire"].map((k) => [
      k,
      new T.MeshStandardMaterial(),
    ]),
  );
  const panel = new T.Mesh(new T.BoxGeometry(1, 1, 1), mats.paint);
  const wheel = new T.Group();
  car.add(shell, wheel);
  shell.add(panel);
  car.userData = { shell, mats, wheels: [wheel] };
  let initialized = false;
  const shade = chassisShadow(car, road, {
    initRenderTarget(target) {
      initialized = target.depthTexture.compareFunction === T.LessEqualCompare;
    },
  });
  assert.equal(initialized, true);
  const shader = {
    uniforms: {},
    vertexShader: "#include <project_vertex>",
    fragmentShader: "vec3 eye=normalize(vViewPosition);",
  };
  road.onBeforeCompile(shader);
  assert.match(shader.fragmentShader, /outgoingLight\*=/);
  const counts = [],
    previous = {};
  let current = previous,
    firstMesh;
  const gl = {
    getRenderTarget: () => current,
    setRenderTarget: (t) => {
      current = t;
    },
    render: (scene) => {
      assert.ok(current.depthTexture);
      const geo = scene.children[0].geometry;
      if (firstMesh) assert.equal(geo, firstMesh);
      firstMesh = geo;
      assert.ok(geo.index.count > geo.attributes.position.count);
      counts.push(geo.drawRange.count);
    },
  };
  const state = { parts: [], weapon: "pulse" },
    sun = new T.Vector3(1, 2, 1).normalize();
  const draw = (n = 1) => shade.update(gl, sun, n, state);
  assert.equal(draw(0), false);
  assert.equal(draw(), true);
  const first = shader.uniforms.carLight.value.clone();
  car.position.x = 45;
  assert.equal(draw(), false);
  assert.ok(!first.equals(shader.uniforms.carLight.value));
  shell.rotation.y = 0.32;
  assert.equal(draw(), true);
  panel.visible = false;
  state.parts.push("hood");
  assert.equal(draw(), true);
  assert.ok(counts[0] === counts[1] && counts[2] === counts[1] - 36);
  assert.equal(current, previous);
  gl.render = () => {
    throw Error("render interrupted");
  };
  shell.rotation.y = 0.8;
  assert.throws(() => draw(), /render interrupted/);
  assert.equal(current, previous);
  shade.dispose();
});
