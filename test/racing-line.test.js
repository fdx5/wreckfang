import test from "node:test";
import assert from "node:assert/strict";
import { racingLine } from "../src/racing-line.js";
import { Circuit } from "../src/race.js";

function line() {
  const material = { userData: {} };
  const apply = racingLine(material);
  const shader = { uniforms: {}, fragmentShader: "void main(){}" };
  apply(shader);
  return {
    show: material.userData.showLine,
    apex: shader.uniforms.guideApex.value,
    approach: shader.uniforms.approach.value,
  };
}

test("ground guidance follows the brake target and fades across the original speed threshold", () => {
  const { show, apex, approach } = line();
  const turn = { s: 7, dir: -1, distance: 21, speed: 39, brakeDist: 12 };
  assert.equal(apex.y, 0);
  for (const [speed, weight] of [
    [32, 0],
    [41, 0],
    [42.5, 0.5],
    [44, 1],
    [74, 1],
  ]) {
    show(turn, speed);
    assert.deepEqual(apex.toArray(), [7, -1]);
    assert.deepEqual(approach.toArray(), [21, 12, weight]);
  }
  for (const distance of [-18, 139]) {
    show({ ...turn, distance }, 52);
    assert.equal(apex.y, 0);
  }
  show(turn, 51);
  show(null, 51);
  assert.equal(apex.y, 0);
});

test("the racing line skips bypassed ground sections on all six courses", () => {
  const { show, apex } = line();
  for (let i = 0; i < 6; i++) {
    const { ground } = new Circuit(i);
    const [leave, join] = ground.bypass;
    for (const turn of ground.turns) {
      show(
        { ...turn, speed: 41, distance: 53, brakeDist: 14 },
        58,
        ground.bypass,
      );
      const skipped = turn.s >= leave - 20 && turn.s <= join;
      assert.equal(apex.y, skipped ? 0 : turn.dir);
      if (!skipped) assert.equal(apex.x, turn.s);
    }
    for (const s of [leave - 20, leave, join]) {
      show(
        { s, dir: 1, distance: 12, speed: 41, brakeDist: 18 },
        65,
        ground.bypass,
      );
      assert.equal(apex.y, 0);
    }
    show(false, 51, ground.bypass);
    assert.equal(apex.y, 0);
  }
});
