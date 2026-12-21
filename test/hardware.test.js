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
        spring: "spring-3",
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
      // An upper clevis is in chassis space. If it is merged into the
      // moving coil it appears outside the vehicle on compression.
      const coils = car.children.filter((x) => x.name === "coilover");
      assert.equal(coils.length, car.userData.wheels.length);
      for (const coil of coils) {
        const g = coil.children[0].geometry;
        g.computeBoundingBox();
        assert.ok(g.boundingBox.min.x > -0.4 && g.boundingBox.max.x < 0.4);
        assert.ok(g.boundingBox.min.z > -0.3 && g.boundingBox.max.z < 0.3);
      }
      for (const wheel of car.userData.wheels) {
        const rim = wheel.children.find(
          (m) => m.material === car.userData.mats.trim,
        );
        assert.ok(rim);
        assert.ok(
          !wheel.children.some((m) => m.geometry?.type === "TorusGeometry"),
        );
        const color = rim.geometry.attributes.color;
        const gold = new T.Color(0xffb22f);
        let custom = 0;
        for (let j = 0; j < color.count; j++)
          if (
            Math.abs(color.getX(j) - gold.r) +
              Math.abs(color.getY(j) - gold.g) +
              Math.abs(color.getZ(j) - gold.b) <
            0.001
          )
            custom++;
        assert.ok(custom > 50);
      }
      const opaque = new Set(),
        lamps = new Set();
      car.traverse((m) => {
        if (m.name === "equipment") opaque.add(m.material);
        if (m.name === "equipment-lights") lamps.add(m.material);
      });
      assert.equal(opaque.size, 1);
      assert.equal(lamps.size, 1);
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
