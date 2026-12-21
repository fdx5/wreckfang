import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { api, openStore, initializeSchema } from "../server/api.js";
import { Race, Circuit } from "../src/race.js";
import { createClient } from "@libsql/client";
import { readFileSync } from "node:fs";
test("Upgrade a three-course database without changing race IDs, ordering or sessions", async (t) => {
  const db = createClient({ url: "file::memory:" });
  t.after(() => db.close());
  await db.executeMultiple(
    readFileSync("server/schema.sql", "utf8").replace(
      "course BETWEEN 0 AND 5",
      "course BETWEEN 0 AND 2",
    ),
  );
  await db.execute("INSERT INTO wf_drivers(handle,guest) VALUES('Tester',0)");
  await db.execute("INSERT INTO wf_sessions VALUES('old',1,2000000000)");
  await db.execute(
    "INSERT INTO wf_races(rowid,driver_id,race_id,course,kit,paint,cup,place,finish_ms,lap1_ms,lap2_ms,lap3_ms,clean,wrecks,standings) VALUES(42,1,'first',1,0,1,0,1,150000,50000,50000,50000,1,0,'[]')",
  );
  for (let n = 0; n < 2; n++) {
    await initializeSchema(db);
    assert.equal(
      (await db.execute("SELECT rowid FROM wf_races WHERE race_id='first'"))
        .rows[0].rowid,
      42,
    );
    assert.equal(
      (
        await db.execute(
          "SELECT driver_id FROM wf_sessions WHERE token_hash='old'",
        )
      ).rows[0].driver_id,
      1,
    );
    assert.equal((await db.execute("PRAGMA integrity_check")).rows[0][0], "ok");
  }
});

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
  const member = await call("login", {
    handle: "서울레이서",
    register: true,
    password: "pass123!",
  });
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
  assert.equal(result.more, false);
  assert.equal(result.total, 10);
  assert.equal(
    (await call("records", { ...query, page: 1 }, member.cookie)).runs.length,
    0,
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
  const again = await call("login", {
    handle: member.handle,
    password: "pass123!",
  });
  assert.equal(again.state.records[1].race, 180);
  assert.equal(again.state.wins, 4);
  assert.deepEqual(again.state.cup, state.cup);
  assert.equal(again.state.music, state.music);
  const guestSession = await call("session", undefined, guests[0].cookie);
  assert.equal(guestSession.state.music, state.music);
  const guestMix = { ...state, music: 39, sfx: 0, mute: true };
  await call(
    "save",
    { state: guestMix, handle: guests[0].handle },
    guests[0].cookie,
  );
  const muted = (await call("session", undefined, guests[0].cookie)).state;
  assert.equal(muted.music, undefined);
  assert.equal(muted.sfx, 0);
  assert.equal(muted.mute, true);
  const touchState = {
    ...state,
    music: 39,
    mixVersion: 1,
    buttons: false,
    assist: false,
  };
  await call("save", { state: touchState, handle: again.handle }, again.cookie);
  const savedTouch = (await call("session", undefined, again.cookie)).state;
  assert.equal(savedTouch.music, 39);
  assert.equal(savedTouch.sfx, state.sfx);
  assert.equal(savedTouch.buttons, false);
  assert.equal(savedTouch.assist, false);
  await call(
    "save",
    { state: { ...state, buttons: "yes" }, handle: again.handle },
    again.cookie,
    400,
  );
  for (let course = 3; course <= 5; course++) {
    await call(
      "save",
      {
        handle: again.handle,
        state: {
          ...state,
          course,
          cup: { round: 5, points: Array(8).fill(75) },
        },
        race: { ...race(20 + course, 51000), course },
      },
      again.cookie,
    );
    const saved = await call("records", { ...query, course }, again.cookie);
    assert.equal(saved.runs.length, 1);
    assert.equal(saved.runs[0].course, course);
  }
  const { handle, cookie } = again;
  assert.equal((await call("session", undefined, cookie)).gold, 0);
  let total = 0;
  for (const [index, reward] of [
    1000, 500, 300, 100, 50, 50, 50, 50,
  ].entries()) {
    const r = race(100 + index, 60000);
    r.color = 367;
    r.place = index + 1;
    r.standings.forEach((v, i) => {
      v.kit = (i + 9 - index) % 8;
      v.ms = 180000 + 100 * (i - index);
    });
    await call(
      "start",
      { handle, id: r.id, course: r.course, kit: r.kit },
      cookie,
    );
    await db.execute("UPDATE wf_starts SET started=unixepoch()-181");
    const body = { handle, state: { ...state, color: 367 }, race: r };
    const result = await call("save", body, cookie);
    total += reward;
    assert.equal(result.gold, total);
    assert.equal(result.reward, reward);
    assert.equal((await call("save", body, cookie)).reward, 0);
  }
  assert.equal((await call("session", undefined, cookie)).state.color, 367);
  // A finish cannot select a better rate than the registered start.
  const start = { handle, id: race(130, 60000).id, course: 1, kit: 1 };
  await call("start", { ...start, difficulty: 4 }, cookie, 400);
  await call("start", { ...start, kit: 2 }, cookie, 403);
  await call("save", { handle, state: { ...state, kit: 2 } }, cookie, 403);
  await call(
    "shop",
    { handle, kit: 2, item: "car-2", action: "buy", price: 0 },
    cookie,
    402,
  );
  for (const [difficulty, rate] of [1, 1.5, 2, 3].entries()) {
    for (const [rank, base] of [
      1000, 500, 300, 100, 50, 50, 50, 50,
    ].entries()) {
      const r = race(131 + 8 * difficulty + rank, 60000);
      r.place = rank + 1;
      r.difficulty = 3;
      r.standings.forEach((v, i) => {
        v.kit = (i + 9 - rank) % 8;
        v.ms = 180000 + (i - rank) * 100;
      });
      await call("start", { ...start, id: r.id, difficulty }, cookie);
      await call("start", { ...start, id: r.id, difficulty: 3 }, cookie);
      await db.execute("UPDATE wf_starts SET started=unixepoch()-181");
      const body = { handle, state: { ...state, difficulty: 3 }, race: r };
      const paid = await call("save", body, cookie);
      assert.equal(paid.reward, base * rate);
      total += base * rate;
      assert.equal(paid.gold, total);
      assert.equal((await call("save", body, cookie)).reward, 0);
    }
  }
  const firstPage = await call(
    "records",
    { ...query, course: 1, mine: true },
    cookie,
  );
  const nextPage = await call(
    "records",
    { ...query, course: 1, mine: true, page: 1 },
    cookie,
  );
  assert.equal(firstPage.runs.length, 20);
  assert.equal(firstPage.total, 44);
  assert.equal(firstPage.pages, 3);
  assert.equal(firstPage.more, true);
  assert.equal(nextPage.runs.length, 20);
  assert.ok(nextPage.runs.every((r) => r.course === 1));
  const last = await call(
    "records",
    { ...query, course: 1, mine: true, page: 2 },
    cookie,
  );
  assert.equal(last.runs.length, 4);
  assert.equal(last.more, false);
  const buy = { handle, kit: 2, item: "car-2", action: "buy" };
  await Promise.all([call("shop", buy, cookie), call("shop", buy, cookie)]);
  assert.equal((await call("session", undefined, cookie)).gold, total - 6000);
  await call("start", { ...start, kit: 2 }, cookie);
  await call("shop", { ...buy, item: "spring-2" }, cookie);
  await call(
    "save",
    { handle, state: { ...state, kit: 2, color: 267 } },
    cookie,
  );
  await call("save", { handle, state: { ...state, kit: 1, color: 3 } }, cookie);
  const loaded = await call("session", undefined, cookie);
  assert.equal(loaded.state.kit, 1);
  assert.deepEqual(loaded.garage[1], { equipped: {}, color: 3 });
  assert.deepEqual(loaded.garage[2], {
    equipped: { spring: "spring-2" },
    color: 267,
  });
  const g = guests[0],
    guestRun = race(301, 60000);
  await call(
    "shop",
    { handle: g.handle, kit: 1, action: "buy", item: "spring-1" },
    g.cookie,
    403,
  );
  await call(
    "start",
    { ...start, handle: g.handle, id: guestRun.id, difficulty: 3 },
    g.cookie,
  );
  await db.execute("UPDATE wf_starts SET started=unixepoch()-181");
  const guestFinish = await call(
    "save",
    { handle: g.handle, state, race: guestRun },
    g.cookie,
  );
  assert.equal(guestFinish.reward, 0);
  assert.equal(
    (
      await db.execute(
        "SELECT sum(gold) AS total FROM wf_accounts a JOIN wf_drivers d ON a.driver_id=d.id WHERE d.guest=1",
      )
    ).rows[0].total,
    0,
  );
  const guestHistory = await call(
    "records",
    { ...query, mine: true, handle: g.handle },
    g.cookie,
  );
  assert.equal(guestHistory.total, 2);
  const early = race(120, 60000);
  await call(
    "start",
    { handle, id: early.id, course: early.course, kit: early.kit },
    cookie,
  );
  assert.equal(
    (await call("save", { handle, state, race: early }, cookie)).reward,
    0,
  );
});
test("Finishers keep rolling with fixed times and the rest of the pack can finish", () => {
  for (let track = 0; track < 6; track++) {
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
