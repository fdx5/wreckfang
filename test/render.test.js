import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { Circuit, Race } from "../src/race.js";
import { tuftGeometry, groundCover } from "../src/grass.js";
import { textures } from "../src/scenery.js";
import { roadSurface } from "../src/road.js";
import { bakeSkylight } from "../src/skylight.js";
import { finishPass, primeDraws } from "../src/finish.js";
import { lamps } from "../src/lamps.js";

test("Grid compilation restores the target and initializes the first frame's pixel size", async () => {
  const initial = new T.WebGLRenderTarget();
  let current = initial,
    compiled,
    step;
  const gl = {
    extensions: { has: () => false },
    shadowMap: { enabled: true },
    domElement: { width: 1600, height: 900 },
    getViewport: (v) => v.set(0, 0, gl.domElement.width, gl.domElement.height),
    getRenderTarget: () => current,
    setRenderTarget: (t) => (current = t),
    compileAsync: async () => {
      compiled = current;
    },
    render(scene) {
      if (!current) step = scene.children[0].material.uniforms.stepUV.value;
    },
  };
  const finish = finishPass(gl),
    scene = new T.Scene(),
    cam = new T.PerspectiveCamera();
  scene.fog = new T.FogExp2();
  await finish.prepare(scene, cam);
  assert.notEqual(compiled, initial);
  assert.equal(current, initial);
  const draw = () =>
    finish(
      scene,
      cam,
      0,
      0,
      true,
      new T.Vector3(0, 1, 0),
      2,
      null,
      1 / 60,
      new T.DirectionalLight(),
      0,
    );
  draw();
  assert.deepEqual(step.toArray(), [1 / 1600, 1 / 900]);
  gl.domElement.width = 1200;
  draw();
  assert.deepEqual(step.toArray(), [1 / 1200, 1 / 900]);
  gl.compileAsync = () => {
    throw Error("compile error");
  };
  assert.throws(() => finish.prepare(scene, cam), /compile error/);
  assert.equal(current, null);
});

test("Hidden barriers and landmarks upload each shared pair once without shadow priming", async () => {
  const scene = new T.Scene();
  const material = new T.MeshStandardMaterial({
    map: new T.Texture(),
    normalMap: new T.Texture(),
  });
  const loaded = [];
  const gl = {
    extensions: { has: () => false },
    shadowMap: { enabled: false },
    getRenderTarget: () => null,
    setRenderTarget() {},
    initTexture(texture) {
      loaded.push(texture);
    },
    compileAsync: async () => {},
  };
  const prepare = finishPass(gl).prepare;
  const camera = new T.PerspectiveCamera();
  await prepare(scene, camera);
  assert.equal(loaded.length, 0);
  const steel = new T.MeshStandardMaterial({
    map: new T.Texture(),
    normalMap: new T.Texture(),
  });
  for (let i = 0; i < 2; i++) {
    const block = new T.Mesh(new T.BoxGeometry(), material);
    block.name = "site-block0";
    block.visible = false;
    scene.add(block);
    const site = new T.Group();
    site.name = "track-landmark";
    site.visible = false;
    site.add(new T.InstancedMesh(new T.BoxGeometry(), steel, 3));
    scene.add(site);
  }
  await prepare(scene, camera);
  assert.deepEqual(loaded, [
    material.map,
    material.normalMap,
    steel.map,
    steel.normalMap,
  ]);
});

test("Each lamp halo consists of two triangles anchored on a single lamp", () => {
  const obj = new T.Group();
  obj.userData = {
    shell: new T.Group(),
    mats: { light: new T.MeshBasicMaterial() },
  };
  lamps(obj, 0, false);
  const geo = obj.userData.shell.children[0].geometry;
  assert.equal(geo.index.count, 24);
  geo.index.array.forEach((i, k) => assert.equal(i >> 2, Math.floor(k / 6)));
});

