import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("Weapon one-shots have a prompt onset, headroom and clean tails", () => {
  let total = 0;
  for (const [name, seconds] of [
    ["phantom-beam", 0.81],
    ["goliath-siege", 1.57],
    ["ion-contact", 0.34],
  ]) {
    const data = readFileSync(
      new URL("../src/" + name + ".wav", import.meta.url),
    );
    total += data.length;
    assert.equal(data.toString("ascii", 8, 12), "WAVE");
    assert.equal(data.readUInt16LE(20), 1);
    assert.equal(data.readUInt16LE(22), 1);
    assert.equal(data.readUInt32LE(24), 32000);
    assert.equal(data.readUInt16LE(34), 16);
    const offset = data.indexOf("data") + 8;
    const pcm = new Int16Array(
      data.buffer,
      data.byteOffset + offset,
      (data.length - offset) / 2,
    );
    assert.equal(pcm.length, 32000 * seconds);
    let peak = 0;
    for (const sample of pcm) peak = Math.max(peak, Math.abs(sample));
    assert.ok(peak > 28000 && peak < 31000);
    assert.ok(pcm.subarray(0, 320).some((v) => Math.abs(v) > 5000));
    assert.ok(Math.abs(pcm.at(-1)) < 5);
  }
  assert.ok(total < 180000);
});
