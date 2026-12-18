import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race } from "../src/race.js";
import { roadMesh } from "../src/road.js";
import { stuntHint } from "../src/stunts.js";

function tryJump(id, speed, lap = 1) {
  const t = new Circuit(id);
  const events = [];
  const g = new Race(t, 0, (type, e) => {
    if (type === "land" || type === "recover")
      events.push({ type, distance: e.distance });
  });
  g.t = 1;
  const c = g.player;
  const lip = t.stunt.start + (lap - 1) * t.length;
  Object.assign(c, { s: lip - 0.1, x: 0, v: speed, boost: 30, lap });
  assert.ok(stuntHint(t, c));
  let height = 0,
    launchBoost;
  for (let i = 0; i < 550 && !events.length; i++) {
    g.advance(c, 0.01, { gas: true });
    if (c.flight) launchBoost ??= c.boost;
    height = Math.max(height, c.air);
  }
  assert.equal(events.length, 1);
  assert.equal(c.air, 0);
  assert.equal(c.flight, null);
  return { height, event: events[0], c, lip, launchBoost };
}
test("Speed affects airtime, clearance and the landing bonus on each lap", () => {
  const short = tryJump(0, 40),
    long = tryJump(0, 60, 2);
  assert.ok(
    long.height > short.height && long.event.distance > short.event.distance,
  );
  const jump = tryJump(5, 40, 3);
  assert.equal(jump.event.type, "land");
  assert.ok(jump.event.distance > 26);
  assert.equal(jump.c.boost, jump.launchBoost + 15);
  assert.equal(jump.c.lap, 3);
  for (const [id, limit] of [
    [5, 100],
    [0, 132],
  ]) {
    const fast = tryJump(id, 112);
    assert.equal(fast.event.type, "land");
    assert.ok(fast.event.distance < limit);
  }
});
test("The 26 m opening has no road triangles and misses rewind within the current lap", () => {
  const track = new Circuit(5);
  const s = track.stunt.start;
  const mesh = roadMesh(track, null, s, s + 26);
  assert.equal(mesh.geometry.index.count, 0);
  const miss = tryJump(5, 18, 2);
  assert.equal(miss.event.type, "recover");
  assert.equal(miss.c.s, miss.lip - 54);
  assert.ok(miss.c.ghost > 0);
  assert.equal(miss.c.boost, miss.launchBoost);
});
test("Loop surface stays continuous through both verticals and the inverted crest", () => {
  const track = new Circuit(1);
  const { start, span } = track.stunt;
  const g = new Race(track);
  assert.ok(track.at(start + span * 0.5).u.y < -0.99);
  // Sideways travel through the helix leaves an 8.4 degree inclination.
  assert.ok(track.at(start + span * 0.25).f.y > 0.985);
  assert.ok(track.at(start + span * 0.75).f.y < -0.985);
  assert.ok(track.at(start).p.distanceTo(track.at(start + span).p) > 24);
  for (let i = start - 5; i < start + span + 5; i++) {
    const f = track.at(i);
    assert.ok(f.u.dot(track.at(i + 1).u) > 0.99);
    assert.ok(f.r.dot(track.at(i + 1).r) > 0.99);
    assert.ok(Math.abs(f.r.dot(f.f)) < 0.003);
  }
  g.t = 2;
  Object.assign(g.player, { s: start + 1, v: 8, x: 0 });
  for (let i = 0; i < 700; i++) g.advance(g.player, 0.01, { brake: true });
  assert.ok(g.player.s > start + span);
  assert.equal(g.player.inLoop, false);
});
