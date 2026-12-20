import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { Circuit, Race } from "../src/race.js";
import { tuftGeometry, groundCover } from "../src/grass.js";
import { textures } from "../src/scenery.js";
import { roadSurface } from "../src/road.js";
import { bakeSkylight } from "../src/skylight.js";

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
        for (const frame of new Circuit(id).frames) {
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
  assert.equal(groundCover(new Circuit(3), clock), null);
  const make = groundCover(new Circuit(4), clock);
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
  const course = new Circuit(2),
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
});
