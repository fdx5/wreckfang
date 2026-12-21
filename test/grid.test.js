import { test } from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { Circuit } from "../src/race.js";
import {
  gridBay,
  circuits,
  grandstand,
  crowdBatch,
  spectators,
} from "../src/grandstand.js";
import { startPhase, timingLights } from "../src/timing.js";
import { primeDraws } from "../src/finish.js";

test("Three red banks light in sync with the countdown, then show green only at launch", () => {
  for (const [time, count] of [
    [-3.6, 0],
    [-3, 1],
    [-2.001, 1],
    [-2, 2],
    [-1, 3],
    [-0.001, 3],
    [0, 4],
    [2.499, 4],
    [2.5, 0],
    [90, 0],
  ])
    assert.equal(startPhase(time), count);
  const panel = new T.MeshStandardMaterial();
  const phase = timingLights(panel);
  const shader = { uniforms: {}, fragmentShader: "#include <opaque_fragment>" };
  panel.onBeforeCompile(shader);
  assert.equal(shader.uniforms.startPhase, phase);
  phase.value = startPhase(0.02);
  assert.equal(shader.uniforms.startPhase.value, 4);
});
test("All pit bays align across the lap seam and rows remain outside the track", () => {
  for (const id of circuits.keys()) {
    const track = new Circuit(id);
    const stations = [];
    for (let i = 0; i < track.length; i++) {
      const slot = gridBay(i, track.length);
      if (slot >= 0) stations[slot] = i;
    }
    assert.equal(stations.length, 15);
    assert.equal(stations[7], 0);
    for (let k = 1; k < 15; k++)
      assert.equal(
        (stations[k] - stations[k - 1] + track.length) % track.length,
        12,
      );
    const geometry = (compact) => {
      const group = new T.Group();
      const material = spectators(new T.Texture(), { value: 0 }, id);
      const crowd = crowdBatch(group, material);
      const p = (s, x, y) => {
        assert.ok(x <= -10.6 && Number.isFinite(s + y + x));
        return track.roadside(s, x, y);
      };
      let signs = 0;
      const pitWall = {};
      for (const [bay, s] of stations.entries()) {
        grandstand(s, bay, id, {
          crowd,
          p,
          compact,
          plain: {},
          light: {},
          pitWall,
          slab: (s, x, y, w, h, d) =>
            assert.ok(x + w / 2 < -10.4 && [s, y, h, d].every(Number.isFinite)),
          quad: (mat, a, b, c, d, uv) => {
            if (mat === pitWall) {
              assert.ok(uv[1] > 0.5 && uv[3] < 1);
              signs++;
            }
            assert.ok([a, b, c, d].every((p) => Number.isFinite(p.lengthSq())));
          },
        });
      }
      assert.equal(signs, 15);
      crowd.finish();
      assert.equal(group.children.length, 1);
      const g = group.children[0].geometry;
      assert.equal(g.instanceCount, g.attributes.place.count);
      assert.ok(g.instanceCount > 700);
      assert.ok(g.attributes.chart.array.every((v) => v >= 0 && v <= 1));
      for (let j = 0; j < g.instanceCount; j++) {
        const { place } = g.attributes;
        const p = new T.Vector3().fromBufferAttribute(place, j);
        assert.ok(g.boundingBox.containsPoint(p));
        p.y += place.getW(j);
        assert.ok(g.boundingBox.containsPoint(p));
      }
      return g.instanceCount;
    };
    assert.ok(geometry(false) > geometry(true));
  }
});
test("Selective priming warms the road verge and marked props, then restores the grid", () => {
  const world = new T.Scene(),
    target = new T.WebGLRenderTarget(800, 400);
  const [road, plant, car, hidden] = Array.from(
    { length: 4 },
    () => new T.Mesh(new T.PlaneGeometry(), new T.MeshBasicMaterial()),
  );
  plant.name = "grass";
  car.userData.launchDraw = true;
  hidden.visible = false;
  world.add(road, plant, car, hidden);
  let current = null;
  const gl = {
    shadowMap: { autoUpdate: true },
    getRenderTarget: () => current,
    setRenderTarget: (t) => (current = t),
    render() {
      assert.deepEqual(
        world.children.map((c) => c.visible),
        [false, true, true, false],
      );
      assert.equal(plant.frustumCulled, false);
      assert.equal(current, target);
    },
  };
  primeDraws(gl, world, new T.PerspectiveCamera(), target, true);
  assert.deepEqual(
    world.children.map((c) => c.visible),
    [true, true, true, false],
  );
  assert.equal(plant.frustumCulled, true);
  assert.equal(current, null);
});
