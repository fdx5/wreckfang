import * as T from "three";
import { builds } from "./race.js";

// Additional chassis are built around different axle positions and frame types.
export function special(
  kit,
  {
    body,
    stripe,
    accent,
    add,
    box,
    cyl,
    beam,
    finish,
    part,
    shell,
    number,
    decal,
    face,
  },
  detailed = false,
) {
  const black = 0x10141b,
    steel = 0x656970,
    silver = 0xa7aeb1,
    glass = 0x142131;
  const paint = (x, y, z, w, h, d, r = 0.035, rx = 0) =>
    box(body, x, y, z, w, h, d, r, "paint", rx);
  const sides = [-1, 1],
    { axle, rim, width, front, rear } = builds[kit];
  const open = kit === 3 || kit === 4 || kit === 5;
  const heavy = kit === 6;
  const frame = (x, y, z, w, h, d) => box(black, x, y, z, w, h, d, 0.023);
  const lamp = (x, y, z, r, col) => {
    cyl(black, x, y, z, r + 0.027, 0.081, "z");
    cyl(col, x, y, z + Math.sign(z) * 0.049, r, 0.032, "z", "light");
  };
  const vent = (x, y, z, w, n, step) => {
    for (let i = 0; i < n; i++)
      box(steel, x, y + i * step, z, w, 0.016, 0.027, 0.004);
  };
  const axles = heavy ? [-1.593, 0.56, axle] : [-axle, axle];
  for (const z of axles) {
    cyl(black, 0, rim, z, 0.082, width * 2);
    for (const s of sides) {
      for (const a of [-1, 1])
        beam(
          [s * 0.29, rim + 0.11, z + a * 0.36],
          [s * width, rim, z],
          0.029,
          steel,
        );
      if (kit === 4 || heavy) {
        beam([s * 0.85, rim, z], [s * 0.51, rim + 0.47, z], 0.062, black);
        for (let i = 0; i < 8; i++)
          cyl(
            accent,
            s * (0.81 - i * 0.036),
            rim + 0.064 + i * 0.05,
            z,
            0.082,
            0.022,
            "y",
            "trim",
            9,
          );
      }
    }
  }
  const cabin = (front, back, base, top, w, rake) => {
    const h = top - base;
    face(
      [
        [-w, base, back],
        [w, base, back],
        [w - 0.04, top, back],
        [-w + 0.04, top, back],
      ],
      glass,
      "glass",
    );
    face(
      [
        [-w, base, front],
        [w, base, front],
        [w - 0.04, top, front + rake],
        [-w + 0.04, top, front + rake],
      ],
      glass,
      "glass",
    );
    paint(
      0,
      top,
      (front + rake + back) / 2,
      w * 2 + 0.067,
      0.109,
      back - front - rake + 0.114,
      0.054,
    );
    for (const s of sides) {
      face(
        [
          [s * w, base, front],
          [s * w, base, back],
          [s * (w - 0.04), top, back],
          [s * (w - 0.04), top, front + rake],
        ],
        glass,
        "glass",
      );
      beam(
        [s * w, base, front],
        [s * (w - 0.04), top, front + rake],
        0.049,
        body,
      );
      paint(s * (w - 0.026), base + h / 2, back, 0.101, h, 0.153);
      frame(s * (w + 0.096), base + 0.129, front + 0.207, 0.21, 0.132, 0.173);
    }
  };
  frame(0, rim - 0.09, 0, open ? 1.11 : 1.736, open ? 0.26 : 0.466, 4.39);
  if (kit === 3) {
    for (const s of sides) {
      for (let z of [-axle, axle]) {
        for (let height of [0.303, 0.486])
          for (let mount of [-0.35, 0.35])
            beam(
              [s * 0.263, height, z + mount],
              [s * 0.993, height - 0.033, z],
              0.026,
              black,
            );
        beam([s * 0.265, 0.594, z], [s * 0.943, 0.289, z], 0.028, silver);
      }
      for (let i = 0; i < 3; i++) {
        box(
          i === 1 ? body : black,
          s * 0.607,
          0.211 + i * 0.081,
          -2.087 + i * 0.068,
          0.831,
          0.043,
          0.239,
          0.016,
          "paint",
          -0.276,
        );
        box(
          black,
          s * 1.006,
          0.226 + i * 0.078,
          -2.096 + i * 0.039,
          0.033,
          0.136,
          0.477,
          0.016,
        );
      }
      beam([s * 0.323, 0.597, -0.454], [s * 0.797, 0.747, -0.518], 0.016, body);
      paint(s * 0.813, 0.763, -0.524, 0.247, 0.102, 0.138, 0.046);
      for (let i = 0; i < 6; i++)
        box(
          0x141315,
          0.418 * s,
          0.639,
          0.471 + i * 0.085,
          0.355,
          0.042,
          0.05,
          0.009,
          "trim",
          0.215,
        );
    }
    // Tapered single seater with open suspension and a halo.
    for (let j = 0; j < 16; j++) {
      const row = (t) => {
        const z = -2.29 + t * 4.437;
        const u = Math.sin(t * Math.PI);
        return [
          [-0.146 - 0.247 * u, 0.283, z],
          [-0.132 - 0.225 * u, 0.441 + 0.252 * u, z],
          [0.132 + 0.225 * u, 0.441 + 0.252 * u, z],
          [0.146 + 0.247 * u, 0.283, z],
        ];
      };
      const a = row(j / 16),
        b = row((j + 1) / 16);
      for (let k = 0; k < 3; k++) face([a[k], a[k + 1], b[k + 1], b[k]], body);
    }
    paint(0, 0.427, 0.126, 1.108, 0.494, 2.41, 0.221);
    frame(0, 0.184, 0, 1.573, 0.067, 2.4);
    add(
      new T.SphereGeometry(0.273, 24, 14),
      glass,
      0,
      0.721,
      -0.08,
      0,
      0,
      0,
      "glass",
    );
    add(new T.TorusGeometry(0.359, 0.034, 7, 32), black, 0, 0.919, -0.09, 1.54);
    beam([0, 0.61, -0.62], [0, 0.93, -0.44], 0.044, black);
    paint(0, 0.737, 0.84, 0.383, 0.488, 1.43, 0.128, 0.207);
    frame(0, 0.978, 0.366, 0.271, 0.133, 0.19);
    for (let s of sides)
      beam([s * 0.21, 0.416, 1.81], [s * 0.48, 1.023, 2.01], 0.041, steel);
  } else if (kit === 4) {
    // Open space frame with X bracing and rear-mounted off-road spare.
    paint(0, 0.613, -1.28, 1.31, 0.294, 1.618, 0.138);
    for (let s of sides) {
      const a = (x, y, z) => [s * x, y, z];
      beam(a(0.69, 0.652, -1), a(0.58, 1.552, -0.448), 0.062, accent);
      beam(a(0.58, 1.552, -0.448), a(0.58, 1.597, 0.574), 0.062, accent);
      beam(a(0.58, 1.597, 0.574), a(0.725, 0.635, 2.03), 0.062, accent);
      beam(a(0.58, 1.597, 0.574), a(-0.63, 0.583, 0.83), 0.045, steel);
      beam(a(0.58, 1.597, 0.574), a(0.709, 0.512, 0.693), 0.06, black);
      frame(s * 0.334, 0.891, 0.212, 0.449, 0.742, 0.24);
      frame(s * 0.334, 1.272, 0.226, 0.239, 0.267, 0.206);
      for (let z of [-axle, axle])
        paint(
          1.019 * s,
          1.134,
          z,
          0.519,
          0.081,
          0.957,
          0.034,
          z > 0 ? 0.197 : -0.197,
        );
    }
    face(
      [
        [-0.659, 0.76, -0.92],
        [0.659, 0.76, -0.92],
        [0.57, 1.531, -0.44],
        [-0.57, 1.531, -0.44],
      ],
      glass,
      "glass",
    );
    paint(0, 1.594, 0.016, 1.276, 0.078, 1.151);
    add(
      new T.TorusGeometry(0.343, 0.155, 10, 28),
      black,
      0,
      1.034,
      1.645,
      -0.889,
    );
    if (detailed) {
      // Build the wheel in its own plane, then tilt the whole assembly
      // onto the recovery frame. All faces share the chassis trim batch.
      const mount = (g, col) => add(g, col, 0, 1.034, 1.645, -0.889);
      mount(
        new T.TorusGeometry(0.218, 0.033, 6, 36).translate(0, 0, 0.087),
        steel,
      );
      mount(
        new T.CylinderGeometry(0.212, 0.212, 0.168, 28).rotateX(Math.PI / 2),
        black,
      );
      mount(
        new T.CylinderGeometry(0.071, 0.071, 0.102, 8)
          .rotateX(Math.PI / 2)
          .translate(0, 0, 0.126),
        silver,
      );
      for (let i = 0; i < 32; i++) {
        const a = (i * Math.PI) / 16;
        for (const sign of sides)
          mount(
            new T.BoxGeometry(0.056, 0.084, 0.147)
              .rotateX(sign * 0.25)
              .translate(sign * 0.068, 0.464, sign * 0.058)
              .rotateZ(a),
            0x191b1e,
          );
        if (i % 4 === 0)
          mount(
            new T.BoxGeometry(0.048, 0.149, 0.035)
              .translate(0, 0.133, 0.096)
              .rotateZ(a),
            steel,
          );
        if (i % 2 === 0)
          mount(
            new T.CircleGeometry(0.009, 6)
              .translate(0, 0.217, 0.121)
              .rotateZ(a),
            silver,
          );
      }
      for (const s of sides) {
        for (const k of sides)
          beam(
            [s * 0.335 + k * 0.073, 0.725, 0.035],
            [s * 0.335 + k * 0.097, 1.2, 0.068],
            0.026,
            0xbd4120,
          );
        beam(
          [s * 0.584, 1.32, -0.59],
          [s * 0.841, 1.289, -0.655],
          0.019,
          steel,
        );
        box(black, s * 0.831, 1.293, -0.662, 0.197, 0.119, 0.085, 0.026);
        box(silver, s * 0.831, 1.293, -0.613, 0.165, 0.088, 0.01);
      }
    }
    for (const s of sides)
      beam([s * 0.31, 0.781, 2.1], [-s * 0.366, 1.379, 1.042], 0.036, accent);
  } else if (kit === 5) {
    // Chopped coupe. Exposed blower, ribbed radiator and four headers per bank.
    cabin(-0.303, 1.199, 0.99, 1.573, 0.697, 0.243);
    paint(0, 0.731, 0.687, 1.441, 0.622, 2.45, 0.149);
    paint(0, 0.669, 1.866, 1.244, 0.423, 0.782, 0.179);
    box(steel, 0, 0.772, -1.355, 0.89, 0.614, 1.327, 0.1);
    box(silver, 0, 0.789, -2.167, 0.924, 0.982, 0.127, 0.06);
    frame(0, 0.796, -2.231, 0.83, 0.876, 0.067);
    for (let j = -6; j <= 6; j++)
      box(steel, j * 0.059, 0.792, -2.276, 0.023, 0.813, 0.026);
    for (const s of sides) {
      for (let i = 0; i < 4; i++) {
        const z = -1.426 + i * 0.194;
        beam(
          [s * 0.344, 1.044, z],
          [s * 0.704, 0.631, z + 0.181],
          0.069,
          silver,
        );
        beam(
          [s * 0.704, 0.631, z + 0.181],
          [s * 0.829, 0.365, 0.063 + i * 0.175],
          0.065,
          silver,
        );
      }
      cyl(steel, 0.432 * s, 0.413, 1.92, 0.105, 0.907, "z");
    }
  } else if (heavy) {
    // Reinforced cab perimeter, front fairings and rear recovery rack.
    for (let s of sides) {
      for (let i = 0; i < 3; i++) {
        frame(1.069 * s, 0.45 + 0.18 * i, -0.626, 0.276, 0.098, 0.552);
        box(silver, 1.21 * s, 0.467 + 0.18 * i, -0.626, 0.021, 0.022, 0.48);
      }
      for (const y of [1.681, 2.278])
        beam([1.021 * s, y, -1.791], [1.291 * s, y, -1.953], 0.021, black);
      frame(1.293 * s, 1.993, -1.943, 0.102, 0.477, 0.153);
      for (let j = 0; j < 6; j++)
        cyl(steel, s * 0.886, 1.82 + j * 0.059, -0.108, 0.117, 0.022, "y");
      for (let j = 0; j < 9; j++)
        box(
          black,
          s * 0.86,
          0.845 + j * 0.062,
          -2.213,
          0.262,
          0.024,
          0.045,
          0.007,
        );
      for (let j = 0; j < 3; j++)
        lamp(
          s * (0.609 + j * 0.144),
          1.158,
          2.315,
          0.049,
          j === 0 ? 0xf2eacb : 0xff3506,
        );
      beam([0.704 * s, 0.78, 2.362], [0.233 * s, 0.638, 2.367], 0.022, steel);
      frame(0.992 * s, 0.413, 2.326, 0.413, 0.569, 0.073);
    }
    for (let s of sides)
      beam(
        [0.821 * s, 1.699, -2.267],
        [0.218 * s, 1.837, -2.224],
        0.017,
        black,
      );
    // Forward-control cab and twin rear axles with an armoured fuel pod.
    paint(0, 1.264, -1.291, 2.142, 0.912, 1.837, 0.107);
    cabin(-2.213, -0.408, 1.605, 2.587, 1.024, 0.17);
    frame(0, 1.298, -2.202, 1.524, 0.58, 0.115);
    vent(0, 1.094, -2.271, 1.408, 7, 0.061);
    frame(0, 2.427, -2.162, 2.23, 0.132, 0.33);
    frame(0, 2.631, -1.198, 1.576, 0.116, 1.34);
    for (let j = -3; j <= 3; j++)
      lamp(j * 0.237, 2.626, -1.952, 0.061, 0xffb536);
    beam([0, 1.665, -2.237], [0, 2.517, -2.051], 0.051, black);
    for (const s of sides) {
      cyl(steel, s * 0.881, 1.677, -0.108, 0.108, 1.933, "y");
      cyl(black, s * 0.881, 2.659, -0.108, 0.085, 0.04, "y");
      paint(0.953 * s, 1.229, 1.155, 0.54, 0.156, 2.365);
      for (let j = 0; j < 3; j++)
        frame(0.985 * s, 1.342, 0.393 + j * 0.778, 0.495, 0.076, 0.213);
      for (let j = 0; j < 4; j++)
        box(
          accent,
          s * 0.877,
          1.242,
          -1.395 + j * 0.209,
          0.42,
          0.671,
          0.091,
          0.017,
          "trim",
          0.37,
        );
    }
    cyl(0x646872, 0, 1.273, 1.079, 0.624, 2.163, "z");
    for (const z of [0.124, 0.654, 1.47, 2.044])
      add(new T.TorusGeometry(0.632, 0.051, 8, 32), steel, 0, 1.276, z);
    cyl(black, 0, 1.281, 2.161, 0.494, 0.13, "z");
    // Bolted tank hatch, pressure line, stiffeners, ladder and rear work lights.
    cyl(steel, 0, 1.281, 2.233, 0.389, 0.04, "z");
    cyl(0x30343a, 0, 1.281, 2.263, 0.309, 0.036, "z");
    add(new T.TorusGeometry(0.297, 0.021, 6, 36), silver, 0, 1.281, 2.284);
    for (let i = 0; i < 12; i++) {
      let angle = (i * Math.PI) / 6;
      cyl(
        silver,
        Math.cos(angle) * 0.353,
        1.281 + Math.sin(angle) * 0.353,
        2.263,
        0.025,
        0.027,
        "z",
        "trim",
        6,
      );
    }
    frame(0, 1.281, 2.29, 0.433, 0.116, 0.05);
    box(0xffc751, 0, 1.281, 2.32, 0.386, 0.039, 0.012);
    for (let i = 0; i < 3; i++)
      box(
        black,
        0.086 * (i - 1),
        1.281,
        2.328,
        0.036,
        0.042,
        0.008,
        0,
        "trim",
        0,
        0,
        -0.52,
      );
    for (const s of sides) {
      beam([s * 0.689, 1.47, 0.142], [s * 0.689, 1.47, 2.17], 0.032, steel);
      for (const z of [0.21, 0.86, 1.54, 2.15])
        beam([s * 0.69, 1.23, z], [s * 0.69, 1.47, z], 0.019, steel);
      for (const x of [0.745, 0.959])
        beam([s * x, 1.47, -0.185], [s * x, 2.59, -0.185], 0.023, silver);
      for (let i = 0; i < 6; i++)
        beam(
          [s * 0.745, 1.51 + i * 0.192, -0.165],
          [s * 0.959, 1.51 + i * 0.192, -0.165],
          0.018,
          silver,
        );
      frame(s * 0.749, 2.508, -0.315, 0.348, 0.131, 0.145);
      box(
        0xff4e12,
        s * 0.749,
        2.514,
        -0.234,
        0.29,
        0.052,
        0.016,
        0.008,
        "light",
      );
      beam([s * 0.892, 1.67, -0.306], [s * 0.33, 2.468, -0.292], 0.042, steel);
      beam(
        [s * 0.732, 1.627, -2.326],
        [s * 0.741, 1.081, -2.344],
        0.048,
        steel,
      );
    }
    for (let i = 0; i < 4; i++)
      cyl(i % 2 ? steel : black, 0, 1.927 + 0.046 * i, 0.48, 0.216, 0.05, "y");
    for (let i = 0; i < 4; i++)
      box(black, 0, 1.936, 0.904 + i * 0.227, 1.082, 0.038, 0.146, 0.012);
    for (const x of [-0.492, 0.492])
      beam([x, 1.971, 0.759], [x, 1.971, 2.032], 0.026, silver);
  }
  for (const s of sides) {
    lamp(front[0] * s, front[1], -2.254, open ? 0.087 : 0.129, 0xfff4cc);
    lamp(rear[0] * s, rear[1], 2.227, heavy ? 0.119 : 0.085, 0xff2010);
  }
  finish(shell);
  const y = [0, 0, 0, 0.427, 0.651, 0.734, 1.293, 0.695][kit];
  const w = [0, 0, 0, 0.736, 0.737, 0.765, 1.084, 1.003][kit];
  for (const s of sides) {
    const z = heavy ? -1.145 : kit === 5 ? 0.474 : 0;
    paint(
      s * (w - 0.105),
      y,
      z,
      0.225,
      heavy ? 0.66 : open ? 0.323 : 0.55,
      heavy ? 1.286 : 1.489,
      0.056,
    );
    if (kit === 4 || kit === 5)
      beam(
        [s * w, y - 0.133, z - 0.683],
        [s * w, y + 0.167, z + 0.672],
        0.025,
        black,
      );
    if (kit === 3) frame(s * 0.566, 0.444, -0.76, 0.323, 0.237, 0.071);
    const panel = part(s > 0 ? "right" : "left", s * w, y, z);
    decal(panel, number, 0.443, 0.202, 0.038 * s, 0, -0.212, s * Math.PI * 0.5);
  }
  if (kit === 5) {
    box(silver, 0, 1.169, -1.124, 0.692, 0.332, 0.868, 0.079);
    if (detailed) {
      for (let j = -1; j <= 1; j++) {
        add(
          new T.TorusGeometry(0.09, 0.011, 6, 22),
          silver,
          j * 0.213,
          1.185,
          -1.636,
        );
        cyl(0x9b6a36, j * 0.213, 1.185, -1.637, 0.069, 0.006, "z", "trim", 18);
        box(steel, j * 0.213, 1.185, -1.644, 0.165, 0.014, 0.009);
      }
      for (let j = -3; j <= 3; j++)
        box(
          j === 0 ? accent : black,
          j * 0.055,
          1.337,
          -1.122,
          0.025,
          0.009,
          0.696,
        );
      for (const s of sides) {
        beam(
          [s * 0.238, 1.351, -1.478],
          [s * 0.238, 1.351, -0.778],
          0.016,
          steel,
        );
        for (let j = 0; j < 4; j++)
          cyl(
            silver,
            s * 0.238,
            1.361,
            -1.45 + 0.211 * j,
            0.021,
            0.02,
            "y",
            "trim",
            6,
          );
      }
    }
    for (let j = -1; j <= 1; j++)
      cyl(black, j * 0.213, 1.185, -1.575, 0.097, 0.119, "z");
  } else if (kit === 3)
    box(stripe, 0, 0.553, -1.528, 0.237, 0.045, 1.341, 0.019, "trim", -0.174);
  else if (heavy) frame(0, 1.567, -2.211, 1.533, 0.131, 0.084);
  else paint(0, 0.774, -1.624, 1.23, 0.114, 1.011);
  part("hood", 0, heavy ? 1.55 : y + 0.3, -1.635);
  for (const sign of sides) {
    const level = heavy ? 0.669 : open ? 0.303 : 0.425;
    frame(
      0,
      level,
      sign * 2.242,
      heavy ? 2.287 : 2.033,
      heavy ? 0.319 : 0.183,
      0.213,
    );
    if (detailed && open) {
      // Tow hardware belongs to the detachable bumper.
      for (const s of sides) {
        for (let j = 0; j < 3; j++) {
          const x = s * (0.575 + 0.154 * j);
          cyl(steel, x, level, sign * 2.354, 0.046, 0.018, "z", "trim", 12);
          cyl(0x06080c, x, level, sign * 2.365, 0.036, 0.009, "z", "trim", 12);
        }
        if (kit !== 3)
          beam(
            [s * 0.395, level, sign * 2.25],
            [s * 0.558, level + 0.36, sign * 2.058],
            0.03,
            steel,
          );
      }
      if (kit !== 3)
        add(
          new T.TorusGeometry(0.047, 0.014, 6, 16),
          accent,
          -0.461,
          level,
          sign * 2.372,
        );
    }
    if (kit === 3) paint(0, level - 0.094, sign * 2.224, 2.077, 0.073, 0.438);
    if (heavy)
      for (let j = -4; j <= 4; j++)
        box(
          0xffab1a,
          j * 0.23,
          level,
          sign * 2.358,
          0.129,
          0.31,
          0.025,
          0.004,
          "trim",
          0,
          0,
          0.43,
        );
    if (kit === 4)
      beam(
        [-0.713, level + 0.37, sign * 2.26],
        [0.713, level + 0.37, sign * 2.26],
        0.068,
        accent,
      );
    const bumper = part(sign === 1 ? "rear" : "front", 0, level, sign * 2.242);
    if (sign === 1) decal(bumper, "WF " + number, 0.356, 0.139, 0, 0, 0.122);
  }
  if (kit === 3) {
    const height = 1.082;
    for (const s of sides) paint(s * 0.943, height, 2.051, 0.055, 0.307, 0.515);
    for (const k of [0, 1])
      box(
        k ? body : black,
        0,
        height + 0.141 * k,
        1.989 + 0.142 * k,
        1.903,
        0.061,
        0.338,
        0.02,
        "paint",
        -0.23,
      );
    if (detailed) {
      for (const s of sides) {
        for (let j = 0; j < 4; j++)
          box(
            black,
            s * 0.973,
            1.013 + j * 0.049,
            2.088,
            0.009,
            0.023,
            0.279,
            0,
            "trim",
            -0.23,
          );
        box(silver, s * 0.944, 1.238, 2.067, 0.056, 0.015, 0.451);
      }
      box(black, 0, 1.275, 2.286, 1.89, 0.037, 0.026);
    }
    part("wing", 0, height, 2.05);
  } else if (kit === 4) {
    frame(0, 1.68, -0.335, 1.197, 0.153, 0.162);
    for (let i = -2; i <= 2; i++)
      lamp(i * 0.216, 1.681, -0.443, 0.075, 0xffeabe);
    part("wing", 0, 1.68, -0.335);
  } else if (heavy) {
    frame(0, 1.991, 1.06, 1.293, 0.126, 1.937);
    for (let j = 0; j < 6; j++)
      box(steel, 0, 2.071, 0.193 + 0.331 * j, 1.296, 0.049, 0.058);
    if (detailed) {
      for (const s of sides) {
        for (const z of [0.193, 0.855, 1.517, 1.848]) {
          beam([s * 0.626, 2.064, z], [s * 0.626, 2.193, z], 0.019, steel);
          cyl(silver, s * 0.543, 2.103, z, 0.019, 0.023, "y", "trim", 6);
        }
        beam(
          [s * 0.626, 2.193, 0.193],
          [s * 0.626, 2.193, 1.848],
          0.02,
          silver,
        );
      }
      for (let j = -4; j <= 4; j++)
        box(0x42454b, j * 0.103, 2.066, 1.019, 0.04, 0.012, 1.786);
    }
    part("wing", 0, 1.99, 1.06);
  } else {
    frame(0, 1.059, 1.769, 1.335, 0.132, 0.304);
    part("wing", 0, 1.059, 1.769);
  }
}
