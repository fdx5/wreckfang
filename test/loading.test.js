import { test } from "node:test";
import assert from "node:assert/strict";
import { countLoads } from "../src/loading.js";

test("The loading bar advances with finished work and keeps task order", async () => {
  const seen = [];
  const finish = [];
  const tasks = [0, 1, 2, 3].map(
    (i) => new Promise((done) => (finish[i] = () => done(i))),
  );
  const all = countLoads((at, next) => seen.push([at, next]), 0.2, 1, tasks);
  for (const i of [2, 0, 3, 1]) finish[i]();
  assert.deepEqual(await all, [0, 1, 2, 3]);
  assert.deepEqual(
    seen.map(([at]) => +at.toFixed(2)),
    [0.2, 0.4, 0.6, 0.8, 1],
  );
  for (const [at, next] of seen) assert.ok(next >= at && next <= 1);
});

test("The loading bar passes a failed load on to the caller", async () => {
  await assert.rejects(
    countLoads(() => {}, 0, 1, [Promise.resolve(), Promise.reject(Error("x"))]),
    /x/,
  );
});
