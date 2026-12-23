import test from "node:test";
import assert from "node:assert/strict";
import { Circuit } from "../src/race.js";
import { roadMesh } from "../src/road.js";
import {
  brakingBoards,
  banners,
  direction,
  markers,
} from "../src/wayfinding.js";

test("Distance boards refer to an actual apex and stay outside stunt and repair zones", () => {
  for (let id = 0; id < 6; id++) {
    const track = new Circuit(id, true);
    const boards = brakingBoards(track);
    assert.ok(boards.size >= 4);
    for (const [s, { side, distance }] of boards) {
      assert.ok(distance === 50 || distance === 100);
      assert.ok(
        track.turns.some((t) => t.s === s + distance && t.dir === -side),
      );
      const f = track.at(s);
      assert.ok(
        s >= 96 &&
          !f.cave &&
          !f.works &&
          !f.gap &&
          !f.loop &&
          !f.ramp &&
          !f.landing &&
          !f.deck,
      );
    }
    const g = roadMesh(track, null, 0, track.length).geometry;
    assert.ok(g.attributes.position.count < 0.8 * (track.length + 1) * 35);
    for (const v of Object.values(g.attributes))
      assert.ok(v.array.every(Number.isFinite));
    assert.ok(g.index.array.every((i) => i < g.attributes.position.count));
    g.dispose();
  }
});
test("All reflective panels have independent padded UV charts", () => {
  const charts = [...banners, direction, markers[100], markers[50]];
  for (const [i, [a, b, c, d]] of charts.entries()) {
    assert.ok(a > 0 && b > 0 && c < 1 && d < 1 && c > a && d > b);
    for (const [x, y, u, v] of charts.slice(0, i))
      assert.ok(a > u || b > v || c < x || d < y);
  }
});
