import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race } from "../src/race.js";
import { stepTraffic } from "../src/civilian.js";
import { cameraOcclusion, contactPlane } from "../src/motion.js";
function road(course = 2) {
  const r = new Race(new Circuit(course), 0, undefined, () => 0);
  r.t = 7;
  for (const c of r.cars.slice(1)) c.finish = 1;
  return r;
}
test("traffic and visible wrecks stay outside the chassis during the damage timer", () => {
  for (const [id, v, vs] of [
    [1, 63, -30],
    [0, 72, 12],
    [3, 74, -30],
    [1, 24, -18],
    [3, 63, -30],
    [0, 48, 16],
    [1, 12, -9],
    [0, 21, 20],
  ]) {
    const r = road(),
      a = r.player,
      b = r.traffic[id];
    Object.assign(a, { s: 16, x: b.x, v });
    Object.assign(b, { s: 16 + 2.33 + b.halfLength, v: vs });
    let hp;
    for (let i = 0; i < 80; i++) {
      a.s += a.v * 0.01;
      a.x += a.side * 0.01;
      a.side *= 0.963;
      r.t += 0.01;
      stepTraffic(r, 0.01);
      assert.equal(contactPlane(a, b, b.x - a.x, r.gap(a, b)), null);
      if (!i) hp = a.hp;
      assert.equal(a.hp, hp);
    }
    if (v >= 60 && id !== 3) assert.ok(b.dead && r.gap(a, b) < 0);
  }
});
test("recovery preserves distance and avoids a blocked respawn point", () => {
  const r = road(),
    a = r.player,
    b = r.cars[1];
  Object.assign(a, { s: 100, x: 0 });
  Object.assign(b, { s: 100, x: 0, finish: null });
  r.hit(a, a.hp, "front", b);
  r.advance(a, 2.26, {});
  assert.equal(a.s, 100);
  assert.ok(a.ghost > 0);
  assert.equal(contactPlane(a, b, b.x - a.x, r.gap(a, b)), null);
  Object.assign(b, { s: 104, x: a.x, v: 10 });
  r.bump(a, b);
  assert.equal(contactPlane(a, b, b.x - a.x, r.gap(a, b)), null);
  assert.equal(a.hp, a.maxHP);
  assert.equal(b.hp, b.maxHP);
});
test("a passing racer deflects a wreck without moving its respawn point", () => {
  const r = road(),
    a = r.player,
    b = r.cars[1];
  Object.assign(a, { s: 100, x: 0 });
  Object.assign(b, { s: 104, x: 0, finish: null });
  r.hit(b, b.hp, "rear", a);
  r.bump(a, b);
  assert.equal(
    contactPlane(a, b.wreck, b.wreck.x - a.x, r.gap(a, b.wreck)),
    null,
  );
  assert.equal(b.s, 104);
});
test("partly visible traffic is solid and returning traffic waits for space", () => {
  const r = road(0),
    a = r.player,
    b = r.traffic[1];
  b.s = r.track.stunt.start - 96;
  b.ghost = false;
  Object.assign(a, { x: b.x, s: b.s - b.halfLength - 2, v: 30, ghost: 1 });
  stepTraffic(r, 0.01);
  assert.ok(b.alpha > 0 && b.alpha < 1 && !b.ghost);
  assert.equal(contactPlane(a, b, b.x - a.x, r.gap(a, b)), null);
  assert.equal(a.hp, a.maxHP);
  assert.equal(b.hp, b.maxHP);
  b.ghost = true;
  stepTraffic(r, 0.01);
  assert.equal(b.alpha, 0);
  a.s -= 50;
  stepTraffic(r, 0.01);
  assert.ok(b.alpha > 0);
});
test("cars beside the player never trigger the chase camera cutaway", () => {
  assert.equal(cameraOcclusion(2, 0, 1.1), 0);
  assert.equal(cameraOcclusion(5, 2.22, 1.1), 0);
  assert.equal(cameraOcclusion(6, 0, 1.1), 1);
});

test("all eight chassis clear oncoming and slower traffic on every course", () => {
  for (let id = 0; id < 6; id++) {
    const track = new Circuit(id);
    for (let kit = 0; kit < 8; kit++)
      for (const target of [0, 1, 3])
        for (const speed of [30, 60, 84]) {
          const race = new Race(track, kit, undefined, () => 0);
          race.t = 8;
          const a = race.player,
            b = race.traffic[target];
          for (const c of race.cars.slice(1)) c.finish = 1;
          Object.assign(a, { s: 15, x: b.x, v: speed, side: 0 });
          Object.assign(b, {
            s: a.s + 2.325 + b.halfLength + 0.12,
            v: b.dir * 15,
          });
          for (let step = 0; step < 100; step++) {
            race.step(0.01, { gas: true });
            if (step === 0) assert.ok(a.hp < a.maxHP);
            assert.ok(Number.isFinite(a.s + a.x + b.x + b.s));
            if (!b.ghost)
              assert.equal(contactPlane(a, b, b.x - a.x, race.gap(a, b)), null);
          }
          if (b.dir < 0 && a.v > 25) assert.ok(race.gap(a, b) < 0);
        }
  }
});
