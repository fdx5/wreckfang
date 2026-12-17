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
    paint: new T.MeshPhysicalMaterial({
      clearcoat: 0.85,
      clearcoatRoughness: 0.128,
      map: wear,
      metalness: 0.56,
      roughness: 0.264,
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
      roughness: 0.058,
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
  const number = String([27, 16, 88, 31, 7, 44, 63, 92][id]).padStart(2, "0");
  function decal(parent, text, w, h, x, y, z, angle = 0) {
    const map = texture(256, 112, (c) => {
      const badge = text.length > 2;
      c.fillStyle = badge ? "#05070c" : "#ede4c7";
      c.fillRect(0, 0, 256, 112);
      c.fillStyle = badge ? "#dfc99f" : "#15171d";
      c.fillRect(0, 0, 256, 21);
      c.fillStyle = badge ? "#212121" : "#f3e6c8";
      c.font = "bold 17px Arial";
      c.textAlign = "center";
      c.fillText(
        badge ? "RED ROCK COUNTY" : "WRECKFANG    /    WORKS",
        128,
        16,
      );
      c.fillStyle = badge ? "#f9eed0" : "#16191c";
      c.font = "italic 900 85px Arial";
      c.fillText(text, 128, 98, 224);
      if (!badge) {
        c.fillStyle = "#f45c18";
        c.fillRect(0, 21, 19, 91);
        c.fillRect(237, 21, 19, 91);
      }
    });
    const m = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map }),
    );
    m.position.set(x, y, z);
    m.rotation.y = angle;
    parent.add(m);
  }
  // The different silhouettes share only running gear, panel pivots and materials.
  function pickup() {
    box(carbon, 0, 0.59, 0, 1.78, 0.39, 4.43, 0.086);
    box(body, 0, 1.01, -1.58, 2.06, 0.51, 1.38, 0.088, "paint");
    box(carbon, 0, 0.965, -2.249, 1.45, 0.47, 0.092, 0.048);
    for (let j = 0; j < 5; j++)
      box(steel, 0, 0.795 + j * 0.085, -2.305, 1.22, 0.022, 0.024);
    box(dark, 0, 1.025, -2.322, 0.448, 0.153, 0.039, 0.012);
    for (const s of [-1, 1]) {
      for (let j = 0; j < 4; j++)
        box(
          carbon,
          s * (0.255 + j * 0.115),
          0.977,
          -2.306,
          0.034,
          0.343,
          0.036,
        );
      beam(
        [s * 0.374, 0.723, -2.461],
        [s * 0.567, 1.309, -2.403],
        0.043,
        carbon,
      );
      beam(
        [s * 0.913, 0.691, -2.433],
        [s * 1.122, 0.621, -2.181],
        0.048,
        steel,
      );
      box(
        0xfbe390,
        s * 0.67,
        0.696,
        -2.414,
        0.304,
        0.09,
        0.041,
        0.019,
        "light",
      );
      for (let i = 0; i < 3; i++)
        box(
          steel,
          s * (0.083 + i * 0.054),
          1.023,
          -2.348,
          0.026,
          0.106,
          0.021,
          0.004,
          "trim",
          0,
          0,
          -s * 0.54,
        );
      for (let j = 0; j < 5; j++)
        box(carbon, s * 0.902, 1.175 - j * 0.061, 1.31, 0.085, 0.035, 0.602);
    }
    beam([-0.58, 1.303, -2.393], [0.58, 1.303, -2.393], 0.043, carbon);
    box(body, 0, 1.1, -0.24, 1.97, 0.51, 1.64, 0.071, "paint");
    box(body, 0, 1.997, -0.101, 1.865, 0.104, 1.225, 0.052, "paint");
    box(carbon, 0, 1.111, 1.453, 1.87, 0.146, 1.78, 0.04);
    box(body, 0, 1.068, 2.221, 1.995, 0.502, 0.15, 0.035, "paint");
    box(dark, 0, 1.26, 2.3, 1.66, 0.08, 0.02);
    for (const s of [-1, 1]) {
      const a = (x, y, z) => [x * s, y, z];
      box(body, ...a(0.942, 1.11, 1.437), 0.281, 0.5, 1.731, 0.062, "paint");
      box(carbon, ...a(0.93, 1.364, 1.45), 0.245, 0.05, 1.697, 0.02);
      box(carbon, ...a(0.898, 1.056, 2.28), 0.24, 0.46, 0.065, 0.028);
      for (let j = 0; j < 3; j++)
        box(
          0xff2711,
          ...a(0.898, 0.93 + j * 0.124, 2.318),
          0.17,
          0.085,
          0.036,
          0.012,
          "light",
        );
      box(
        0xfff6bd,
        ...a(0.825, 1.04, -2.277),
        0.343,
        0.161,
        0.056,
        0.024,
        "light",
      );
      box(
        0xff8714,
        ...a(0.826, 0.912, -2.274),
        0.29,
        0.048,
        0.055,
        0.012,
        "light",
      );
      for (const z of [-1.48, 1.47]) {
        for (let j = 0; j < 12; j++) {
          const v = ((j + 0.5) * Math.PI) / 12;
          box(
            carbon,
            ...a(0.976, 0.531 + 0.667 * Math.sin(v), z + 0.667 * Math.cos(v)),
            0.403,
            0.119,
            0.194,
            0.024,
            "trim",
            half - v,
          );
        }
      }
      face(
        [
          a(0.954, 1.31, -1.02),
          a(0.85, 1.96, -0.642),
          a(0.85, 1.96, 0.46),
          a(0.954, 1.31, 0.526),
        ],
        0x16293c,
        "glass",
      );
      beam(a(0.965, 1.289, -1.04), a(0.861, 1.964, -0.642), 0.071, body);
      beam(a(0.976, 1.29, 0.509), a(0.858, 1.98, 0.461), 0.099, body);
      beam(a(0.811, 1.995, 0.534), a(0.796, 1.34, 1.78), 0.066, carbon);
      beam(a(0.811, 1.995, 0.534), a(-0.811, 1.33, 0.556), 0.043, accent);
      beam(a(0.811, 1.995, 0.534), a(0.811, 1.34, 0.56), 0.057, carbon);
      beam(a(1.062, 0.554, 0.833), a(1.062, 0.554, -0.83), 0.062, steel);
      cyl(steel, ...a(0.626, 0.462, 2.267), 0.123, 0.233, "z");
      cyl(dark, ...a(0.626, 0.462, 2.39), 0.093, 0.021, "z");
      // Two exposed spare wheels with retaining straps.
      add(
        new T.TorusGeometry(0.327, 0.116, 8, 26),
        rubber,
        ...a(0.399, 1.451, 1.29),
        -1.04,
      );
      add(
        new T.CylinderGeometry(0.222, 0.222, 0.18, 20),
        steel,
        ...a(0.399, 1.451, 1.29),
        0.53,
      );
      beam(a(0.399, 1.29, 1.92), a(0.399, 1.819, 0.746), 0.038, accent);
    }
    for (const [z, q] of [
      [-1.03, -0.65],
      [0.51, 0.46],
    ]) {
      face(
        [
          [-0.954, 1.301, z],
          [0.954, 1.301, z],
          [0.854, 1.971, q],
          [-0.854, 1.971, q],
        ],
        0x182538,
        "glass",
      );
    }
    finish(shell);
    decal(shell, "BAJA " + number, 0.973, 0.213, 0, 1.056, 2.31);
    for (const s of [-1, 1]) {
      box(body, s * 0.965, 1.015, -0.233, 0.128, 0.725, 1.444, 0.041, "paint");
      box(stripe, s * 1.03, 0.837, -0.233, 0.014, 0.264, 1.415);
      box(accent, s * 1.04, 0.68, -0.23, 0.01, 0.043, 1.38);
      box(carbon, s * 1.06, 1.228, 0.322, 0.04, 0.056, 0.179);
      box(carbon, s * 1.141, 1.446, -0.732, 0.279, 0.16, 0.18, 0.052);
      const d = part(s > 0 ? "right" : "left", 0.965 * s, 1, -0.23);
      decal(d, number, 0.516, 0.26, 0.081 * s, 0.025, 0, s * half);
    }
    box(body, 0, 1.269, -1.651, 1.65, 0.111, 1.239, 0.044, "paint");
    box(carbon, 0, 1.332, -1.527, 0.85, 0.083, 0.647, 0.027);
    part("hood", 0, 1.267, -1.651);
    for (const z of [-1, 1]) {
      box(carbon, 0, 0.651, 2.281 * z, 2.147, 0.238, 0.213, 0.054);
      for (const s of [-1, 1])
        box(accent, s * 0.402, 0.597, 2.387 * z, 0.121, 0.188, 0.106, 0.024);
      beam([-1.091, 0.774, 2.39 * z], [1.091, 0.774, 2.39 * z], 0.051, steel);
      part(z === 1 ? "rear" : "front", 0, 0.662, 2.312 * z);
    }
    box(carbon, 0, 2.076, -0.439, 1.695, 0.121, 0.153, 0.034);
    for (let j = -6; j <= 6; j++)
      box(
        0xffefa9,
        j * 0.124,
        2.084,
        -0.526,
        0.09,
        0.072,
        0.022,
        0.009,
        "light",
      );
    part("wing", 0, 2.076, -0.44);
  }
  function prototype() {
    // Loft the outer skin through transverse sections. Each section has flared wheel shoulders.
    const sections = [
      [-2.32, 0.82, 0.39],
      [-2.04, 1.01, 0.714],
      [-1.72, 1.112, 0.902],
      [-1.39, 1.117, 0.961],
      [-1.08, 1.061, 0.839],
      [-0.834, 0.976, 0.727],
      [0, 0.91, 0.647],
      [0.777, 1.06, 0.811],
      [1.264, 1.143, 0.965],
      [1.63, 1.139, 0.993],
      [2.06, 1.082, 0.911],
      [2.255, 0.996, 0.827],
    ];
    box(dark, 0, 0.353, -2.228, 1.811, 0.283, 0.263, 0.087);
    box(carbon, 0, 0.515, -1.77, 1.28, 0.174, 0.803, 0.072, "trim", -0.24);
    for (const s of [-1, 1]) {
      box(
        carbon,
        s * 0.622,
        0.545,
        -2.167,
        0.601,
        0.213,
        0.146,
        0.054,
        "trim",
        0,
        -s * 0.13,
        0.082 * s,
      );
      for (let j = 0; j < 4; j++)
        box(
          steel,
          s * (0.45 + 0.09 * j),
          0.332,
          -2.369,
          0.022,
          0.132,
          0.035,
          0.004,
          "trim",
          0,
          0,
          -0.22 * s,
        );
    }

    box(carbon, 0, 0.363, 0.02, 1.77, 0.431, 4.381, 0.167);
    for (const s of [-1, 1]) {
      const a = (x, y, z) => [s * x, y, z];
      const row = ([z, w, y]) => [
        a(0.29, y * 0.73, z),
        a(w * 0.72, y - 0.061, z),
        a(w * 0.91, y, z),
        a(w, y - 0.087, z),
        a(w, Math.abs(Math.abs(z) - 1.48) < 0.46 ? y - 0.114 : 0.305, z),
        a(w * 0.82, Math.abs(Math.abs(z) - 1.48) < 0.46 ? y - 0.127 : 0.198, z),
      ];
      for (let i = 1; i < sections.length; i++) {
        const l = row(sections[i - 1]),
          r = row(sections[i]);
        for (let j = 0; j < 5; j++) {
          if (j === 3 && (i === 6 || i === 7)) continue;
          face([l[j], r[j], r[j + 1], l[j + 1]], j === 4 ? carbon : body);
        }
      }
      for (const center of [-1.48, 1.47]) {
        for (let j = 0; j < 16; j++) {
          const rim = (step, r, x) =>
            a(
              x,
              0.417 + Math.sin((step * Math.PI) / 16) * r,
              center + Math.cos((step * Math.PI) / 16) * r,
            );
          face(
            [
              rim(j, 0.45, 1.138),
              rim(j + 1, 0.45, 1.138),
              rim(j + 1, 0.516, 1.119),
              rim(j, 0.516, 1.119),
            ],
            body,
          );
          face(
            [
              rim(j, 0.45, 1.138),
              rim(j + 1, 0.45, 1.138),
              rim(j + 1, 0.45, 0.893),
              rim(j, 0.45, 0.893),
            ],
            carbon,
            "trim",
          );
        }
      }
      box(carbon, ...a(0.997, 0.215, 0), 0.155, 0.115, 2.057, 0.032);
      box(accent, ...a(1.08, 0.247, 0), 0.022, 0.031, 2.018);
      for (let i = 0; i < 3; i++)
        box(
          0xd7faff,
          ...a(0.683, 0.467 + i * 0.043, -2.27 + i * 0.035),
          0.398,
          0.031,
          0.044,
          0.012,
          "light",
          0,
          -s * 0.17,
          0.078 * s,
        );
      face(
        [
          a(0.855, 0.704, -1.077),
          a(0.629, 1.165, -0.132),
          a(0.611, 1.161, 0.506),
          a(0.888, 0.815, 1.212),
        ],
        0x0b1825,
        "glass",
      );
      beam(a(0.855, 0.702, -1.077), a(0.629, 1.166, -0.132), 0.036, body);
      beam(a(0.611, 1.161, 0.506), a(0.882, 0.818, 1.2), 0.061, body);
      box(body, ...a(1.047, 0.917, -0.602), 0.214, 0.09, 0.206, 0.045, "paint");
      beam(a(0.835, 0.793, -0.54), a(1.019, 0.916, -0.6), 0.022, carbon);
      for (let j = 0; j < 3; j++)
        box(
          carbon,
          ...a(0.786, 0.93 - j * 0.014, 1.55 + 0.128 * j),
          0.34,
          0.061,
          0.056,
          0.01,
        );
      box(carbon, ...a(0.752, 0.707, 2.23), 0.546, 0.288, 0.107, 0.038);
      for (let j = 0; j < 3; j++)
        box(
          0xff2411,
          ...a(0.641 + 0.127 * j, 0.727, 2.289),
          0.077,
          0.184,
          0.024,
          0.013,
          "light",
          0,
          0,
          -0.43 * s,
        );
      cyl(steel, ...a(0.16, 0.504, 2.23), 0.115, 0.235, "z");
      cyl(dark, ...a(0.16, 0.504, 2.355), 0.096, 0.024, "z");
    }
    box(body, 0, 1.162, 0.191, 1.26, 0.069, 0.684, 0.032, "paint");
    face(
      [
        [-0.855, 0.704, -1.077],
        [0.855, 0.704, -1.077],
        [0.628, 1.172, -0.132],
        [-0.628, 1.172, -0.132],
      ],
      0x162635,
      "glass",
    );
    face(
      [
        [-0.611, 1.161, 0.506],
        [0.611, 1.161, 0.506],
        [0.887, 0.802, 1.399],
        [-0.887, 0.802, 1.399],
      ],
      0x111923,
      "glass",
    );
    box(carbon, 0, 0.683, 1.801, 1.487, 0.342, 0.882, 0.073);
    for (let j = 0; j < 7; j++)
      box(steel, 0, 0.872, 1.36 + 0.113 * j, 1.107, 0.027, 0.05, 0.009);
    box(body, 0, 0.726, 2.241, 1.971, 0.206, 0.061, 0.02, "paint");
    box(0xff240b, 0, 0.775, 2.289, 1.312, 0.027, 0.032, 0.008, "light");
    for (let j = -4; j <= 4; j++)
      box(
        carbon,
        j * 0.219,
        0.261,
        2.203,
        0.029,
        0.221,
        0.306,
        0,
        "trim",
        0.28,
      );
    finish(shell);
    decal(shell, number, 0.334, 0.151, 0, 0.654, 2.288);
    for (const s of [-1, 1]) {
      const a = (x, y, z) => [x * s, y, z];
      face(
        [
          a(0.989, 0.645, -0.923),
          a(1.062, 0.751, 0.787),
          a(0.971, 0.292, 0.857),
          a(0.992, 0.269, -0.918),
        ],
        body,
      );
      face(
        [
          a(1.074, 0.69, 0.795),
          a(1.077, 0.394, 0.738),
          a(1.038, 0.307, -0.373),
        ],
        carbon,
      );
      const d = part(s > 0 ? "right" : "left", s, 0.52, 0);
      decal(d, number, 0.441, 0.207, 0.044 * s, 0.021, -0.368, s * half);
    }
    // Tie the bonnet into both swept fenders, with a recessed central stripe.
    const ribs = [
      [-2.35, 0.487, 0.48],
      [-2.04, 0.644, 0.723],
      [-1.72, 0.752, 0.852],
      [-1.39, 0.783, 0.89],
      [-1.075, 0.76, 0.797],
    ];
    for (let i = 1; i < ribs.length; i++) {
      const [z, h, k] = ribs[i - 1],
        [end, r, t] = ribs[i];
      for (const side of [-1, 1]) {
        const a = (x, y, d) => [side * x, y, d];
        face(
          [
            a(0, h, z),
            a(0, r, end),
            a(0.146, r + 0.012, end),
            a(0.146, h + 0.012, z),
          ],
          carbon,
          "trim",
        );
        face(
          [
            a(0.146, h + 0.012, z),
            a(0.146, r + 0.012, end),
            a(0.19, r + 0.021, end),
            a(0.19, h + 0.021, z),
          ],
          accent,
        );
        face(
          [
            a(0.19, h + 0.021, z),
            a(0.19, r + 0.021, end),
            a(0.656, t, end),
            a(0.656, k, z),
          ],
          body,
        );
        face(
          [
            a(0.656, k, z),
            a(0.656, t, end),
            a(0.71, t - 0.132, end),
            a(0.71, k - 0.132, z),
          ],
          body,
        );
      }
    }
    for (const side of [-1, 1])
      for (let i = 0; i < 5; i++)
        box(
          carbon,
          side * 0.419,
          0.812 + 0.008 * i,
          -1.706 + i * 0.066,
          0.312,
          0.036,
          0.049,
          0.012,
          "trim",
          -0.084,
          0,
          side * 0.218,
        );
    part("hood", 0, 0.517, -1.67);
    for (const s of [-1, 1]) {
      box(carbon, s * 0.554, 0.437, 2.269, 0.612, 0.097, 0.142, 0.026);
      box(accent, s * 0.554, 0.479, 2.325, 0.588, 0.031, 0.026);
    }
    part("rear", 0, 0.431, 2.272);
    box(carbon, 0, 0.191, -2.22, 2.136, 0.101, 0.433, 0.041);
    box(accent, 0, 0.191, -2.44, 1.897, 0.036, 0.02);
    part("front", 0, 0.194, -2.222);
    for (const s of [-1, 1]) {
      beam([0.41 * s, 0.85, 1.863], [0.592 * s, 1.155, 2.08], 0.038, steel);
      box(body, s * 1.139, 1.182, 2.02, 0.041, 0.224, 0.447, 0.018, "paint");
    }
    box(carbon, 0, 1.184, 2.03, 2.26, 0.058, 0.31, 0.025, "trim", -0.14);
    box(accent, 0, 1.196, 2.183, 2.253, 0.042, 0.026);
    part("wing", 0, 1.18, 2.05);
  }
  function muscle() {
    const h = 1.4,
      back = 0.65,
      belt = 1,
      nose = 0.938;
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
      0x18212e,
      "glass",
    );
    face(
      [
        [-0.891, belt, 1.65],
        [-0.714, h, end],
        [0.714, h, end],
        [0.891, belt, 1.65],
      ],
      0x111c29,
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
      box(
        stripe,
        s * 0.213,
        belt - 0.005,
        1.94,
        0.299,
        0.012,
        0.48,
        0,
        "paint",
      );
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
    // Braced intake, grille surround, tow hooks and splitter stays
    for (const side of [-1, 1]) {
      for (let j = 0; j < 5; j++)
        box(
          carbon,
          side * 0.591,
          1.067 - j * 0.012,
          -1.28 - j * 0.099,
          0.296,
          0.042,
          0.081,
          0.013,
          "trim",
          0.14,
        );
      box(chrome, side * 0.947, 0.727, -2.262, 0.03, 0.292, 0.052, 0.013);
      box(
        0xf69a24,
        side * 0.786,
        0.513,
        -2.368,
        0.259,
        0.042,
        0.02,
        0.008,
        "light",
      );
      beam(
        [side * 0.738, 0.593, -2.362],
        [side * 0.876, 0.279, -2.402],
        0.013,
        steel,
      );
      beam(
        [side * 0.4, 0.541, 2.348],
        [side * 0.542, 0.247, 2.396],
        0.018,
        steel,
      );
      beam(
        [side * 0.93, 0.406, 2.237],
        [side * 1.124, 0.227, 2.263],
        0.023,
        carbon,
      );
      for (let j = 0; j < 3; j++)
        box(
          carbon,
          side * 1.025,
          0.77 - j * 0.122,
          1.988,
          0.152,
          0.063,
          0.293,
          0.015,
          "trim",
          -0.16,
        );
    }
    box(chrome, 0, 0.899, -2.258, 1.884, 0.029, 0.043, 0.014);
    box(steel, 0, 0.551, -2.26, 1.895, 0.018, 0.031);
    box(dark, 0, 0.716, -2.268, 0.249, 0.127, 0.053, 0.026);
    for (const s of [-1, 1])
      box(
        accent,
        s * 0.046,
        0.721,
        -2.301,
        0.029,
        0.087,
        0.014,
        0,
        "trim",
        0,
        0,
        -s * 0.5,
      );
    for (let j = 0; j < 13; j++)
      box(
        0x272c33,
        (j - 6) * 0.072,
        0.403,
        -2.381,
        0.017,
        0.12,
        0.025,
        0.005,
        "trim",
        0,
        0,
        0.3,
      );
    // louvers follow slope of rear window
    for (let i = 0; i < 8; i++) {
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
    for (const s of [-1, 1]) {
      beam([0.716 * s, 1.414, 0.691], [0.935 * s, 1.027, 1.668], 0.052, body);
      beam(
        [0.582 * s, 1.413, 0.719],
        [0.689 * s, 1.015, 1.634],
        0.016,
        0x262c30,
      );
      box(chrome, s * 0.999, 0.745, 2.209, 0.032, 0.343, 0.042, 0.014);
      box(0x11151b, s * 0.908, 0.314, 2.282, 0.115, 0.22, 0.166, 0.033);
      for (let j = 0; j < 5; j++)
        box(0x383a3f, s * 0.33, 0.63 + j * 0.048, 2.284, 0.165, 0.015, 0.016);
    }
    box(body, 0, 0.959, 2.193, 2.112, 0.097, 0.183, 0.046, "paint");
    box(accent, 0, 0.956, 2.283, 1.987, 0.014, 0.012);
    box(carbon, 0, 0.747, 2.227, 1.98, 0.36, 0.094, 0.034);
    box(steel, 0, 0.563, 2.262, 1.93, 0.028, 0.043);
    box(carbon, 0, 0.728, -2.206, 1.94, 0.325, 0.095, 0.04);
    for (let i = 0; i < 7; i++)
      box(0x333537, 0, 0.608 + 0.037 * i, -2.258, 0.95, 0.012, 0.016);
    for (let s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        let x = s * (0.52 + i * 0.145);
        box(
          0x6d0603,
          x,
          0.747,
          2.288,
          0.123,
          0.245,
          0.04,
          0.014,
          "trim",
          0,
          0,
          -s * 0.189,
        );
        box(
          0xff2110,
          x,
          0.755,
          2.313,
          0.093,
          0.199,
          0.018,
          0.007,
          "light",
          0,
          0,
          -s * 0.189,
        );
        box(
          0xff9370,
          x,
          0.755,
          2.324,
          0.029,
          0.177,
          0.008,
          0,
          "light",
          0,
          0,
          -s * 0.189,
        );
        for (let j = -2; j <= 2; j++)
          box(
            0x900e04,
            x + j * s * 0.007,
            0.755 + j * 0.037,
            2.33,
            0.086,
            0.006,
            0.009,
          );
      }
      for (let i = 0; i < 2; i++) {
        const x = (0.585 + 0.17 * i) * s;
        cyl(steel, x, 0.282, 2.25, 0.099, 0.29, "z");
        add(new T.TorusGeometry(0.084, 0.009, 5, 24), chrome, x, 0.282, 2.402);
        cyl(0x534234, x, 0.282, 2.391, 0.087, 0.019, "z");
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
    for (let j = -3; j <= 3; j++)
      box(steel, j * 0.24, 0.485, 2.38, 0.027, 0.022, 0.02);

    box(body, 0, 0.457, 2.282, 2.081, 0.187, 0.176, 0.053, "paint");
    box(steel, 0, 0.5, 2.368, 1.86, 0.035, 0.024);
    for (let s of [-1, 1])
      box(0xff4312, s * 0.884, 0.437, 2.369, 0.164, 0.04, 0.017, 0, "light");
    box(carbon, 0, 0.42, 2.36, 1.537, 0.09, 0.051, 0.014);
    for (let j = -6; j <= 6; j++)
      box(
        steel,
        j * 0.111,
        0.423,
        2.391,
        0.042,
        0.058,
        0.014,
        0.005,
        "trim",
        0,
        0,
        -0.28,
      );
    for (const side of [-1, 1]) {
      add(
        new T.TorusGeometry(0.048, 0.014, 6, 16),
        accent,
        0.352 * side,
        0.33,
        2.391,
      );
      box(carbon, 0.898 * side, 0.319, 2.329, 0.262, 0.074, 0.233, 0.016);
    }
    part("rear", 0, 0.46, 2.29);
    box(body, 0, 0.437, -2.247, 2.065, 0.237, 0.21, 0.046, "paint");
    box(carbon, 0, 0.401, -2.36, 1.12, 0.152, 0.029);
    box(carbon, 0, 0.254, -2.24, 2.15, 0.078, 0.42, 0.029);
    box(accent, 0, 0.263, -2.451, 2.041, 0.03, 0.028);
    part("front", 0, 0.38, -2.29);
    const wh = 1.146;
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
    for (let s of [-1, 1]) {
      box(steel, 0.531 * s, 1.012, 2.007, 0.168, 0.017, 0.268, 0.007);
      for (let j = 0; j < 3; j++)
        cyl(
          chrome,
          1.049 * s,
          wh,
          2.015 + j * 0.094,
          0.012,
          0.009,
          "x",
          "trim",
          8,
        );
    }
    box(carbon, 0, wh, 2.099, 2.074, 0.062, 0.331, 0.021, "trim", -0.102);
    box(accent, 0, wh + 0.029, 2.26, 2.064, 0.035, 0.027);
    part("wing", 0, wh, 2.08);
  }
  [muscle, pickup, prototype][kit]();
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
    for (let j = 0; j < 4; j++) {
      cyl(
        steel,
        x + 0.112 * s,
        1.209,
        -1.59 + j * 0.132,
        0.016,
        0.026,
        "x",
        "trim",
        6,
      );
      box(
        carbon,
        x + 0.116 * s,
        1.156,
        -1.582 + j * 0.121,
        0.014,
        0.042,
        0.072,
        0.004,
      );
    }
    box(steel, x, 1.213, -1.049, 0.176, 0.132, 0.021, 0.014);
    box(carbon, x, 1.213, -1.034, 0.092, 0.064, 0.016, 0.008);
    box(0xff410b, x, 1.217, -1.024, 0.066, 0.018, 0.009, 0, "light");
    const gun = (guns[s] = finish(new T.Group(), x, 1.21, -1.34));
    gun.name = "barrel";
    gun.position.y += [0, 0.263, -0.177][kit];
    shell.add(gun);
  }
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
      add(
        new T.TorusGeometry(0.317, 0.014, 6, 40),
        0x858889,
        0.212 * s,
        0,
        0,
        0,
        half,
      );
      add(
        new T.TorusGeometry(0.379, 0.013, 6, 38),
        0x0d0e10,
        0.172 * s,
        0,
        0,
        0,
        half,
      );
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI * 0.2;
        box(
          kit === 1 ? 0x454c51 : 0x474f55,
          0.227 * s,
          0.18 * Math.cos(a),
          0.18 * Math.sin(a),
          0.047,
          0.233,
          0.042,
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
      if (kit === 1)
        for (let i = 0; i < 24; i++) {
          const a = (i * Math.PI) / 12;
          box(
            0x151619,
            0,
            0.433 * Math.cos(a),
            0.433 * Math.sin(a),
            0.374,
            0.031,
            0.073,
            0,
            "tire",
            a,
          );
        }
      const w = finish(new T.Group());
      if (kit === 1) {
        w.scale.set(1.23, 1.25, 1.25);
        w.position.set(x, 0.551, z);
      } else {
        w.position.set(x * 1.03, kit === 2 ? 0.414 : 0.444, z);
        if (kit === 2) w.scale.set(1.065, 0.933, 0.933);
      }
      root.add(w);
      wheels.push(w);
    }
  mats.glass.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying float pane;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\npane=position.y;",
      );
    shader.fragmentShader =
      "varying float pane;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
 float top=smoothstep(.78,1.5,pane);
 outgoingLight*=.36+.56*top;
 outgoingLight+=pow(top,4.)*vec3(.07,.12,.17);
 #include <opaque_fragment>
 `,
      );
  };
  sculpt(shell, kit);
  const damage = { value: 0 };
  if (wear)
    mats.paint.onBeforeCompile = (shader) => {
      shader.uniforms.damage = damage;
      shader.fragmentShader =
        "uniform float damage;\n" +
        shader.fragmentShader.replace(
          "#include <color_fragment>",
          `
 #include <color_fragment>
 float patina=texture2D(map,vMapUv*1.65).r;
 float stain=texture2D(map,vMapUv*.68+.22).g;
 float chips=1.-smoothstep(.07,.38,patina-.59*damage);
 float exposed=chips*smoothstep(.17,.51,damage);
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.092,.073,.063)*stain,exposed*.92);
 diffuseColor.rgb+=vec3(.27,.21,.16)*smoothstep(.785,.88,stain)*chips*damage;
 `,
        );
    };
  root.userData = { guns, parts, wheels, shell, mats, wear: damage };
  return root;
}
// Roll the roof edges and tuck the nose and tail inward. Apply in common
// body coordinates so separately detachable panels meet at the same seams.
function sculpt(shell, kit) {
  const v = new T.Vector3();
  shell.traverse((mesh) => {
    if (
      !mesh.isMesh ||
      mesh.geometry.type === "PlaneGeometry" ||
      mesh.parent.name === "barrel"
    )
      return;
    const { position, normal } = mesh.geometry.attributes;
    const pivot = mesh.parent.position;
    const smooth = (x, a, b) => T.MathUtils.smoothstep(x, a, b);
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).add(pivot);
      const { x, y, z } = v,
        u = Math.abs(x),
        w = Math.abs(z),
        edge = smooth(u, 0.29, 1.14);
      const arc = smooth(w, 1.55, 2.452);
      const cap = smooth(y, kit === 1 ? 1.35 : 0.84, kit === 1 ? 2.02 : 1.413);
      const bulge = Math.exp(-((w - 1.45) ** 2) / 0.19);
      const strength = kit === 1 ? 0.31 : kit === 2 ? 0.49 : 0.74;
      v.x *= 1 + strength * (0.057 * bulge - 0.047 * arc - 0.072 * cap);
      v.z -= Math.sign(z) * strength * edge * arc * (z > 0 ? 0.122 : 0.194);
      v.y +=
        strength *
        (bulge * edge * 0.064 -
          cap * u * u * 0.122 -
          (z < 0 ? 0.071 : 0.035) * arc);
      v.sub(pivot);
      position.setXYZ(i, v.x, v.y, v.z);
      v.fromBufferAttribute(normal, i);
      v.x +=
        strength *
        Math.sign(x) *
        (0.185 * edge * arc * Math.abs(v.z) + cap * u * 0.2 * v.y);
      v.normalize();
      normal.setXYZ(i, v.x, v.y, v.z);
    }
    mesh.geometry.computeBoundingSphere();
  });
}
