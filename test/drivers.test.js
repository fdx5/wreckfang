import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { api, openStore } from "../server/api.js";
import { Race, Circuit } from "../src/race.js";

test("Guest allocation, ID sign-in, sessions, replay-safe saves, podium and history", async (t) => {
  const db = await openStore({ url: "file::memory:" });
  const server = createServer(api(db));
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  t.after(() => {
    server.close();
    db.close();
  });
  async function call(path, data, cookie = "", status = 200) {
    const r = await fetch(
      "http://127.0.0.1:" + server.address().port + "/api/" + path,
      {
        method: data ? "POST" : "GET",
        headers: { cookie, "Content-Type": "application/json" },
        body: JSON.stringify(data),
      },
    );
    assert.equal(r.status, status, path);
    return {
      ...(await r.json()),
      cookie: r.headers.get("set-cookie")?.split(";")[0],
    };
  }
  const guests = await Promise.all(
    Array.from({ length: 6 }, () => call("login", { guest: true })),
  );
  assert.deepEqual(guests.map((g) => g.handle).sort(), [
    "Guest001",
    "Guest002",
    "Guest003",
    "Guest004",
    "Guest005",
    "Guest006",
  ]);
  await call("login", { handle: "ABC" }, "", 400);
  await call("login", { handle: "Guest001" }, "", 400);
  const member = await call("login", { handle: "서울레이서" });
  const state = {
    kit: 1,
    color: 1,
    music: 34,
    sfx: 52,
    automatic: true,
    mute: false,
    shake: true,
    steering: 100,
    aimSpeed: 100,
    course: 1,
    quality: 1,
    cup: { round: 1, points: Array(8).fill(2) },
  };
  const race = (k, n) => ({
    id: String(k).padStart(32, "0"),
    course: 1,
    color: 2,
    kit: 1,
    cup: true,
    place: 1,
    laps: [n, n, n],
    clean: 3,
    wrecks: 1,
    standings: Array.from({ length: 8 }, (_, i) => ({
      kit: i ? (i === 1 ? 0 : i) : 1,
      ms: n * 3 + i * 200,
    })),
  });
  for (const [i, user] of [member, ...guests].entries()) {
    for (let j = 0; j < 2; j++)
      await call(
        "save",
        { state, race: race(i, 60000 + i * 100), handle: user.handle },
        user.cookie,
      );
  }
  for (let i = 10; i < 13; i++)
    await call(
      "save",
      { state, race: race(i, 80000 + i), handle: member.handle },
      member.cookie,
    );
  const query = {
    mine: false,
    handle: member.handle,
    page: 0,
    course: -1,
    order: "fast",
  };
  const result = await call("records", query, member.cookie);
  assert.deepEqual(
    result.runs.slice(0, 3).map((r) => r.position),
    [1, 2, 3],
  );
  assert.ok(result.more);
  assert.equal(
    (await call("records", { ...query, page: 1 }, member.cookie)).runs.length,
    2,
  );
  assert.equal(
    (await call("records", { ...query, course: 0 }, member.cookie)).runs.length,
    0,
  );
  const history = await call(
    "records",
    { ...query, mine: true, order: "latest" },
    member.cookie,
  );
  assert.equal(history.runs.length, 4);
  assert.equal(history.runs[0].finish_ms, 80012 * 3);
  await call("save", { state, handle: member.handle }, guests[0].cookie, 401);
  await call("logout", {}, member.cookie);
  assert.ok(!(await call("session", undefined, member.cookie)).handle);
  const again = await call("login", { handle: member.handle });
  assert.equal(again.state.records[1].race, 180);
  assert.equal(again.state.wins, 4);
  assert.deepEqual(again.state.cup, state.cup);
});
test("Finishers keep rolling with fixed times and the rest of the pack can finish", () => {
  for (let track = 0; track < 3; track++) {
    const r = new Race(new Circuit(track));
    r.t = 171;
    for (const c of r.cars) {
      c.s = r.goal - 1 - 18 * c.id;
      c.x = 0;
      c.lap = 3;
      c.splits = [51, 57];
      c.split = 108;
      c.v = 72;
    }
    const p = r.player;
    r.step(0.02, { gas: true });
    const time = p.finish;
    assert.ok(time);
    for (let i = 0; i < 440; i++) {
      const before = p.s;
      r.step(0.01, { brake: true });
      assert.ok(p.s > before);
      assert.ok(Math.abs(p.x) < 8);
    }
    assert.equal(p.finish, time);
    assert.equal(p.splits.length, 3);
    assert.ok(p.s > r.goal + 100 && p.v < 65);
    assert.equal(r.rank, 1);
    while (!r.settle()) {}
    assert.equal(r.results.length, 8);
    assert.equal(p.finish, time);
  }
});
