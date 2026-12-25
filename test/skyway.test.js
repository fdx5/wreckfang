import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  BufferGeometry,
  Float32BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PlaneGeometry,
  Scene,
  Texture,
  Vector3,
} from "three";
import { jetStations, spectacle } from "../src/spectacle.js";
import { skyCamera } from "../src/sky-camera.js";
import { Circuit, Race } from "../src/race.js";
import { flightPlan, groundView, skySection, skyDrive } from "../src/skyway.js";
import { radiusAt, rangeNames, viewRange } from "../src/range-layout.js";
import { clearDeck } from "../src/skyway-mesh.js";
import { decodePeaks } from "../src/peak-mesh.js";

const courses = Array.from({ length: 6 }, (_, id) => new Circuit(id));
const degrees = 180 / Math.PI;

for (const [id, track] of courses.entries())
  test(
    "Skyway " + id + " climbs, jumps, dives and turns over as designed",
    () => {
      const { sky, ground } = track;
      const { frames, jump } = sky;
      assert.ok(track.length > 2 * ground.length);
      // More than a kilometre of approach, then a gap no car can fall short of.
      assert.ok(jump.start > 1000 && jump.start < 2600);
      const top = frames[jump.start].p,
        end = frames[jump.end].p;
      assert.ok(top.y - frames[0].p.y > 165);
      assert.ok(top.distanceTo(end) > 330);
      const angle = (a, b, pick) =>
        Math.asin(pick(...frames.slice(a, b).map((f) => f.f.y))) * degrees;
      const dive = sky.sections.find((a) => a.type === "dive");
      if (dive) assert.ok(angle(dive.start, dive.end, Math.min) < -45);
      // The canyon and the glacier climb a face of 70° or more.
      const walls70 = frames.filter(
        (f, i) => i < jump.start && Math.asin(f.f.y) * degrees > 70,
      ).length;
      assert.ok(walls70 >= [250, 0, 0, 120, 0, 0][id], "face " + walls70);
      // The signature of the circuit.
      const count = (type) =>
        sky.sections
          .filter((a) => a.type === type)
          .reduce((sum, a) => sum + (a.turns ?? 1), 0);
      const signature = {
        roll: [3, 0, 0, 0, 4, 0],
        loop: [0, 2, 0, 2, 0, 0],
        sweep: [0, 1.25, 0, 0, 0, 0],
        funnel: [0, 0, 2, 0, 0, 2.25],
        invert: [0, 0, 0, 1, 0, 1],
      };
      for (const type in signature)
        assert.equal(count(type), signature[type][id], type);
      for (const a of [...sky.loops, ...sky.rolls])
        assert.ok(
          frames.slice(a.start, a.end).some((f) => f.u.y < -0.97),
          "never inverted",
        );
    },
  );

test("No two skyways share a running order", () => {
  const orders = courses.map(({ sky }) =>
    sky.sections
      .map((a) => a.type)
      .filter((type) => type !== "climb")
      .join(" "),
  );
  assert.equal(new Set(orders).size, courses.length);
  const spans = courses.map(({ sky }) => sky.jump.end - sky.jump.start);
  assert.ok(Math.max(...spans) - Math.min(...spans) > 90);
});

test("The road through a funnel lies flush on its cone", () => {
  for (const { sky } of courses)
    for (const w of sky.bowls.filter((b) => b.type === "funnel")) {
      const [r0, r1] = w.radii,
        [y0, y1] = w.levels;
      for (let i = w.start + 120; i < w.end - 120; i += 10) {
        const { p, u } = sky.frames[i];
        const rho = Math.hypot(p.x - w.centre[0], p.z - w.centre[1]);
        const y = y0 + ((y1 - y0) * (rho - r0)) / (r1 - r0);
        // Smoothing draws the narrow end in a little, never through the wall.
        assert.ok(p.y - y > -0.6 && p.y - y < 2.6, i + ": " + (p.y - y));
        assert.ok(Math.abs(Math.acos(u.y) - w.lean) < 0.12);
      }
    }
});

