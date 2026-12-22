import * as T from "three";
import { casting } from "./hardware.js";
import { proportions } from "./road-kit.js";

const carbon = 0x202933,
  dark = 0x0b1119,
  steel = 0x515e6b,
  chrome = 0xb7c4c9,
  heat = 0xb48250;

export function roofModule(root, kit, id, { box, piece, bake, cylinder }) {
  const { fit } = root.userData;
  const [, , , , , scale, roof, station] = proportions[kit];
  const rig = new T.Group(),
    rotor = new T.Group();
  rig.name = "roof-" + id;
  const tint = new T.Color(fit.coat).lerp(new T.Color(0x485865), 0.25);
  const base = id === "avenger" ? 0.321 : 0.256;
  rig.scale.setScalar(scale);
  rig.position.set(0, roof + base * scale, station);
  root.add(rig);
  const ring = (x, y, z, r, depth, color, n = 24) => {
    const profile = [
      [r * 0.711, -depth * 0.35],
      [r * 0.731, -depth * 0.5],
      [r * 0.94, -depth * 0.5],
      [r, -depth * 0.29],
      [r, depth * 0.42],
      [r * 0.95, depth * 0.5],
      [r * 0.74, depth * 0.5],
      [r * 0.711, -depth * 0.35],
    ];
    piece(
      new T.LatheGeometry(
        profile.map(([a, b]) => new T.Vector2(a, b)),
        n,
      ).rotateX(Math.PI / 2),
      x,
      y,
      z,
      color,
    );
  };
  const tube = (x, y, z, r, len, c) =>
    piece(
      new T.CylinderGeometry(r, r, len, 20, 1, true).rotateX(Math.PI / 2),
      x,
      y,
      z,
      c,
    );
  const face = (x, y, z, w, h, d, c, region) =>
    piece(casting(w, h, d), x, y, z, c, false, region);
  const pin = (x, y, z) =>
    piece(
      new T.CylinderGeometry(0.018, 0.018, 0.015, 6).rotateZ(Math.PI * 0.5),
      x,
      y,
      z,
      chrome,
    );
  const tips = [];
  if (kit === 3) face(0, -base - 0.063, 0, 0.829, 0.179, 0.762, carbon);
  const tip = (x, y, z) =>
    tips.push([x * scale, rig.position.y + y * scale, station + z * scale]);
  const wide = id === "swarm" ? 0.785 : id === "prism" ? 0.68 : 0.59;
  for (const s of [-1, 1]) {
    const x = s * wide * 0.76;
    // Low saddle with separate isolation pads on each roof rail.
    box(x, -base - 0.022, 0.046, 0.207, 0.151, 0.851, dark);
    box(x, -base + 0.04, 0.046, 0.216, 0.067, 0.872, steel);
    for (const z of [-0.24, 0.32]) {
      box(x, -base + 0.085, z, 0.165, 0.077, 0.133, carbon);
      pin(x + s * 0.085, -base + 0.074, z);
    }
    for (const z of [-0.31, 0.368])
      box(0, -base + 0.101, z, wide * 2, 0.061, 0.117, carbon);
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(x, -base, 0.124),
      new T.Vector3(s * wide, -base + 0.105, 0.305),
      new T.Vector3(s * wide, -base + 0.155, 0.564),
      new T.Vector3(s * wide * 0.6, -0.061, 0.497),
    ]);
    piece(new T.TubeGeometry(curve, 12, 0.021, 7), 0, 0, 0, dark);
    piece(new T.TubeGeometry(curve, 12, 0.012, 6), 0, 0.029, 0, heat);
  }
  if (id === "avenger") {
    // Faceted drive housing, louvred heat sinks and a separate rotor.
    cylinder(0, 0, 0.136, 0.243, 0.765, carbon);
    for (const z of [-0.223, 0.023, 0.462]) ring(0, 0, z, 0.259, 0.06, steel);
    for (const s of [-1, 1]) {
      const x = 0.339 * s;
      face(x, -0.021, 0.118, 0.244, 0.362, 0.773, tint);
      face(x, -0.018, 0.506, 0.201, 0.267, 0.049, dark, "grille");
      face(x + s * 0.121, -0.018, 0.128, 0.027, 0.238, 0.522, carbon, "armor");
      for (let j = -2; j <= 2; j++) {
        box(x, j * 0.041, 0.534, 0.172, 0.013, 0.022, steel);
        box(x, 0.163, 0.26 + j * 0.073, 0.211, 0.032, 0.032, carbon);
      }
      for (const z of [-0.195, 0.43]) pin(x + s * 0.124, -0.015, z);
      box(x, -0.165, 0.532, 0.126, 0.024, 0.02, heat);
    }
    cylinder(0, 0, 0.54, 0.189, 0.063, steel);
    cylinder(0, 0, 0.582, 0.161, 0.029, dark);
    cylinder(0, 0, 0.606, 0.112, 0.022, heat);
    cylinder(0, 0, 0.624, 0.094, 0.026, carbon);
    cylinder(0, 0, 0.642, 0.056, 0.014, 0xff551c, true);
    face(0, 0.241, 0.124, 0.221, 0.048, 0.391, carbon, "warning");
    bake(rig);
    rig.add(rotor);
    for (let j = 0; j < 7; j++) {
      const a = (j * Math.PI * 2) / 7,
        x = 0.142 * Math.cos(a),
        y = 0.142 * Math.sin(a);
      tube(x, y, -0.782, 0.047, 1.119, steel);
      cylinder(x, y, -1.271, 0.044, 0.009, dark);
      ring(x, y, -1.35, 0.054, 0.079, chrome, 16);
      ring(x, y, -1.304, 0.051, 0.033, heat, 16);
    }
    for (const z of [-1.171, -0.694, -0.305]) {
      cylinder(0, 0, z, 0.204, 0.067, carbon);
      ring(0, 0, z, 0.214, 0.031, steel);
      for (let i = 0; i < 7; i++) {
        const a = (i * Math.PI * 2) / 7;
        cylinder(
          0.144 * Math.cos(a),
          0.144 * Math.sin(a),
          z - 0.036,
          0.058,
          0.025,
          steel,
        );
      }
    }
    cylinder(0, 0, -1.25, 0.058, 0.115, dark);
    tip(0, 0, -1.389);
    bake(rotor);
  } else {
    const swarm = id === "swarm",
      axes = swarm ? [-0.581, -0.198, 0.198, 0.581] : [-0.436, 0.436];
    for (const x of axes) {
      const side = Math.sign(x),
        w = swarm ? 0.356 : 0.461;
      const glow = swarm ? 0xff591c : 0x51e4ff;
      face(x, 0, 0.025, w, 0.336, 1.09, carbon);
      face(x, 0.126, 0.026, w + 0.013, 0.112, 1.029, tint);
      face(x, 0.182, 0.193, w * 0.75, 0.014, 0.257, steel, "warning");
      for (const z of [-0.39, 0.419]) {
        box(x, 0.016, z, w + 0.024, 0.362, 0.061, steel);
        pin(x + side * (w / 2 + 0.014), 0.047, z);
      }
      face(
        x + side * w * 0.5,
        -0.013,
        0.023,
        0.018,
        0.18,
        0.661,
        dark,
        "grille",
      );
      for (let j = -2; j <= 2; j++)
        piece(
          casting(0.029, 0.157, 0.024).rotateX(-0.31),
          x + side * (w * 0.5 + 0.016),
          -0.012,
          j * 0.085,
          steel,
        );
      cylinder(x, 0, 0.602, 0.154, 0.093, steel);
      cylinder(x, 0, 0.659, 0.124, 0.031, dark);
      cylinder(x, 0, 0.683, 0.102, 0.027, glow, true);
      cylinder(x, 0, 0.706, 0.082, 0.031, carbon);
      cylinder(x, 0, 0.729, 0.046, 0.029, glow, true);
      if (swarm) {
        // Recess the four launch cells into individual ceramic throats.
        ring(x, 0, -0.544, 0.164, 0.083, steel);
        ring(x, 0, -0.619, 0.158, 0.096, carbon);
        cylinder(x, 0, -0.581, 0.139, 0.043, dark);
        cylinder(x, 0, -0.611, 0.082, 0.011, glow, true);
        piece(new T.SphereGeometry(0.071, 16, 8), x, 0, -0.617, heat);
        tip(x, 0, -0.689);
      } else {
        cylinder(x, 0, -0.763, 0.112, 0.547, dark);
        for (let j = 0; j < 5; j++) {
          cylinder(x, 0, -0.562 - j * 0.099, 0.129, 0.027, glow, true);
          ring(x, 0, -0.602 - j * 0.099, 0.14, 0.04, steel);
        }
        for (const sign of [-1, 1]) {
          box(x + sign * 0.143, 0, -0.758, 0.051, 0.132, 0.589, carbon);
          box(x + sign * 0.146, 0.058, -0.769, 0.022, 0.019, 0.523, chrome);
        }
        ring(x, 0, -1.051, 0.135, 0.067, chrome);
        cylinder(x, 0, -1.043, 0.093, 0.016, glow, true);
        cylinder(x, 0, -1.055, 0.052, 0.019, 0xf4ffff, true);
        tip(x, 0, -1.085);
      }
    }
    bake(rig);
  }
  root.userData.roofTips = tips;
  root.userData.accessories = (c, dt) => {
    rig.visible = !c.dead;
    if (c.special?.active) rotor.rotation.z += dt * 31;
  };
}
