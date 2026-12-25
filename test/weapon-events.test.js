import { test } from "node:test";
import assert from "node:assert/strict";
import { statSync } from "node:fs";
import {
  decodeCues,
  rivalShot,
  weaponCues,
  weaponSound,
} from "../src/weapon-sound.js";

function rig() {
  const calls = [];
  const audio = {
    ac: { currentTime: 0 },
    buffers: { "cue-twin": true },
    play(name, level, rate, loop, time, bus, pan) {
      assert.ok(weaponCues[name.slice(4)]);
      const call = {
        name,
        level,
        time,
        pan,
        loop,
        src: {
          stop(t) {
            call.stop = t;
          },
        },
        gain: { cancelScheduledValues() {}, setTargetAtTime() {} },
      };
      calls.push(call);
      return call;
    },
  };
  return {
    audio,
    calls,
    send: (key, e = {}, now = 0) => weaponSound(audio, key, e, now, 1),
  };
}

test("effects bank fits the web build and extracts independent stereo cues at device rate", () => {
  assert.ok(
    statSync(new URL("../src/weapon-events.mp3", import.meta.url)).size <
      350000,
  );
  const rate = 44100;
  const buffer = (numberOfChannels, n, sampleRate) => {
    const data = Array.from(
      { length: numberOfChannels },
      () => new Float32Array(n),
    );
    return {
      numberOfChannels,
      duration: n / sampleRate,
      sampleRate,
      getChannelData: (i) => data[i],
    };
  };
  const ac = { createBuffer: buffer };
  assert.equal(decodeCues(ac, buffer(2, rate, rate)), undefined);
  assert.equal(decodeCues(ac, buffer(2, 13.14 * rate, rate)), undefined);
  assert.equal(
    decodeCues(ac, buffer(2, Math.round(15.768 * rate), rate)),
    undefined,
  );
  const bank = buffer(2, Math.round(28.028 * rate), rate);
  let end = 0;
  for (const [start, length] of Object.values(weaponCues)) {
    assert.ok(start - end > 0.04);
    end = start + length;
    assert.ok(end <= bank.duration);
    bank.getChannelData(1)[Math.round(start * rate)] = 1;
  }
  const sounds = decodeCues(ac, bank);
  for (const [key, [, duration]] of Object.entries(weaponCues)) {
    const cue = sounds["cue-" + key];
    assert.equal(cue.getChannelData(0).length, Math.round(rate * duration));
    assert.equal(cue.getChannelData(1)[0], 1);
  }
});
test("misses play only a launch, paired guns fire once and repeated pellet hits share one contact", () => {
  const { send, calls } = rig();
  for (const side of [-1, 1]) send("twin", { side });
  send("scatter");
  assert.deepEqual(
    calls.map((x) => x.name),
    ["cue-twin", "cue-scatter"],
  );
  const c = {};
  for (let i = 0; i < 11; i++)
    send("strike", { kind: "scatter", c, distance: 34.3, lateral: -2 });
  assert.equal(calls.length, 3);
  assert.ok(Math.abs(calls[2].time - 0.1) < 1e-6 && calls[2].pan < 0);
  send("strike", { kind: "scatter", c: {} });
  assert.equal(calls.length, 4);
});
test("three-stage cannon and four-missile salvo share only one long tail per volley", () => {
  const { send, calls } = rig();
  for (let pulseIndex = 0; pulseIndex < 3; pulseIndex++) {
    send("shell", { pulseIndex }, pulseIndex * 0.2);
    send("detonate", { kind: "shell", pulseIndex }, pulseIndex * 0.2);
  }
  assert.deepEqual(
    calls.map((x) => x.name),
    [
      "cue-shell0",
      "cue-burst0",
      "cue-shell1",
      "cue-burst0",
      "cue-shell2",
      "cue-burst2",
    ],
  );
  for (let i = 0; i < 4; i++)
    send(
      "detonate",
      { kind: "rocket", special: "swarm", pulseIndex: 2 },
      1 + i * 0.01,
    );
  assert.equal(calls.filter((x) => x.name === "cue-swarmBurst2").length, 1);
  assert.ok(calls[9].level < calls[6].level * 0.25);
  assert.equal(send("detonate", { kind: "rocket", dist: 12 }), true);
  assert.equal(calls.at(-1).name, "cue-rocketHit");
});
test("jet stops without another tick and rival jets do not renew player loops", () => {
  const { audio, send, calls } = rig();
  const owner = {};
  for (let i = 0; i < 10; i++) {
    audio.ac.currentTime = i * 0.08;
    send("flame", {}, i * 0.08);
    rivalShot(audio, { kind: "flame", owner }, 10, 0.4);
  }
  assert.equal(calls.length, 2);
  assert.ok(calls[0].loop && calls[0].stop < 1.3);
  assert.equal(calls[1].pan, 0.4);
  send("flame", {}, 1.4);
  assert.equal(calls.length, 3);
});
test("pulse plays individual rounds and the tail follows the final hit even after a miss", () => {
  const { audio, send, calls } = rig();
  for (let pulseIndex = 0; pulseIndex < 3; pulseIndex++) {
    send("pulse", { pulseIndex }, pulseIndex * 0.12);
    if (pulseIndex !== 1)
      send(
        "strike",
        { kind: "pulse", pulseIndex, distance: 12 },
        pulseIndex * 0.12 + 0.101,
      );
  }
  assert.deepEqual(
    calls.map((x) => x.name),
    [
      "cue-pulse0",
      "cue-pulseHit0",
      "cue-pulse1",
      "cue-pulse2",
      "cue-pulseHit2",
    ],
  );
  assert.ok(Math.abs(calls[4].time - (0.341 + 12 / 343)) < 1e-6);
  assert.equal(
    rivalShot(audio, { kind: "pulse", pulseIndex: 1 }, 9, 0.5),
    true,
  );
  assert.equal(calls[5].name, "cue-pulse1");
});
test("gun cadence stays event-driven and A-10 impacts remain independent", () => {
  const { send, calls } = rig();
  for (let i = 0; i < 10; i++) send("gun", {}, i * 0.093);
  assert.equal(calls.length, 10);
  assert.equal(calls[9].name, "cue-gun0");
  assert.equal(calls[8].time, 8 * 0.093);
  assert.equal(send("strike", { kind: "gun", special: "avenger" }), false);
  assert.equal(send("strike", { kind: "gun" }), true);
  assert.equal(calls.at(-1).name, "cue-gunHit0");
});
test("rocket launches and detonations are separate, with no duplicate impact", () => {
  const { send, calls } = rig();
  send("rocket");
  send("strike", { kind: "rocket" });
  assert.equal(calls.length, 1);
  send("detonate", { kind: "rocket", dist: 34.3, lateral: -4 });
  assert.deepEqual(
    calls.map((x) => x.name),
    ["cue-rocket", "cue-rocketHit"],
  );
  assert.equal(send("strike", { kind: "rocket", special: "swarm" }), false);
});
test("retained sounds, A-10 and missing bank fall back to the existing graph", () => {
  const { audio, send, calls } = rig();
  for (const key of ["rail", "laser", "avenger", "prism"]) {
    assert.equal(send(key), false);
    assert.equal(send("strike", { kind: key }), false);
  }
  assert.equal(
    rivalShot(audio, { special: "avenger", kind: "gun" }, 1, 0),
    false,
  );
  audio.buffers = {};
  for (const key of [
    "twin",
    "scatter",
    "flame",
    "shell",
    "swarm",
    "pulse",
    "gun",
    "rocket",
  ])
    assert.equal(send(key), false);
  assert.equal(calls.length, 0);
});
