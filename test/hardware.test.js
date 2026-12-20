import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { casting, aerofoil } from "../src/hardware.js";
import { vehicle } from "../src/car.js";
import { casterShape } from "../src/chassis-shadow.js";

test("Folded castings are closed and all bevels face outward", () => {
  const g = casting(0.73, 0.38, 1.04);
  const { position: p } = g.attributes;
  const edges = new Map(),
    a = new T.Vector3(),
    b = a.clone(),
    c = a.clone();
  const ix = g.index.array;
  for (let i = 0; i < ix.length; i += 3) {
    a.fromBufferAttribute(p, ix[i]);
    b.fromBufferAttribute(p, ix[i + 1]);
    c.fromBufferAttribute(p, ix[i + 2]);
    assert.ok(b.sub(a).cross(c.sub(a)).dot(a) > 0);
    for (let j = 0; j < 3; j++) {
      const u = ix[i + j],
        v = ix[i + ((j + 1) % 3)],
        key = Math.min(u, v) * 32 + Math.max(u, v);
      edges.set(key, (edges.get(key) || 0) + (u < v ? 1 : -1));
    }
  }
  assert.equal(p.count, 24);
  assert.ok([...edges.values()].every((x) => !x));
  const foil = aerofoil(2.2, 0.45, 0.056, 0.062);
  assert.ok(foil.attributes.normal.array.every(Number.isFinite));
});
test("Equipped body, aerofoil and roof hardware share the moving shadow; rival launchers retain a distant silhouette", () => {
  const ctx = {
    fillRect() {},
    fillText() {},
    translate() {},
    rotate() {},
    save() {},
    restore() {},
  };
  globalThis.document = { createElement: () => ({ getContext: () => ctx }) };
  try {
    for (let i = 0; i < 8; i++) {
      const kit = {
        wing: "wing-4",
        engine: "engine-3",
        tire: "tire-3",
        rim: "rim-2",
        armor: "armor-3",
        turbo: "turbo-3",
        bumper: "bumper-3",
        special: ["swarm", "prism", "avenger"][i % 3],
      };
      const car = vehicle(i, 0, 0, new T.Texture(), kit);
      const { parts, shell } = car.userData;
      if ([0, 1, 2, 3, 7].includes(i)) {
        assert.equal(parts.wing.children.length, 1);
        assert.equal(parts.wing.children[0].name, "equipment");
      }
      const caster = casterShape(car);
      assert.ok(caster.attributes.position.array.every(Number.isFinite));
      const first = caster.drawRange.count;
      parts.wing.visible = false;
      caster.userData.syncPanels();
      assert.ok(caster.drawRange.count < first);
      parts.wing.visible = true;
      caster.userData.syncPanels();
      assert.equal(caster.drawRange.count, first);
      const rig = car.children.find(
        (o) => o !== shell && o.children.some((m) => m.name === "equipment"),
      );
      assert.ok(rig);
      rig.visible = false;
      caster.userData.syncPanels();
      assert.ok(caster.drawRange.count < first);
      if (i > 2) continue;
      const rival = vehicle(i, 2, 0, new T.Texture(), kit);
      const count = () => {
        let n = 0;
        rival.traverseVisible((o) => {
          if (o.name === "equipment") n += o.geometry.index.count;
        });
        return n;
      };
      const close = count();
      rival.userData.rackDetail(110, false);
      const far = count();
      assert.ok(far < close);
      rival.userData.rackDetail(86, false);
      assert.equal(count(), far);
      rival.userData.rackDetail(42, false);
      assert.equal(count(), close);
      rival.userData.rackDetail(42, true);
      assert.ok(count() < far);
    }
  } finally {
    delete globalThis.document;
  }
});
