import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { bakeIrradiance, lightCircuit } from "../src/irradiance.js";
import { rivalHistory, temporalResolve } from "../src/temporal.js";
import { eyeAdaptation } from "../src/adaptation.js";
import { sunlight } from "../src/optics.js";

test("Shaft pass separates live shadows from the course atlas and clears missing fields", () => {
  const atmosphere = {
    valleyLayer: { value: new T.Vector3() },
    time: { value: 6 },
    clouds: { value: new T.Texture() },
  };
  const field = {
    matrix: new T.Matrix4().makeTranslation(4, 1, 0),
    shadow: new T.DepthTexture(),
    height: new T.Texture(),
  };
  const camera = new T.PerspectiveCamera(),
    quad = new T.OrthographicCamera();
  const sun = new T.DirectionalLight();
  sun.shadow.map = { depthTexture: new T.DepthTexture() };
  let target, mat;
  const gl = {
    setRenderTarget: (t) => {
      target = t;
    },
    render: (layer) => {
      mat = layer.children[0].material;
    },
  };
  const rays = sunlight(new T.DepthTexture());
  const args = [gl, quad, camera, sun, 1200, 750];
  rays.draw(...args, field, atmosphere);
  assert.equal(target.width, 400);
  assert.equal(mat.uniforms.atlas.value, sun.shadow.map.depthTexture);
  assert.equal(mat.uniforms.valleySun.value, field.shadow);
  assert.equal(mat.uniforms.valleyMatrix.value, field.matrix);
  assert.equal(mat.defines.VALLEY_SHADOWS, 1);
  rays.draw(...args, null, atmosphere);
  assert.equal(mat.uniforms.hasField.value, false);
  assert.equal(mat.uniforms.valleySun.value, sun.shadow.map.depthTexture);
  assert.equal(mat.uniforms.heightField.value, null);
  const compact = sunlight(new T.DepthTexture(), true);
  compact.draw(...args, field, atmosphere);
  assert.equal(target.width, 240);
  assert.equal(mat.defines.VALLEY_SHADOWS, 0);
  assert.equal(mat.uniforms.atlas.value, field.shadow);
  assert.equal(mat.uniforms.valleySun.value, null);
});

test("exposure keeps separate read and write pixels and resets after stalls", () => {
  const light = new T.Texture();
  const adapt = eyeAdaptation(light);
  const quad = new T.OrthographicCamera();
  let active, previous, elapsed;
  const gl = {
    setRenderTarget(t) {
      active = t;
    },
    render(layer, camera) {
      const u = layer.children[0].material.uniforms;
      assert.equal(camera, quad);
      assert.equal(active.width * active.height, 1);
      assert.equal(active.depthBuffer, false);
      assert.equal(u.light.value, light);
      assert.notEqual(active.texture, u.prior.value);
      if (previous) assert.equal(u.prior.value, previous);
      previous = active.texture;
      elapsed = u.elapsed.value;
    },
  };
  const first = adapt(gl, quad, 0);
  assert.equal(elapsed, 0);
  assert.notEqual(first, adapt(gl, quad, 1 / 60));
  assert.equal(elapsed, 1 / 60);
  assert.equal(first, adapt(gl, quad, 1.2));
  assert.equal(elapsed, 0);
});

test("course lighting uses one tiled draw and restores the active target on failure", () => {
  const old = {},
    atlas = { height: {}, shadow: {}, matrix: new T.Matrix4() };
  let active = old,
    draws = 0,
    disposed = false;
  const gl = {
    getRenderTarget: () => active,
    setRenderTarget: (t) => (active = t),
    render() {
      assert.equal(active.depthBuffer, false);
      assert.equal(active.width * active.height, 256 * 256 * 32);
      if (++draws > 1) {
        active.addEventListener("dispose", () => (disposed = true));
        throw Error("aborted");
      }
    },
  };
  const bake = () => bakeIrradiance(gl, atlas, new T.Vector3(0, 1, 0), 0);
  const volume = bake();
  assert.equal(draws, 1);
  assert.equal(active, old);
  volume.dispose();
  assert.throws(bake, /aborted/);
  assert.equal(active, old);
  assert.equal(disposed, true);
});

test("shared surfaces keep their local shader and detach the previous course", () => {
  const world = new T.Scene(),
    material = new T.MeshStandardMaterial(),
    geometry = new T.BoxGeometry();
  world.add(new T.Mesh(geometry, material), new T.Mesh(geometry, material));
  let calls = 0;
  const hook = (material.onBeforeCompile = () => calls++);
  const key = material.customProgramCacheKey;
  for (let i = 0; i < 2; i++) {
    const volume = { texture: {} };
    const release = lightCircuit(world, volume, {});
    const s = { ...T.ShaderLib.standard, uniforms: {} };
    material.onBeforeCompile(s);
    assert.equal(s.uniforms.wfVolume.value, volume.texture);
    assert.equal(calls, i + 1);
    assert.match(s.vertexShader, /wfIncident=lookupSky/);
    release();
    assert.equal(material.onBeforeCompile, hook);
    assert.equal(material.customProgramCacheKey, key);
  }
});

