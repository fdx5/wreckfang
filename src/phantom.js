import * as T from "three";

// Build all exterior panels in the same space so the belt line stays continuous
// when doors, bonnet, bumper and rear aerofoil are split into breakable parts.
export function phantom({
  body,
  stripe,
  add,
  box,
  cyl,
  beam,
  finish,
  part,
  shell,
  number,
  decal,
}) {
  const dark = 0x080a10,
    rubber = 0x151821,
    alloy = 0x555b68,
    white = 0xffeccc;
  const contrast = stripe === 0xffecd2 ? 0xff5014 : white;
  const { sin, cos, PI, abs, pow, sqrt, max } = Math;
  const mix = (a, b, t) => a + (b - a) * t;
  const bump = (x, w) => Math.exp(-((x / w) ** 2));
  const ease = (v, a, b) => T.MathUtils.smoothstep(v, a, b);
  // Smooth parametric patches. Derive shared normals before merging the panels.
  function patch(cols, rows, fn, col = body, mat = "paint") {
    const coords = [],
      indices = [];
    for (let j = 0; j <= rows; j++)
      for (let i = 0; i <= cols; i++) {
        coords.push(...fn(i / cols, j / rows));
        if (i && j) {
          const k = j * (cols + 1) + i;
          indices.push(k - cols - 2, k - cols - 1, k, k - cols - 2, k, k - 1);
        }
      }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    add(g, col, 0, 0, 0, 0, 0, 0, mat);
  }
  function path(n, fn, r, col, mat = "trim") {
    const points = Array.from(
      { length: n + 1 },
      (_, i) => new T.Vector3(...fn(i / n)),
    );
    add(
      new T.TubeGeometry(new T.CatmullRomCurve3(points), n, r, 6, false),
      col,
      0,
      0,
      0,
      0,
      0,
      0,
      mat,
    );
  }
  const wheel = (z) => (z < 0 ? -1.48 : 1.47);
  const swell = (z) => bump(z - wheel(z), 0.61);
  const width = (z) =>
    1.016 +
    0.179 * swell(z) +
    0.03 * ease(z, 0, 1) -
    0.083 * ease(abs(z), 1.87, 2.38);
  const spine = (z) =>
    0.832 + 0.09 * ease(z, 0.17, 1.89) - 0.302 * ease(-z, 0.84, 2.56);
  const shoulder = (z) =>
    0.785 +
    0.249 * swell(z) +
    0.062 * ease(z, 0.22, 1.5) -
    0.212 * ease(-z, 1.77, 2.36);
  const deck = (x, z, lift = 0) => {
    const t = abs(x) / width(z);
    const h =
      mix(spine(z), shoulder(z), ease(t, 0.36, 0.86)) -
      0.112 * pow(t, 20) -
      0.019 * bump(t - 0.48, 0.083);
    return [x, h + lift, z];
  };
  const canopy = (x, z) => {
    const peak = 0.528 * ease(z, -1.149, 0.04) * (1 - ease(z, 0.22, 1.763));
    // Rolled roof edge and separate side-window slope, bounded by the belt.
    // Extrapolating the roof spline across the window used to cross the floor.
    const bend = (abs(x) / 0.845) ** 2;
    return [
      x,
      spine(z) + peak * (1 - 0.18 * bend - 0.82 * bend ** 3.32) - 0.014 * bend,
      z,
    ];
  };
  box(dark, 0, 0.336, 0, 1.544, 0.314, 4.38, 0.104);
  box(rubber, 0, 0.405, -1.46, 1.311, 0.206, 1.43, 0.065);
  // Wraparound windscreen and engine cover
  for (const [a, b, col, mat] of [
    [-1.165, -0.184, 0x202c3c, "glass"],
    [-0.184, 0.59, body, "paint"],
    [0.59, 1.82, 0x141c25, "glass"],
  ]) {
    const roof = mat === "paint";
    patch(
      40,
      14,
      (u, v) => canopy((2 * u - 1) * 0.845, mix(a, b, v)),
      roof ? 0x172433 : col,
      "glass",
    );
    if (roof) {
      patch(22, 8, (u, v) => {
        const p = canopy((2 * u - 1) * 0.586, mix(a, b, v));
        p[1] += 0.012;
        return p;
      });
      for (const [x, w, color] of [
        [0, 0.338, stripe],
        [0.208, 0.039, contrast],
        [-0.208, 0.039, contrast],
      ]) {
        patch(
          6,
          6,
          (u, v) => {
            const p = canopy(x + w * (u - 0.5), mix(a, b, v));
            p[1] += 0.019;
            return p;
          },
          color,
        );
      }
    }
  }
  for (const s of [-1, 1]) {
    const pillar = (t) =>
      canopy(s * mix(0.777, 0.572, ease(t, 0, 0.51)), mix(-1.087, 0.57, t));
    path(32, pillar, 0.028, body, "paint");
    path(
      16,
      (t) => canopy(s * mix(0.565, 0.779, t), mix(0.59, 1.55, t)),
      0.048,
      body,
      "paint",
    );
    path(
      6,
      (t) => canopy(s * mix(0.819, 0.563, t), mix(0.644, 0.38, t)),
      0.02,
      dark,
    );
    // Blade louvres on the sloped rear screen
    for (let j = 3; j < 6; j++) {
      const z = 0.784 + 0.145 * j;
      patch(
        8,
        2,
        (u, v) => {
          const p = canopy(s * u * (0.589 + j * 0.017), z + 0.055 * v);
          p[1] += 0.021 + v * 0.032;
          return p;
        },
        rubber,
        "trim",
      );
    }
    // Seals and paired swept wiper blades
    path(12, (t) => canopy(s * 0.752 * t, -1.05 + 0.092 * t * t), 0.019, dark);
    const blade = (t, rise) => {
      const p = canopy(s * 0.354 - 0.281 + 0.56 * t, -0.932 + 0.093 * t);
      p[1] += rise;
      return p;
    };
    path(12, (t) => blade(t, 0.029), 0.009, rubber);
    beam(blade(0.51, 0.045), [s * 0.357 + 0.23, 0.859, -1.049], 0.009, alloy);
    path(16, (t) => canopy(s * 0.624 * t, 0.59), 0.014, dark);
    // Endurance fenders, return lips and inner wheel wells
    for (const [a, b] of [
      [-2.338, -1.98],
      [-1.98, -0.98],
      [-0.98, 0.97],
      [0.97, 1.97],
      [1.97, 2.32],
    ]) {
      const n = abs(a - b) > 1 ? 30 : 24;
      patch(13, n, (u, v) => {
        const z = mix(a, b, v);
        const start = a <= -1.98 ? 0.653 : 0;
        return deck(s * mix(start, width(z), u), z);
      });
      if (a === -0.98) continue;
      const low = (z) => {
        const d = abs(z - wheel(z));
        return d <= 0.501 ? 0.415 + sqrt(max(0, 0.5 ** 2 - d * d)) : 0.188;
      };
      const side = (u, z) => {
        const w = width(z);
        const p = deck(w, z);
        return [
          s * (w + 0.018 * sin(u * PI) - 0.047 * u * u),
          mix(p[1], low(z), u),
          z,
        ];
      };
      patch(5, n, (u, v) => side(u, mix(a, b, v)));
    }
    for (const z of [-1.48, 1.47]) {
      const arch = (t, r, x) => [
        s * x,
        0.414 + sin(PI * t) * r,
        z + cos(PI * t) * r,
      ];
      patch(
        3,
        34,
        (u, v) => arch(v, 0.476 + u * 0.046, 1.194 - 0.013 * u),
        body,
      );
      patch(
        2,
        34,
        (u, v) => arch(v, 0.476, mix(1.194, 0.786, u)),
        dark,
        "trim",
      );
      for (const k of [-1, 1])
        patch(
          4,
          4,
          (u, v) => [
            s * mix(1.19 - 0.033 * v, 1.06, u),
            0.433 - v * 0.249,
            z + k * (0.477 + 0.112 * u),
          ],
          body,
        );
    }
    // Mirror stems, intakes and sill extensions
    beam([s * 0.865, 0.803, -0.74], [s * 1.095, 0.921, -0.581], 0.019, alloy);
    box(
      body,
      1.116 * s,
      0.948,
      -0.59,
      0.219,
      0.089,
      0.164,
      0.044,
      "paint",
      0,
      0.22 * s,
    );
    box(
      alloy,
      1.117 * s,
      0.946,
      -0.511,
      0.161,
      0.061,
      0.018,
      0.012,
      "glass",
      0,
      0.22 * s,
    );
    box(dark, 1.013 * s, 0.177, 0, 0.214, 0.127, 2.013, 0.042);
    box(contrast, s * 1.116, 0.162, 0, 0.018, 0.026, 1.947, 0.01);
  }
  // Front light nacelles
  for (const s of [-1, 1]) {
    const lens = (u, v, lift) =>
      deck(
        s * (0.515 + 0.478 * u - 0.032 * v),
        -2.297 + 0.123 * u + 0.197 * v,
        lift,
      );
    patch(12, 5, (u, v) => lens(u, v, 0.014), dark, "trim");
    for (const v of [0.03, 0.965])
      path(12, (u) => lens(u, v, 0.023), 0.009, alloy);
    for (const v of [0.14, 0.87])
      path(
        12,
        (u) => lens(0.073 + 0.853 * u, v, 0.032),
        0.009,
        0x98d6ff,
        "light",
      );
    for (const u of [0.23, 0.48, 0.74]) {
      const pos = lens(u, 0.49, 0.033);
      add(new T.TorusGeometry(0.041, 0.008, 8, 20), 0x96a8bd, ...pos, 0.73);
      add(
        new T.SphereGeometry(0.032, 12, 8),
        0xb1e8ff,
        ...pos,
        0,
        0,
        0,
        "light",
      );
    }
  }
  // Full-width rear light mask with paired LED rings
  for (const side of [-1, 1]) {
    for (let i = 0; i < 5; i++)
      box(
        rubber,
        side * 0.861,
        0.986 - i * 0.013,
        1.534 + i * 0.078,
        0.237,
        0.034,
        0.049,
        0.012,
        "trim",
        0.146,
      );
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      cyl(
        0xffb093,
        side * 0.551 + Math.sin(a) * 0.111,
        0.727 + Math.cos(a) * 0.111,
        2.392,
        0.009,
        0.012,
        "z",
        "light",
        5,
      );
    }
  }
  for (let j = 0; j < 4; j++)
    box(dark, 0, 0.924, 1.738 + j * 0.082, 0.789, 0.03, 0.052, 0.009);
  box(dark, 0, 0.726, 2.254, 2.104, 0.369, 0.191, 0.084);
  box(body, 0, 0.887, 2.281, 2.078, 0.103, 0.123, 0.049, "paint");
  for (const s of [-1, 1]) {
    for (const x of [0.551, 0.851]) {
      const y = 0.727 + 0.088 * (x - 0.551);
      cyl(dark, s * x, y, 2.346, 0.147, 0.054, "z", "trim", 32);
      for (const [r, d, col, mat] of [
        [0.131, 0.011, alloy, "trim"],
        [0.111, 0.019, 0xff1b09, "light"],
        [0.082, 0.006, 0xff3710, "light"],
      ])
        add(
          new T.TorusGeometry(r, d, 6, 32),
          col,
          s * x,
          y,
          2.378,
          0,
          0,
          0,
          mat,
        );
      cyl(0x66140b, s * x, y, 2.38, 0.059, 0.012, "z", "trim");
    }
    for (let i = 0; i < 4; i++)
      box(alloy, s * 0.316, 0.656 + 0.044 * i, 2.357, 0.162, 0.012, 0.017);
    cyl(alloy, s * 0.16, 0.483, 2.295, 0.121, 0.238, "z");
    cyl(dark, s * 0.16, 0.483, 2.421, 0.106, 0.018, "z");
    add(
      new T.TorusGeometry(0.101, 0.012, 6, 26),
      0x996a44,
      s * 0.16,
      0.483,
      2.43,
    );
  }
  box(0xff2407, 0, 0.846, 2.355, 0.787, 0.021, 0.017, 0, "light");
  finish(shell);
  decal(shell, "WF " + number, 0.408, 0.165, 0, 0.732, 2.36);
  for (const s of [-1, 1]) {
    const door = (u, v, lift = 0) => {
      const z = mix(-0.976, 0.966, v);
      const p = deck(width(z), z);
      const scoop = 0.117 * bump(z - 0.613, 0.294) * sin(u * PI);
      return [
        s * (width(z) + 0.027 * sin(u * PI) - 0.054 * u * u - scoop + lift),
        mix(p[1], 0.218, u),
        z,
      ];
    };
    patch(10, 32, door);
    patch(
      6,
      12,
      (u, v) => door(0.16 + 0.79 * u, 0.918 - 0.323 * u + 0.07 * v, 0.009),
      dark,
      "trim",
    );
    patch(
      3,
      22,
      (u, v) => door(0.59 + 0.216 * u, 0.008 + 0.978 * v, 0.016),
      stripe,
    );
    patch(
      2,
      22,
      (u, v) => door(0.824 + 0.061 * u, 0.008 + 0.978 * v, 0.017),
      contrast,
    );
    for (const t of [0.01, 0.985])
      path(6, (u) => door(u, t, 0.005), 0.008, dark);
    box(rubber, s * 1.045, 0.698, 0.258, 0.031, 0.032, 0.192, 0.012);
    const d = part(s > 0 ? "right" : "left", s, 0.515, 0);
    decal(d, number, 0.476, 0.215, 0.093 * s, 0.049, -0.36, (s * PI) / 2);
  }
  // Bonnet, longitudinal inlays and ram-air vents
  patch(22, 28, (u, v) => deck((u - 0.5) * 1.32, mix(-2.338, -0.98, v), 0.002));
  for (const [a, b, col] of [
    [-0.171, 0.171, stripe],
    [0.19, 0.229, contrast],
    [-0.229, -0.19, contrast],
  ]) {
    patch(
      4,
      24,
      (u, v) => deck(mix(a, b, u), mix(-2.338, -1.087, v), 0.012),
      col,
    );
  }
  for (let s of [-1, 1]) {
    path(
      20,
      (t) => deck(0.651 * s, mix(-2.338, -1.085, t), 0.003),
      0.008,
      dark,
    );
    for (let j = 0; j < 6; j++) {
      patch(
        8,
        2,
        (u, v) =>
          deck(
            (0.315 + 0.235 * u) * s,
            -1.913 + 0.091 * j + 0.053 * v + 0.034 * u,
            0.018 + 0.016 * v,
          ),
        dark,
        "trim",
      );
    }
  }
  part("hood", 0, 0.695, -1.67);
  patch(34, 4, (u, v) => {
    const x = (2 * u - 1) * 0.99;
    const p = deck(x, -2.338);
    p[1] = mix(0.41, p[1], v);
    p[2] -= 0.028 * (1 - v);
    return p;
  });
  box(body, 0, 0.425, -2.244, 1.998, 0.158, 0.215, 0.068, "paint");
  box(dark, 0, 0.327, -2.295, 2.048, 0.268, 0.235, 0.083);
  for (const s of [-1, 1]) {
    box(
      body,
      s * 0.562,
      0.351,
      -2.399,
      0.075,
      0.276,
      0.111,
      0.027,
      "paint",
      0,
      0,
      -0.388 * s,
    );
    for (let i = 0; i < 3; i++)
      box(
        alloy,
        s * 0.793,
        0.277 + 0.052 * i,
        -2.417,
        0.343,
        0.012,
        0.041,
        0.004,
      );
  }
  for (let j = -7; j <= 7; j++)
    box(alloy, 0.06 * j, 0.323, -2.413, 0.011, 0.169, 0.018);
  box(rubber, 0, 0.168, -2.239, 2.136, 0.093, 0.532, 0.042);
  box(contrast, 0, 0.176, -2.498, 1.952, 0.019, 0.013);
  part("front", 0, 0.378, -2.279);
  box(body, 0, 0.481, 2.239, 2.093, 0.211, 0.178, 0.074, "paint");
  box(dark, 0, 0.297, 2.22, 2.123, 0.223, 0.253, 0.062);
  for (let s of [-1, 1]) {
    box(contrast, s * 0.688, 0.529, 2.328, 0.657, 0.033, 0.027, 0.008);
    box(rubber, s * 0.692, 0.447, 2.313, 0.546, 0.079, 0.06, 0.018);
  }
  box(rubber, 0, 0.212, 2.268, 1.971, 0.078, 0.303, 0.016, "trim", -0.19);
  for (let j = -4; j <= 4; j++)
    box(
      0x27292d,
      j * 0.219,
      0.21,
      2.238,
      0.022,
      0.129,
      0.393,
      0.009,
      "trim",
      -0.24,
    );
  part("rear", 0, 0.39, 2.269);
  for (let s of [-1, 1]) {
    for (const z of [1.885, 2.023])
      beam([s * 0.471, 0.87, z], [s * 0.567, 1.194, 2.133], 0.021, alloy);
    box(
      body,
      s * 1.101,
      1.199,
      2.111,
      0.041,
      0.196,
      0.419,
      0.018,
      "paint",
      -0.132,
    );
  }
  patch(
    28,
    6,
    (u, v) => [
      (u - 0.5) * 2.2,
      1.179 + 0.063 * v * v + 0.034 * (2 * u - 1) ** 2,
      1.916 + v * 0.381,
    ],
    rubber,
    "trim",
  );
  box(rubber, 0, 1.196, 2.101, 2.186, 0.037, 0.315, 0.016, "trim", -0.105);
  path(
    16,
    (t) => [(t - 0.5) * 2.2, 1.234 + 0.034 * (2 * t - 1) ** 2, 2.298],
    0.017,
    contrast,
  );
  part("wing", 0, 1.18, 2.12);
}
