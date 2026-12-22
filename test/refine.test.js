import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { unpackMotor } from "../src/showroom.js";
import { refinePhantom } from "../src/refine.js";
import { divide } from "../src/bodyshell.js";

const load = (key) => {
  const b = readFileSync(
    new URL(`../src/motors/fleet-${key}.bin`, import.meta.url),
  );
  return unpackMotor(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
};

test("the rounded Phantom keeps its footprint, wheels, glass and far mesh", () => {
  const source = load("racer"),
    body = refinePhantom(source);
  const { position, normal, motor } = body.attributes;
  const { near, glass, distant } = body.userData;
  assert.equal(body.index.count, near + glass + distant);
  assert.equal(glass, source.userData.glass);
  assert.equal(distant, source.userData.distant);
  assert.ok(near / 3 < 90000, "Too many triangles: " + near / 3);
  for (const i of body.index.array) assert.ok(i < position.count);
  assert.ok(position.array.every(Number.isFinite));
  for (let i = 0; i < normal.count; i++)
    assert.ok(Math.hypot(normal.getX(i), normal.getY(i), normal.getZ(i)) > 0.9);
  assert.ok(motor.array.some((v, i) => i % 2 === 0 && v === 12));
  source.computeBoundingBox();
  body.computeBoundingBox();
  for (const end of ["min", "max"])
    for (const axis of ["x", "y", "z"])
      assert.ok(
        Math.abs(source.boundingBox[end][axis] - body.boundingBox[end][axis]) <
          0.09,
        end + axis,
      );
  const before = divide(source, 2),
    after = divide(body, 2);
  assert.equal(after.wheels.length, 4);
  assert.deepEqual(
    Object.keys(after.cut).sort(),
    Object.keys(before.cut).sort(),
  );
});

test("the buggy's windscreen is glass and the hot rod's bars are metal", () => {
  assert.equal(divide(load("buggy"), 4).glass.index.length, 36);
  const { cut } = divide(load("hotrod"), 5);
  const metal = Object.values(cut).some((p) =>
    p.motor.some((v, i) => i % 2 === 0 && v === 11),
  );
  assert.ok(metal);
});
