import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  profiles,
  demand,
  prepareEngines,
  mixEngine,
  mixTyres,
} from "../src/engine-voice.js";
import {
  wallPath,
  mixTraffic,
  sprayPressure,
  panelResponse,
} from "../src/acoustics.js";
import { kits } from "../src/race.js";
import { gearbox } from "../src/drivetrain.js";

test("all kits have independent encoded banks and follow the drivetrain through shifts", () => {
  assert.equal(profiles.length, kits.length);
  const banks = new Set();
  for (const [i, m] of profiles.entries()) {
    const file = readFileSync(
      new URL("../src/engine/bank-" + i + ".mp3", import.meta.url),
    );
    assert.ok(file.length > 180000);
    banks.add(file.toString("base64", 3000, 4200));
    assert.ok(m.idle < m.mid && m.mid < m.high && m.high < m.limit);
    const c = {
      kit: i,
      top: kits[i][2],
      v: 0,
      gear: 1,
      shift: 0,
      rev: 0.115,
      throttle: 0,
      scrub: 0,
    };
    assert.equal(demand(c, m, 0), m.idle);
    c.throttle = 1;
    let last = 0,
      changes = 0;
    for (let j = 0; j < 1200; j++) {
      c.shift = Math.max(0, c.shift - 1 / 60);
      c.v = (c.top * (j < 600 ? j : 1200 - j)) / 600;
      c.braking = j >= 600;
      const change = gearbox(c, 1 / 60);
      const rpm = demand(c, m, 0);
      assert.ok(rpm >= m.idle && rpm <= m.limit);
      if (change) {
        changes++;
        assert.equal(Math.sign(last - rpm), change);
      }
      last = rpm;
    }
    assert.equal(changes, 10);
  }
  assert.equal(banks.size, kits.length);
});
test("the nearest wall returns sooner and louder than the opposite wall", () => {
  const near = wallPath(6, 1, 11),
    far = wallPath(6, -1, 11);
  assert.ok(near.lag < far.lag && near.gain > far.gain);
  assert.deepEqual(near, wallPath(-6, -1, 11));
  assert.ok(wallPath(14, 1, 11).lag > 0);
});

function graph() {
  const stops = [];
  const param = () => ({
    setTargetAtTime(...args) {
      args.forEach((v) => assert.ok(Number.isFinite(v)));
    },
    exponentialRampToValueAtTime(v, t) {
      assert.ok(v > 0 && Number.isFinite(t));
    },
  });
  const node = () => ({
    connect() {},
    start() {},
    stop(t) {
      stops.push(t);
    },
    gain: param(),
    pan: param(),
    playbackRate: param(),
    frequency: param(),
    Q: param(),
  });
  return {
    stops,
    banks: [],
    buffers: { jet: {} },
    s: {},
    ac: {
      createBufferSource: node,
      createOscillator: node,
      createGain: node,
      createBiquadFilter: node,
      createStereoPanner: node,
    },
    fx: node(),
    play(key, level, rate) {
      assert.ok(Number.isFinite(rate));
      return { src: node(), gain: param() };
    },
    traffic: [],
    room: {
      gain: param(),
      tone: param(),
      early: [0, 1].map(() => ({
        delay: param(),
        volume: param(),
        level: 0.5,
      })),
    },
  };
}

test("contact sound follows the actual hit, including centre, rather than the recoil", () => {
  const event = {
    c: { id: 0, halfWidth: 1, mass: 1, hitSide: 1 },
    part: "left",
    amount: 4,
  };
  const left = panelResponse(event, 1);
  assert.ok(left.pan < 0);
  assert.equal(panelResponse({ ...event, impactX: 0 }, 1).pan, 0);
  assert.equal(panelResponse({ ...event, impactX: 1 }, 1).pan, -left.pan);
  const remote = { ...event, c: { ...event.c, id: 1 }, lateral: 6 };
  assert.ok(panelResponse(remote, 1).pan > 0);
  assert.ok(panelResponse({ ...remote, lateral: -6 }, 1).pan < 0);
});

