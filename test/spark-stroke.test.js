import test from "node:test";
import assert from "node:assert/strict";
import { Vector3 as V } from "three";
import { drawSpark, flySpark } from "../src/spark-stroke.js";
import { Race } from "../src/race.js";

const surface = { p: new V(), u: new V(0, 1, 0), f: new V(0, 0, 1) };
const track = { at: () => surface };
const spark = () => ({
  p: new V(0.3, 2, 0),
  v: new V(2, 4, 32),
  s: 0,
  life: 0.54,
  t: 0,
  k: 0.35,
  type: "spark",
});

test("air drag and gravity agree at 30 and 120 Hz away from contact", () => {
  const a = spark(),
    b = spark();
  for (let i = 0; i < 12; i++) flySpark(a, 1 / 30, track);
  for (let i = 0; i < 48; i++) flySpark(b, 1 / 120, track);
  assert.ok(a.p.distanceTo(b.p) < 1e-9 && a.v.distanceTo(b.v) < 1e-9);
  assert.ok(a.v.z < 32 && a.v.y < 0);
  assert.equal(a.s, a.p.z);
});

test("banked contact cools the particle while a gap lets it fall", () => {
  const road = { ...surface, u: new V(0.6, 0.8, 0) };
  for (const gap of [true, false]) {
    const b = spark();
    b.p.copy(road.u).multiplyScalar(0.04);
    b.v.copy(road.u).multiplyScalar(-3);
    flySpark(b, 1 / 30, { at: () => ({ ...road, gap }) });
    if (gap) {
      assert.ok(b.p.dot(road.u) < 0 && b.v.dot(road.u) < 0);
      assert.equal(b.heat, undefined);
    } else {
      assert.ok(Math.abs(b.p.dot(road.u) - 0.022) < 1e-6);
      assert.ok(b.v.dot(road.u) > 0 && b.v.length() < 3 && b.heat < 1);
    }
  }
});

test("shutter travel is bounded, cools and skips expired particles", () => {
  for (const type of ["pickup", "spark"]) {
    const b = spark();
    b.type = type;
    if (type === "pickup") b.tint = 0x44beff;
    b.v.multiplyScalar(100);
    const calls = [];
    const stamp = (_, p, v, x, y, z, c) => {
      calls.push([x, z, c.clone()]);
    };
    drawSpark(b, stamp);
    b.t = b.life * 0.94;
    drawSpark(b, stamp);
    b.t = b.life;
    drawSpark(b, stamp);
    assert.equal(calls.length, 2);
    assert.ok(calls[0][1] <= (type === "pickup" ? 0.35 : 0.56));
    assert.ok(calls[0][0] > calls[1][0] && calls[0][2].b > calls[1][2].b);
  }
});

test("pickup events keep the original pad through a lap wrap", () => {
  const c = { lap: 2, s: 1012, x: 1, id: 1, kit: 0, boost: 0 };
  for (const type of ["weapon", "shield"]) {
    const pad = { type, s: 12, x: 0, taken: [], ready: 0, weapon: 2 };
    const events = [];
    Race.prototype.collect.call(
      {
        pads: [pad],
        t: 20,
        track: { length: 1000 },
        crate: () => 3,
        emit: (event, data) => events.push({ event, data }),
      },
      c,
      1011,
    );
    assert.equal(events.length, 1);
    assert.equal(events[0].data.pad, pad);
    assert.equal(events[0].event, "pickup");
  }
});