test("The road surface is continuous through every junction and stunt", () => {
  for (const track of courses)
    for (let i = 0; i < track.length; i++) {
      const a = track.at(i),
        b = track.at(i + 1);
      const step = a.p.distanceTo(b.p);
      assert.ok(step > 0.75 && step < 1.4, `${track.id} at ${i}: ${step}`);
      assert.ok(a.u.dot(b.u) > 0.995, `${track.id} twists at ${i}`);
      assert.ok(a.f.dot(b.f) > 0.985, `${track.id} kinks at ${i}`);
      if (a.sky) assert.ok(Math.abs(a.r.dot(a.f)) < 1e-6);
    }
});

test("Stacked decks and the ground road leave headroom for a car", () => {
  for (const { sky, ground, id } of courses) {
    const { frames: F, jump } = sky;
    const solid = (i) => i < jump.start || i > jump.end;
    const turning = (f) => f.loop || f.roll;
    for (let i = 0; i < F.length; i += 6) {
      if (!solid(i)) continue;
      const a = F[i];
      for (let j = i + 80; j < F.length; j += 6) {
        const b = F[j];
        // The feet of a loop pass beside each other by design.
        if (!solid(j) || turning(a) || turning(b)) continue;
        if (Math.hypot(a.p.x - b.p.x, a.p.z - b.p.z) < 14)
          assert.ok(Math.abs(a.p.y - b.p.y) > 8, `${id}: ${i} meets ${j}`);
      }
      if (i < 170 || i > F.length - 150) continue;
      for (let k = 0; k < ground.length; k += 6) {
        const g = ground.frames[k].p;
        if (Math.hypot(a.p.x - g.x, a.p.z - g.z) < 14)
          assert.ok(a.p.y - g.y > 7, `${id}: deck ${i} over road ${k}`);
      }
    }
  }
});

test("The distant ranges stay clear of the suspended course", () => {
  for (const { id, sky } of courses) {
    const bytes = Uint8Array.from(
      readFileSync(
        new URL("../src/peaks/" + rangeNames[id] + "_hi.bin", import.meta.url),
      ),
    );
    const cells = new Map();
    const key = (x, z) => Math.floor(x / 16) + "," + Math.floor(z / 16);
    for (const f of sky.frames.filter((_, i) => i % 5 === 0)) {
      const k = key(f.p.x, f.p.z);
      cells.set(k, Math.min(cells.get(k) ?? Infinity, f.p.y));
    }
    for (const { geometry } of decodePeaks(bytes.buffer)) {
      const p = geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const deck = cells.get(key(p.getX(i), p.getZ(i)));
        if (deck !== undefined)
          assert.ok(p.getY(i) < deck - 4, rangeNames[id] + " touches the deck");
      }
    }
  }
});

test("Ground metres and race metres convert both ways", () => {
  for (const track of courses) {
    const { leave, join, start, end } = track.sky;
    for (let g = 0; g < track.ground.length; g += 7) {
      const s = track.raceAt(g);
      if (g >= leave && g < join) assert.equal(s, null);
      else {
        assert.equal(track.groundAt(s), g);
        assert.ok(track.at(s).p.distanceTo(track.ground.at(g).p) < 1e-9);
      }
    }
    assert.equal(track.groundAt(start), null);
    assert.equal(track.groundAt(end - 1), null);
    assert.equal(skySection(track, start - 200), null);
  }
});

