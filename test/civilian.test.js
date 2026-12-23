import { tessellation } from "../src/device.js";
import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race } from "../src/race.js";
import { fleet, avoidTraffic, stepTraffic } from "../src/civilian.js";
import { civilianBody } from "../src/motorpool.js";
import { trafficMix } from "../src/acoustics.js";
import { contactPlane } from "../src/motion.js";

test("Racers gain 50% base HP while all 18 traffic vehicles lose 30% of their previous HP", () => {
  const base = [270, 373, 220, 186, 239, 251, 486, 294];
  const course = new Circuit(2);
  const seen = new Set();
  for (let kit = 0; kit < 8; kit++) {
    const r = new Race(course, kit, undefined, () => kit / 8, 3, {
      engine: "engine-4",
      armor: "armor-1",
    });
    assert.equal(r.cars.length, 8);
    assert.equal(r.player.maxHP, base[kit] * 1.5 + 25);
    const stock = new Race(course, kit);
    for (const car of stock.cars) assert.equal(car.hp, base[car.kit] * 1.5);
    assert.equal(stock.traffic[0].hp, base[kit] * 0.25 * 0.7);
    assert.equal(r.order.length, 8);
    assert.equal(r.traffic.length, 18);
    assert.equal(new Set(r.traffic.map((c) => c.name)).size, 18);
    assert.equal(r.traffic.filter((c) => c.dir === 1).length, 9);
    assert.equal(r.traffic.filter((c) => c.dir === -1).length, 9);
    assert.ok(course.groundAt(r.traffic.at(-1).s) > course.sky.leave * 0.85);
    for (const c of r.traffic) {
      seen.add(c.spec);
      assert.equal(c.top * 2, r.player.top);
      assert.equal(c.hp, c.maxHP);
      assert.equal(c.hp, (base[kit] + 25) * 0.25 * 0.7);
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
  assert.equal(seen.size, 30);
});

test("Wrecks give timed automatic thrust to the final attacker without draining or stacking nitro", () => {
  const r = new Race(new Circuit(2), 0, undefined, () => 0.5);
  const p = r.player;
  const [first, second, third, fourth, fifth] = r.traffic;
  r.t = 4;
  Object.assign(p, { v: 35, s: 10, boost: 0, x: 0 });
  r.hit(first, first.hp - 1, "rear", r.cars[1]);
  assert.equal(r.cars[1].wreckBoost, 0);
  r.hit(first, 1, "rear", p, null, "gun");
  r.hit(first, 5, "rear", p);
  assert.equal(p.wreckBoost, 1.5);
  r.advance(p, 0.01, {});
  assert.ok(p.turbo && p.v > 35);
  assert.equal(p.boost, 0);
  r.hit(second, second.hp, "front", p);
  assert.ok(p.wreckBoost > 2.9);
  r.hit(third, third.hp, "front", p);
  assert.equal(p.wreckBoost, 3);
  p.boost = 33;
  r.advance(p, 0.01, { boost: true });
  assert.equal(p.boost, 33);
  r.advance(p, 0.01, { brake: true });
  assert.equal(p.turbo, false);
  p.jam = 0.05;
  r.advance(p, 0.01, {});
  assert.equal(p.turbo, false);
  r.hit(fourth, fourth.hp, "front", r.cars[1]);
  assert.equal(r.cars[1].wreckBoost, 1.5);
  for (let i = 0; i < 301; i++) r.advance(p, 0.01, {});
  assert.equal(p.wreckBoost, 0);
  assert.equal(p.turbo, false);
  assert.equal(p.destroyed, 0);
  r.hit(p, p.maxHP * 2, "front", null);
  r.hit(fifth, fifth.hp, "front", p);
  assert.equal(p.wreckBoost, 0);
});

test("A lethal ram keeps forward speed and awards thrust but still costs HP", () => {
  const r = new Race(new Circuit(2), 0, undefined, () => 0);
  const p = r.player,
    c = r.traffic[1];
  r.t = 7;
  Object.assign(c, { s: 7, x: -2.6, v: -30, hp: 1 });
  Object.assign(p, { s: 2.2, x: -2.6, v: 63 });
  stepTraffic(r, 0.01);
  assert.ok(c.dead && p.hp < p.maxHP);
  assert.equal(p.v, 63);
  assert.equal(p.wreckBoost, 1.5);
  r.advance(p, 0.01, {});
  assert.ok(p.v > 63);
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
  Object.assign(c, { s: 6.45, x: -2.6, v: -18 });
  Object.assign(p, { s: 2.2, x: -2.6, v: 24 });
  assert.ok(avoidTraffic(r, p, -2.6) > -1);
  stepTraffic(r, 0.01);
  assert.ok(
    r.touched && p.hp < p.maxHP && c.hp > 0 && c.hp < c.maxHP && p.v < 24,
  );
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
  try {
    // Tablets keep the compact sections and their original memory budget.
    for (const fine of [false, true]) {
      tessellation.fine = fine;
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
        assert.ok(
          geo.boundingBox.min.y > -0.01 && geo.boundingBox.min.y < 0.01,
        );
        assert.ok(geo.boundingBox.max.y >= spec.height - 0.12);
        geo.dispose();
      }
      assert.ok(
        bytes < (fine ? 34 : 24) * 1024 * 1024,
        `Fleet geometry uses ${bytes} bytes`,
      );
      assert.ok(
        distant / 3 < 90000,
        `Distant fleet uses ${distant / 3} triangles`,
      );
      assert.ok(distant < near * 0.35);
    }
  } finally {
    tessellation.fine = true;
  }
});
