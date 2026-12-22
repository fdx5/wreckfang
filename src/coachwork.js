import * as T from "three";
import { builds } from "./race.js";
import { tessellation } from "./device.js";

const { sin, cos, PI, abs, sqrt, max } = Math;
const mix = T.MathUtils.lerp,
  smooth = T.MathUtils.smoothstep;
const hill = (x, w) => Math.exp(-((x / w) ** 2));
const black = 0x090c11,
  carbon = 0x20242b,
  alloy = 0xa1abb6,
  glass = 0x29374a,
  sides = [-1, 1];

// Shared, sampled boundary curves let the doors, glass and wings fit together
// even when using fewer longitudinal stations on opponents.
export function surfaces({ add, body }, id) {
  const { fine } = tessellation;
  function patch(nx, ny, point, col = body, mat = "paint") {
    const density = fine ? (id ? 1 : 1.8) : id ? 0.58 : 1;
    if (nx > 1) nx = Math.ceil(nx * density);
    if (ny > 1) ny = Math.ceil(ny * density);
    const geo = new T.BufferGeometry(),
      coords = [],
      index = [];
    for (let j = 0; j <= ny; j++)
      for (let i = 0; i <= nx; i++) {
        coords.push(...point(i / nx, j / ny));
        const a = j * (nx + 1) + i,
          b = a + nx + 1;
        if (i < nx && j < ny) index.push(a, b, a + 1, b, b + 1, a + 1);
      }
    geo.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
    geo.setIndex(index);
    geo.computeVertexNormals();
    add(geo, col, 0, 0, 0, 0, 0, 0, mat);
  }
  function line(fn, r, col = black, mat = "trim", n = 16) {
    n = Math.max(3, Math.ceil(n * (fine ? (id ? 0.9 : 2) : id ? 0.5 : 1)));
    const path = new T.CatmullRomCurve3(
      Array.from({ length: n + 1 }, (_, i) => new T.Vector3(...fn(i / n))),
    );
    add(
      new T.TubeGeometry(
        path,
        n,
        r,
        id ? (fine ? 6 : 4) : fine ? 10 : 7,
        false,
      ),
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
  return { patch, line };
}

export function coachwork(kit, id, tools, wingOnly = false) {
  const {
    body,
    stripe,
    add,
    box,
    cyl,
    beam,
    finish,
    shell,
    part,
    decal,
    number,
  } = tools;
  const { patch, line } = surfaces(tools, id);
  const { axle, rim, front, rear } = builds[kit];
  const truck = kit === 1,
    hatch = kit === 7;
  // Windscreen foot, header, rear bow, deck junction, roof crown and half width.
  const [a, b, c, d, top, rw] = truck
    ? [-0.95, -0.51, 0.44, 0.57, 2.015, 0.84]
    : hatch
      ? [-1.03, -0.31, 1.24, 1.78, 1.617, 0.77]
      : [-1.012, -0.083, 0.609, 1.69, 1.386, 0.644];
  const radius = rim + (truck ? 0.092 : 0.058),
    seam = axle - radius;
  const floor = truck ? 0.53 : hatch ? 0.328 : 0.269;
  const belt = (z) =>
    (truck ? 1.283 : hatch ? 1.018 : 0.965) +
    0.048 * z +
    0.04 * hill(z + 1.47, 0.52) -
    0.079 * smooth(-z, 1.54, 2.3);
  const width = (z) =>
    (truck ? 1.063 : hatch ? 0.992 : 1.012) +
    (truck ? 0.126 : 0.166) * hill(abs(z) - axle, 0.536) -
    0.048 * smooth(abs(z), 1.73, 2.3) +
    (kit === 0
      ? 0.058 * hill(z - 1.59, 0.61) - 0.048 * hill(z - 0.22, 0.68)
      : 0);
  const lift = (z) => (truck ? 0.076 : 0.132) * hill(abs(z) - axle, 0.63);
  const crown = (u, z) =>
    belt(z) +
    lift(z) * hill(abs(u) - 0.82, 0.211) +
    0.038 * (1 - u * u) +
    (kit === 0
      ? 0.071 * hill(abs(u) - 0.87, 0.129) * hill(z - 1.7, 0.626) -
        0.044 * hill(z - 1.86, 0.4) * hill(u, 0.61)
      : 0);
  if (wingOnly) return assembleWing();
  const deck = (u, z, h = 0) => [width(z) * u, crown(u, z) + h, z];
  const base = (z) =>
    abs(abs(z) - axle) < radius - 1e-6
      ? rim + sqrt(max(0, radius ** 2 - (abs(z) - axle) ** 2))
      : floor;
  const flank = (s, z, v, h = 0, low = base(z)) => {
    const t = 1 - v;
    return [
      s *
        (width(z) +
          h +
          0.028 * sin(PI * v) -
          0.066 * t * t -
          0.027 * hill(v - 0.26, 0.159) -
          (kit === 0
            ? 0.082 * hill(z - 0.44, 0.49) * hill(v - 0.41, 0.29)
            : 0)),
      mix(low, crown(1, z), v),
      z,
    ];
  };
  const wind = (rear, u, v) => {
    const z = mix(rear ? d : a, rear ? c : b, v);
    const camber =
      (rear ? 1 : -1) * (0.069 * (1 - u * u) + 0.052 * sin(PI * v));
    return [
      u * mix(width(z) * 0.875, rw, v),
      mix(crown(u * 0.875, z), top - 0.047 * u * u, v) + 0.034 * sin(PI * v),
      z + camber,
    ];
  };
  const pane = (s, u, v) => {
    const f = wind(false, s, v),
      r = wind(true, s, v);
    const z = mix(f[2], r[2], u);
    return [
      s * (mix(width(z) * 0.875, rw, v) + 0.03 * sin(PI * v)),
      mix(crown(0.875, z), top - 0.047, v) +
        0.034 * sin(PI * v) +
        0.039 * sin(PI * u) * v,
      z,
    ];
  };
  // Dark inner tub, engine and rails exposed by damage.
  box(black, 0, floor + 0.163, 0, 1.42, 0.327, 4.41, 0.07);
  box(carbon, 0, belt(-1.4) - 0.184, -1.413, 1.26, 0.244, 1.41, 0.067);
  for (let i = -4; i <= 4; i++)
    box(black, 0.127 * i, belt(-1.47) - 0.055, -1.46, 0.051, 0.054, 0.774);
  for (const s of sides) {
    for (const end of sides) {
      const arch = (t, k = 0, inset = 0) => {
        const z = end * axle + (radius + k) * cos(PI * t),
          y = rim + (radius + k) * sin(PI * t);
        return [s * (width(z) - 0.057 + inset + 0.06 * sin(PI * t)), y, z];
      };
      patch(
        36,
        4,
        (u, v) => arch(u, 0.046 * v, 0.019 * sin(PI * v)),
        truck ? carbon : body,
        truck ? "trim" : "paint",
      );
      patch(36, 1, (u, v) => arch(u, 0, -0.38 * v), black, "trim");
      line((u) => arch(u, 0, 0.008), 0.017);
      if (truck || hatch)
        for (let j = 1; j < 10; j++)
          cyl(
            alloy,
            ...arch(j / 10, 0.024, 0.039),
            0.011,
            0.018,
            "x",
            "trim",
            8,
          );
      patch(36, 10, (u, v) => {
        const q = arch(u),
          p = flank(s, q[2], v, 0, q[1]);
        p[0] = mix(q[0], p[0], smooth(v, 0, 0.62));
        return p;
      });
      patch(5, 9, (u, v) =>
        flank(s, end * mix(axle + radius, 2.251, u), v, 0, floor),
      );
    }
    // Lower sill, exposed wheel-well returns and shoulder up to the glass.
    box(
      carbon,
      s * 1.004,
      floor - 0.007,
      0,
      0.176,
      0.122,
      2 * seam + 0.07,
      0.045,
    );
    box(
      truck ? alloy : body,
      s * 1.081,
      floor - 0.027,
      0,
      0.046,
      0.037,
      seam * 2,
      0.012,
      "paint",
    );
    for (const end of sides)
      for (const sign of sides) {
        const z = end * axle + sign * radius;
        patch(
          5,
          3,
          (u, v) => [s * (width(z) - 0.065 - 0.37 * v), mix(floor, rim, u), z],
          black,
          "trim",
        );
      }
    patch(6, 64, (u, v) => deck(s * mix(0.854, 1, u), mix(-2.25, 2.25, v)));
    // Quarter window and structural pillars.
    patch(24, 12, (u, v) => pane(s, u, v), glass, "glass");
    for (const [l, r] of [
      [0, 0.039],
      [truck ? 0.925 : hatch ? 0.889 : 0.786, 1],
    ])
      patch(6, 14, (u, v) => {
        const p = pane(s, mix(l, r, u), v);
        p[0] += s * 0.012;
        return p;
      });
    for (const v of [0, 1]) line((u) => pane(s, u, v), 0.018);
    line((u) => pane(s, u, 0.018), 0.007, alloy);
    for (const u of [0, truck ? 0.93 : hatch ? 0.55 : 0.654, 1])
      line(
        (v) => pane(s, u, v),
        u === 0 ? 0.041 : 0.029,
        u === 0 ? body : black,
      );
    box(carbon, s * 0.81, belt(0) - 0.116, 0, 0.136, 0.199, 1.89, 0.02);
  }
  for (const end of [false, true]) {
    patch(28, 14, (u, v) => wind(end, 2 * u - 1, v), glass, "glass");
    for (const v of [0, 1]) line((u) => wind(end, 2 * u - 1, v), 0.021);
    // The demister is filtered in the glass shader. No second set of opaque wires.
  }
  for (const side of sides)
    line(
      (t) => wind(false, side * 0.45 - 0.36 + 0.74 * t, 0.083 + t * 0.091),
      0.011,
    );
  const roof = (u, v) => [
    rw * u,
    top - 0.047 * u * u + 0.039 * sin(PI * v),
    mix(b, c, v) + 0.069 * (1 - u * u) * (2 * v - 1),
  ];
  patch(24, 18, (u, v) => roof(2 * u - 1, v));
  for (const s of sides) {
    line((t) => roof(s * 0.96, t), 0.012, carbon);
    line((t) => roof(s, t), 0.029, body, "paint");
    if (!truck)
      patch(
        5,
        16,
        (u, v) => {
          const p = roof(s * (0.079 + 0.18 * u), v);
          p[1] += 0.005;
          return p;
        },
        stripe,
      );
  }
  // Cowl overlaps the curved screen foot. Rear cargo bay has its own recessed floor.
  patch(32, 6, (u, v) =>
    deck((2 * u - 1) * 0.879, mix(a - 0.17, a + 0.015, v)),
  );
  if (truck) {
    box(black, 0, 0.867, 1.386, 1.812, 0.085, 1.68, 0.034);
    for (let i = -6; i <= 6; i++)
      box(carbon, 0.123 * i, 0.922, 1.419, 0.049, 0.046, 1.51);
    box(body, 0, 1.124, 0.612, 1.941, 0.493, 0.093, 0.023, "paint");
    box(body, 0, 1.102, 2.18, 1.916, 0.534, 0.147, 0.039, "paint");
    for (const s of sides) {
      box(black, s * 0.899, 1.114, 1.4, 0.081, 0.474, 1.66);
      beam([s * 0.824, 1.321, 0.709], [s * 0.824, 1.95, 0.709], 0.056, carbon);
      beam([s * 0.824, 1.938, 0.709], [s * 0.861, 1.39, 1.738], 0.054, carbon);
      beam([s * 0.824, 1.297, 0.72], [-s * 0.824, 1.907, 0.72], 0.029, alloy);
      line((t) => deck(s * 0.89, mix(0.69, 2.215, t)), 0.042);
    }
    beam([-0.82, 1.95, 0.71], [0.82, 1.95, 0.71], 0.053, carbon);
    add(
      new T.TorusGeometry(0.361, 0.144, 12, 36),
      black,
      0,
      1.074,
      1.418,
      PI / 2,
    );
    cyl(alloy, 0, 1.09, 1.418, 0.232, 0.229, "y");
    cyl(carbon, 0, 1.156, 1.418, 0.209, 0.137, "y");
    for (const s of sides)
      beam(
        [s * 0.552, 0.931, 1.007],
        [-s * 0.541, 1.004, 1.858],
        0.023,
        0xcf471c,
      );
    box(black, 0, 2.052, -0.409, 1.444, 0.099, 0.137, 0.021);
    for (let i = -9; i <= 9; i++)
      box(0xffecc3, i * 0.072, 2.052, -0.484, 0.055, 0.044, 0.01, 0, "light");
  } else {
    patch(36, 14, (u, v) => deck((2 * u - 1) * 0.879, mix(d - 0.007, 2.25, v)));
    for (const s of sides)
      patch(
        4,
        8,
        (u, v) => deck(s * (0.065 + 0.15 * u), mix(d + 0.072, 2.25, v), 0.006),
        stripe,
      );
  }
  if (!truck) {
    // Rear cooling outlets follow the double curvature of the deck.
    for (const s of sides) {
      const vent = (u, v, r = 0) =>
        deck(s * (0.323 + u * (0.24 - 0.038 * v)), mix(d + 0.092, 2.188, v), r);
      patch(8, 8, (u, v) => vent(u, v, 0.009), black, "trim");
      for (let j = 0; j < 5; j++) {
        patch(
          6,
          2,
          (u, v) =>
            vent(
              u,
              (j + 0.08 + 0.78 * v) / 5,
              0.014 + 0.024 * v * (0.72 + 0.28 * sin(u * PI)),
            ),
          carbon,
          "trim",
        );
      }
      line((t) => vent(t, 0.991, 0.018), 0.007, alloy, "trim", 8);
    }
  }
  if (hatch) {
    box(body, 0, 1.676, 0.13, 0.72, 0.115, 0.549, 0.055, "paint");
    box(black, 0, 1.672, -0.149, 0.621, 0.067, 0.047, 0.019);
    for (const s of sides)
      beam(
        [s * 0.173, 1.646, -0.171],
        [s * 0.173, 1.696, -0.171],
        0.011,
        alloy,
      );
    for (const s of sides)
      for (const z of [-axle, axle])
        box(
          black,
          s * 0.959,
          0.297,
          z + 0.493,
          0.346,
          0.367,
          0.036,
          0.011,
          "trim",
          0.097,
        );
  }
  if (truck)
    for (const s of sides) {
      beam([s * 0.75, 0.58, -2.374], [s * 0.576, 1.186, -2.389], 0.047, carbon);
      beam([s * 0.928, 0.431, -0.77], [s * 1.209, 0.431, -0.648], 0.044, alloy);
      beam([s * 1.209, 0.431, -0.648], [s * 1.209, 0.431, 0.688], 0.055, alloy);
      beam([s * 1.209, 0.431, 0.688], [s * 0.928, 0.431, 0.735], 0.044, alloy);
    }
  if (truck)
    beam([-0.576, 1.186, -2.389], [0.576, 1.186, -2.389], 0.048, carbon);
  if (kit === 0) {
    // Roof fairing, bonded gasket and swept aerial share the roof crown.
    if (!id) {
      const fin = (side, t, v) => {
        const x =
          side * (0.028 + 0.016 * sin(PI * t)) * (1 - 0.93 * v) * sin(PI * t);
        const z = 0.121 + 0.274 * t + 0.065 * v;
        const p = roof(x / rw, (z - b) / (c - b));
        p[1] += 0.006 + (0.138 * t + 0.025) * sin(PI * t) * v;
        return p;
      };
      for (const s of sides) {
        patch(14, 5, (u, v) => fin(s, u, v), carbon, "trim");
        line((t) => fin(s, t, 0), 0.0065, black, "trim", 11);
      }
    }
    // Mount the stop lamp in the rear header. The dark red lens colour
    // selects the brake-only circuit in the shared lamp material.
    const header = (u, v, out) => {
      const p = wind(
        true,
        (2 * u - 1) * (0.47 - 0.044 * (1 - v)),
        0.832 + 0.115 * v,
      );
      p[1] += 0.013 + out;
      p[2] += 0.006 + out * 0.41;
      return p;
    };
    patch(18, 3, (u, v) => header(u, v, 0), black, "trim");
    patch(
      20,
      2,
      (u, v) => header(0.054 + 0.892 * u, 0.23 + 0.46 * v, 0.005),
      0x930b07,
      "light",
    );
    line((t) => header(t, 0.78, 0.004), 0.008, carbon, "trim", 14);
    // A pair of flying buttresses frame the recessed rear window.
    for (const side of sides) {
      const rib = (t, u) => {
        const p = wind(true, side * (1 - 0.177 * u), t);
        const bow = sin(PI * t);
        p[1] += 0.008 + 0.087 * bow * (1 - u * u);
        p[0] += side * 0.041 * bow * (1 - u);
        return p;
      };
      patch(18, 6, rib);
      line((t) => rib(t, 1), 0.011, black);
      patch(
        18,
        2,
        (t, u) => {
          const p = rib(t, 0);
          p[0] -= side * 0.041 * u * sin(PI * t);
          p[1] -= u * (0.014 + 0.087 * sin(PI * t));
          return p;
        },
        carbon,
        "trim",
      );
    }
  }
  finish(shell);
  for (const s of sides) {
    patch(24, 12, (u, v) => flank(s, mix(-seam, seam, u), v, 0, floor));
    for (const end of sides)
      line(
        (t) => flank(s, end * (seam - 0.055 - 0.081 * t), t, 0.002, floor),
        0.007,
      );
    for (const v of [0.13, 0.182, 0.782])
      line(
        (t) => flank(s, mix(-seam, seam, t), v, 0.004, floor),
        v === 0.13 ? 0.019 : 0.006,
        v === 0.182 ? stripe : carbon,
      );
    if (kit === 0) {
      // The intake folds into the door ahead of the rear wheel. Sample
      // the skin at each station so that the opening moves with the door.
      const duct = (u, v, h = 0) => {
        const lip = 0.155 + 0.27 * v + 0.058 * sin(v * PI);
        const z = seam - 0.062 - lip * (1 - u) - 0.071 * v;
        return flank(
          s,
          z,
          0.19 + 0.53 * v,
          h + 0.012 + 0.054 * u * sin(PI * v),
          floor,
        );
      };
      patch(9, 12, duct, black, "trim");
      patch(
        4,
        14,
        (u, v) =>
          duct(1 - 0.14 * u, v, 0.009 + 0.033 * sin(PI * v) * sin(PI * u)),
        body,
      );
      line((t) => duct(0.02, t, 0.009), 0.009, carbon, "trim", 12);
      for (let k = 1; k < 5; k++) {
        const v = k / 5;
        patch(
          6,
          2,
          (u, w) =>
            duct(0.09 + u * 0.74, v + 0.04 * (w - 0.5), 0.006 + 0.017 * w),
          carbon,
          "trim",
        );
      }
    }
    const handle = flank(s, seam - 0.316, 0.842, 0.014, floor);
    box(black, ...handle, 0.045, 0.058, 0.218, 0.022);
    box(
      alloy,
      handle[0] + s * 0.02,
      handle[1] + 0.011,
      handle[2],
      0.036,
      0.024,
      0.157,
      0.009,
    );
    const y = belt(-0.56) + 0.123;
    beam([s * 0.887, y - 0.115, -0.45], [s * 1.119, y, -0.503], 0.024, carbon);
    const mirror = (u, v, scale = 1) => {
      const a = 2 * PI * u,
        rad = scale * Math.cos(v * PI * 0.5);
      const dx = rad * Math.cos(a);
      return [
        s * (1.157 + dx * 0.147),
        y + rad * 0.071 * Math.sin(a) + dx * 0.012,
        -0.422 - 0.17 * Math.sin(v * PI * 0.5) + dx * 0.027,
      ];
    };
    patch(24, 7, mirror, body, "paint");
    line((t) => mirror(t, 0), 0.011, black, "trim", 22);
    patch(
      24,
      4,
      (u, v) => {
        const [x, h, z] = mirror(u, 0, 0.93 * (1 - v));
        return [x, h, z + 0.006 * v];
      },
      0x798c99,
      "glass",
    );
    line((t) => mirror(0.71 + 0.31 * t, 0.41), 0.008, carbon, "trim", 9);
    line(
      (t) => mirror(0.91 + 0.18 * t, 0.43, 1.025),
      0.005,
      0xffaf39,
      "light",
      8,
    );
    if (hatch)
      for (let j = 0; j < 3; j++)
        patch(
          3,
          10,
          (u, v) =>
            flank(
              s,
              -0.681 + 0.152 * j + 0.104 * u + 0.46 * v,
              0.226 + 0.751 * v,
              0.011,
              floor,
            ),
          j === 1 ? 0xff4718 : stripe,
        );
    const door = part(s > 0 ? "right" : "left", s, floor + 0.261, 0);
    decal(
      door,
      number,
      0.391,
      0.249,
      s * (truck ? 0.098 : 0.05),
      truck ? 0.12 : 0.061,
      0,
      (s * PI) / 2,
    );
  }
  patch(36, 20, (u, v) => deck((2 * u - 1) * 0.875, mix(-2.25, a - 0.169, v)));
  for (const s of sides) {
    line((t) => deck(s * 0.855, mix(-2.25, a - 0.17, t)), 0.008);
    patch(
      6,
      20,
      (u, v) => deck(s * (0.06 + u * 0.168), mix(-2.25, a - 0.17, v), 0.006),
      stripe,
    );
    patch(
      6,
      8,
      (u, v) => deck(s * (0.31 + u * 0.219), -1.861 + 0.53 * v, 0.009),
      black,
      "trim",
    );
    if (kit === 0 && !id) {
      // Curved return around the outlet with six pitched, rolled blades.
      const outlet = (u, v, h) =>
        deck(s * (0.31 + u * 0.219), -1.861 + 0.53 * v, h);
      for (const edge of [0, 1]) {
        patch(
          3,
          15,
          (u, v) =>
            outlet(
              edge + (edge - 0.5) * 0.13 * u,
              v,
              0.011 + 0.016 * sin(u * PI),
            ),
          body,
        );
      }
      for (let j = 0; j < 6; j++) {
        patch(
          9,
          4,
          (u, v) =>
            outlet(
              0.028 + u * 0.944,
              (j + 0.14 + 0.735 * v) / 6,
              0.012 + (0.013 + 0.023 * v) * sin(PI * u),
            ),
          carbon,
          "trim",
        );
        line(
          (t) =>
            outlet(
              0.028 + t * 0.944,
              (j + 0.875) / 6,
              0.014 + 0.036 * sin(PI * t),
            ),
          0.004,
          0x69737a,
          "trim",
          8,
        );
      }
      continue;
    }
    for (let j = 0; j < 6; j++)
      line(
        (t) => deck(s * (0.32 + t * 0.201), -1.805 + 0.079 * j, 0.029),
        0.016,
        carbon,
        "trim",
        5,
      );
  }
  part("hood", 0, belt(-1.55), -1.57);

  // Rounded fascia with inset intakes, projector barrels and individual stop LEDs.
  for (const end of sides) {
    const back = end === 1,
      z = end * 2.25,
      H = back ? rear[1] : front[1],
      X = back ? rear[0] : front[0];
    const nose = (u, v, p = 0) => [
      mix(width(z), flank(1, z, v, 0, floor)[0], u ** 4) * u,
      mix(floor, crown(u, z), v),
      end * (2.25 + 0.069 * sin(PI * v) * (1 - u * u) + p),
    ];
    if (back && kit === 0) {
      fastbackTail({ patch, line, box, cyl, body, stripe, deck, id });
      const panel = part("rear", 0, H, z);
      decal(panel, "WF " + number, 0.425, 0.118, 0, 0.662 - H, 0.161);
      continue;
    }
    patch(44, 16, (u, v) => nose(2 * u - 1, v));
    box(carbon, 0, floor + 0.009, end * 2.237, 2.104, 0.108, 0.295, 0.049);
    box(
      truck ? alloy : body,
      0,
      floor - 0.017,
      end * 2.373,
      2.023,
      0.024,
      0.055,
      0.009,
      "paint",
    );
    if (hatch && !back) {
      for (const x of [-0.383, -0.128, 0.128, 0.383]) {
        cyl(black, x, 0.788, -2.391, 0.138, 0.156, "z");
        cyl(alloy, x, 0.788, -2.474, 0.128, 0.026, "z");
        cyl(0xffefbb, x, 0.788, -2.495, 0.103, 0.021, "z", "light");
        for (const j of [-1, 0, 1])
          box(carbon, x + 0.052 * j, 0.788, -2.512, 0.007, 0.171, 0.007);
      }
    }
    if (!back) {
      const mid = (H + floor) / 2 + 0.011;
      const height = H - floor + 0.041;
      const inlet = (u, v, drop = 0) => {
        const w = truck ? 0.525 : 0.537 - 0.106 * (1 - v) ** 3 - 0.036 * v ** 6;
        return [
          (2 * u - 1) * w,
          mid + height * (v - 0.5),
          -2.351 + 0.021 * (2 * u - 1) ** 2 - drop,
        ];
      };
      patch(18, 10, inlet, black, "trim");
      for (const edge of [0, 1]) {
        line(
          (t) => inlet(edge, t, 0.019),
          0.018,
          truck ? alloy : carbon,
          "trim",
          10,
        );
        line(
          (t) => inlet(t, edge, 0.019),
          0.017,
          edge ? alloy : carbon,
          "trim",
          12,
        );
      }
      for (let i = 1; i < 22; i++)
        patch(
          1,
          6,
          (u, v) => inlet(i / 22 + (u - 0.5) * 0.009, v, 0.009),
          carbon,
          "trim",
        );
      for (let i = 1; i < 6; i++)
        line(
          (t) => inlet(t, i / 6, 0.015),
          truck ? 0.01 : 0.006,
          0x424951,
          "trim",
          7,
        );
      for (const s of sides)
        beam(
          [0, H - 0.084, -2.379],
          [s * 0.103, H - 0.031, -2.379],
          0.015,
          alloy,
        );
    } else {
      line((t) => nose(1.981 * t - 0.99, 0.956, 0.009), 0.012, carbon);
      for (const s of sides) {
        line((u) => nose(s * 0.834, 0.488 + u * 0.456, 0.008), 0.008);
        box(carbon, s * 0.818, floor + 0.157, 2.295, 0.271, 0.095, 0.078, 0.03);
        box(
          0xa51209,
          s * 0.818,
          floor + 0.168,
          2.341,
          0.199,
          0.029,
          0.019,
          0.006,
          "light",
        );
      }
      if (!truck && !hatch) {
        for (const s of sides) {
          patch(
            6,
            10,
            (u, v) => nose(s * (0.065 + 0.15 * u), mix(0.637, 1, v), 0.006),
            stripe,
          );
          box(carbon, s * 0.937, H + 0.013, 2.28, 0.103, 0.246, 0.153, 0.049);
        }
      }
      const frame = (u, v) => [
        (2 * u - 1) * 0.963,
        H + (v - 0.5) * 0.234,
        2.332 - 0.026 * (2 * u - 1) ** 4,
      ];
      patch(32, 5, frame, black, "trim");
      // The registration recess, reflectors and latch leave with the hatch.
      box(0x343a41, 0, -0.036 + H, 2.344, 0.617, 0.188, 0.044, 0.014);
      box(black, 0, H - 0.036, 2.363, 0.591, 0.169, 0.012);
      for (const s of sides) {
        box(alloy, s * 0.234, H + 0.072, 2.352, 0.092, 0.014, 0.023);
        box(
          0xffe5bc,
          s * 0.234,
          H + 0.064,
          2.362,
          0.061,
          0.006,
          0.012,
          0,
          "light",
        );
        if (!id) {
          for (const v of sides)
            cyl(
              alloy,
              s * 0.246,
              H - 0.036 + v * 0.058,
              2.374,
              0.007,
              0.006,
              "z",
              "trim",
              6,
            );
          // Twin chevron inlays, bent around the crown of the trunk.
          if (!truck)
            for (const y of [0.832, 0.881])
              line(
                (t) => nose(s * t * 0.091, y + 0.041 * t, 0.014),
                0.009,
                alloy,
                "trim",
                5,
              );
        }
      }
      for (const edge of [0, 1]) {
        patch(
          32,
          2,
          (u, v) => {
            const p = frame(u, edge);
            p[2] -= v * 0.097;
            return p;
          },
          carbon,
          "trim",
        );
        line((t) => frame(t, edge), 0.012, carbon, "trim", 28);
      }
      box(black, 0, floor + 0.054, 2.243, 1.38, 0.236, 0.151, 0.049);
      for (const side of sides)
        box(black, side * 0.953, H, 2.268, 0.038, 0.221, 0.079, 0.018);

      // Fold the bumper around a recessed, full-width cooling aperture.
      // The corner blades and side ducts follow the pressed outer skin.
      const band = (u, v) => {
        const side = abs(u),
          corner = side ** 4;
        const lip = 0.029 * cos(PI * v) + 0.021 * sin(PI * v);
        return [
          u * (1.017 - 0.041 * v * v),
          H -
            0.13 -
            0.082 * v -
            0.029 * corner +
            0.026 * hill(side - 0.77, 0.155),
          2.344 + lip - 0.071 * corner - 0.041 * hill(side - 0.63, 0.14),
        ];
      };
      patch(34, 5, (u, v) => band(2 * u - 1, v), body, "paint");
      line((u) => band(u * 2 - 1, 0), 0.009, 0x4e5256, "trim", 28);
      const throat = (u, v) => [
        u * (0.647 - 0.12 * v),
        mix(H - 0.206, floor + 0.082, v) + 0.024 * u * u,
        2.342 - 0.019 * v - 0.038 * u * u,
      ];
      patch(18, 3, (u, v) => throat(u * 2 - 1, v), 0x080a0e, "trim");
      for (const sign of sides) {
        line((v) => throat(sign, v), 0.021, carbon, "trim", 7);
        const vent = (u, v) => [
          sign * (0.819 + 0.142 * u + 0.041 * v),
          H - 0.159 - (H - floor - 0.246) * v - 0.017 * u,
          2.347 - 0.071 * u - 0.035 * v,
        ];
        patch(9, 3, (u, v) => vent(2 * u - 1, v), black, "trim");
        line((t) => vent(1, t), 0.025, body, "paint", 8);
        for (let j = 1; j <= 3; j++) {
          patch(
            7,
            2,
            (u, v) => {
              const p = vent(u * 1.85 - 0.93, j / 4 + 0.045 * v);
              p[2] += 0.009 + 0.024 * v;
              return p;
            },
            0x505158,
            "trim",
          );
        }
      }
      if (!id) {
        // A stamped cooling grid casts dark lines against the recess.
        for (let j = -12; j <= 12; j++) {
          const u = j / 13;
          patch(
            1,
            3,
            (s, v) => {
              const p = throat(u + 0.01 * (s - 0.5), v);
              p[2] += 0.012;
              return p;
            },
            0x535355,
            "trim",
          );
        }
        for (let j = 1; j < 5; j++) {
          patch(
            12,
            1,
            (s, v) => {
              const p = throat(s * 2 - 1, (j + 0.19 * v) / 5);
              p[2] += 0.009;
              return p;
            },
            0x414347,
            "trim",
          );
        }
      }
      // Diffuser rises behind the rear axle and flares towards the pipes.
      // A rolled rim and tapered fences replace the rectangular comb.
      const ramp = (u, v) => [
        u * (0.381 + 0.147 * v),
        floor - 0.029 + 0.151 * v * v + 0.027 * u * u,
        2.04 + 0.38 * v,
      ];
      patch(18, 8, (u, v) => ramp(2 * u - 1, v), carbon, "trim");
      line((t) => ramp(2 * t - 1, 1), 0.012, 0x53565a, "trim", 16);
      for (let j = -3; j <= 3; j++) {
        const fence = (u, v, side) => {
          const [x, y, z] = ramp(j / 3, u);
          return [
            x + side * 0.009,
            y - (0.052 + 0.124 * u * u) * v,
            z - 0.034 * v,
          ];
        };
        for (const side of sides)
          patch(8, 1, (u, v) => fence(u, v, side), black, "trim");
        patch(8, 1, (u, v) => fence(u, 1, 2 * v - 1), carbon, "trim");
        patch(1, 1, (u, v) => fence(1, v, 2 * u - 1), 0x535863, "trim");
      }
      if (!truck)
        box(0xff1508, 0, H + 0.055, 2.348, 1.373, 0.016, 0.012, 0, "light");
    }
    for (const s of sides) {
      const x = s * X;
      if (!back) {
        box(
          black,
          s * 0.786,
          floor + 0.154,
          -2.261,
          0.351,
          0.187,
          0.095,
          0.047,
        );
        for (let j = -1; j <= 1; j++)
          box(
            carbon,
            s * 0.786,
            floor + 0.155 + 0.045 * j,
            -2.314,
            0.304,
            0.021,
            0.019,
            0.008,
          );
        const span = truck ? 0.356 : 0.528;
        const bezel = (u, v, lip = 0) => [
          x + s * (u - 0.5) * span * (1 - 0.086 * (2 * v - 1) ** 4),
          H + 0.047 * (u - 0.5) + (0.201 - 0.043 * u) * (v - 0.5),
          -2.339 + 0.031 * u * u - lip,
        ];
        patch(16, 6, bezel, black, "trim");
        for (const edge of [0, 1]) {
          line((t) => bezel(t, edge, 0.006), 0.011, carbon, "trim", 10);
          line((t) => bezel(edge, t, 0.006), 0.011, carbon, "trim", 6);
        }
        for (const u of truck ? [0.29, 0.71] : [0.252, 0.545, 0.797]) {
          const [cx, cy, cz] = bezel(u, 0.48);
          const r = truck ? 0.067 : 0.076 - u * 0.022;
          cyl(0x68717a, cx, cy, cz - 0.009, r, 0.038, "z");
          cyl(black, cx, cy, cz - 0.029, r * 0.89, 0.011, "z");
          if (!id)
            add(
              new T.TorusGeometry(r * 0.78, 0.006, 5, 22),
              alloy,
              cx,
              cy,
              cz - 0.038,
            );
          add(
            new T.SphereGeometry(r * 0.59, id ? 8 : 16, id ? 5 : 9).scale(
              1,
              1,
              0.49,
            ),
            0xddeeff,
            cx,
            cy,
            cz - 0.036,
            0,
            0,
            0,
            "light",
          );
        }
        line(
          (t) => bezel(0.047 + t * 0.916, 0.928, 0.037),
          0.009,
          0xfff7e9,
          "light",
        );
        line(
          (t) => bezel(0.961, 0.928 - 0.67 * t, 0.037),
          0.009,
          0xfff7e9,
          "light",
          5,
        );
        if (!id)
          for (let i = 0; i < 4; i++)
            line(
              (t) => bezel(0.07 + 0.041 * i + t * 0.022, 0.119, 0.024),
              0.006,
              0xffa025,
              "light",
              3,
            );
      } else {
        const wide = truck ? 0.102 : 0.269;
        // Recessed smoked lens beneath the two light guides.
        patch(
          20,
          4,
          (u, v) => [
            x + s * wide * (u * 2 - 1) * 1.06,
            H + (v * 2 - 1) * (0.057 + 0.042 * u * u) * (truck ? 2 : 1),
            2.346 - 0.043 * u * u + 0.005 * sin(v * PI),
          ],
          0x530a12,
          "trim",
        );
        if (!id)
          for (const edge of sides)
            line(
              (t) => [
                x + s * wide * (t * 2 - 1),
                H + edge * (0.059 + 0.044 * t * t) * (truck ? 2 : 1),
                2.348 - 0.041 * t * t,
              ],
              0.005,
              0x9a6264,
              "trim",
            );
        for (const v of [-1, 1])
          line(
            (t) => [
              x + s * wide * (t * 2 - 1),
              H + v * (0.036 + 0.044 * t * t) * (truck ? 2 : 1),
              2.357 - 0.04 * t * t,
            ],
            truck ? 0.017 : 0.014,
            0xff1a09,
            "light",
          );
        for (let i = -4; i <= 4; i++)
          box(
            0x940307,
            x + wide * i * 0.212,
            H,
            2.354 - (0.036 * ((s * i) / 4 + 1) ** 2) / 4,
            wide * 0.127,
            truck ? 0.144 : 0.056,
            0.017,
            0,
            "light",
          );
      }
    }
    const panel = part(back ? "rear" : "front", 0, H, z);
    if (back) decal(panel, "WF " + number, 0.555, 0.151, 0, -0.036, 0.121);
  }
  assembleWing();
  function assembleWing() {
    const z = hatch ? 1.253 : 2.088,
      h = hatch ? 1.697 : truck ? 1.422 : 1.456;
    for (const s of sides) {
      if (!truck)
        beam(
          [s * 0.657, hatch ? top - 0.052 : crown(0.57, z), z - 0.073],
          [s * 0.672, h, z + 0.086],
          0.031,
          carbon,
        );
      // Swept end plates, undercut behind the wing mounts.
      const plate = (u, v, k) => [
        s * (1.002 + 0.019 * v + 0.012 * k),
        h +
          0.098 * (v * 2 - 1) +
          0.047 * (u - 0.5) +
          0.028 * (1 - v) * sin(PI * u),
        z - 0.208 + 0.385 * u + 0.051 * v,
      ];
      for (const k of sides)
        patch(8, 3, (u, v) => plate(u, v, k), carbon, "trim");
      for (const edge of [0, 1]) {
        patch(
          8,
          1,
          (u, v) => plate(u, edge, v * 2 - 1),
          edge ? body : carbon,
          edge ? "paint" : "trim",
        );
        patch(3, 1, (u, v) => plate(edge, u, v * 2 - 1), 0x53575b, "trim");
      }
    }
    if (!id && !truck) {
      // A turned-up carbon trailing lip with real thickness at the ends.
      for (const s of sides) {
        const lip = (u, v) => {
          const x = 0.253 + 0.734 * u;
          return [
            s * x,
            h + 0.038 + 0.034 * x * x + 0.029 * v,
            z + 0.15 + 0.009 * v,
          ];
        };
        patch(18, 2, lip, carbon, "trim");
        line((t) => lip(t, 1), 0.0047, 0x888e93, "trim", 16);
        for (let i = 0; i < 4; i++) {
          const [x, y, back] = lip(0.11 + 0.26 * i, 0.48);
          cyl(0xc5bab0, x, y, back + 0.006, 0.007, 0.01, "z", "trim", 6);
        }
      }
    }
    // Closed wing profile with a round leading edge and a thin trailing edge.
    const foil = (t, v, side) => {
      const x = t * 2 - 1;
      const chord = 0.293 - 0.039 * x * x * (1 - v);
      const thickness = 0.054 * sqrt(v) * (1 - v);
      return [
        x * 1.006,
        h + 0.038 * v - 0.019 * sin(PI * v) + 0.034 * x * x + side * thickness,
        z + 0.146 - chord * (1 - v),
      ];
    };
    for (const side of sides)
      patch(
        22,
        10,
        (t, v) => foil(t, v * v, side),
        truck ? body : carbon,
        truck ? "paint" : "trim",
      );
    if (!truck)
      for (const side of sides) {
        const foot = crown(0.57, z);
        patch(
          7,
          3,
          (u, v) => [
            side * (0.655 + 0.019 * v),
            mix(foot, h, v),
            z -
              0.126 +
              0.212 * v +
              u * (0.155 - 0.061 * v) -
              0.042 * sin(v * PI),
          ],
          carbon,
          "trim",
        );
        box(
          carbon,
          side * 0.657,
          foot + 0.012,
          z - 0.045,
          0.122,
          0.033,
          0.227,
          0.012,
        );
        if (!id)
          for (const dz of [-0.113, 0.021])
            cyl(
              alloy,
              side * 0.657,
              foot + 0.034,
              z + dz,
              0.013,
              0.012,
              "y",
              "trim",
              6,
            );
      }
    line(
      (t) => [
        2.012 * (t - 0.5),
        h + 0.038 + 0.034 * (2 * t - 1) ** 2,
        z + 0.146,
      ],
      0.016,
      truck ? carbon : body,
      "paint",
    );
    if (!truck) {
      box(black, 0, h + 0.023, z + 0.147, 0.464, 0.044, 0.029, 0.009);
      for (let i = -7; i <= 7; i++)
        box(
          0x940307,
          0.028 * i,
          h + 0.024,
          z + 0.164,
          0.024,
          0.018,
          0.008,
          0,
          "light",
        );
      for (const s of sides) {
        box(
          0x343940,
          s * 0.665,
          h - 0.046,
          z + 0.064,
          0.071,
          0.078,
          0.15,
          0.012,
        );
        if (!id)
          for (const dz of [-0.074, 0.078])
            cyl(
              alloy,
              s * 1.026,
              h + 0.018,
              z + dz,
              0.011,
              0.012,
              "x",
              "trim",
              6,
            );
      }
    }
    if (kit === 0) {
      // Auxiliary flap separated from the main aerofoil by a narrow slot.
      for (const side of sides) {
        patch(
          22,
          6,
          (u, v) => {
            const x = u * 2 - 1;
            return [
              x * 1.014,
              h +
                0.077 +
                0.043 * v +
                0.034 * x * x +
                side * 0.009 * sin(PI * v),
              z + 0.084 + 0.119 * v,
            ];
          },
          carbon,
          "trim",
        );
        beam(
          [side * 0.653, crown(0.57, z), z + 0.046],
          [side * 0.677, h - 0.02, z - 0.092],
          0.017,
          alloy,
        );
        box(
          0x434850,
          side * 0.665,
          h + 0.055,
          z + 0.106,
          0.028,
          0.112,
          0.067,
          0,
          "trim",
          0.33,
        );
      }
      line(
        (t) => [
          (2 * t - 1) * 1.014,
          h + 0.12 + 0.034 * (2 * t - 1) ** 2,
          z + 0.203,
        ],
        0.009,
        alloy,
      );
    }
    part("wing", 0, h, z);
  }
  // Roll the front and rear corners around the lamps. Transform normals with
  // the inverse transpose so the clear coat follows the continuously bent skin.
  const amount = truck ? 0.077 : hatch ? 0.134 : 0.186;
  shell.traverse((m) => {
    if (!m.isMesh || !m.geometry.attributes.skin) return;
    const { skin, normal, position } = m.geometry.attributes;
    const n = new T.Vector3();
    for (let i = 0; i < skin.count; i++) {
      const x = skin.getX(i),
        z = skin.getZ(i);
      if (abs(z) < 1.84) continue;
      const t = Math.min(1, (abs(z) - 1.84) / 0.435);
      const k = amount * Math.sign(z) * t * t * (3 - 2 * t);
      const dz = -k * x ** 4;
      const scale = 1 - (amount * 6 * t * (1 - t) * x ** 4) / 0.435;
      n.fromBufferAttribute(normal, i);
      n.z /= max(0.19, scale);
      n.x += 4 * k * x ** 3 * n.z;
      n.normalize();
      normal.setXYZ(i, n.x, n.y, n.z);
      skin.setZ(i, z + dz);
      position.setZ(i, position.getZ(i) + dz);
    }
  });
}

// Cross sections run from the deck lip, around the lamp recess, to the splitter.
// Share the exact boundary of each strip but split normals at folded edges.
function fastbackTail({ patch, line, box, cyl, body, stripe, deck, id }) {
  const section = (u, i) => {
    const x = 2 * u - 1,
      a = x * x;
    const top = deck(x, 2.25);
    const curve = 0.102 * a + 0.026 * a * a;
    switch (i) {
      case 0:
        return top;
      case 1:
        return [x * 1.026, top[1] + 0.022, 2.352];
      case 2:
        return [x * 1.028, 0.916 + 0.079 * a, 2.403];
      case 3:
        return [x * 1.012, 0.86 + curve, 2.423];
      case 4:
        return [x * 1.008, 0.834 + curve, 2.365];
      case 5:
        return [x * 0.984, 0.571 + 0.039 * a, 2.349];
      case 6:
        return [x * 1.012, 0.552 + 0.049 * a, 2.429];
      case 7:
        return [x * 1.005, 0.49 + 0.031 * a, 2.421];
      case 8:
        return [x * 0.971, 0.448 - 0.113 * a, 2.34];
      case 9:
        return [x * 0.981, 0.329 - 0.125 * a, 2.413];
      default:
        return [x * 0.979, 0.284 - 0.132 * a, 2.219];
    }
  };
  const band = (i, u, v) => {
    const b = section(u, i + 1);
    const point = section(u, i).map((a, k) => mix(a, b[k], v));
    if (i === 1) point[2] += 0.014 * sin(PI * v);
    return point;
  };
  for (const i of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    const paint = i < 3 || i === 6 || i === 7;
    patch(
      36,
      i === 1 ? 5 : 1,
      (u, v) => band(i, u, v),
      paint ? body : i === 4 || i === 8 ? black : carbon,
      paint ? "paint" : "trim",
    );
    if (i < 3)
      for (const s of sides)
        patch(
          4,
          i === 1 ? 5 : 1,
          (u, v) =>
            band(i, 0.5 + s * (0.033 + 0.075 * u), v).map(
              (a, k) => a + (k === 1 ? 0.002 : k === 2 ? 0.004 : 0),
            ),
          stripe,
        );
    for (const u of [0, 1])
      patch(
        1,
        2,
        (t, v) => {
          const p = band(i, u, v);
          p[0] = mix(p[0], (2 * u - 1) * (0.942 + 0.061 * p[1]), t);
          p[2] = mix(p[2], 2.216, t);
          return p;
        },
        body,
      );
  }
  const lens = (s, t, v, depth = 0) => {
    const x = 0.272 + 0.692 * t + 0.036 * v;
    return [
      s * x,
      0.673 + 0.1 * x * x + (0.149 + 0.019 * t) * v + 0.044 * t ** 5,
      2.378 + 0.019 * t + depth,
    ];
  };
  for (const s of sides) {
    patch(18, 5, (u, v) => lens(s, u, v), 0x40070a, "trim");
    line((t) => lens(s, t, 0.88, 0.019), 0.015, 0xff1d09, "light", 20);
    line((t) => lens(s, t, 0.05, 0.019), 0.007, 0xff1909, "light", 18);
    if (id)
      for (let i = 0; i < 6; i++)
        patch(
          3,
          3,
          (u, v) =>
            lens(
              s,
              (i + 0.09 + 0.56 * (s < 0 ? u : 1 - u) + 0.25 * v) / 6,
              0.19 + 0.53 * v,
              0.014,
            ),
          i % 2 ? 0x940307 : 0xff1309,
          "light",
        );
    patch(16, 2, (u, v) => lens(s, u, -0.14 - 0.38 * v), black, "trim");
    for (let j = 0; j < 2; j++)
      line(
        (t) => lens(s, t, -0.19 - 0.23 * j, 0.013),
        0.008,
        0x51565d,
        "trim",
        12,
      );
    if (!id) {
      // The rear lamp sits inside a stepped rubber seal and a brushed
      // reflector cup. Keep the carriers with the detachable rear panel.
      for (const edge of [0, 1]) {
        patch(
          16,
          1,
          (u, v) =>
            lens(s, u, edge + (edge ? 1 : -1) * v * 0.081, 0.013 - 0.028 * v),
          0x151118,
          "trim",
        );
        patch(
          1,
          3,
          (u, v) =>
            lens(s, edge + (edge ? 1 : -1) * u * 0.018, v, 0.019 - 0.032 * u),
          0x474044,
          "trim",
        );
      }
      for (let j = 0; j < 6; j++) {
        const x = (j + 0.86) / 6;
        patch(
          1,
          2,
          (u, v) =>
            lens(
              s,
              x + 0.019 * u + 0.037 * v,
              0.12 + 0.66 * v,
              0.016 - 0.022 * u,
            ),
          0x622023,
          "trim",
        );
      }
      // A stepped reflector and individual light guides sit in front of
      // the dark lens carrier. Batch them with the detachable lamp panel.
      for (let i = 0; i < 6; i++) {
        const aperture = (v) => (i + 0.09 + 0.25 * v) / 6;
        patch(
          3,
          4,
          (u, v) =>
            lens(
              s,
              aperture(v) + u * 0.093,
              0.19 + 0.53 * v,
              0.016 + 0.011 * sin(PI * u),
            ),
          i % 2 ? 0x940307 : 0xff170b,
          "light",
        );
        patch(
          2,
          2,
          (u, v) =>
            lens(
              s,
              aperture(v) - 0.014 * u,
              0.19 + 0.53 * v,
              0.016 - 0.017 * u,
            ),
          0x843a31,
          "trim",
        );
        patch(
          2,
          2,
          (u, v) =>
            lens(
              s,
              aperture(v) + 0.094 + 0.013 * u,
              0.19 + 0.53 * v,
              0.016 - 0.017 * u,
            ),
          0x211418,
          "trim",
        );
      }
      // Roll a narrow lip under the boot and split the painted return
      // from the rubber seal around the rear quarter.
      line((u) => lens(s, u, 1.048, 0.024), 0.006, 0x934441, "trim", 22);
      line(
        (u) => band(1, 0.5 + s * (0.247 + 0.24 * u), 0.2 + 0.076 * u),
        0.006,
        0x28161a,
        "trim",
        14,
      );
      for (let k = 0; k < 5; k++) {
        const x = s * (0.08 + 0.088 * k);
        box(
          0x11151a,
          x,
          0.366,
          2.432,
          0.014,
          0.099,
          0.042,
          0,
          "trim",
          -0.12,
          0,
          0.12 * s,
        );
      }
      // Slotted extraction vents below each lamp, including the dark
      // returns. The vanes catch sunlight independently at a low angle.
      for (let j = 0; j < 16; j++) {
        const rib = (u, v) =>
          lens(
            s,
            (j + 0.2 + v * 0.27 + u * 0.44) / 16,
            -0.5 + 0.31 * v,
            0.019 - 0.022 * u,
          );
        patch(1, 1, rib, j % 2 ? 0x303239 : 0x21252a, "trim");
      }
      // A shaped lower throat and rolled edge run between the exhausts.
      const floor = (u, v) => [
        s * (0.014 + 0.484 * u),
        0.186 + 0.061 * v + 0.036 * u * u,
        2.062 + 0.39 * v - 0.027 * u * u,
      ];
      patch(8, 3, floor, 0x22262c, "trim");
      patch(
        8,
        1,
        (u, v) => {
          const p = floor(u, 1);
          p[1] += 0.039 * v;
          p[2] += 0.015 * v;
          return p;
        },
        0x686b6d,
        "trim",
      );
      for (let j = 0; j < 3; j++) {
        const blade = (u, v) => [
          s * (0.015 + 0.474 * u),
          0.296 + 0.039 * j + 0.015 * v - 0.021 * u * u,
          2.423 + 0.022 * v,
        ];
        patch(6, 1, blade, j === 2 ? 0x424449 : 0x26282c, "trim");
      }
    }
    // Return the diffuser around each tip with a polished lower edge.
    const surround = (t, v) => {
      const a = t * PI;
      return [
        s * (0.67 + (0.132 + 0.067 * v) * cos(a)),
        0.275 + (0.128 + 0.059 * v) * sin(a),
        2.46 - 0.035 * v,
      ];
    };
    patch(16, 2, surround, carbon, "trim");
    line((t) => surround(t, 0.08), 0.009, 0x87858a, "trim", 16);
    line(
      (t) => [s * (0.24 + 0.65 * t), 0.527 + 0.043 * t * t, 2.435],
      0.007,
      0x757984,
      "trim",
      14,
    );
    for (const x of [0.25, 0.465, 0.855]) {
      const fin = (u, v, k) => [
        s * (x + 0.034 * u + 0.009 * k),
        0.152 + 0.047 * u + v * (0.235 - 0.076 * x * x),
        1.843 + 0.579 * u + 0.057 * v,
      ];
      for (const k of sides)
        patch(1, 1, (u, v) => fin(u, v, k), carbon, "trim");
      patch(
        1,
        1,
        (u, v) => fin(1, u, 2 * v - 1),
        0.5 < x ? 0x636268 : 0x373942,
        "trim",
      );
    }
    for (let i = 0; i < 3; i++) {
      const x = s * (0.036 + 0.064 * i);
      box(
        alloy,
        x,
        0.809,
        2.397,
        0.035,
        0.058 - 0.011 * i,
        0.021,
        0,
        "trim",
        0,
        0,
        -s * 0.47,
      );
    }
  }
  box(black, 0, 0.662, 2.38, 0.492, 0.178, 0.053, 0.016);
  for (const s of sides)
    cyl(alloy, s * 0.23, 0.665, 2.41, 0.01, 0.013, "z", "trim", 6);
  line(
    (t) => [(t - 0.5) * 0.616, 0.859 + 0.009 * (t * 2 - 1) ** 2, 2.429],
    0.009,
    0xff1805,
    "light",
  );
}

// Race-specific coachwork on the exposed-frame cars. Keep these sections
// attached to the monocoque when external aero and bumpers are torn off.
export function competition(kit, id, tools) {
  const { add, box, beam, cyl, body, stripe, finish, shell } = tools;
  const { line, patch } = surfaces(tools, id);
  const { axle, rim } = builds[kit];
  const flare = (s, z, r, x, w, paint, start, end) => {
    const pos = (u, v) => {
      const a = mix(start, end, u) * PI,
        rad = r + 0.039 * sin(v * PI);
      return [s * (x + w * v), rim + rad * sin(a), z + rad * cos(a)];
    };
    patch(32, 9, pos, paint);
    line((t) => pos(t, 1), 0.026, black);
    line((t) => pos(t, 0.862), 0.011, alloy);
    patch(
      32,
      2,
      (u, v) => {
        const p = pos(u, 1);
        p[1] -= v * 0.052;
        return p;
      },
      carbon,
      "trim",
    );
  };
  if (kit === 6) {
    const fairing = (u, v) => [
      u * (1.003 - 0.081 * v),
      2.618 + 0.242 * sin(PI * v * 0.59) - 0.094 * u * u,
      -1.89 + 1.442 * v + 0.085 * u * u,
    ];
    patch(24, 16, (u, v) => fairing(2 * u - 1, v));
    if (!id) {
      for (const s of sides) {
        for (const u of [0.44, 0.78])
          line(
            (t) => fairing(s * u, 0.09 + t * 0.855),
            0.013,
            alloy,
            "trim",
            18,
          );
        for (let j = 0; j < 5; j++) {
          const v = 0.47 + j * 0.083;
          line(
            (t) => fairing(s * (0.095 + 0.271 * t), v),
            0.023,
            black,
            "trim",
            7,
          );
        }
        // Cab grab rails, sleeve clamps and the rolled lip on the stacks.
        beam(
          [s * 1.113, 1.046, -0.527],
          [s * 1.113, 1.636, -0.527],
          0.019,
          alloy,
        );
        for (const y of [1.049, 1.634])
          beam([s * 1.033, y, -0.527], [s * 1.12, y, -0.527], 0.026, black);
        for (const y of [2.229, 2.53, 2.65])
          add(
            new T.TorusGeometry(0.107, 0.012, 5, 24),
            alloy,
            s * 0.881,
            y,
            -0.108,
            PI / 2,
          );
      }
    }
    for (const s of sides)
      patch(16, 3, (u, v) => {
        const p = fairing(s, u);
        p[1] = mix(2.526, p[1], v);
        return p;
      });
    patch(20, 4, (u, v) => {
      const p = fairing(2 * u - 1, 1);
      p[1] = mix(2.57, p[1], v);
      return p;
    });
    for (let j = 0; j < 16; j++) {
      const a = (j * PI) / 8;
      cyl(
        alloy,
        0.449 * sin(a),
        1.26 + 0.449 * cos(a),
        2.25,
        0.019,
        0.066,
        "z",
        "trim",
        8,
      );
    }
    for (const z of [0.332, 1.04, 1.737]) {
      line(
        (t) => [0.632 * cos(PI * t), 1.276 + 0.655 * sin(PI * t), z],
        0.045,
        carbon,
        "trim",
        32,
      );
      line(
        (t) => [0.67 * cos(PI * t), 1.276 + 0.693 * sin(PI * t), z],
        0.016,
        alloy,
        "trim",
        32,
      );
    }
  }
  if (kit === 3) {
    if (!id) {
      for (const s of sides) {
        beam(
          [s * 0.283, 0.899, 0.079],
          [s * 0.369, 0.681, 0.305],
          0.032,
          carbon,
        );
        line(
          (t) => [
            s * (0.166 + 0.185 * sin(PI * t)),
            0.7 - 0.024 * t,
            -0.499 + 0.719 * t,
          ],
          0.022,
          black,
          "trim",
          16,
        );
        for (let j = 0; j < 6; j++)
          box(
            alloy,
            s * (0.219 + 0.063 * j),
            0.674,
            0.474 + j * 0.085,
            0.057,
            0.013,
            0.019,
          );
      }
      box(carbon, 0, 0.725, -0.336, 0.368, 0.091, 0.08, 0.024);
      box(black, 0, 0.778, -0.32, 0.23, 0.043, 0.023);
      for (let i = -4; i <= 4; i++)
        box(
          i < 0 ? 0x71ff4d : 0xff4917,
          0.023 * i,
          0.786,
          -0.306,
          0.014,
          0.011,
          0.006,
          0,
          "light",
        );
    }
    // Elliptic airbox flowing down into the spine.
    patch(32, 24, (u, v) => [
      0.206 * (1 - 0.78 * v) * cos(2 * PI * u),
      0.937 - 0.432 * v + 0.154 * sin(2 * PI * u),
      0.246 + 1.488 * v,
    ]);
    line(
      (t) => [0.198 * cos(2 * PI * t), 0.938 + 0.146 * sin(2 * PI * t), 0.241],
      0.026,
      body,
      "paint",
      32,
    );
    patch(
      24,
      1,
      (u, v) => [
        v * 0.191 * cos(2 * PI * u),
        0.938 + v * 0.146 * sin(2 * PI * u),
        0.238,
      ],
      black,
      "trim",
    );
  }
  for (const s of sides) {
    if (kit === 2) {
      // Venturi fences and louvers on the engine cover.
      patch(
        30,
        6,
        (u, v) => [
          s * (1.052 + 0.093 * v + 0.044 * sin(PI * u)),
          0.183 + 0.05 * v + 0.25 * u ** 5,
          mix(-0.873, 0.989, u),
        ],
        carbon,
        "trim",
      );
      line(
        (t) => [
          s * (1.145 + 0.044 * sin(PI * t)),
          0.233 + 0.25 * t ** 5,
          mix(-0.873, 0.989, t),
        ],
        0.011,
        stripe,
      );
      for (let j = 0; j < 6; j++) {
        const z = 1.324 + 0.098 * j;
        patch(
          14,
          3,
          (u, v) => [
            s * (0.17 + 0.432 * u),
            1.01 - 0.023 * j + 0.037 * sin(PI * u) - 0.031 * v,
            z + 0.076 * v,
          ],
          carbon,
          "trim",
        );
      }
    }
    if (kit === 3) {
      const pod = (u, v) => {
        const a = PI * 2 * v;
        return [
          s * (0.615 - 0.326 * u * u + (0.263 - 0.076 * u) * cos(a)),
          0.463 + 0.205 * sin(a) - 0.085 * u * u,
          -0.791 + 1.936 * u,
        ];
      };
      patch(24, 22, pod);
      line((t) => pod(0, t), 0.021, body, "paint", 24);
      patch(
        22,
        1,
        (u, v) => [
          s * (0.615 + 0.26 * cos(2 * PI * u) * v),
          0.463 + 0.199 * sin(2 * PI * u) * v,
          -0.787,
        ],
        black,
        "trim",
      );
      for (let i = -2; i <= 2; i++)
        box(carbon, s * 0.621, 0.461 + i * 0.058, -0.806, 0.349, 0.016, 0.035);
      line((t) => pod(t, 0.053), 0.013, stripe);
      patch(
        24,
        5,
        (u, v) => [
          s * (0.655 + 0.336 * v),
          0.183 + 0.035 * v + 0.084 * u ** 5,
          -1.032 + 2.17 * u,
        ],
        black,
        "trim",
      );
      for (let j = 0; j < 5; j++)
        box(
          carbon,
          s * (0.296 + 0.074 * j),
          0.302,
          1.963,
          0.025,
          0.237,
          0.618,
          0.012,
          "trim",
          -0.168,
        );
    }
    if (kit === 4) {
      for (const z of [-axle, axle]) {
        flare(s, z, 0.674, 0.785, 0.475, body, 0.253, 0.737);
        for (const j of sides)
          beam(
            [s * 0.48, 0.777, z],
            [s * 1.009, 1.079, z + j * 0.387],
            0.027,
            carbon,
          );
      }
      for (const z of [-0.519, 0.451])
        beam([s * 0.555, 0.408, z], [s * 0.877, 0.364, z], 0.045, alloy);
      beam(
        [s * 0.887, 0.364, -0.529],
        [s * 0.887, 0.364, 0.459],
        0.048,
        carbon,
      );
      for (const z of [-1.18, 1.271]) {
        line(
          (t) => [
            s * (0.821 - 0.257 * t + 0.068 * sin(24 * PI * t)),
            0.593 + 0.521 * t,
            z + 0.068 * cos(24 * PI * t),
          ],
          0.014,
          0xff6419,
          "trim",
          id ? 56 : 108,
        );
      }
      line(
        (t) => [
          s * (0.582 + 0.376 * sin(PI * t)),
          0.479 + 0.383 * t,
          -2.338 + 0.974 * t,
        ],
        0.048,
        alloy,
      );
    }
    if (kit === 5) {
      flare(s, axle, 0.623, 0.635, 0.546, body, 0.004, 0.976);
      for (let i = 0; i < 4; i++) {
        const z = -1.548 + i * 0.241;
        cyl(alloy, s * 0.343, 1.171, z, 0.079, 0.303, "y");
        cyl(alloy, s * 0.343, 1.332, z, 0.098, 0.044, "y");
        cyl(black, s * 0.343, 1.358, z, 0.082, 0.017, "y");
      }
      for (let i = 0; i < 8; i++)
        box(
          carbon,
          s * 0.472,
          0.943,
          -1.808 + i * 0.13,
          0.056,
          0.141,
          0.051,
          0.016,
        );
      line(
        (t) => [
          s * (0.413 + 0.273 * t),
          0.859 + 0.262 * sin(PI * t),
          -2.163 + 0.067 * t,
        ],
        0.027,
        alloy,
      );
      line(
        (t) => [
          s * (0.753 + 0.127 * t),
          0.454 + 0.075 * sin(PI * t),
          -0.426 + 1.422 * t,
        ],
        0.044,
        carbon,
      );
      beam([s * 0.667, 1.493, 1.16], [s * 0.583, 0.969, 1.862], 0.042, body);
    }
    if (kit === 6) {
      flare(s, -1.593, 0.697, 0.812, 0.453, carbon, 0.027, 0.986);
      box(carbon, s * 1.118, 1.498, -0.738, 0.027, 0.064, 0.221, 0.012);
      for (const j of [-1, 1]) {
        box(
          alloy,
          s * 1.189,
          1.287,
          1.143 + 0.89 * j,
          0.026,
          0.152,
          0.451,
          0.012,
        );
        for (let i = -1; i <= 1; i++)
          box(
            0xff8819,
            s * 1.216,
            1.307,
            1.143 + 0.89 * j + i * 0.14,
            0.019,
            0.061,
            0.098,
            0.007,
            "light",
          );
      }
    }
  }
  finish(shell);
}