test("Every driver finishes a lap on every skyway at any frame rate", () => {
  for (const track of courses)
    for (const dt of [1 / 30, 1 / 120]) {
      const r = new Race(track, 0, undefined, () => 0.5);
      const acts = new Set(),
        landings = new Set();
      r.emit = (name, e) => {
        if (name === "act") acts.add(e.type);
        if (name === "land" && e.mega) landings.add(e.c.id);
      };
      const p = r.player;
      let air = 0;
      while (p.lap < 2 && r.t < 160) {
        const b = r.brain(p, dt);
        r.step(dt, { gas: true, steer: b.steer, brake: b.brake });
        if (p.flight?.guided) air += dt;
        assert.ok(Number.isFinite(p.s + p.x + p.v + p.air));
      }
      assert.equal(p.lap, 2, `track ${track.id} at ${dt}`);
      assert.ok(air > 5 && air < 9, "flight lasts " + air);
      assert.ok(r.t > 55 && r.t < 130, "lap takes " + r.t);
      assert.equal(landings.size, 8);
      // Every section announces itself, except the flight.
      for (const { type } of track.sky.sections)
        assert.ok(type === "jump" || acts.has(type), track.id + " " + type);
    }
});

test("Steering and the handbrake roll the car in the air and always land it", () => {
  const track = courses[0];
  const r = new Race(track, 0, undefined, () => 0.5);
  r.cars.slice(1).forEach((c) => (c.finish = 500));
  const p = r.player;
  r.t = 5;
  p.s = track.sky.start + track.sky.jump.start - 60;
  p.v = 95;
  p.boost = 0;
  let tricks = 0,
    turned = 0;
  r.emit = (name) => (tricks += name === "trick");
  for (let i = 0; i < 1200 && !(tricks && !p.flight); i++) {
    r.step(0.01, { gas: true, steer: -1, drift: !!p.flight });
    turned = Math.max(turned, Math.abs(p.spinAir));
  }
  assert.ok(tricks >= 2);
  assert.ok(turned > 6);
  assert.equal(p.flight, null);
  assert.equal(p.spinAir, 0);
  assert.ok(Math.abs(p.x) <= 6.4 && p.air === 0);
});

test("Traffic never appears on the suspended course", () => {
  for (const track of courses) {
    const r = new Race(track, 0, undefined, () => 0.31);
    r.t = 5;
    for (let i = 0; i < 6000; i++) {
      r.step(0.02, {});
      for (const c of r.traffic)
        if (c.alpha > 0) assert.notEqual(track.groundAt(c.s), null);
    }
  }
});

test("The road shader sees only cars that touch the ground circuit", () => {
  const track = courses[2];
  const r = new Race(track, 0, undefined, () => 0.5);
  const view = groundView(r);
  r.player.s = track.sky.start + 500;
  r.cars[1].s = track.sky.end + 12;
  const g = view();
  assert.equal(g.player.dead, 1);
  assert.equal(r.player.dead, 0);
  assert.equal(g.cars[1].s, track.sky.join + 12);
  assert.equal(g.track.length, track.ground.length);
  assert.equal(g.gap(g.cars[1], { s: track.sky.join + 40 }), 28);
});

test("Flame jets line the ramp, the landing and loop exits clear of the road", () => {
  for (const track of courses) {
    const jets = jetStations(track);
    const { sky } = track;
    assert.ok(jets.length >= 16 && jets.length <= 48, "jets " + jets.length);
    const ramp = jets.filter(
      (j) => j.s > sky.start && j.s < sky.start + sky.jump.start,
    );
    assert.ok(ramp.length >= 10);
    for (const jet of jets) {
      const f = track.at(jet.s);
      assert.ok(!f.gap && !f.loop && !f.roll && f.u.y > 0.35);
    }
  }
});

test("Drive pads still accelerate without pushing the camera or sending rings across the lane", () => {
  for (const track of courses) {
    const scene = new Scene(),
      fx = spectacle(scene, track, new Texture());
    let boosts = 0;
    const r = new Race(
      track,
      0,
      (name) => {
        if (name === "booster") boosts++;
      },
      () => 0.5,
    );
    const p = r.player;
    p.s = track.sky.start + track.sky.boosters[0].s + 1;
    p.v = 48;
    for (let i = 0; i < 3; i++) skyDrive(r, p, 1 / 60, {});
    assert.ok(p.v > 48 && p.launcher > 0);
    assert.equal(boosts, 1);
    const frame = track.at(p.s);
    function view(launcher) {
      const eye = new Vector3(),
        aim = new Vector3();
      const shot = skyCamera(
        track,
        { ...p, launcher },
        frame,
        r.pos(p),
        eye,
        aim,
        16 / 9,
        1 / 60,
      );
      return { eye, aim, shot };
    }
    assert.deepEqual(view(0.55), view(0));
    fx.stunt("booster", { c: p }, true);
    fx.stunt("booster", { c: p }, false);
    fx.update(
      r,
      r.cars.map(() => new Object3D()),
      new Vector3(0, 1, 0),
      1 / 60,
    );
    assert.equal(scene.getObjectByName("pressure-fronts").visible, false);
    assert.ok(scene.getObjectByName("discharges").visible);
  }
});

