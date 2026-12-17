import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { paint } from "./race.js";

export function texture(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const half = Math.PI / 2;
const steel = 0x737982,
  carbon = 0x12151b,
  dark = 0x060810,
  rubber = 0x161517,
  chrome = 0xc2c7cb;
// Batch rigid faces by material, maintaining independent local pivots for loose panels.
export function vehicle(kit, id = 0, colorIndex = id, wear = null) {
  const root = new T.Group(),
    shell = new T.Group(),
    parts = {},
    wheels = [];
  root.add(shell);
  const body = paint[colorIndex],
    accent = id === 0 ? 0xff5309 : 0xffb819,
    stripe = [1, 2, 4, 5].includes(colorIndex) ? carbon : 0xffecd2;
  const mats = {
    paint: new T.MeshStandardMaterial({
      map: wear,
      metalness: 0.65,
      roughness: 0.226,
      vertexColors: true,
      side: T.DoubleSide,
    }),
    trim: new T.MeshStandardMaterial({
      metalness: 0.41,
      roughness: 0.48,
      vertexColors: true,
      side: T.DoubleSide,
    }),
    glass: new T.MeshStandardMaterial({
      metalness: 0.63,
      roughness: 0.105,
      vertexColors: true,
      side: T.DoubleSide,
    }),
    tire: new T.MeshStandardMaterial({
      metalness: 0.07,
      roughness: 0.88,
      vertexColors: true,
    }),
    light: new T.MeshBasicMaterial({ vertexColors: true }),
  };
  let arrays = {};
  function add(geo, col, x, y, z, rx = 0, ry = 0, rz = 0, type = "trim") {
    let g = geo.index ? geo.toNonIndexed() : geo;
    g.rotateX(rx);
    g.rotateY(ry);
    g.rotateZ(rz);
    g.translate(x, y, z);
    const a = new Float32Array(g.attributes.position.count * 3),
      rgb = new T.Color(col);
    for (let i = 0; i < a.length; i += 3) rgb.toArray(a, i);
    g.setAttribute("color", new T.BufferAttribute(a, 3));
    if (type === "paint") {
      const pos = g.attributes.position,
        uv = [];
      for (let i = 0; i < pos.count; i++) {
        uv.push(
          (pos.getX(i) + pos.getZ(i) * 0.62) * 0.26 + 0.5,
          (pos.getY(i) + pos.getZ(i) * 0.19) * 0.55,
        );
      }
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    } else g.deleteAttribute("uv");
    (arrays[type] ??= []).push(g);
  }
  function box(
    col,
    x,
    y,
    z,
    w,
    h,
    d,
    rad = 0,
    type = "trim",
    rx = 0,
    ry = 0,
    rz = 0,
  ) {
    add(
      rad
        ? new RoundedBoxGeometry(w, h, d, 1, rad)
        : new T.BoxGeometry(w, h, d),
      col,
      x,
      y,
      z,
      rx,
      ry,
      rz,
      type,
    );
  }
  function cyl(col, x, y, z, r, d, axis = "x", type = "trim", sides = 24) {
    add(
      new T.CylinderGeometry(r, r, d, sides),
      col,
      x,
      y,
      z,
      axis === "z" ? half : 0,
      0,
      axis === "x" ? half : 0,
      type,
    );
  }
  function face(pts, col, type = "paint") {
    const geo = new T.BufferGeometry(),
      v = [];
    for (let i = 1; i < pts.length - 1; i++)
      v.push(...pts[0], ...pts[i], ...pts[i + 1]);
    geo.setAttribute("position", new T.Float32BufferAttribute(v, 3));
    geo.computeVertexNormals();
    add(geo, col, 0, 0, 0, 0, 0, 0, type);
  }
  function finish(group, x = 0, y = 0, z = 0) {
    for (const [type, geos] of Object.entries(arrays)) {
      const g = mergeGeometries(geos);
      g.translate(-x, -y, -z);
      const m = new T.Mesh(g, mats[type]);
      m.castShadow = type !== "light";
      m.receiveShadow = true;
      group.add(m);
    }
    group.position.set(x, y, z);
    arrays = {};
    return group;
  }
  function part(name, x, y, z) {
    const g = finish(new T.Group(), x, y, z);
    g.name = name;
    shell.add(g);
    parts[name] = g;
    return g;
  }
  function beam(a, b, r, col) {
    const v = new T.Vector3(...a),
      dir = new T.Vector3(...b).sub(v),
      center = v.clone().addScaledVector(dir, 0.5);
    const g = new T.CylinderGeometry(r, r, dir.length(), 8);
    g.applyQuaternion(
      new T.Quaternion().setFromUnitVectors(
        new T.Vector3(0, 1, 0),
        dir.normalize(),
      ),
    );
    add(g, col, ...center.toArray());
  }
  const h = kit === 2 ? 1.29 : kit === 1 ? 1.51 : 1.4,
    back = kit === 1 ? 0.94 : 0.65;
  const belt = kit === 2 ? 0.875 : 1.0;
  const nose = kit === 2 ? 0.85 : 0.938;
  box(carbon, 0, 0.48, 0, 1.71, 0.55, 4.36, 0.103);
  box(dark, 0, 0.77, 0, 1.88, 0.42, 4.51, 0.17);
  box(body, 0, belt - 0.105, 1.6, 1.96, 0.19, 1.28, 0.065, "paint");
  box(carbon, 0, 0.75, -1.51, 1.76, 0.17, 1.26, 0.045);
  // roof crown, rear glass, windshield and painted A/C pillars
  box(body, 0, h, 0.15, 1.51, 0.106, 2 * back - 0.12, 0.052, "paint");
  const front = 0.21 - back,
    end = 0.09 + back;
  face(
    [
      [-0.891, belt, -1.11],
      [0.891, belt, -1.11],
      [0.716, h, front],
      [-0.716, h, front],
    ],
    0x263749,
    "glass",
  );
  face(
    [
      [-0.891, belt, 1.65],
      [-0.714, h, end],
      [0.714, h, end],
      [0.891, belt, 1.65],
    ],
    0x253143,
    "glass",
  );
  for (let side of [-1, 1]) {
    const s = side;
    face(
      [
        [0.889 * s, belt, -1.1],
        [0.717 * s, h, front],
        [0.717 * s, h, end],
        [0.9 * s, belt, 1.62],
      ],
      0x1c2a3b,
      "glass",
    );
    face(
      [
        [0.73 * s, h + 0.032, end - 0.12],
        [0.9 * s, belt, 0.72],
        [0.98 * s, belt - 0.05, 1.69],
        [0.76 * s, h + 0.028, end + 0.05],
      ],
      body,
    );
    beam([0.89 * s, belt, -1.12], [0.728 * s, h, front], 0.045, body);
    beam([0.9 * s, belt, 0.4], [0.74 * s, h, 0.38], 0.044, carbon);
    beam([0.96 * s, belt, -1.1], [0.98 * s, belt, 1.64], 0.029, chrome);
    box(carbon, s * 0.966, 0.245, 0.02, 0.18, 0.135, 3.57, 0.025);
    box(accent, s * 1.055, 0.267, 0, 0.04, 0.033, 2.21);
    box(
      stripe,
      s * 0.213,
      h + 0.054,
      0.15,
      0.299,
      0.008,
      2 * back - 0.23,
      0,
      "paint",
    );
    box(stripe, s * 0.213, belt - 0.005, 1.94, 0.299, 0.012, 0.48, 0, "paint");
    // individual flared wheel arches with rivets and black liners
    for (let z of [-1.48, 1.47]) {
      for (let i = 0; i < 12; i++) {
        const a = -0.23 + (i * (Math.PI + 0.46)) / 12,
          b = a + (Math.PI + 0.46) / 12;
        const p = (angle, r, width) => [
          s * width,
          0.456 + Math.sin(angle) * r,
          z + Math.cos(angle) * r,
        ];
        face(
          [
            p(a, 0.495, 1.125),
            p(b, 0.495, 1.125),
            p(b, 0.58, 1.09),
            p(a, 0.58, 1.09),
          ],
          body,
        );
        face(
          [
            p(a, 0.58, 1.09),
            p(b, 0.58, 1.09),
            p(b, 0.56, 0.855),
            p(a, 0.56, 0.855),
          ],
          body,
        );
        face(
          [
            p(a, 0.495, 1.125),
            p(b, 0.495, 1.125),
            p(b, 0.495, 0.855),
            p(a, 0.495, 0.855),
          ],
          carbon,
          "trim",
        );
        if (!(i % 2))
          cyl(steel, ...p(b, 0.54, 1.116), 0.014, 0.025, "x", "trim", 8);
      }
      for (let k of [-1, 1]) {
        const edge = z + k * 0.56;
        box(body, s * 0.945, 0.63, edge, 0.18, 0.65, 0.34, 0.045, "paint");
      }
    }
    box(body, s * 0.91, 0.938, -1.57, 0.245, 0.17, 1.31, 0.08, "paint");
    box(body, s * 0.925, 0.99, 1.54, 0.27, 0.15, 1.38, 0.062, "paint");
    box(carbon, s * 0.925, 0.842, -0.018, 0.15, 0.176, 2.22, 0.06);
    for (const k of [-1, 1])
      box(carbon, s * 0.88, 0.892, k * 1.42, 0.212, 0.129, 0.862, 0.037);
    for (let j = 0; j < 3; j++)
      box(steel, s * 0.88, 0.703, 2.252, 0.038, 0.046, 0.04);

    for (let i = 0; i < 2; i++) {
      let x = (0.58 + i * 0.198) * s;
      cyl(steel, x, 0.726, -2.23, 0.098, 0.07, "z");
      cyl(0xffe8a4, x, 0.726, -2.277, 0.081, 0.035, "z", "light");
    }
  }
  // louvers follow slope of rear window
  for (let i = 0; i < (kit === 2 ? 0 : 8); i++) {
    const t = i / 8;
    box(
      0x12161b,
      0,
      h + 0.018 + (belt - h) * t,
      end + (1.65 - end) * t,
      1.45 + t * 0.28,
      0.028,
      0.11,
      0.009,
      "trim",
      0.16,
    );
  }
  box(carbon, 0, 0.747, 2.227, 1.98, 0.36, 0.094, 0.034);
  box(steel, 0, 0.563, 2.262, 1.93, 0.028, 0.043);
  box(carbon, 0, 0.728, -2.206, 1.94, 0.325, 0.095, 0.04);
  for (let i = 0; i < 7; i++)
    box(0x333537, 0, 0.608 + 0.037 * i, -2.258, 0.95, 0.012, 0.016);
  for (let s of [-1, 1]) {
    if (kit === 2) {
      box(
        0xff2617,
        s * 0.609,
        0.785,
        2.293,
        0.689,
        0.062,
        0.036,
        0.012,
        "light",
      );
      box(0xff321c, s * 0.676, 0.663, 2.293, 0.545, 0.04, 0.036, 0.01, "light");
    } else if (kit === 1) {
      for (let i = 0; i < 2; i++) {
        cyl(steel, s * (0.513 + i * 0.238), 0.741, 2.289, 0.122, 0.039, "z");
        cyl(
          0xfc2b10,
          s * (0.513 + i * 0.238),
          0.741,
          2.312,
          0.096,
          0.029,
          "z",
          "light",
        );
        cyl(0x721009, s * (0.513 + i * 0.238), 0.741, 2.33, 0.062, 0.009, "z");
      }
    } else
      for (let i = 0; i < 3; i++) {
        let x = s * (0.52 + i * 0.145);
        box(0x6d0603, x, 0.747, 2.288, 0.123, 0.245, 0.04, 0.014);
        box(0xff2110, x, 0.755, 2.313, 0.093, 0.199, 0.018, 0.007, "light");
        box(0xff9370, x, 0.755, 2.324, 0.029, 0.177, 0.008, 0, "light");
      }
    for (let i = 0; i < 2; i++) {
      const x = (0.585 + 0.17 * i) * s;
      cyl(steel, x, 0.282, 2.25, 0.089, 0.29, "z");
      cyl(0x080606, x, 0.282, 2.402, 0.07, 0.005, "z");
    }
  }
  for (let i = 0; i < 4; i++) {
    box(steel, 0, 0.846, -1.3 - 0.18 * i, 1.02, 0.031, 0.087, 0.014);
    for (let s of [-1, 1])
      box(steel, 0.75 * s, 0.673, 0.19 * i, 0.15, 0.12, 0.118, 0.019);
  }
  box(carbon, 0, 0.31, 2.07, 1, 0.185, 0.48, 0.025);
  for (let i = -3; i <= 3; i++)
    box(carbon, i * 0.14, 0.239, 2.21, 0.028, 0.143, 0.313);
  const number = String([27, 16, 88, 31, 7, 44, 63, 92][id]).padStart(2, "0");
  function decal(parent, text, w, h, x, y, z, angle = 0) {
    const map = texture(256, 112, (c) => {
      c.fillStyle = "#0c1017";
      c.fillRect(0, 0, 256, 112);
      c.fillStyle = "#f3e6c8";
      c.font = "italic 900 90px Arial";
      c.textAlign = "center";
      c.fillText(text, 128, 88, 224);
    });
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map }),
    );
    m.position.set(x, y, z);
    m.rotation.y = angle;
    parent.add(m);
  }
  finish(shell);
  decal(shell, "WF " + number, 0.45, 0.17, 0, 0.715, 2.287);
  for (const s of [-1, 1]) {
    box(body, s * 0.965, 0.637, 0, 0.135, 0.684, 1.62, 0.04, "paint");
    box(stripe, s * 1.033, 0.426, 0, 0.009, 0.105, 1.55);
    box(accent, s * 1.035, 0.52, 0, 0.009, 0.025, 1.55);
    box(chrome, s * 1.042, 0.862, 0.643, 0.033, 0.031, 0.188, 0.009);
    beam([s * 0.937, 0.966, -0.71], [s * 1.136, 1.09, -0.72], 0.029, carbon);
    box(body, s * 1.16, 1.115, -0.73, 0.211, 0.116, 0.165, 0.05, "paint");
    box(chrome, s * 1.16, 1.115, -0.648, 0.163, 0.074, 0.018, 0.008);
    const door = part(s === 1 ? "right" : "left", s * 0.965, 0.65, 0);
    decal(door, number, 0.61, 0.287, s * 0.074, 0.074, 0, s * half);
  }
  for (let s of [-1, 1]) {
    box(
      body,
      s * 0.422,
      (belt + nose) / 2 + 0.01,
      -1.654,
      0.852,
      0.107,
      1.21,
      0.046,
      "paint",
      (nose - belt) / 1.21,
    );
    box(
      stripe,
      s * 0.213,
      (belt + nose) / 2 + 0.068,
      -1.654,
      0.3,
      0.009,
      1.177,
      0,
      "paint",
      (nose - belt) / 1.21,
    );
    box(
      accent,
      s * 0.391,
      (belt + nose) / 2 + 0.068,
      -1.654,
      0.026,
      0.009,
      1.177,
      0,
      "paint",
      (nose - belt) / 1.21,
    );
    for (let i = 0; i < 4; i++)
      box(
        carbon,
        s * 0.608,
        1.004 - i * 0.018,
        -1.417 - 0.107 * i,
        0.265,
        0.035,
        0.073,
        0.009,
      );
  }
  part("hood", 0, 0.93, -1.64);
  const guns = {};
  for (const s of [-1, 1]) {
    const x = s * 1.016;
    // Recoiling receiver and a vented muzzle brake above each front fender.
    box(carbon, x, 1.085, -1.382, 0.188, 0.178, 0.47, 0.028);
    box(0x29313b, x, 1.207, -1.393, 0.226, 0.196, 0.68, 0.032);
    box(steel, x, 1.3, -1.375, 0.133, 0.034, 0.503, 0.009);
    for (let j = 0; j < 5; j++)
      box(dark, x, 1.315, -1.43 + 0.06 * j, 0.15, 0.026, 0.03);
    box(accent, x + s * 0.114, 1.24, -1.361, 0.009, 0.044, 0.359);
    cyl(steel, x, 1.21, -1.961, 0.059, 0.67, "z");
    for (let j = 0; j < 6; j++)
      cyl(carbon, x, 1.21, -1.988 + 0.052 * j, 0.074, 0.032, "z");
    cyl(0x31383c, x, 1.21, -2.221, 0.086, 0.234, "z");
    for (let j = 0; j < 3; j++)
      cyl(dark, x, 1.21, -2.163 - j * 0.061, 0.088, 0.025, "z");
    cyl(steel, x, 1.21, -2.339, 0.084, 0.014, "z");
    cyl(dark, x, 1.21, -2.349, 0.067, 0.009, "z");
    const gun = (guns[s] = finish(new T.Group(), x, 1.21, -1.34));
    shell.add(gun);
  }
  for (let j = -3; j <= 3; j++)
    box(steel, j * 0.24, 0.485, 2.38, 0.027, 0.022, 0.02);
  if (kit === 1)
    for (const s of [-1, 1])
      box(steel, s * 0.42, 0.482, 2.365, 0.09, 0.32, 0.104, 0.023);
  box(body, 0, 0.457, 2.282, 2.081, 0.187, 0.176, 0.053, "paint");
  box(steel, 0, 0.5, 2.368, 1.86, 0.035, 0.024);
  for (let s of [-1, 1])
    box(0xff4312, s * 0.884, 0.437, 2.369, 0.164, 0.04, 0.017, 0, "light");
  part("rear", 0, 0.46, 2.29);
  box(body, 0, 0.437, -2.247, 2.065, 0.237, 0.21, 0.046, "paint");
  box(carbon, 0, 0.401, -2.36, 1.12, 0.152, 0.029);
  box(carbon, 0, 0.254, -2.24, 2.15, 0.078, 0.42, 0.029);
  box(accent, 0, 0.263, -2.451, 2.041, 0.03, 0.028);
  part("front", 0, 0.38, -2.29);
  const wh = kit === 1 ? 1.14 : kit === 2 ? 1.34 : 1.26;
  for (let s of [-1, 1]) {
    box(
      carbon,
      0.6 * s,
      (wh + 0.935) / 2,
      2.035,
      0.041,
      wh - 0.88,
      0.143,
      0,
      "trim",
      0.25,
    );
    box(body, s * 1.026, wh, 2.1, 0.046, 0.162, 0.397, 0.017, "paint");
  }
  box(carbon, 0, wh, 2.099, 2.074, 0.062, 0.331, 0.021, "trim", -0.102);
  box(accent, 0, wh + 0.029, 2.26, 2.064, 0.035, 0.027);
  part("wing", 0, wh, 2.08);
  // Independent wheels, drilled rotors, recessed rims and spoke faces.
  for (let x of [-0.945, 0.945])
    for (let z of [-1.48, 1.47]) {
      const s = Math.sign(x);
      cyl(rubber, 0, 0, 0, 0.438, 0.354, "x", "tire", 36);
      for (let i = 0; i < 4; i++)
        cyl(0x08090b, -0.124 + i * 0.081, 0, 0, 0.44, 0.01, "x", "tire", 36);
      cyl(steel, 0.181 * s, 0, 0, 0.334, 0.019);
      cyl(dark, 0.196 * s, 0, 0, 0.308, 0.018);
      cyl(0x52545a, 0.208 * s, 0, 0, 0.233, 0.022);
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI * 0.2;
        box(
          kit === 1 ? chrome : 0x292e34,
          0.227 * s,
          0.18 * Math.cos(a),
          0.18 * Math.sin(a),
          0.047,
          0.267,
          0.047,
          0,
          "trim",
          a + 0.113,
        );
      }
      cyl(steel, 0.249 * s, 0, 0, 0.081, 0.048);
      cyl(accent, 0.274 * s, 0, 0, 0.052, 0.016);
      for (let j = 0; j < 5; j++)
        cyl(
          chrome,
          0.277 * s,
          0.066 * Math.cos(j * 1.257),
          0.066 * Math.sin(j * 1.257),
          0.01,
          0.016,
          "x",
          "trim",
          6,
        );
      for (let j = 0; j < 24; j++)
        cyl(
          carbon,
          0.225 * s,
          0.28 * Math.cos(j * 0.262),
          0.28 * Math.sin(j * 0.262),
          0.011,
          0.012,
          "x",
          "trim",
          6,
        );
      const w = finish(new T.Group());
      w.position.set(x, 0.444, z);
      root.add(w);
      wheels.push(w);
    }
  root.userData = { guns, parts, wheels, shell, mats };
  return root;
}
