import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race } from "../src/race.js";
import { fleet, avoidTraffic, stepTraffic } from "../src/civilian.js";
import { civilianBody } from "../src/motorpool.js";
import { trafficMix } from "../src/acoustics.js";
import { contactPlane } from "../src/motion.js";

test("30 unranked vehicles inherit half the selected, equipped car's speed and durability", () => {
  const course = new Circuit(2);
  for (let kit = 0; kit < 8; kit++) {
    const r = new Race(course, kit, undefined, () => 0.5, 3, {
      engine: "engine-4",
      armor: "armor-1",
    });
    assert.equal(r.cars.length, 8);
    assert.equal(r.order.length, 8);
    assert.equal(r.traffic.length, 30);
    assert.equal(new Set(r.traffic.map((c) => c.name)).size, 30);
    assert.equal(r.traffic.filter((c) => c.dir === 1).length, 15);
    for (const c of r.traffic) {
      assert.equal(c.top * 2, r.player.top);
      assert.equal(c.hp, c.maxHP);
      assert.equal(c.hp * 2, r.player.maxHP);
      assert.ok(Math.abs(r.gap(r.player, c)) > 100);
      assert.ok(c.v * c.dir > 0);
      assert.ok(c.x * c.dir > 0);
      assert.equal(r.vehicles[c.id], c);
      assert.ok(trafficMix(r.player, c, 12).pitch > 0);
    }
    const positions = r.traffic.map((c) => c.s);
    r.step(0.01, { gas: true });
    assert.deepEqual(
      r.traffic.map((c) => c.s),
      positions,
    );
  }
});

test("Traffic respects tapered lanes, speed limits, stunt clearance and lap seams on all six circuits", () => {
  for (let id = 0; id < 6; id++) {
    const r = new Race(new Circuit(id), 0, undefined, () => 0.31);
    for (const a of r.cars) a.finish = 1;
    const crossings = new Set();
    for (let i = 0; i < 6000; i++) {
      const s = r.traffic[0].s;
      stepTraffic(r, 0.02);
      if (r.traffic[0].s < s) crossings.add("forward");
      if (r.traffic[1].s < 1) crossings.add("reverse");
      if (i % 10) continue;
      for (const c of r.traffic) {
        const f = r.track.at(c.s);
        assert.ok(c.v * c.dir >= 0 && Math.abs(c.v) <= c.top);
        assert.ok(
          Math.abs(c.x + f.works / 2) + c.halfWidth <=
            9.31 + f.widthDelta - Math.abs(f.works) / 2,
        );
        assert.ok((c.x + f.works / 2) * c.dir > 0);
        assert.ok(Number.isFinite(c.yaw));
        if (f.loop || f.ramp || f.gap || f.landing)
          assert.ok(c.ghost && c.alpha === 0);
      }
    }
    assert.equal(crossings.size, 2);
  }
});

test("Head-on traffic damages racers and NPCs once, interrupts pursuit, and a wreck returns away from the player", () => {
  const r = new Race(new Circuit(2), 0, undefined, () => 0);
  const p = r.player,
    c = r.traffic[1];
  r.t = 7;
  Object.assign(c, { s: 7, x: -2.6, v: -30 });
  Object.assign(p, { s: 2.2, x: -2.6, v: 63 });
  assert.ok(avoidTraffic(r, p, -2.6) > -1);
  stepTraffic(r, 0.01);
  assert.ok(r.touched && p.hp < p.maxHP && c.hp < c.maxHP && p.v < 63);
  const hp = p.hp;
  stepTraffic(r, 0.01);
  assert.equal(p.hp, hp);
  r.hit(c, c.hp, "front", p);
  assert.ok(c.dead);
  assert.equal(p.destroyed, 0);
  p.finish = 1;
  for (let i = 0; i < 260; i++) stepTraffic(r, 0.01);
  assert.ok(!c.hp && c.ghost);
  for (let i = 0; i < 1200; i++) stepTraffic(r, 0.01);
  assert.equal(c.hp, c.maxHP);
  assert.ok(!c.dead && !c.ghost);
  assert.equal(r.results.length, 0);
});

test("Bus and saloon use different contact lengths and gunfire sees oncoming traffic across multiple laps", () => {
  const r = new Race(new Circuit(2), 0, undefined, () => 0);
  const bus = r.traffic.find((c) => c.spec.style === "bus");
  const small = r.traffic.find((c) => c.spec.style === "hatch");
  const p = r.player;
  assert.ok(contactPlane(p, bus, 0, 7));
  assert.equal(contactPlane(p, small, 0, 7), null);
  r.t = 5;
  p.s = r.track.length * 2 - 4;
  Object.assign(bus, { s: 24, v: -18, x: p.x, dir: -1, yaw: Math.PI });
  const aim = r.pos(bus).sub(r.muzzle(p, p.barrel)).normalize();
  assert.equal(r.sight(aim), bus);
  assert.ok(r.fire(p, aim));
  for (let step = 0; step < 24; step++) r.projectiles(0.01);
  assert.ok(bus.hp < bus.maxHP);
  assert.equal(p.destroyed, 0);
});

test("All civilian meshes have finite indexed geometry, separate fine detail, tyres and animated parts", () => {
  let bytes = 0;
  let near = 0;
  let distant = 0;
  for (const spec of fleet) {
    const geo = civilianBody(spec);
    const { position, surfaceKind, axle } = geo.attributes;
    for (const a of Object.values(geo.attributes)) {
      assert.equal(a.count, position.count);
      assert.ok(a.array.every(Number.isFinite), spec.name);
    }
    assert.ok(geo.index.array.every((i) => i < position.count));
    // The damage shader shares the position buffer under the "skin" name.
    for (const a of new Set([...Object.values(geo.attributes), geo.index]))
      bytes += a.array.byteLength;
    assert.equal(geo.userData.near + geo.userData.distant, geo.index.count);
    near += geo.userData.near;
    distant += geo.userData.distant;
    assert.ok(
      geo.userData.distant > 0 && geo.userData.distant < geo.index.count,
    );
    for (const kind of [0, 1, 2, 3, 4, 5, 6, 8])
      assert.ok(surfaceKind.array.includes(kind), spec.name + " " + kind);
    assert.ok(axle.array.some((v, i) => i % 3 === 0 && v === 1));
    if (spec.style === "mixer")
      assert.ok(axle.array.some((v, i) => i % 3 === 0 && v === 2));
    geo.computeBoundingBox();
    assert.ok(geo.boundingBox.min.y > -0.01 && geo.boundingBox.min.y < 0.01);
    assert.ok(geo.boundingBox.max.y >= spec.height - 0.12);
    geo.dispose();
  }
  assert.ok(bytes < 24 * 1024 * 1024, `Fleet geometry uses ${bytes} bytes`);
  assert.ok(distant < near * 0.35);
});
