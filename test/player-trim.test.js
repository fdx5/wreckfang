import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as T from "three";
import { vehicle } from "../src/car.js";
import { divide } from "../src/bodyshell.js";
import { unpackMotor } from "../src/showroom.js";
import { batchPanels } from "../src/panel-batches.js";
import { showroomReflections } from "../src/reflections.js";

const models =
  "goblin lightbody racer formula buggy hotrod armored placeholder".split(" ");
const equipped = {
  rim: "rim-2",
  tire: "tire-3",
  armor: "armor-3",
  bumper: "bumper-3",
  turbo: "turbo-3",
  spring: "spring-2",
  engine: "engine-4",
  wing: "wing-4",
  decal: "decal-2",
  neon: "neon-1",
  special: "avenger",
};
test("Modelled player vehicles keep working optics, paint, rolling hardware and detachable upgrades", () => {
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
    for (const [kit, key] of models.entries()) {
      const b = readFileSync(
        new URL("../src/motors/fleet-" + key + ".bin", import.meta.url),
      );
      const geo = unpackMotor(
        b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength),
      );
      const pieces = divide(geo, kit);
      const probe = { texture: new T.CubeTexture(), weight: { value: 0.65 } };
      const model = {
        pieces,
        probe,
        map: new T.Texture(),
        finishMap: new T.Texture(),
      };
      for (const setup of [
        {},
        equipped,
        { ...equipped, special: "prism" },
        { special: "swarm" },
      ]) {
        const car = vehicle(kit, 0, 0, new T.Texture(), setup, model);
        const {
          dressed,
          showWheelFaces,
          wheels,
          shell,
          mats,
          parts,
          fit,
          nozzle,
          setLamps,
        } = car.userData;
        assert.ok(
          dressed && mats.paint.clearcoat > 0.9 && !mats.paint.userData.motor,
        );
        assert.equal(wheels.length, kit === 6 ? 6 : pieces.wheels.length);
        for (const w of wheels) {
          assert.ok(w.children.some((o) => o.material === mats.trim));
          assert.ok(w.children.some((o) => o.material === mats.tire));
          assert.ok(w.children.some((o) => o.material.map?.isCanvasTexture));
          assert.equal(w.userData.radius, w.position.y);
        }
        showWheelFaces({ position: new T.Vector3(0, 2, 6) }, false);
        assert.ok(
          wheels.every((w) =>
            w.children
              .filter((o) => o.visible)
              .every((o) => o.material === mats.tire),
          ),
        );
        showWheelFaces({ position: new T.Vector3(5, 2, 2) }, false);
        assert.ok(
          wheels.find((w) => w.position.x > 0).children.every((o) => o.visible),
        );
        showWheelFaces({ position: new T.Vector3(0, 2, 6) }, true);
        assert.ok(wheels.every((w) => w.children.every((o) => o.visible)));
        assert.ok(shell.children.some((o) => o.material === mats.light));
        const spill = car.children.find((o) => o.isPointLight);
        setLamps({ braking: true, steer: 0, tail: 0 }, 0);
        assert.ok(spill.intensity > 6);
        setLamps({ dead: true, steer: 0, tail: 0 }, 0);
        assert.equal(spill.intensity, 0);
        assert.ok(nozzle > fit.exhaustZ);
        const { primaryTip, guns, heat, roofTips, accessories } = car.userData;
        const gun = guns[1];
        assert.ok(Math.abs(primaryTip[0] - gun.position.x) < 0.03);
        assert.equal(primaryTip[1], gun.position.y);
        assert.equal(primaryTip[2], gun.userData.home - gun.scale.z);
        const metal = { ...T.ShaderLib.standard, uniforms: {} };
        mats.weapon.onBeforeCompile(metal);
        assert.equal(metal.uniforms.barrelHeat, heat);
        if (setup.special) {
          const rig = car.getObjectByName("roof-" + setup.special);
          const bounds = new T.Box3().setFromObject(rig, true);
          const size = bounds.getSize(new T.Vector3());
          assert.ok(
            size.x > 0 && size.x < 1.45 && size.y > 0 && size.y < 0.68,
            key + " " + setup.special + " " + size.toArray(),
          );
          assert.equal(
            roofTips.length,
            { avenger: 1, prism: 2, swarm: 4 }[setup.special],
          );
          for (const tip of roofTips) {
            assert.ok(tip.every(Number.isFinite));
            assert.ok(
              Math.abs(bounds.min.z - tip[2]) < 0.04,
              key + " " + setup.special + " " + (bounds.min.z - tip[2]),
            );
          }
          accessories({ dead: true }, 0.1);
          assert.equal(rig.visible, false);
          accessories({ special: { active: 1 } }, 0.1);
          assert.equal(rig.visible, true);
        }
        showroomReflections(mats, probe.texture);
        const shader = { ...T.ShaderLib.physical, uniforms: {} };
        mats.paint.onBeforeCompile(shader);
        assert.match(shader.fragmentShader, /workshopLight/);
        assert.equal(shader.uniforms.graphic.value, setup.decal ? 2 : 0);
        if (kit === 0)
          assert.ok(shader.uniforms.doorBadge.value.isCanvasTexture);
        if (kit === 4 || kit === 5)
          assert.equal(shader.uniforms.bodyChart.value, model.map);
        if (setup.wing) {
          assert.ok(car.getObjectByName("equipment-lights"));
          assert.equal(
            car.children.filter((o) => o.name === "coilover").length,
            wheels.length,
          );
          if (parts.wing) assert.ok(parts.wing.getObjectByName("equipment"));
        }
        const sync = batchPanels(car);
        sync();
        const merged = shell.getObjectByName("factory-panels").children;
        assert.ok(merged.length);
        for (const m of merged) {
          const g = m.geometry;
          assert.ok(
            g.index.array.every((i) => i < g.attributes.position.count),
          );
          if (m.material !== mats.paint) assert.ok(g.attributes.uv.normalized);
        }
        const joined = Object.values(parts)
          .flatMap((p) => p.children)
          .find((o) => o.layers.mask === 0);
        const size = () =>
          merged.reduce((a, m) => a + m.geometry.drawRange.count, 0);
        const before = size();
        joined.geometry.attributes.position.needsUpdate = true;
        sync();
        assert.equal(size(), before - joined.geometry.index.count);
        assert.equal(joined.layers.mask, 1);
        sync(true);
        assert.equal(size(), before);
      }
    }
  } finally {
    delete globalThis.document;
  }
});
