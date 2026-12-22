import * as T from "three";
const dark = 0x0c1218,
  steel = 0x616c76,
  titanium = 0xb4b5af,
  carbon = 0x29313b,
  bronze = 0xb97638;

// Coordinates of the whole assembly are relative to the recoil pivot.
export function receiver(side, detail, { add, box, cyl, fitted }) {
  box(dark, 0, -0.132, -0.035, 0.19, 0.169, 0.47, detail ? 0.022 : 0);
  for (const z of [-0.194, 0.106]) {
    box(carbon, 0, -0.123, z, 0.247, 0.058, 0.091, detail ? 0.012 : 0);
    cyl(titanium, 0, -0.122, z, 0.019, 0.258, "x", "trim", 8);
  }
  cyl(carbon, 0, 0, -0.037, 0.128, 0.57, "z", "trim", 10);
  cyl(dark, 0, 0, -0.327, 0.116, 0.094, "z", "trim", 12);
  cyl(titanium, 0, 0, -0.368, 0.092, 0.03, "z", "trim", 12);
  box(dark, 0, 0.102, -0.04, 0.142, 0.046, 0.5, detail ? 0.013 : 0);
  box(steel, 0, 0.124, -0.044, 0.106, 0.015, 0.482);
  box(dark, 0.115 * side, 0, -0.044, 0.026, 0.119, 0.386, detail ? 0.011 : 0);
  box(steel, 0.13 * side, 0.007, -0.069, 0.012, 0.084, 0.318);
  cyl(dark, 0, 0, 0.248, 0.108, 0.047, "z", "trim", 10);
  cyl(steel, 0, 0, 0.273, 0.085, 0.021, "z", "trim", 12);
  cyl(dark, 0, 0, 0.284, 0.058, 0.016, "z", "trim", 12);
  box(0xff4914, 0, 0, 0.295, 0.056, 0.012, 0.008, 0, "light");
  if (!detail) return;
  if (fitted) {
    // Captive end cap, ribbed thermal shield and two recessed service latches.
    for (const [r, z, d, c] of [
      [0.123, 0.212, 0.023, steel],
      [0.116, 0.238, 0.011, bronze],
      [0.077, 0.282, 0.008, carbon],
    ]) {
      cyl(c, 0, 0, z, r, d, "z", "trim", 24);
    }
    for (let k = 0; k < 8; k++) {
      const a = (Math.PI * k) / 4;
      cyl(
        titanium,
        0.074 * Math.cos(a),
        0.074 * Math.sin(a),
        0.288,
        0.008,
        0.008,
        "z",
        "trim",
        6,
      );
    }
    for (const z of [-0.298, 0.161]) {
      cyl(steel, 0, 0, z, 0.132, 0.021, "z", "trim", 18);
      box(
        0x272d36,
        0.094 * side,
        0.086,
        z,
        0.043,
        0.057,
        0.068,
        0.006,
        "trim",
        0,
        0,
        -side * 0.63,
      );
    }
    box(
      carbon,
      side * 0.092,
      0.102,
      -0.066,
      0.057,
      0.024,
      0.389,
      0,
      "trim",
      0,
      0,
      -side * 0.66,
    );
    for (let i = 0; i < 6; i++)
      box(
        i < 2 ? bronze : steel,
        side * 0.105,
        0.117,
        -0.184 + i * 0.044,
        0.023,
        0.011,
        0.027,
        0,
        "trim",
        0,
        0,
        -side * 0.66,
      );
    for (const z of [-0.334, -0.321])
      cyl(0x414a54, 0, 0, z, 0.119, 0.007, "z", "trim", 20);
  }
  // Inboard inspection hatch is visible across the hood in a three-quarter view.
  box(dark, -side * 0.119, 0.001, -0.034, 0.015, 0.089, 0.37);
  box(steel, -side * 0.129, 0.005, -0.037, 0.008, 0.041, 0.308);
  for (let i = 0; i < 10; i++) {
    box(
      carbon,
      -side * 0.136,
      0.005,
      -0.177 + i * 0.031,
      0.009,
      0.053,
      0.016,
      0,
      "trim",
      0.22,
    );

    box(
      i % 3 === 0 ? 0x81888a : carbon,
      0,
      0.136,
      -0.251 + i * 0.046,
      0.141,
      0.018,
      0.026,
    );
    box(
      dark,
      0.138 * side,
      0.008,
      -0.204 + i * 0.029,
      0.006,
      0.068,
      0.015,
      0,
      "trim",
      -0.32,
    );
  }
  for (const z of [-0.267, 0.178]) {
    cyl(carbon, 0.12 * side, 0.003, z, 0.044, 0.035, "x", "trim", 10);
    cyl(titanium, 0.141 * side, 0.003, z, 0.028, 0.014, "x", "trim", 6);
    cyl(dark, 0.149 * side, 0.003, z, 0.014, 0.004, "x", "trim", 6);
  }
  for (const y of [-0.072, -0.098]) {
    const path = new T.CatmullRomCurve3(
      [
        [0.11, y, 0.116],
        [0.16, y, 0.07],
        [0.164, y, -0.17],
        [0.086, y, -0.305],
      ].map(([x, y, z]) => new T.Vector3(side * x, y, z)),
    );
    add(
      new T.TubeGeometry(path, 12, 0.011, 6, false),
      y < -0.08 ? bronze : dark,
      0,
      0,
      0,
    );
    for (const f of [0.14, 0.73]) {
      const p = path.getPoint(f);
      cyl(titanium, p.x, p.y, p.z, 0.016, 0.028, "z", "trim", 8);
    }
  }
}

