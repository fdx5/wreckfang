import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { deposits, sediments, splatter } from "../src/deposits.js";

test("Deposits follow distance through snow, then clear on the pavement", () => {
  const car = { v: 30 };
  const soil = deposits();
  const load = soil.uniforms.soilLoad.value;
  const snow = { dirt: true };
  soil.tick(car, 5, false, false, snow, 3);
  assert.equal(load.z, 1);
  assert.ok(load.x > 0.8 && load.y > 0.5);
  const saved = load.clone();
  soil.reset();
  assert.equal(load.length(), 0);
  for (let i = 0; i < 300; i++) soil.tick(car, 1 / 60, false, false, snow, 3);
  assert.ok(load.clone().sub(saved).length() < 1e-10);
  for (const pause of [
    { v: 0 },
    { dead: true },
    { air: 0.8 },
    { flight: true },
  ])
    soil.tick({ ...car, ...pause }, 10, true, true, snow, 2);
  assert.ok(load.clone().sub(saved).length() < 1e-10);
  soil.tick(car, 5, false, false, {}, 3);
  assert.ok(load.x < saved.x && load.x > 0);
  assert.ok(soil.uniforms.soilTint.value.equals(sediments[3]));
});

test("A wet road rinses silt faster than dry pavement sheds sand", () => {
  function trip(id) {
    const s = deposits();
    const c = { v: 40, off: true };
    s.tick(c, 10, false, id === 2, {}, id);
    const load = s.uniforms.soilLoad.value;
    assert.ok(load.x > 0.6);
    c.off = false;
    s.tick(c, 3, false, id === 2, {}, id);
    return load.x;
  }
  assert.ok(trip(2) < 0.1 && trip(5) > 0.7);
});

test("Tandem axles fit the outer stations and the actual rear tyres", () => {
  const wheels = [1.62, 0.49, -1.4].map((z) => {
    const w = new T.Group();
    w.position.set(-0.953, 0.38, z);
    w.userData.radius = 0.43;
    return w;
  });
  const s = deposits(wheels);
  s.tick({ v: 10 }, 0.02, true, false);
  assert.deepEqual(
    s.uniforms.soilAxle.value.toArray(),
    [-1.4, 1.62, 0.953, 0.43],
  );
});

test("Dried splashes wrap at the edges without changing the existing scar channels", () => {
  const pixels = new Uint8Array(256 * 256 * 4);
  let i = 0;
  splatter(pixels, 256, () => (++i % 18 === 3 ? 255 : 0));
  assert.ok(pixels[3] > 0 && pixels.at(-1) > 0);
  assert.ok(pixels.every((p, k) => k % 4 === 3 || p === 0));
});