test("static light capture restores the circuit and renderer on success and failure", () => {
  const scene = new T.Scene();
  const near = new T.BoxGeometry(),
    far = new T.BoxGeometry();
  const mat = new T.MeshStandardMaterial();
  const rock = new T.Mesh(near, mat);
  rock.userData.lod = { near, far };
  const sky = new T.Mesh(near, new T.ShaderMaterial());
  const hidden = new T.Mesh(near, mat);
  hidden.visible = false;
  scene.add(rock, sky, hidden);
  const old = new T.WebGLRenderTarget();
  const sun = new T.Vector3(0.44, 0.268, -0.857).normalize();
  for (const fail of [false, true]) {
    let target = old,
      frames = 0,
      alpha = 0.5;
    const gl = {
      shadowMap: { autoUpdate: true },
      getRenderTarget: () => target,
      setRenderTarget(t) {
        target = t;
      },
      getClearColor: (c) => c.set(0x222222),
      getClearAlpha: () => alpha,
      setClearColor(c, a) {
        alpha = a;
      },
      render(scene, camera) {
        camera.updateMatrixWorld();
        frames++;
        assert.notEqual(target, old);
        assert.equal(rock.geometry, far);
        assert.ok(rock.material.isShaderMaterial);
        assert.equal(sky.visible, false);
        assert.equal(gl.shadowMap.autoUpdate, false);
        if (fail && frames === 2) throw new Error("capture failed");
      },
    };
    if (fail)
      assert.throws(() => bakeSkylight(gl, scene, sun), /capture failed/);
    else {
      const atlas = bakeSkylight(gl, scene, sun);
      assert.equal(atlas.shadow.compareFunction, T.LessEqualCompare);
      assert.ok(atlas.height.generateMipmaps);
      for (let id = 0; id < 6; id++) {
        for (const frame of new Circuit(id, true).frames) {
          const p = frame.p.clone().applyMatrix4(atlas.matrix);
          assert.ok(Math.max(Math.abs(p.x), Math.abs(p.y), Math.abs(p.z)) < 1);
        }
      }
      assert.equal(atlas.height.image.width, 1024);
      atlas.dispose();
      frames = 0;
      const compact = bakeSkylight(gl, scene, sun, true);
      assert.equal(compact.height.image.width, 512);
      assert.equal(compact.shadow.image.width, 1536);
      assert.equal(compact.shadow.image.height, 768);
      assert.equal(compact.shadow.compareFunction, T.LessEqualCompare);
      compact.dispose();
    }
    assert.equal(frames, 2);
    assert.equal(rock.geometry, near);
    assert.equal(rock.material, mat);
    assert.equal(sky.visible, true);
    assert.equal(hidden.visible, false);
    assert.equal(gl.shadowMap.autoUpdate, true);
    assert.equal(target, old);
    assert.equal(alpha, 0.5);
  }
});

test("grass has finite geometry, repeatable placements and no underwater or cave tufts", () => {
  const geo = tuftGeometry();
  assert.ok(geo.index.count < 900);
  for (const name of ["position", "color", "normal"])
    assert.ok(geo.attributes[name].array.every(Number.isFinite));
  assert.ok(geo.index.array.every((i) => i < geo.attributes.position.count));
  const clock = { value: 0 };
  assert.equal(groundCover(new Circuit(3, true), clock), null);
  const make = groundCover(new Circuit(4, true), clock);
  const group = new T.Group();
  make(group, 410, 480);
  assert.equal(group.children.length, 0);
  make(group, 140, 215);
  make(group, 140, 215);
  assert.equal(group.children.length, 2);
  const [first, second] = group.children;
  assert.deepEqual(first.instanceMatrix.array, second.instanceMatrix.array);
  assert.ok(first.instanceMatrix.array.every(Number.isFinite));
  assert.equal(first.geometry, second.geometry);
});

