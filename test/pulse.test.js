import test from "node:test";
import assert from "node:assert/strict";
import { Race, Circuit, arsenal } from "../src/race.js";
import { pulseBuffers } from "../src/pulse.js";

function fixture() {
  const events = [];
  const g = new Race(
    new Circuit(0),
    7,
    (type, e) => events.push({ type, e }),
    () => 0.5,
  );
  const [p, target, ...rest] = g.cars;
  g.t = 1;
  p.s = 10;
  p.x = 0;
  p.weapon = 7;
  target.s = 26;
  target.x = 0;
  rest.forEach((c) => (c.s += 110));
  const aim = g.pos(target, 0.85).sub(g.muzzle(p, p.barrel));
  const log = (type) => events.filter((v) => v.type === type).map((v) => v.e);
  function tick() {
    g.advance(p, 0.01, {});
    g.projectiles(0.01);
    g.t += 0.01;
  }
  return { g, p, target, aim, tick, log };
}
test("A tap fires three real pulse rounds at 120 ms intervals with one cooldown and one EMP", () => {
  const { g, p, aim, log, tick } = fixture();
  assert.ok(g.fire(p, aim));
  assert.equal(p.gun, 1.15);
  assert.equal(p.heat, arsenal[7].heat);
  for (let i = 1; i <= 55; i++) {
    tick();
    assert.equal(log("shot").length, Math.min(3, 1 + Math.floor(i / 12)));
    assert.equal(g.fire(p, aim), false);
  }
  assert.deepEqual(
    log("shot").map((b) => b.pulseIndex),
    [0, 1, 2],
  );
  assert.deepEqual(
    log("hit").map((e) => e.amount),
    [19, 19, 25],
  );
  assert.deepEqual(
    log("hit").map((e) => e.pulseIndex),
    [0, 1, 2],
  );
  assert.equal(log("jam").length, 1);
  assert.equal(p.pulseBurst, null);
  assert.ok(Math.abs(p.gun - 0.6) < 1e-6);
});
test("The HE cannon fires a salvo of three full shells for one charge of heat", () => {
  const { g, p, target, aim, log, tick } = fixture();
  p.weapon = 6;
  target.hp = target.maxHP = 1000;
  assert.ok(g.fire(p, aim));
  assert.equal(p.gun, 1.83);
  assert.equal(p.heat, arsenal[6].heat);
  assert.equal(g.fire(p, aim), false);
  const fired = [log("shot").length];
  for (let i = 1; i <= 90; i++) {
    tick();
    if (i === 19 || i === 21 || i === 41) fired.push(log("shot").length);
  }
  assert.deepEqual(fired, [1, 1, 2, 3]);
  const direct = log("hit").filter((e) => e.kind === "shell");
  assert.equal(direct.length, 3);
  assert.ok(direct.every((e) => e.amount >= 48));
  assert.equal(log("jam").length, 0);
  assert.equal(p.pulseBurst, null);
});
test("Shields can intercept each pulse independently", () => {
  const { g, p, target, aim, log, tick } = fixture();
  target.shield = 100;
  g.fire(p, aim);
  for (let i = 0; i < 55; i++) tick();
  assert.equal(log("block").length, 3);
  assert.equal(log("jam").length, 0);
  assert.equal(target.shield, 43);
});
test("Death, finish, respawn protection, EMP or a weapon change interrupts pending rounds", () => {
  for (const key of ["dead", "finish", "ghost", "jam", "weapon", "switch"]) {
    const { g, p, aim, log } = fixture();
    g.fire(p, aim);
    if (key === "switch") {
      p.pickupWeapon = 1;
      assert.ok(g.switchWeapon(p));
    } else p[key] = 1;
    g.advancePulse(p, 0.31);
    assert.equal(p.pulseBurst, null, key);
    assert.equal(log("shot").length, 1, key);
  }
});
test("Pulse rounds leave the moving muzzle, respect bends, and stay separate from rockets", () => {
  const { g, p, log } = fixture();
  const side = p.barrel;
  p.heat = 0.85;
  assert.ok(g.fire(p, g.track.at(p.s).f));
  assert.ok(p.hot);
  assert.ok(g.fire(p, g.track.at(p.s).f, true));
  p.s += 15;
  g.advancePulse(p, 0.14);
  const [, rocket, next] = log("shot");
  assert.equal(rocket.pulseIndex, undefined);
  assert.equal(rocket.kind, "rocket");
  assert.ok(next.p.distanceTo(g.muzzle(p, side)) < 1e-6);
  assert.ok(next.d.dot(g.track.at(p.s).f) > 0.9999);
  g.advancePulse(p, 0.16);
  assert.equal(log("shot").length, 4);
  assert.equal(p.pulseBurst, null);
});
test("Pulse and rail sounds have a defined attack, headroom and silent endpoints at both sample rates", () => {
  for (const sampleRate of [44100, 48000]) {
    const buffers = pulseBuffers({
      sampleRate,
      createBuffer(channels, len, rate) {
        assert.equal(rate, sampleRate);
        assert.equal(channels, 1);
        const pcm = new Float32Array(len);
        return { getChannelData: () => pcm };
      },
    });
    for (const key of [
      "pulseLaunch",
      "pulseImpact",
      "pulseTail",
      "railLaunch",
      "railImpact",
      "railEcho",
    ]) {
      const pcm = buffers[key].getChannelData(0);
      assert.ok(pcm.every((x) => Number.isFinite(x) && Math.abs(x) < 0.92));
      assert.ok(pcm[0] === 0 && pcm.at(-1) === 0);
      assert.ok(
        pcm.subarray(0, sampleRate * 0.025).some((x) => Math.abs(x) > 0.5),
      );
    }
  }
});

test("Railgun fires two independent slugs, then restores one cell per interval even while stowed", () => {
  const { g, p, aim, tick, log } = fixture();
  const weapon = arsenal.findIndex((w) => w.kind === "rail");
  p.weapon = weapon;
  assert.ok(g.fire(p, aim));
  assert.equal(p.railCells, 1);
  for (let i = 0; i < 15; i++) tick();
  assert.equal(g.fire(p, aim), false);
  tick();
  const second = g.track.at(p.s).f;
  assert.ok(g.fire(p, second));
  assert.equal(p.railCells, 0);
  assert.ok(Math.abs(p.railTimer - 1.36) < 1e-7);
  assert.ok(!p.hot);
  assert.equal(g.fire(p, second), false);
  assert.ok(g.fire(p, second, true));
  const shots = log("shot").filter((e) => e.kind === "rail");
  assert.equal(shots.length, 2);
  assert.equal(shots[0].side, -shots[1].side);
  assert.equal(shots[1].weapon.power, 51);
  p.weapon = 0;
  for (let i = 0; i < 136; i++) tick();
  assert.equal(p.railCells, 1);
  assert.ok(Math.abs(p.railTimer - 1.52) < 1e-7);
  p.weapon = weapon;
  for (let i = 0; i < 152; i++) tick();
  assert.deepEqual([p.railCells, p.railTimer], [2, 0]);
  p.jam = 1;
  assert.equal(g.fire(p, second), false);
  assert.equal(p.railCells, 2);
});