// One active pair. Keep every variant aligned with the simulation muzzle.
export function muzzleKit(
  index,
  side,
  { box, cyl, add, finish, group, detail },
) {
  const ring = (z, r, len, col = steel, mat = "trim", n = 20) =>
    cyl(col, 0, 0, z, r, len, "z", mat, n);
  const fin = (x, y, z, w, h, d, col, mat = "trim") =>
    box(col, x, y, z, w, h, d, 0, mat);
  function turned(section, color, x = 0, y = 0, n = 24) {
    add(
      new T.LatheGeometry(
        section.map((p) => new T.Vector2(...p)),
        detail ? n : 10,
      ),
      color,
      x,
      y,
      0,
      Math.PI / 2,
    );
  }
  // Lip returns into a shadowed inner wall and a recessed bore.
  function bore(x, y, r) {
    turned(
      [
        [r * 0.72, -0.964],
        [r * 0.75, -1.005],
        [r * 0.82, -1.01],
        [r * 0.96, -1.01],
        [r, -1.004],
        [r, -0.954],
      ],
      titanium,
      x,
      y,
    );
    turned(
      [
        [r * 0.705, -0.963],
        [r * 0.72, -1.006],
      ],
      0x231e1e,
      x,
      y,
    );
    cyl(0x030407, x, y, -0.966, r * 0.76, 0.003, "z", "trim", 16);
  }
  function vents(z, r, count, width, length, col) {
    if (!detail) return;
    for (let i = 0; i < count; i++) {
      const a = (i * Math.PI * 2) / count;
      box(
        col,
        r * Math.cos(a),
        r * Math.sin(a),
        z,
        0.006,
        width,
        length,
        0,
        "trim",
        0,
        0,
        a,
      );
    }
  }
  ring(-0.47, 0.078, 0.186, carbon, "trim", 12);
  if (index === 0) {
    turned(
      [
        [0.068, -0.96],
        [0.077, -0.949],
        [0.077, -0.812],
        [0.052, -0.777],
        [0.052, -0.566],
        [0.081, -0.53],
        [0.081, -0.455],
      ],
      carbon,
    );
    for (let j = 0; j < 5; j++)
      ring(-0.561 - j * 0.041, 0.068, 0.017, j === 0 ? bronze : steel);
    for (const z of [-0.932, -0.877, -0.822]) ring(z, 0.083, 0.011, steel);
    for (const z of [-0.905, -0.849]) vents(z, 0.077, 10, 0.031, 0.032, dark);
    bore(0, 0, 0.077);
  } else if (index === 1) {
    ring(-0.695, 0.093, 0.44, 0x75371d);
    for (let j = 0; j < 6; j++) ring(-0.55 - j * 0.061, 0.107, 0.028, 0x352c27);
    turned(
      [
        [0.084, -0.99],
        [0.117, -0.981],
        [0.118, -0.941],
        [0.089, -0.888],
        [0.094, -0.85],
      ],
      0xad773f,
    );
    vents(-0.96, 0.118, 14, 0.027, 0.03, dark);
    ring(-0.989, 0.092, 0.018, dark);
    ring(-1, 0.044, 0.021, 0xff7615, "light");
    cyl(bronze, 0.115 * side, -0.05, -0.676, 0.016, 0.62, "z");
    fin(0.096 * side, -0.05, -0.98, 0.058, 0.028, 0.02, 0xffad28, "light");
    if (detail)
      for (let j = 0; j < 6; j++) {
        const a = (Math.PI * j) / 3;
        cyl(
          0xb78e56,
          0.101 * Math.cos(a),
          0.101 * Math.sin(a),
          -0.706,
          0.008,
          0.324,
          "z",
          "trim",
          6,
        );
      }
  } else if (index === 2 || index === 7) {
    const pulse = index === 7,
      blue = pulse ? 0x994cff : 0x27ceff;
    ring(-0.698, 0.075, 0.475, dark);
    for (let i = 0; i < (pulse ? 6 : 3); i++) {
      ring(-0.556 - i * 0.064, 0.107, 0.042, steel);
      ring(-0.584 - i * 0.064, 0.104, 0.012, blue, "light");
    }
    if (!pulse)
      for (const s of [-1, 1]) {
        fin(0.088 * s, 0, -0.836, 0.066, 0.12, 0.278, titanium);
        fin(0.121 * s, 0, -0.83, 0.01, 0.042, 0.259, dark);
      }
    ring(-0.948, 0.115, 0.094, dark, "trim", 8);
    vents(-0.948, 0.107, 8, 0.042, 0.061, titanium);
    ring(-0.994, 0.094, 0.011, steel);
    ring(-0.998, 0.083, 0.008, blue, "light");
    ring(-1.003, 0.068, 0.007, 0x202948);
    ring(-1.007, 0.035, 0.006, 0xeeffff, "light");
  } else if (index === 3) {
    for (const s of [-1, 1]) {
      cyl(carbon, 0, s * 0.064, -0.732, 0.064, 0.454, "z");
      bore(0, s * 0.064, 0.064);
      for (const z of [-0.912, -0.797])
        cyl(steel, 0, s * 0.064, z, 0.066, 0.012, "z", "trim", 16);
      if (detail)
        for (let i = 0; i < 4; i++)
          cyl(
            dark,
            side * 0.063,
            s * 0.064,
            -0.82 - i * 0.023,
            0.008,
            0.005,
            "x",
            "trim",
            10,
          );
    }
    box(0x87522e, 0, 0, -0.698, 0.159, 0.284, 0.127, 0.015);
    for (let i = 0; i < 4; i++)
      fin(0.083 * side, 0, -0.655 - i * 0.028, 0.021, 0.245, 0.01, dark);
  } else if (index === 4) {
    for (const s of [-1, 1]) {
      fin(0.078 * s, 0, -0.714, 0.078, 0.175, 0.56, carbon);
      fin(0.079 * s, 0.089, -0.715, 0.045, 0.009, 0.521, steel);
      fin(0.078 * s, 0, -0.994, 0.051, 0.126, 0.021, titanium);
      fin(0.078 * s, 0, -1.006, 0.028, 0.084, 0.006, dark);
      fin(0.037 * s, 0, -0.71, 0.013, 0.113, 0.575, 0xac48ff, "light");
      for (let i = 0; i < 6; i++)
        fin(0.118 * s, 0, -0.583 - i * 0.066, 0.023, 0.139, 0.021, steel);
      if (detail)
        for (let j = 0; j < 5; j++)
          cyl(
            bronze,
            0.119 * s,
            0,
            -0.615 - 0.066 * j,
            0.018,
            0.009,
            "x",
            "trim",
            8,
          );
    }
  } else if (index === 5) {
    for (const s of [-1, 1]) {
      cyl(steel, s * 0.073, 0, -0.698, 0.054, 0.516, "z");
      if (detail)
        for (const z of [-0.731, -0.861])
          cyl(bronze, s * 0.073, 0, z, 0.059, 0.013, "z");
      bore(s * 0.073, 0, 0.058);
    }
    for (let i = 0; i < 4; i++)
      box(carbon, 0, 0, -0.51 - i * 0.133, 0.279, 0.132, 0.038, 0.012);
  } else {
    ring(-0.627, 0.146, 0.356, carbon);
    ring(-0.85, 0.121, 0.2, steel);
    turned(
      [
        [0.134, -0.99],
        [0.159, -0.974],
        [0.159, -0.917],
        [0.124, -0.88],
      ],
      carbon,
      0,
      0,
      12,
    );
    vents(-0.74, 0.144, 12, 0.055, 0.093, steel);
    vents(-0.948, 0.155, 12, 0.046, 0.029, dark);
    for (const z of [-0.62, -0.682, -0.92]) ring(z, 0.156, 0.021, 0xd99328);
    bore(0, 0, 0.132);
  }
  return finish(group);
}
