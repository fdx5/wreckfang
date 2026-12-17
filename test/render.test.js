import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { Circuit, Race } from "../src/race.js";
import { tuftGeometry, groundCover } from "../src/grass.js";
import { textures } from "../src/scenery.js";
import { roadSurface } from "../src/road.js";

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