test("Effect events write finite particles and retire on their own", () => {
  const track = courses[0];
  const scene = new Scene();
  const fx = spectacle(scene, track, new Texture());
  const r = new Race(track, 0, undefined, () => 0.5);
  const models = r.cars.map(() => new Object3D());
  const p = r.player;
  p.s = track.sky.start + track.sky.jump.end + 4;
  p.v = 90;
  r.t = 5;
  const sun = new Vector3(0, 1, 0);
  for (const name of ["booster", "launch", "land", "loopExit", "trick"])
    fx.stunt(name, { c: p, mega: true }, true);
  fx.finish(p);
  p.launcher = 0.5;
  fx.update(r, models, sun, 1 / 60);
  const parts = Object.fromEntries(
    scene.getObjectByName("spectacle").children.map((m) => [m.name, m]),
  );
  for (const mesh of Object.values(parts)) {
    assert.ok(mesh.visible, mesh.name);
    for (const a of Object.values(mesh.geometry.attributes))
      assert.ok(a.array.every(Number.isFinite), mesh.name);
  }
  p.launcher = p.v = 0;
  p.s = 200;
  r.cars.forEach((c) => (c.v = 0));
  for (let i = 0; i < 400; i++) fx.update(r, models, sun, 1 / 60);
  for (const mesh of Object.values(parts)) assert.ok(!mesh.visible, mesh.name);
});

test("Launch speed decides height, distance and landing point", () => {
  for (const track of courses) {
    const { sky } = track;
    let last = null;
    for (const v of [76, 84, 92, 100, 108]) {
      const plan = flightPlan(sky, v);
      if (last) {
        assert.ok(plan.distance > last.distance + 35);
        assert.ok(plan.apex > last.apex + 4);
      }
      last = plan;
      // Everyone comes down on the straight hill, before the next bend.
      const f = sky.frames[sky.jump.start + plan.span];
      assert.ok(!f.gap && Math.abs(f.bend) < 0.004);
    }
    assert.ok(flightPlan(sky, 140).distance < 840);
  }
});

test("A flight lands where the launch speed predicts at any frame rate", () => {
  const track = courses[3];
  for (const v of [80, 104]) {
    const landed = [];
    for (const dt of [1 / 30, 1 / 60, 1 / 144]) {
      const r = new Race(track, 0, undefined, () => 0.5);
      r.cars.slice(1).forEach((c) => (c.finish = 500));
      const p = r.player;
      r.t = 5;
      p.s = track.sky.start + track.sky.jump.start - 0.4;
      p.v = v;
      let plan, land;
      r.emit = (name, e) => {
        if (name === "launch") plan = p.flight;
        if (name === "land") land = e;
      };
      for (let i = 0; i < 2000 && !land; i++) r.step(dt, { gas: true });
      assert.ok(Math.abs(land.distance - plan.distance) < 0.01);
      const at = p.s - track.sky.start - track.sky.jump.start;
      assert.ok(Math.abs(at - plan.span) < 8, `${at} for ${plan.span}`);
      landed.push(at);
    }
    assert.ok(Math.max(...landed) - Math.min(...landed) < 8);
  }
});