test("rival reprojection follows a turning shell and drops stale or hidden poses", () => {
  const history = rivalHistory();
  const { movingCount, movingClip, movingSpace } = history.uniforms;
  const camera = new T.PerspectiveCamera();
  const car = new T.Group(),
    shell = new T.Group();
  car.add(shell);
  car.userData.shell = shell;
  const prior = camera.projectionMatrix.clone();
  const step = (valid) => {
    camera.updateMatrixWorld();
    car.updateMatrixWorld();
    history.update([null, car], camera, prior, valid);
    return movingCount.value;
  };
  car.position.z = -24;
  assert.equal(step(false), 0);
  const lamp = new T.Vector3(0.82, 0.67, 2.15);
  const start = lamp
    .clone()
    .applyMatrix4(shell.matrixWorld)
    .applyMatrix4(prior);
  camera.position.set(1, 2, -0.58);
  car.position.x = 0.35;
  shell.rotation.set(0.01, 0.16, -0.04);
  assert.equal(step(true), 1);
  const { movingMin, movingMax, movingCentre } = history.uniforms;
  assert.ok(
    movingMin.value.clone().addScalar(3.5).distanceTo(movingCentre.value[0]) <
      1e-6,
  );
  assert.ok(
    movingMax.value.clone().addScalar(-3.5).distanceTo(movingCentre.value[0]) <
      1e-6,
  );
  const last = lamp
    .clone()
    .applyMatrix4(shell.matrixWorld)
    .applyMatrix4(camera.matrixWorldInverse)
    .applyMatrix4(movingSpace.value[0])
    .applyMatrix4(movingClip.value[0]);
  assert.ok(start.distanceTo(last) < 1e-6);
  car.position.z -= 30;
  assert.equal(step(true), 0);
  car.visible = false;
  assert.equal(step(true), 0);
  car.visible = true;
  assert.equal(step(true), 0);
  assert.equal(step(true), 1);
  assert.equal(step(false), 0);
});

test("temporal history follows continuous frames and rejects cuts, pauses and resizes", () => {
  const input = new T.WebGLRenderTarget(128, 64, {
    depthTexture: new T.DepthTexture(128, 64),
  });
  const resolve = temporalResolve(input),
    camera = new T.PerspectiveCamera(60, 2, 0.15, 900);
  const projection = camera.projectionMatrix.clone(),
    inverse = camera.projectionMatrixInverse.clone();
  const car = new T.Group(),
    quad = new T.OrthographicCamera();
  let scene = new T.Scene(),
    active,
    history,
    fail = false;
  const gl = {
    setRenderTarget: (t) => (active = t),
    render(s) {
      if (s === scene) {
        assert.equal(active, input);
        assert.ok(!camera.projectionMatrix.equals(projection));
        if (fail) throw Error("interrupted");
      } else {
        const uniforms = s.children[0].material.uniforms;
        history = uniforms.validHistory.value;
        assert.notEqual(active.texture, uniforms.previousFrame.value);
        assert.equal(active.width, input.width);
      }
    },
  };
  function frame(valid, dt = 1 / 60) {
    camera.updateMatrixWorld();
    const texture = resolve(gl, scene, camera, quad, car, dt);
    assert.equal(history, valid);
    assert.ok(projection.equals(camera.projectionMatrix));
    assert.ok(inverse.equals(camera.projectionMatrixInverse));
    return texture;
  }
  const a = frame(false);
  camera.position.x += 1;
  assert.notEqual(a, frame(true));
  assert.equal(a, frame(true));
  camera.position.x += 30;
  frame(false);
  camera.rotation.y += 1;
  frame(false);
  frame(false, 0.15);
  scene = new T.Scene();
  frame(false);
  frame(true);
  input.setSize(64, 32);
  frame(false);
  resolve.reset();
  frame(false);
  fail = true;
  assert.throws(() => frame(true), /interrupted/);
  assert.ok(projection.equals(camera.projectionMatrix));
  assert.ok(inverse.equals(camera.projectionMatrixInverse));
});

test("Temporal body history follows the previous suspension pose and the new camera", () => {
  const input = new T.WebGLRenderTarget(128, 64, {
    depthTexture: new T.DepthTexture(128, 64),
  });
  const camera = new T.PerspectiveCamera(60, 2, 0.15, 900);
  const world = new T.Scene(),
    car = new T.Group(),
    shell = new T.Group();
  world.add(car);
  car.add(shell);
  car.userData.shell = shell;
  const resolve = temporalResolve(input);
  let uniforms;
  const gl = {
    setRenderTarget() {},
    render(scene) {
      if (scene === world) scene.updateMatrixWorld();
      else uniforms = scene.children[0].material.uniforms;
    },
  };
  function frame() {
    camera.updateMatrixWorld();
    resolve(gl, world, camera, new T.OrthographicCamera(), car, 1 / 60);
  }
  const lamp = new T.Vector3(0.94, 0.81, 2.1);
  car.position.z = -10;
  shell.rotation.z = 0.14;
  shell.position.y = 0.08;
  frame();
  const prior = lamp.clone().applyMatrix4(shell.matrixWorld).project(camera);
  shell.rotation.z = -0.06;
  shell.position.y = -0.02;
  car.position.z -= 0.7;
  camera.position.set(0.05, 0.2, -0.43);
  frame();
  const reprojected = lamp
    .clone()
    .applyMatrix4(shell.matrixWorld)
    .applyMatrix4(camera.matrixWorldInverse)
    .applyMatrix4(uniforms.carSpace.value)
    .applyMatrix4(uniforms.previousCar.value);
  assert.ok(uniforms.validHistory.value);
  assert.ok(reprojected.distanceTo(prior) < 1e-8);
});
