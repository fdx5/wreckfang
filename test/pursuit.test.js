import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race } from "../src/race.js";
import { enclosure, trafficMix } from "../src/acoustics.js";
import { fernGeometry, firGeometry } from "../src/woodland.js";
import { readFileSync } from "node:fs";
const track = new Circuit(4);
function setup() {
  const events = [];
  const race = new Race(track, 0, (k) => events.push(k));
  const [p, a] = race.cars;
  Object.assign(p, { s: 118, x: 0, v: 46, boost: 35 });
  Object.assign(a, { s: 130, x: 0, v: 38 });
  return { race, p, a, events };
}
function follow(race) {
  for (let i = 0; i < 25; i++) race.pursuit(1 / 60);
}
test("a clean pass earns a reserve once per opponent per lap and surge only changes manual nitro", () => {
  const { race, p, a, events } = setup();
  follow(race);
  assert.equal(race.tow.ready, true);
  p.x = -3.1;
  for (let i = 0; i < 136; i++) {
    p.s += 8 / 60;
    race.pursuit(1 / 60);
  }
  assert.equal(p.passes, 1);
  assert.equal(p.boost, 60);
  assert.equal(p.surge, 3);
  assert.deepEqual(events, ["overtake"]);
  race.advance(p, 1 / 60, { gas: true });
  assert.equal(p.turbo, false);
  const twin = setup().race;
  Object.assign(twin.player, p, { surge: 0 });
  race.advance(p, 1 / 60, { gas: true, boost: true });
  twin.advance(twin.player, 1 / 60, { gas: true, boost: true });
  assert.ok(p.v > twin.player.v);
  p.x = 0;
  p.s = a.s - 12;
  follow(race);
  assert.equal(race.tow, null);
  p.lap = a.lap = 2;
  p.s += track.length;
  a.s += track.length;
  follow(race);
  assert.equal(race.tow.ready, true);
});
test("contact, timeout, leaving the road and ghosting cancel a pass", () => {
  for (const cause of [
    "bump",
    "timeout",
    "off",
    "ghost",
    "dead",
    "jam",
    "finish",
  ]) {
    const { race, p, a } = setup();
    follow(race);
    if (cause === "bump") {
      p.s = a.s - 0.4;
      race.bump(p, a);
    } else if (cause === "timeout") {
      p.x = 3;
      for (let i = 0; i < 152; i++) race.pursuit(1 / 60);
    } else if (cause === "ghost" || cause === "dead" || cause === "finish")
      a[cause] = 1;
    else p[cause] = 1;
    p.s = a.s + 6;
    race.pursuit(1 / 60);
    assert.equal(p.passes, 0, cause);
    assert.equal(race.tow, null, cause);
  }
});
test("a quick lane change or lapping another car is not a clean overtake", () => {
  const { race, p, a } = setup();
  race.pursuit(0.15);
  p.x = -3;
  race.pursuit(0.1);
  p.s = a.s + 7;
  race.pursuit(0.1);
  assert.equal(p.passes, 0);
  p.x = 0;
  p.s = a.s - 10 + track.length;
  follow(race);
  assert.equal(race.tow, null);
});
test("traffic tracks relative velocity, lateral displacement and acoustic zones", () => {
  const { p, a } = setup();
  a.x = 3;
  const approach = trafficMix(p, a, 12),
    fade = trafficMix(p, a, -12);
  assert.ok(approach.doppler > 1 && fade.doppler < 1);
  assert.ok(approach.pan > 0);
  a.x = -3;
  assert.ok(trafficMix(p, a, 0).pan < -0.7);
  assert.equal(trafficMix(p, a, 67).volume, 0);
  assert.ok(enclosure(track, 400) > enclosure(track, 320));
  assert.equal(enclosure(track, 400), enclosure(track, track.length + 400));
});
test("woodland geometry uses indexed geometry and valid normals and UVs", () => {
  const fern = fernGeometry(
    Uint8Array.from(readFileSync(new URL("../src/fern.bin", import.meta.url)))
      .buffer,
  );
  for (const geo of [...firGeometry(), fern]) {
    const { position, normal, uv } = geo.attributes;
    assert.equal(position.count, normal.count);
    assert.equal(uv.count, position.count);
    assert.ok(Math.max(...geo.index.array) < position.count);
    assert.ok(position.array.every(Number.isFinite));
  }
});