test("The road after the deck takes the speed off gradually", () => {
  for (const track of courses)
    for (const kit of [0, 3, 6]) {
      const r = new Race(track, kit, undefined, () => 0.5);
      r.cars.slice(1).forEach((c) => (c.finish = 500));
      const p = r.player;
      const end = track.sky.start + track.sky.length;
      r.t = 5;
      p.s = end - 400;
      p.v = 96;
      const speeds = [];
      while (p.s < end + 200 && r.t < 20) {
        r.step(1 / 60, { gas: true, steer: r.brain(p, 1 / 60).steer });
        if (p.s > end - 100) speeds.push(p.v);
      }
      assert.ok(p.s >= end + 200);
      // Averaged over a tenth of a second, never more than a firm lift.
      for (let i = 6; i < speeds.length; i++)
        assert.ok(
          (speeds[i - 6] - speeds[i]) * 10 < 14,
          `track ${track.id}, car ${kit}: ${speeds[i - 6]} to ${speeds[i]}`,
        );
      // It still arrives at road speed, and brakes keep working.
      assert.ok(p.v < p.top + 12);
    }
  const track = courses[3],
    r = new Race(track, 0, undefined, () => 0.5),
    p = r.player;
  r.t = 5;
  p.s = track.sky.start + track.sky.length + 10;
  p.v = 90;
  for (let i = 0; i < 30; i++) r.step(1 / 60, { brake: true });
  assert.ok(p.v < 78);
});

test("Hills and tree crowns give way to the suspended road", () => {
  const track = courses[2];
  const { frames } = track.sky;
  const n = 640,
    f = frames[n];
  const scene = new Scene();
  // A ridge right across the deck, one end far above it.
  const ridge = new PlaneGeometry(120, 120, 24, 24)
    .rotateX(-Math.PI / 2)
    .translate(f.p.x, f.p.y, f.p.z);
  const at = ridge.attributes.position;
  for (let i = 0; i < at.count; i++)
    at.setY(i, f.p.y + 6 + 20 * Math.sin(at.getX(i) * 0.06));
  const hill = new Mesh(ridge, new MeshStandardMaterial());
  hill.userData.hillside = true;
  // One crown rooted below the deck reaches through it, one stands clear.
  const cards = new BufferGeometry();
  const root = [],
    offset = [];
  for (const p of [
    f.p.clone().addScaledVector(f.u, -6),
    f.p.clone().addScaledVector(f.r, 60),
  ])
    for (const [x, y] of [
      [-3, 0],
      [3, 0],
      [3, 12],
      [-3, 12],
    ]) {
      root.push(...p.toArray());
      offset.push(x, y, y / 12, 0);
    }
  cards.setAttribute("position", new Float32BufferAttribute(root, 3));
  cards.setAttribute("offset", new Float32BufferAttribute(offset, 4));
  cards.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]);
  const trees = new Mesh(cards, new MeshBasicMaterial());
  scene.add(hill, trees);
  clearDeck(scene, track, null);
  assert.deepEqual(Array.from(cards.index.array), [4, 5, 6, 4, 6, 7]);
  const v = new Vector3();
  let near = 0;
  for (let i = 0; i < at.count; i++)
    for (let k = n - 60; k < n + 60; k++) {
      v.fromBufferAttribute(at, i).sub(frames[k].p);
      if (Math.abs(v.dot(frames[k].f)) > 1) continue;
      if (Math.abs(v.dot(frames[k].r)) > 9) continue;
      near++;
      // The space a car and its camera sweep, on a banked deck too.
      const h = v.dot(frames[k].u);
      assert.ok(h < 0 || h > 8, `hill ${h} m over the deck at ${k}`);
    }
  assert.ok(near > 20);
});

test("Nothing is drawn nearer than it stands", () => {
  // A shortened range once painted far mountains over the road.
  for (const file of ["ranges", "landscape", "hillwood", "water", "valley"])
    assert.doesNotMatch(
      readFileSync(new URL(`../src/${file}.js`, import.meta.url), "utf8"),
      /packedDepth|469\./,
    );
  const reach = radiusAt(1) + 900;
  assert.ok(viewRange > reach);
});