test("a heavy truck rings lower and rapid hits do not stack full strength", () => {
  const event = { c: { id: 0, mass: 1 }, amount: 7, part: "rear", impactX: 0 };
  const first = panelResponse(event, 1);
  assert.ok(
    panelResponse({ ...event, c: { id: 0, mass: 1.64 } }, 1).frequency <
      first.frequency,
  );
  assert.ok(
    panelResponse({ ...event, part: "hood" }, 1).frequency > first.frequency,
  );
  assert.ok(panelResponse(event, 0.06).recovery < first.recovery);
  assert.ok(panelResponse({ ...event, amount: 18 }, 1).energy > first.energy);
});
test("engine and tyre sources stop on a swap or pause, including a spooled turbo", () => {
  const audio = graph();
  audio.banks = Array.from({ length: 9 }, (_, i) =>
    Array(i === 8 ? 3 : 5).fill({}),
  );
  const p = {
    kit: 2,
    shift: 0,
    x: 0,
    v: 43,
    scrub: 0.2,
    throttle: 1,
    rev: 0.71,
    thrust: 0,
  };
  for (let j = 0; j < 80; j++) {
    p.throttle = +(j < 50);
    p.braking = !p.throttle;
    assert.ok(mixEngine(audio, p, j / 60, j / 60));
    mixTyres(audio, p, 2, false, j / 60);
  }
  assert.ok(audio.voice.rpm > 1000);
  // The standalone bypass hiss has already scheduled its own stop.
  assert.equal(audio.stops.length, 1);
  audio.stops.length = 0;
  p.kit = 1;
  mixEngine(audio, p, 2, 2);
  assert.equal(audio.stops.length, 7);
  mixEngine(audio, null, 3, 3);
  mixTyres(audio, null, 2, false, 3);
  assert.equal(audio.stops.length, 15);
  assert.equal(audio.voice, null);
  assert.equal(audio.tyres, null);
});
test("rival playback changes from fallback to loaded bank and releases on leaving range", () => {
  const audio = graph(),
    p = { v: 64, side: 0, x: 0, s: 0 };
  const r = { ...p, gear: 4, rev: 0.83, throttle: 0.6, kit: 3, x: 1 };
  const g = {
    vehicles: [p, r],
    player: p,
    track: { id: 0, length: 900, at: () => ({}) },
    t: 1,
    gap: () => 9,
  };
  mixTraffic(audio, g, true, 1);
  audio.banks[3] = Array(5).fill({});
  mixTraffic(audio, g, true, 2);
  assert.equal(audio.traffic[1].key, "drive3");
  mixTraffic(audio, null, false, 3);
  assert.equal(audio.stops.length, 2);
});
test("a missing drivetrain download leaves the older engine available", async () => {
  const audio = graph();
  await prepareEngines(audio, async () => {
    throw Error("offline");
  });
  assert.equal(mixEngine(audio, { kit: 0 }, 0, 0), false);
});

test("spray follows the wet wake of a grounded rival and retires with the race", () => {
  assert.ok(sprayPressure(4, 0, 65) > sprayPressure(12, 0, 65));
  assert.equal(sprayPressure(-3, 0, 50), 0);
  assert.equal(sprayPressure(6, 0, 4), 0);
  const audio = graph();
  audio.banks[8] = [{}, {}, {}];
  const p = { v: 55, side: 0, x: 0, s: 0, scrub: 0 };
  const r = { ...p, gear: 4, rev: 0.83, throttle: 0.6, kit: 3, x: 2 };
  const g = {
    vehicles: [p, r],
    player: p,
    track: { id: 2, length: 900, at: () => ({}) },
    t: 1,
    gap: () => 7,
  };
  mixTraffic(audio, g, true, 1);
  assert.ok(audio.sprayLeft < audio.sprayRight);
  mixTyres(audio, p, 2, false, 1);
  const pair = audio.spray;
  assert.equal(pair.length, 2);
  r.x = -2;
  mixTraffic(audio, g, true, 2);
  assert.ok(audio.sprayLeft > audio.sprayRight);
  mixTyres(audio, p, 2, false, 2);
  assert.equal(audio.spray, pair);
  r.flight = {};
  mixTraffic(audio, g, true, 3);
  assert.equal(audio.sprayLeft + audio.sprayRight, 0);
  mixTyres(audio, null, 2, false, 4);
  assert.equal(audio.spray, null);
  assert.equal(audio.stops.length, 5);
});
