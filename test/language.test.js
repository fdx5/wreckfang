import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { regionLanguage } from "../server/region.js";
import { setLanguage, tr, placeLabel } from "../src/language.js";
import { kits, tracks, arsenal, Race, Circuit } from "../src/race.js";
import {
  catalog,
  difficulties,
  finishes,
  groups,
  byId,
} from "../src/catalog.js";
import { bindings } from "../src/controls.js";
import { supplies } from "../src/salvage.js";
import words from "../src/english.json" with { type: "json" };

test("Region selection prefers country and public IP over browser language", () => {
  assert.equal(
    regionLanguage({ "cf-ipcountry": "KR", "accept-language": "en-US" }),
    "ko",
  );
  assert.equal(
    regionLanguage({ "cf-ipcountry": "CA", "accept-language": "ko-KR" }),
    "en",
  );
  for (const [ip, expected] of [
    ["1.11.0.1", "ko"],
    ["::ffff:1.11.0.2", "ko"],
    ["2001:220::4", "ko"],
    ["8.8.8.8", "en"],
    ["2001:4860:4860::8888", "en"],
  ]) {
    assert.equal(
      regionLanguage({
        "cf-ipcountry": "XX",
        "x-forwarded-for": ip + ", 10.0.1.7",
      }),
      expected,
    );
  }
  assert.equal(
    regionLanguage({
      "x-forwarded-for": "::1",
      "accept-language": "en-US,ko;q=0.5",
    }),
    "en",
  );
  assert.equal(regionLanguage({ "accept-language": "ko-KR,en;q=0.6" }), "ko");
});

test("Labels switch in both directions without changing a race or catalog IDs", () => {
  const ids = catalog.map((i) => i.id);
  const race = new Race(
    new Circuit(0),
    1,
    () => {},
    () => 0.5,
    3,
    { special: "avenger" },
  );
  const weapon = race.player.special;
  try {
    setLanguage("en");
    for (const table of [
      kits,
      tracks,
      arsenal,
      bindings,
      supplies,
      catalog,
      groups,
      difficulties,
      finishes,
    ])
      assert.doesNotMatch(JSON.stringify(table), /[가-힣]/);
    assert.equal(weapon.spec.name, "A-10 Cannon");
    assert.equal(byId["armor-3"].info, "HP +75");
    assert.equal(placeLabel(3), "P3");
    assert.deepEqual(
      catalog.map((i) => i.id),
      ids,
    );
    setLanguage("ko");
    assert.equal(placeLabel(3), "3위");
    assert.equal(kits[0][0], "바이퍼 GT");
    assert.equal(weapon.spec.name, "A-10 발칸포");
    assert.equal(weapon, race.player.special);
  } finally {
    setLanguage("auto");
  }
});

test("All Korean UI literals and static controls have English translations", () => {
  const keys = new Set();
  for (const f of readdirSync("src").filter((f) => f.endsWith(".js"))) {
    const code = readFileSync("src/" + f, "utf8");
    for (const [, s] of code.matchAll(/\btr\(\s*("(?:\\.|[^"\\])*")/g))
      keys.add(JSON.parse(s));
  }
  for (const [value] of readFileSync("index.html", "utf8").matchAll(
    /[^<>"\n]+/g,
  ))
    if (/[가-힣]/.test(value)) keys.add(value.trim());
  setLanguage("en");
  try {
    for (const key of keys) {
      assert.ok(Object.hasOwn(words, key), key);
      assert.doesNotMatch(tr(key), /[가-힣]/);
    }
  } finally {
    setLanguage("auto");
  }
});
