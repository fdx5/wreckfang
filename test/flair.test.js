import test from "node:test";
import assert from "node:assert/strict";
import { Circuit, Race } from "../src/race.js";
import {
  assignGoals,
  createFlair,
  fangSeconds,
  stepFlair,
} from "../src/flair.js";

function solo() {
  const race = new Race(new Circuit(2), 0, undefined, () => 0.4);
  for (const c of race.cars.slice(1)) c.finish = 1;
  race.t = 6;
  race.flair.launched = true;
  return race;
}
test("A fresh throttle press just before the lights gives a launch boost, holding does not", () => {
  for (const [press, expected] of [
    [-0.3, true],
    [-2, false],
    [0.2, false],
  ]) {
    const race = new Race(new Circuit(0), 0, undefined, () => 0.4);
    while (race.t < 0.1) race.step(1 / 60, { gas: race.t >= press });
    assert.equal(race.player.wreckBoost > 0, expected, String(press));
  }
});
test("Passing close traffic without contact is rewarded once, and contact cancels it", () => {
  for (const [room, expected] of [
    [0.6, 1],
    [2.4, 0],
    [-0.4, 0],
  ]) {
    const race = solo(),
      p = race.player,
      c = race.traffic[1];
    for (const other of race.traffic) if (other !== c) other.ghost = true;
    Object.assign(p, { s: 300, x: 0, v: 50, boost: 20 });
    Object.assign(c, { s: 330, v: -20, side: 0 });
    for (let i = 0; i < 60; i++) {
      p.s += 50 / 60;
      c.s -= 20 / 60;
      c.x = p.halfWidth + c.halfWidth + room;
      race.touched = room < 0;
      race.t += 1 / 60;
      const { goals } = race.flair;
      for (const g of goals) g.done = true;
      stepOnly(race);
    }
    assert.equal(race.flair.near, expected);
    assert.equal(p.boost > 20, !!expected);
  }
});
function stepOnly(race) {
  stepFlair(race, 1 / 60);
}
test("A full meter opens a timed fang mode that raises only the player's damage", () => {
  const race = solo(),
    p = race.player;
  race.flair.meter = 95;
  p.clean = 1;
  stepOnly(race);
  assert.ok(race.flair.active > fangSeconds - 0.1);
  assert.equal(p.boost, 100);
  const rival = race.cars[1];
  rival.finish = null;
  const hp = rival.hp;
  race.hit(rival, 20, "rear", p);
  assert.equal(hp - rival.hp, 25);
  const mine = p.hp;
  race.hit(p, 20, "rear", rival);
  assert.equal(mine - p.hp, 20);
  for (let i = 0; i < fangSeconds * 60 + 5; i++) stepOnly(race);
  assert.equal(p.fang, false);
  assert.equal(race.flair.meter, 0);
});
test("Every seed selects three different goals and completing one refills nitro", () => {
  const flair = createFlair();
  for (let seed = 0; seed < 600; seed++) {
    assignGoals(flair, seed);
    assert.equal(new Set(flair.goals.map((g) => g.id)).size, 3);
  }
  const race = solo();
  race.flair.goals[0] = {
    id: "near",
    label: "아찔한 통과",
    target: 1,
    value: 0,
  };
  race.flair.near = 1;
  race.player.boost = 5;
  stepOnly(race);
  assert.ok(race.flair.goals[0].done && race.player.boost === 100);
});
test("Automatic throttle leaves nitro available for the launch timing", () => {
  const race = new Race(new Circuit(0), 0, undefined, () => 0.4);
  while (race.t < 0.1) race.step(1 / 60, { gas: true, boost: race.t >= -0.3 });
  assert.ok(race.player.wreckBoost > 0);
});
