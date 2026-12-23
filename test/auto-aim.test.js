import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race } from "../src/race.js";
import { currentWeapon, leadPoint, nearestTarget } from "../src/auto-aim.js";
import { isWebKit } from "../src/device.js";

const track = new Circuit(0);
function field(rows, kit = 0) {
  const r = new Race(track, kit, undefined, () => 0.5);
  r.t = 5;
  for (const c of r.vehicles) if (c !== r.player) c.dead = 9;
  Object.assign(r.player, { s: 60, x: 0, v: 50 });
  rows.forEach(([gap, x, v = 45], i) =>
    Object.assign(r.cars[i + 1], { dead: 0, s: 60 + gap, x, v, side: 0 }),
  );
  return r;
}
test("Auto aim takes the nearest car ahead, never one behind, wrecked or out of view", () => {
  const r = field([
    [70, 2],
    [34, -2],
    [-9, 0],
  ]);
  assert.equal(nearestTarget(r), r.cars[2]);
  r.cars[2].dead = 2;
  assert.equal(nearestTarget(r), r.cars[1]);
  assert.equal(
    nearestTarget(r, null, () => false),
    null,
  );
  r.player.jam = 1;
  assert.equal(nearestTarget(r), null);
});
test("The lock stays on its car until another is clearly closer", () => {
  const r = field([
    [36, 2],
    [33, -2],
  ]);
  assert.equal(nearestTarget(r, r.cars[1]), r.cars[1]);
  r.cars[2].s = 60 + 20;
  assert.equal(nearestTarget(r, r.cars[1]), r.cars[2]);
});
test("Shots at the lead point hit the locked car with guns and rockets", () => {
  for (const kit of [0, 2, 3])
    for (const gap of [15, 40, 75])
      for (const x of [-3, 3]) {
        const r = field([[gap, x]], kit),
          c = r.player,
          other = r.cars[1];
        const gun = currentWeapon(r);
        for (const rocket of [false, true]) {
          if (!rocket && gun.range < gap + 5) continue;
          const side = rocket ? 0 : c.barrel;
          const d = leadPoint(r, other, currentWeapon(r, rocket), side).sub(
            r.muzzle(c, side),
          );
          assert.equal(r.sight(d, rocket), other, `${kit} ${gap} ${rocket}`);
        }
      }
});
test("Desktop Safari is told apart from Chrome, Edge and Firefox", () => {
  const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) ";
  const kit = "AppleWebKit/605.1.15 (KHTML, like Gecko) ";
  assert.equal(isWebKit(mac + kit + "Version/18.5 Safari/605.1.15"), true);
  assert.equal(isWebKit(mac + kit + "Chrome/143.0 Safari/537.36"), false);
  assert.equal(
    isWebKit(mac + kit + "Chrome/143.0 Safari/537.36 Edg/143.0"),
    false,
  );
  assert.equal(isWebKit(mac + "Gecko/20100101 Firefox/140.0"), false);
});