test("road light coordinates wrap before the grid, brighten on braking and shut off on a wreck", () => {
  const course = new Circuit(2, true),
    race = new Race(course);
  const p = race.player;
  const shader = {
    vertexShader: T.ShaderLib.standard.vertexShader,
    fragmentShader: T.ShaderLib.standard.fragmentShader,
    uniforms: {},
  };
  for (const key of ["race", "gravel", "muddy_tracks", "rally"])
    textures[key] = {};
  const road = roadSurface(course, new T.Texture(), { value: 0 });
  road.onBeforeCompile(shader);
  const lights = shader.uniforms.tailLamps.value;
  assert.equal(lights.length, 8);
  const lamp = lights[0];
  p.s = -6;
  p.x = 1.2;
  p.yaw = 0.18;
  road.userData.lightRoad(race);
  assert.equal(lamp.y, course.length - 6);
  assert.equal(lamp.x, 1.2);
  assert.equal(lamp.z, Math.sin(0.18));
  const before = lamp.w;
  p.s = course.length + 7;
  p.braking = true;
  road.userData.lightRoad(race);
  assert.equal(lamp.y, 7);
  assert.ok(lamp.w > before);
  p.dead = 1;
  road.userData.lightRoad(race);
  assert.equal(lamp.w, 0);
  for (const car of race.cars.slice(1)) car.s = 400;
  const last = race.cars.at(-1);
  last.s = course.length - 3;
  last.thrust = 0.85;
  road.userData.lightRoad(race);
  assert.equal(shader.uniforms.lampCount.value, 2);
  assert.equal(lights[1].y, course.length - 3);
  assert.equal(shader.uniforms.jetPower.value[1], Math.fround(0.85));
  last.dead = 1;
  road.userData.lightRoad(race);
  assert.equal(shader.uniforms.lampCount.value, 1);

  p.dead = 0;
  const lensAnchors = new T.Float32BufferAttribute(new Float32Array(48), 3);
  lensAnchors.setXYZ(8, 0.625, 0.5, -2.125);
  lensAnchors.setXYZ(12, 0.75, 0.875, 2.25);
  const models = [
    {
      userData: {
        lensAnchors,
        warmBeam: true,
        finish: { glow: [29, 0, 19, 9] },
      },
    },
  ];
  road.userData.lightRoad(race, models);
  const { headLens, tailLens, lensPower } = shader.uniforms;
  assert.deepEqual(headLens.value[0].toArray(), [0.625, 0.5, 2.125, 1]);
  assert.deepEqual(tailLens.value[0].toArray(), [
    0.75,
    0.875,
    2.25,
    Math.cos(p.yaw),
  ]);
  assert.deepEqual(lensPower.value[0].toArray(), [0, 1, 0.5, 1]);
  p.flight = { angle: 0.2 };
  road.userData.lightRoad(race, models);
  assert.equal(lamp.w, 0);

  // The second vehicle becomes the first visible pair at the lap seam.
  // Its damaged side and reversed heading must stay with its own lenses.
  for (const c of race.traffic) c.ghost = true;
  const bus = race.traffic[1];
  Object.assign(bus, {
    ghost: false,
    s: course.length - 5,
    yaw: Math.PI,
    braking: true,
  });
  const fleet = [
    null,
    {
      lenses: [
        new T.Vector4(0.77, 0.78, 5.54, 0.145),
        new T.Vector4(0.806, 1.16, 5.61, 0.064),
      ],
      power: new T.Vector4(0, 1, 0.5, 1),
    },
  ];
  const { civilCount, civilLights, civilHeads, civilTails, civilPower } =
    shader.uniforms;
  road.userData.lightRoad(race, models, fleet);
  assert.equal(civilCount.value, 1);
  assert.equal(civilLights.value[0].w, 1);
  assert.deepEqual(
    civilHeads.value[0].toArray().slice(0, 3),
    [0.77, 0.78, 5.54],
  );
  assert.deepEqual(civilTails.value[0].toArray(), [0.806, 1.16, 5.61, -1]);
  assert.deepEqual(civilPower.value[0].toArray(), [0, 1, 0.5, 1]);
  bus.dead = 1;
  road.userData.lightRoad(race, models, fleet);
  assert.equal(civilCount.value, 0);
});

test("Sun masking uses the same shader pass and releases its texture with the track", () => {
  for (const key of ["race", "gravel", "muddy_tracks", "rally"])
    textures[key] = {};
  const mask = new T.Texture();
  let released = 0;
  mask.addEventListener("dispose", () => released++);
  const course = new Circuit(0, true);
  for (const source of [null, mask]) {
    const road = roadSurface(
      course,
      new T.Texture(),
      { value: 0 },
      4096,
      source,
    );
    const shader = {
      vertexShader: T.ShaderLib.standard.vertexShader,
      fragmentShader: T.ShaderLib.standard.fragmentShader,
      uniforms: {},
    };
    road.onBeforeCompile(shader);
    assert.equal(shader.uniforms.sunMask?.value, source ?? undefined);
    assert.equal(
      shader.fragmentShader.includes("textureGrad(sunMask"),
      !!source,
    );
    if (source)
      assert.ok(
        shader.fragmentShader.indexOf("sunTransmission(road)") <
          shader.fragmentShader.indexOf("float halo="),
      );
    road.dispose();
  }
  assert.equal(released, 1);
});

test("Priming a volley restores empty effect pools and the viewport on a failed draw", () => {
  const first = new T.WebGLRenderTarget(27, 54),
    target = new T.WebGLRenderTarget(987, 701);
  const world = new T.Scene(),
    g = new T.BoxGeometry(),
    m = new T.MeshBasicMaterial();
  const a = new T.Mesh(g, m),
    b = new T.Mesh(g, m),
    pool = new T.InstancedMesh(g, m, 16);
  pool.count = 0;
  world.add(a, b, pool);
  let current = first;
  const gl = {
    getRenderTarget: () => current,
    setRenderTarget: (t) => (current = t),
    shadowMap: { autoUpdate: true },
    render() {
      assert.equal(current, target);
      assert.equal(target.viewport.w, 8);
      assert.equal(b.visible, false);
      assert.equal(pool.count, 1);
      throw Error("test failure");
    },
  };
  assert.throws(
    () => primeDraws(gl, world, new T.PerspectiveCamera(), target),
    /test failure/,
  );
  assert.equal(current, first);
  assert.equal(gl.shadowMap.autoUpdate, true);
  assert.equal(b.visible, true);
  assert.equal(pool.count, 0);
  assert.equal(a.frustumCulled, true);
  assert.deepEqual(target.viewport.toArray(), [0, 0, 987, 701]);
});
