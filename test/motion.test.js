import test from "node:test";
import assert from "node:assert/strict";
import {
  resolveContact,
  settleBody,
  strike,
  suspension,
} from "../src/motion.js";
const car = (mass, v, x = 0, side = 0) => ({
  v,
  x,
  side,
  s: 0,
  tailRate: 0,
  height: 1.57,
  mass,
  hitSide: 0,
});
test("An oblique rear impact transfers momentum, dissipates energy and turns both cars", () => {
  for (const [m, n] of [
    [1, 1],
    [0.71, 1.85],
    [1.85, 0.71],
  ]) {
    const a = car(m, 68, 0, 4),
      b = car(n, 29, 1, -3);
    const momentum = (k) => m * a[k] + n * b[k];
    const energy = () =>
      m * (a.v ** 2 + a.side ** 2) + n * (b.v ** 2 + b.side ** 2);
    const e = energy(),
      z = momentum("v"),
      x = momentum("side");
    resolveContact(a, b, 1, 4.6, 2.1);
    assert.ok(energy() < e);
    assert.ok(
      Math.abs(momentum("v") - z) < 1e-7 &&
        Math.abs(momentum("side") - x) < 1e-7,
    );
    assert.ok(a.v <= b.v && a.tailRate > 0 && b.tailRate > 0);
  }
});
test("Separating contacts only resolve overlap and closing speed sets impulse", () => {
  const a = car(1, 44, 0, -1),
    b = car(1, 48, 2, 3);
  resolveContact(a, b, 2, 0, 2.1);
  assert.deepEqual([a.side, b.side, a.v, b.v], [-1, 3, 44, 48]);
  const push = (speed, m) => {
    const c = car(m, 29);
    resolveContact(car(1, speed), c, 0, 4.58, 2.1);
    return c.v - 29;
  };
  assert.ok(push(61, 1) > push(40, 1));
  assert.ok(push(61, 0.71) > push(61, 1.85));
});
test("Body springs respond to braking, cornering and impact, settling at 30 and 120 Hz", () => {
  for (const fps of [30, 120]) {
    const c = car(1, 60),
      state = suspension(c);
    const tick = (k) =>
      settleBody(state, c, { dirt: false, k }, 1, 1 / fps, false);
    for (let i = 0; i < fps / 3; i++) {
      c.v -= 26 / fps;
      tick(0.009);
    }
    assert.ok(state.pitch < -0.019 && state.roll < -0.01);
    strike(state, c, "right", 31);
    tick(0);
    assert.ok(state.rollRate > 0 && state.liftRate > 0);
    for (let i = 0; i < 2 * fps; i++) tick(0);
    assert.ok(
      Math.abs(state.roll) < 0.005 &&
        Math.abs(state.pitch) < 0.005 &&
        Math.abs(state.lift) < 0.02,
    );
  }
});
