import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race, rechargeRockets, rocketReload } from "../src/race.js";
import { stuntBuffers, mixStunt, stuntCue } from "../src/stunt-sound.js";
import { stuntCamera } from "../src/stunt-camera.js";
import { cutProfile, relief, engineering } from "../src/trackside.js";
import { spans } from "../src/regions.js";

test("Three consecutive launches, a serial loader and an unchanged AI cooldown", () => {
  const t = new Circuit(0),
    g = new Race(t, 0),
    c = g.player;
  const f = t.at(c.s).f;
  g.t = 1;
  assert.equal(g.fire(c, f.clone().negate(), true), false);
  assert.deepEqual([c.rocket, c.rockets], [0, 3]);
  assert.ok(g.fire(c, f, true));
  rechargeRockets(c, 2);
  for (let n = 1; n >= 0; n--) {
    assert.ok(g.fire(c, f, true));
    assert.deepEqual([c.rocket, c.rockets], [rocketReload - 2, n]);
  }
  assert.equal(g.fire(c, f, true), false);
  assert.equal(g.bullets.length, 3);
  rechargeRockets(c, rocketReload - 2 + 0.15);
  assert.equal(c.rockets, 1);
  assert.ok(Math.abs(c.rocket - (rocketReload - 0.15)) < 1e-8);
  assert.ok(g.fire(c, f, true));
  for (let i = 0; i < (3 * rocketReload - 0.15) * 120; i++)
    rechargeRockets(c, 1 / 120);
  assert.deepEqual([c.rocket, c.rockets], [0, 3]);
  const bot = g.cars[1];
  bot.rocket = 13;
  rechargeRockets(bot, rocketReload * 2);
  assert.equal(bot.rocket, 2);
  rechargeRockets(bot, 3);
  assert.equal(bot.rocket, 0);
});

test("Loop cues stay in order each lap and side camera blends away before touchdown", () => {
  for (const id of [0, 1, 5]) {
    const t = new Circuit(id),
      st = t.stunt,
      events = [];
    const g = new Race(t, 0, (k, e) => {
      if (["launch", "land", "loop", "inverted", "loopExit"].includes(k))
        events.push([k, e.impact]);
    });
    g.t = 10;
    for (const lap of [0, 1]) {
      const c = g.player,
        start = lap * t.length + st.start;
      Object.assign(c, { s: start - 1, x: 0, v: 53, lap: lap + 1 });
      const initial = events.length;
      let maxRoll = 0,
        last;
      for (let i = 0; i < 1000; i++) {
        g.advance(c, 1 / 120, { gas: true });
        const frame = t.at(c.s),
          pos = g.pos(c, 0),
          eye = pos.clone(),
          aim = pos.clone();
        const cam = stuntCamera(t, c, frame, pos, eye, aim, 1.38);
        if (events.length - initial === (id === 1 ? 3 : 2)) break;
        last = cam?.roll ?? 0;
        maxRoll = Math.max(maxRoll, Math.abs(last));
        assert.ok(Number.isFinite(eye.y + aim.y));
      }
      assert.deepEqual(
        events.slice(initial).map((x) => x[0]),
        id === 1 ? ["loop", "inverted", "loopExit"] : ["launch", "land"],
      );
      if (id !== 1) assert.ok(events.at(-1)[1] > 0.15 && events.at(-1)[1] <= 1);
      assert.ok(maxRoll > 0.025);
      assert.equal(last, 0);
    }
  }
});

test("Separate road and gravel contacts, stereo wind and one continuous air voice", () => {
  const ac = {
    sampleRate: 48000,
    currentTime: 0,
    createBuffer(n, length) {
      const channels = Array.from(
        { length: n },
        () => new Float32Array(length),
      );
      return { numberOfChannels: n, getChannelData: (i) => channels[i] };
    },
  };
  const buffers = stuntBuffers(ac);
  for (const b of Object.values(buffers)) {
    const data = b.getChannelData(0);
    assert.ok(data.every((v) => Number.isFinite(v) && Math.abs(v) < 1));
    assert.ok(data.some((v) => Math.abs(v) > 0.17));
  }
  assert.equal(buffers.rushAir.numberOfChannels, 2);
  const silent = { setTargetAtTime() {} },
    log = [];
  let stops = 0;
  const audio = {
    ac,
    play(name) {
      log.push(name);
      return {
        gain: silent,
        src: {
          playbackRate: silent,
          stop() {
            stops++;
          },
        },
      };
    },
  };
  const c = { v: 59, mass: 1, flight: { vy: 12 } };
  for (const dirt of [true, false])
    stuntCue(audio, "land", { c, dirt, impact: 0.77 });
  assert.deepEqual(log, [
    "strut",
    "grit",
    "strut",
    "grit",
    "strut",
    "bite",
    "strut",
    "bite",
  ]);
  for (let i = 0; i < 30; i++) mixStunt(audio, { player: c }, true, i / 60);
  mixStunt(audio, null, false, 0.5);
  assert.equal(stops, 1);
  assert.equal(log.filter((n) => n === "rushAir").length, 1);
});

test("Cut banks stay welded at the verge and outer seam, structures clear the driving surface", () => {
  for (let id = 0; id < 6; id++) {
    const track = new Circuit(id),
      profile = cutProfile(track, spans[id]);
    assert.ok(profile.cuts.size);
    const p = (s, x, y) => ({ s, x, y });
    const furnish = engineering(track, profile, {
      p,
      quad: (_, a, b, c, d) =>
        [a, b, c, d].forEach((pt) => {
          assert.ok(Number.isFinite(pt.s + pt.x + pt.y));
          assert.ok(Math.abs(pt.x) > 8.22 || pt.y < 0 || pt.y > 7.1);
        }),
      slab(s, x, y, w, h) {
        assert.ok(Math.abs(x) - w / 2 > 8.22 || y + h <= 0 || y > 7.1);
      },
    });
    for (let s = 0; s < track.length; s++) {
      const f = track.at(s);
      furnish(s, f);
      for (const data of profile.profiles) {
        if (f.deck || f.cave || f.ramp || f.landing || f.gap || f.works)
          assert.equal(data[s], 0);
        assert.equal(relief(id, data, s, 0), 0);
        assert.equal(relief(id, data, s, id === 3 || id === 5 ? 6 : 8), 0);
      }
    }
  }
});
