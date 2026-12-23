import { test } from "node:test";
import assert from "node:assert/strict";
import { Object3D, Vector3 } from "three";
import { Circuit, builds } from "../src/race.js";
import { wheelGround } from "../src/wheel-ground.js";
import { stuntBuffers } from "../src/stunt-sound.js";

test("Every tyre of the longest car stays on the road over crests and banking", () => {
  const reach = builds[3].axle + 0.27;
  let rigid = 0;
  for (let id = 0; id < 6; id++) {
    const track = new Circuit(id);
    for (let s = 5; s < track.length - 5; s += 3) {
      const a = track.at(s);
      if (a.gap || track.at(s + 3).gap || track.at(s - 3).gap) continue;
      const car = new Object3D();
      car.position.copy(track.point(s, 2));
      car.quaternion.copy(a.q);
      car.rotateY(0.12);
      const up = new Vector3(0, 1, 0).applyQuaternion(car.quaternion);
      for (const x of [-0.7, 0.7])
        for (const z of [-reach, reach]) {
          const wheel = new Vector3(x, 0.34, z);
          const y = wheelGround(track, car, a, { s, x: 2 }, wheel);
          const foot = new Vector3(x, y, z)
            .applyQuaternion(car.quaternion)
            .add(car.position);
          const flat = new Vector3(x, 0, z).applyQuaternion(car.quaternion);
          const road = track.point(s + flat.dot(a.f), 2 + flat.dot(a.r));
          rigid = Math.max(rigid, Math.abs(y));
          assert.ok(
            Math.abs(foot.sub(road).dot(up)) < 0.02,
            `track ${id} at ${s}`,
          );
        }
    }
  }
  // Without the correction the same wheels hang visibly in the air.
  assert.ok(rigid > 0.05);
});

test("The acceleration gate is a broad jet roar without a whistle or rumble", () => {
  const ac = {
    sampleRate: 32000,
    createBuffer(channels, length) {
      const data = Array.from(
        { length: channels },
        () => new Float32Array(length),
      );
      return { numberOfChannels: channels, getChannelData: (i) => data[i] };
    },
  };
  const wave = stuntBuffers(ac).surge.getChannelData(0);
  let low = 0,
    below = 0,
    total = 0;
  // One-pole split at 150 Hz.
  const k = 1 - Math.exp((-2 * Math.PI * 150) / 32000);
  for (const x of wave) {
    assert.ok(Number.isFinite(x) && Math.abs(x) <= 1);
    low += k * (x - low);
    below += low * low;
    total += x * x;
  }
  assert.ok(below / total < 0.2, "low share " + below / total);
  // A whistle would leave one frequency standing far above its neighbours.
  const at = 0.7 * 32000,
    size = 2048,
    power = [];
  for (let bin = 40; bin < 220; bin++) {
    let re = 0,
      im = 0;
    for (let i = 0; i < size; i++) {
      const hann = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / size);
      re += wave[at + i] * hann * Math.cos((2 * Math.PI * bin * i) / size);
      im += wave[at + i] * hann * Math.sin((2 * Math.PI * bin * i) / size);
    }
    power.push(re * re + im * im);
  }
  const mean = power.reduce((a, b) => a + b) / power.length;
  assert.ok(Math.max(...power) / mean < 20);
});
