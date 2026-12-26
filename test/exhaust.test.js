import test from "node:test";
import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3, Vector4 } from "three";
import { builds } from "../src/race.js";
import { exhaustFit, projectHeat } from "../src/exhaust.js";

test("plumes and their road lights share port geometry for all bodies and kits", () => {
  const out = new Vector4();
  builds.forEach(({ exhaust: [offset, height], breadth }, kit) => {
    const c = { kit };
    assert.equal(exhaustFit(c, null, out), out);
    assert.equal(out.x, offset * breadth);
    assert.equal(out.y, height);
    assert.ok(out.w > 0 && out.w < out.x);
    const data = { nozzle: 2.27, outlet: new Vector4(0, 0, 0, 0.07) };
    assert.deepEqual(exhaustFit(c, data, out).toArray(), [
      offset,
      height,
      2.27,
      0.07,
    ]);
    data.bore = 0.081;
    assert.deepEqual(exhaustFit(c, data, out).toArray(), [
      offset,
      height,
      2.27,
      0.081,
    ]);
  });
});

test("heat projects from both ports, widens aft and stops on cut or camera reversal", () => {
  const cam = new PerspectiveCamera(60, 1.6, 0.15, 300);
  const points = [-0.6, 0.6].flatMap((x) => [
    new Vector3(x, 0, -5),
    new Vector3(x, 0, -3),
  ]);
  const heat = { points, power: 0.72 };
  const out = points.map(() => new Vector4());
  assert.equal(projectHeat(heat, cam, out), 0.72);
  const [a, b, c, d] = out;
  assert.equal(a.z, 5);
  assert.equal(d.z, 3);
  assert.equal(a.y, 0.5);
  assert.equal(a.x + c.x, 1);
  assert.ok(b.x < a.x && a.x < 0.5 && 0.5 < c.x && c.x < d.x);
  assert.ok(b.w > a.w && a.w > 0);
  assert.equal(projectHeat(null, cam, out), 0);
  assert.equal(projectHeat({ ...heat, power: 0 }, cam, out), 0);
  cam.rotation.y = Math.PI;
  cam.updateMatrixWorld();
  assert.equal(projectHeat(heat, cam, out), 0);
  cam.rotation.y = 0;
  cam.updateMatrixWorld();
  for (const z of [-0.1, -27, 2]) {
    points[3].z = z;
    assert.equal(projectHeat(heat, cam, out), 0);
  }
});
