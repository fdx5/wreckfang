import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { cloudDeck } from "../src/cloud-deck.js";

const size = 32;
const area = size * size;
const noon = new T.Vector3(0, 1, 0);
function noise(value) {
  return new T.DataTexture(
    new Uint8Array(area).fill(value),
    size,
    size,
    T.RedFormat,
  );
}

test("clear sky transmits sunlight in every slice of the repeating cloud field", () => {
  const sky = cloudDeck(noise(0), noon, 0);
  assert.equal(sky.format, T.RGFormat);
  assert.equal(sky.wrapS, T.RepeatWrapping);
  assert.equal(sky.wrapT, T.RepeatWrapping);
  const { data, depth } = sky.image;
  assert.equal(depth, 20);
  assert.equal(data.length, 2 * area * depth);
  assert.ok(data.every((v, i) => v === (i % 2 ? 255 : 0)));
});

test("sunlight weakens towards the bottom of dense clouds", () => {
  const { data, depth } = cloudDeck(noise(255), noon, 2).image;
  assert.ok(data[1] < 64);
  for (let layer = 1; layer < depth; layer++) {
    const i = 2 * area * layer;
    assert.ok(data[i + 1] >= data[i + 1 - 2 * area]);
  }
});

test("low sun moves the shadow without changing cloud density", () => {
  const field = noise(0);
  field.image.data.forEach((_, i, data) => {
    if (i % size < size / 2) data[i] = 255;
  });
  const east = cloudDeck(field, new T.Vector3(1, 0.15, 0).normalize(), 5).image
    .data;
  const west = cloudDeck(field, new T.Vector3(-1, 0.15, 0).normalize(), 5).image
    .data;
  assert.ok(east.every((v, i) => i % 2 || v === west[i]));
  assert.ok(
    east.subarray(0, 2 * area).some((v, i) => Math.abs(v - west[i]) > 50),
  );
});
