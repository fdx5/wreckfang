import test from "node:test";
import assert from "node:assert/strict";
import { parts, stats, startNumber } from "../src/catalog.js";
import { setLanguage, preference } from "../src/language.js";
import { illustrated } from "../src/vinyl-art.js";
import { openStore } from "../server/api.js";
import { trade } from "../server/accounts.js";

const decals = () => parts.filter((item) => item.slot === "decal");

test("The illustrated collection appends to the ten legacy schemes in both languages", (t) => {
  const before = preference;
  t.after(() => setLanguage(before));
  setLanguage("ko");
  const original = decals();
  assert.equal(original.length, 20);
  assert.deepEqual(
    original.slice(0, 10).map((a) => startNumber({ decal: a.id })),
    ["08", "11", "66", "24", "19", "36", "99", "52", "77", "10"],
  );
  setLanguage("en");
  assert.equal(new Set(decals().map((item) => item.name)).size, 20);
  for (const [i, item] of decals().entries()) {
    assert.equal(item.id, "decal-" + (i + 1));
    assert.equal(item.price, 250 + i * 75);
    assert.equal(illustrated(item.level), i >= 10);
    assert.equal(original[i].id, item.id);
    assert.notEqual(original[i].name, item.name);
    assert.match(item.name, /^[a-z ]+$/i);
    assert.deepEqual(stats({ decal: item.id }), stats({}));
  }
});

test("All ten new liveries can be bought, moved between owned cars and removed independently", async (t) => {
  const db = await openStore({ url: "file::memory:" });
  t.after(() => db.close());
  await db.batch(
    [
      "INSERT INTO wf_drivers(handle,guest) VALUES('VinylDriver',0)",
      "INSERT INTO wf_accounts(driver_id,gold) VALUES(1,20000)",
    ],
    "write",
  );
  let balance = 20000;
  for (const { id: item, price } of decals().slice(10)) {
    await assert.rejects(trade(db, 1, { action: "equip", item, kit: 1 }), {
      status: 403,
    });
    const result = await trade(db, 1, { action: "buy", item, kit: 0 });
    balance -= price;
    assert.equal(result.gold, balance);
    assert.equal(result.garage[0].equipped.decal, item);
    const again = await trade(db, 1, { action: "equip", item, kit: 1 });
    assert.equal(again.gold, balance);
    assert.equal(again.garage[1].equipped.decal, item);
    const removed = await trade(db, 1, { action: "remove", item, kit: 0 });
    assert.equal(removed.garage[0].equipped.decal, undefined);
    assert.equal(removed.garage[1].equipped.decal, item);
  }
});
