import {
  sides,
  trim,
  steel,
  chrome,
  glass,
  rubber,
  wheels,
  lamps,
  badge,
} from "./coachbuilder.js";

export function commercial(b, spec) {
  const { box, rod, grid, rotate, detail } = b;
  const { style: t, color: C, length: L, height: H } = spec;
  const w = spec.width / 2,
    tail = L / 2,
    nose = -tail;
  const bus = t === "bus" || t === "coach",
    coach = t === "coach";
  const cab = bus ? L : t === "fire" ? 3.03 : 2.19;
  const y = bus ? H - 0.16 : Math.min(H, 3.03);
  const start = nose + cab + 0.14,
    D = tail - start,
    mid = (tail + start) / 2;
  const r = bus ? 0.48 : 0.505;
  const axles = [nose + (bus ? 2.27 : 1.18), tail - (bus ? 2.28 : 1.16)];
  if (!["bus", "box", "flatbed"].includes(t)) axles.push(axles[1] - 1.17);
  box(trim, 0, 0.658, 0, w * 1.41, 0.528, L - 0.278, 1, 0.116);
  box(C, 0, (y + 0.82) / 2, nose + cab / 2, w * 1.975, y - 0.82, cab, 0, 0.173);
  box(C, 0, 0.679, nose + 0.274, w * 1.97, 0.69, 0.552, 0, 0.099);
  box(trim, 0, 0.507, nose + 0.044, w * 1.94, 0.264, 0.115, 1, 0.038);
  const sill = bus ? 1.18 : 1.84;
  box(
    trim,
    0,
    (sill + y) / 2 - 0.057,
    nose + 0.017,
    w * 1.84,
    y - sill + 0.023,
    0.123,
    1,
    0.055,
  );
  box(
    glass,
    0,
    (sill + y) / 2 - 0.049,
    nose - 0.031,
    w * 1.754,
    y - sill - 0.126,
    0.067,
    2,
    0.031,
  );
  if (bus) {
    box(trim, 0, 0.913, nose - 0.027, 1.64, 0.163, 0.051);
    for (let i = 0; i < 4; i++)
      box(chrome, 0, 0.856 + i * 0.039, nose - 0.056, 1.58, 0.011, 0.019, 3);
    box(chrome, 0, 1.104, nose - 0.024, 1.984, 0.031, 0.051, 3);
    rod(steel, [0, sill, nose - 0.076], [0, y - 0.318, nose - 0.076], 0.022);
    for (const s of sides) {
      box(
        0xffe9ae,
        s * 0.922,
        0.412,
        nose - 0.027,
        0.19,
        0.066,
        0.046,
        5,
        0.022,
      );
      box(trim, s * 1.059, 1.183, tail, 0.163, 0.68, 0.061, 1, 0.03);
      for (let i = 0; i < 4; i++)
        box(
          i === 3 ? 0xff9014 : 0xf31c09,
          s * 1.059,
          0.962 + 0.141 * i,
          tail + 0.041,
          0.121,
          0.103,
          0.039,
          i === 3 ? 7 : 6,
          0.018,
        );
      for (let j = 0; j < 4; j++) {
        const z = nose + 3.11 + j * 1.131;
        box(trim, s * w * 0.981, 0.657, z, 0.036, 0.686, 1.116);
        box(C, s * w * 0.994, 0.657, z, 0.023, 0.638, 1.077, 0);
        box(steel, s * w * 1.01, 0.881, z, 0.036, 0.043, 0.217, 3);
      }
    }
    box(trim, 0, y - 0.284, nose - 0.076, 1.89, 0.318, 0.056);
    grid(
      0xffffff,
      [
        [
          [0.853, y - 0.139, nose - 0.106],
          [-0.853, y - 0.139, nose - 0.106],
        ],
        [
          [0.853, y - 0.429, nose - 0.106],
          [-0.853, y - 0.429, nose - 0.106],
        ],
      ],
      8,
      coach ? 3 : 2,
    );
    box(glass, 0, y - 0.752, tail - 0.025, w * 1.775, 1.13, 0.143, 2, 0.057);
    box(C, 0, 0.759, tail - 0.29, w * 1.96, 0.882, 0.575, 0, 0.091);
    box(0xbfc4c3, 0, H - 0.104, 0.46, 1.8, 0.232, 3.37, 3, 0.092);
    for (let i = 0; i < 19; i++)
      box(trim, 0, H + 0.014, -0.87 + i * 0.142, 1.36, 0.021, 0.058);
    box(trim, 0, 1.043, tail, 1.248, 0.456, 0.057);
    for (let i = 0; i < 7; i++)
      box(steel, 0, 0.861 + i * 0.06, tail + 0.038, 1.19, 0.022, 0.029, 3);
  } else {
    box(trim, 0, 1.384, nose, 1.62, 0.782, 0.066, 1, 0.031);
    for (let i = 0; i < 8; i++)
      box(
        i === 7 ? chrome : steel,
        0,
        1.081 + i * 0.086,
        nose - 0.049,
        1.525,
        0.03,
        0.044,
        3,
      );
    box(chrome, 0, 1.447, nose - 0.072, 0.309, 0.097, 0.03, 3);
    box(trim, 0, 0.608, tail - 0.203, w * 1.94, 0.379, 0.406);
    box(steel, 0, 0.34, tail - 0.077, w * 1.838, 0.121, 0.127, 3);
    for (const s of sides)
      rod(
        steel,
        [s * 0.73, 1.034, tail - 0.323],
        [s * 0.73, 0.342, tail - 0.077],
        0.054,
      );
  }
  for (const s of sides) {
    const x = s * w;
    const count = bus ? 8 : t === "fire" ? 2 : 1;
    const unit = (cab - 0.31) / count;
    for (let i = 0; i < count; i++) {
      const z = nose + 0.149 + unit * (i + 0.5);
      const door = t === "bus" && s === 1 && (i === 0 || i === 4);
      const bottom = door ? 0.398 : bus ? (coach ? 1.579 : 1.284) : 1.807;
      const h = y - bottom - 0.159;
      box(trim, x * 0.982, bottom + h / 2, z, 0.089, h + 0.078, unit, 1, 0.043);
      box(
        glass,
        x * 1.012,
        bottom + h / 2,
        z,
        0.045,
        h,
        unit - 0.092,
        2,
        0.021,
      );
      if (door) box(trim, x * 1.035, bottom + h / 2, z, 0.036, h, 0.082);
      else if (bus) {
        box(trim, x * 1.035, y - 0.428, z, 0.019, 0.035, unit - 0.079);
        box(0xe3e0d7, x * 0.99, 1.167, z, 0.039, 0.149, unit, 0);
        box(trim, x * 0.997, 1.024, z, 0.037, 0.039, unit);
      } else {
        box(trim, x, 1.653, z + 0.329, 0.061, 0.071, 0.247);
        box(chrome, x * 1.026, 1.668, z + 0.329, 0.025, 0.03, 0.174, 3);
        box(trim, x, 1.429, z + unit * 0.44, 0.021, 0.71, 0.016);
      }
    }
    for (const z of axles) {
      box(rubber, x * 0.872, 0.531, z + 0.574, 0.309, 0.778, 0.062, 4);
      box(trim, x * 0.901, 1.037, z, 0.279, 0.081, 1.123, 1, 0.037);
    }
    for (let j = 0; j < 3; j++)
      box(
        steel,
        x * 0.86,
        0.399 + 0.17 * j,
        nose + 0.343,
        0.322,
        0.052,
        0.438,
        3,
      );
    for (const h of [sill + 0.136, y - 0.244])
      rod(trim, [x, h, nose + 0.277], [x * 1.217, h, nose - 0.079], 0.031, 1);
    box(
      trim,
      x * 1.218,
      (sill + y) / 2,
      nose - 0.078,
      0.238,
      0.634,
      0.19,
      1,
      0.074,
    );
    box(
      steel,
      x * 1.218,
      (sill + y) / 2,
      nose + 0.022,
      0.196,
      0.556,
      0.032,
      3,
      0.016,
    );
    for (let j = 0; j < 2; j++)
      rod(
        trim,
        [s * (0.24 + j * 0.319), sill + 0.013, nose - 0.087],
        [s * (0.56 + j * 0.327), sill + 0.319, nose - 0.092],
        0.014,
        1,
      );
    if (!bus) {
      box(steel, x * 0.695, 0.777, start + 0.79, 0.603, 0.631, 1.41, 3, 0.126);
      for (const z of [start + 0.268, start + 1.29])
        box(trim, x * 0.919, 0.775, z, 0.079, 0.573, 0.081);
    }
    for (let j = 0; j < 5; j++) {
      box(
        0xffa02a,
        x * 1.01,
        1.092,
        nose + 0.31 + ((L - 0.62) * j) / 4,
        0.048,
        0.07,
        0.157,
        7,
      );
      box(
        0xffaf21,
        s * (0.15 + 0.19 * j),
        y - 0.068,
        nose + 0.017,
        0.092,
        0.066,
        0.091,
        7,
      );
    }
  }
  lamps(b, spec, 0.706, w * 0.719, true);
  lamps(b, spec, 0.605, w * 0.717, false);
  badge(b, spec, 0.565);
  const bed = 1.197;
  if (!bus) {
    box(steel, 0, bed - 0.093, mid, w * 1.965, 0.19, D, 3);
    for (const s of sides)
      for (let i = 0; i < 9; i++)
        box(
          i % 2 ? 0xffe9ba : 0xd4311c,
          s * w * 0.988,
          bed - 0.082,
          start + ((i + 0.5) * D) / 9,
          0.028,
          0.075,
          D / 9,
        );
  }
  if (t === "dump") {
    box(0x494038, 0, bed + 0.244, mid, w * 1.93, 0.48, D, 1);
    for (const s of sides) {
      box(
        C,
        s * (w - 0.167),
        2.043,
        mid,
        0.202,
        1.67,
        D,
        0,
        0.058,
        0,
        0,
        -s * 0.095,
      );
      for (let i = 0; i <= 7; i++)
        box(
          C,
          s * (w - 0.058),
          2.065,
          start + 0.096 + ((D - 0.192) * i) / 7,
          0.139,
          1.613,
          0.104,
          0,
          0,
          0,
          0,
          -s * 0.095,
        );
      box(steel, s * (w - 0.068), 2.867, mid, 0.162, 0.14, D, 3);
    }
    box(C, 0, 2.26, start, 2.46, 2.086, 0.164, 0);
    box(C, 0, 3.26, start - 0.71, 2.484, 0.134, 1.69, 0);
    box(C, 0, 2.065, tail - 0.136, 2.33, 1.62, 0.16, 0, 0, 0.076);
    for (let i = -2; i <= 2; i++)
      box(
        0xbf6a12,
        i * 0.426,
        2.034,
        tail - 0.037,
        0.083,
        1.521,
        0.109,
        0,
        0,
        0.076,
      );
    for (const s of sides)
      box(trim, s * 0.91, 1.395, tail - 0.067, 0.182, 0.317, 0.228);
  }
  if (t === "mixer" || t === "tank") {
    const mix = t === "mixer",
      radius = mix ? 1.045 : 1.008;
    const center = bed + radius + 0.071;
    const at = (f) => [0, center + (mix ? 0.447 * f : 0), start + f * D];
    const rings = mix
      ? [
          [0, 0.45],
          [0.21, 1],
          [0.36, 1],
          [0.52, 0.946],
          [0.83, 0.44],
        ]
      : [
          [0.01, 0.76],
          [0.061, 1],
          [0.934, 1],
          [0.991, 0.76],
        ];
    // Bed saddles and drive supports keep the drum/tank grounded.
    for (const f of [0.134, 0.724]) {
      const z = start + D * f;
      box(trim, 0, bed + 0.098, z, 2.196, 0.234, 0.325, 1, 0.038);
      for (const s of sides) {
        rod(
          steel,
          [s * 0.996, bed, z],
          [s * 0.681, center + (mix ? 0.447 * f : 0) - 0.292, z],
          0.142,
          3,
        );
        rod(
          trim,
          [s * 0.759, center - 0.482, z - 0.16],
          [s * 0.759, center - 0.482, z + 0.16],
          0.156,
          1,
          16,
        );
      }
    }
    if (mix) rotate(2, center, start);
    for (let i = 1; i < rings.length; i++) {
      const [a, r1] = rings[i - 1],
        [f, r2] = rings[i];
      rod(
        mix ? C : 0xbac2c8,
        at(a),
        at(f),
        radius * r1,
        mix ? 0 : 3,
        36,
        radius * r2,
      );
    }
    for (const f of mix ? [0.236, 0.321] : [0.103, 0.304, 0.678, 0.894])
      rod(
        mix ? 0x1262ae : steel,
        at(f),
        at(f + 0.021),
        radius + 0.019,
        mix ? 0 : 3,
        36,
      );
    if (mix) {
      for (let j = 0; j < 5; j++) {
        const band = [];
        for (let i = 0; i <= 32; i++) {
          const f = 0.36 + i * 0.0145,
            rad =
              radius *
                (f < 0.52
                  ? 1 - (f - 0.36) * 0.3375
                  : 0.946 - (f - 0.52) * 1.633) +
              0.02;
          band.push(
            [0, 0.132, 0.264, 0.396, 0.528].map((d) => {
              const a = j * Math.PI * 0.4 + f * 5.34 + d;
              return [
                rad * Math.cos(a),
                at(f)[1] + rad * Math.sin(a),
                at(f)[2] - (rad * Math.sin(a) * 0.447) / D,
              ];
            }),
          );
        }
        grid(0x1563b2, band);
      }
      rotate(0, 0, 0);
      rod(
        steel,
        [0, 2.38, tail - 0.637],
        [0, H - 0.052, tail - 0.637],
        0.227,
        3,
        12,
        0.619,
      );
      rod(
        chrome,
        [0, H - 0.052, tail - 0.637],
        [0, H, tail - 0.637],
        0.635,
        3,
        16,
      );
      rod(
        trim,
        [0, H, tail - 0.637],
        [0, H + 0.004, tail - 0.637],
        0.585,
        1,
        16,
      );
      rod(
        0xe1981d,
        [0, 2.51, tail - 0.632],
        [0.69, 1.26, tail - 0.018],
        0.187,
        0,
        12,
      );
      for (const s of sides)
        rod(
          steel,
          [s * 0.96, bed, tail - 0.734],
          [s * 0.43, 2.63, tail - 0.96],
          0.09,
        );
    } else {
      for (const s of sides)
        box(C, s * 1.008, center, mid, 0.047, 0.248, D * 0.87, 0);
      for (const z of [mid - 1.19, mid, mid + 1.19])
        rod(trim, [0, H - 0.107, z], [0, H, z], 0.281, 1, 16);
      box(0xff8120, 0, 1.85, tail - 0.02, 0.529, 0.389, 0.052);
    }
    for (const x of [-0.879, -0.478])
      rod(steel, [x, bed, tail], [x, H - 0.342, tail], 0.03);
    for (let i = 0; i < 8; i++)
      rod(
        chrome,
        [-0.879, bed + i * 0.261, tail],
        [-0.478, bed + i * 0.261, tail],
        0.023,
      );
  }
  if (t === "fire" || t === "box") {
    const fire = t === "fire",
      h = H - bed - (fire ? 0.329 : 0);
    box(fire ? C : 0xe0ddd6, 0, bed + h / 2, mid, w * 1.958, h, D, 0, 0.063);
    for (const s of sides) {
      box(steel, s * 0.553, bed + h / 2, tail, 1.073, h - 0.146, 0.047, 3);
      rod(
        chrome,
        [s * 0.234, bed + 0.047, tail + 0.067],
        [s * 0.234, bed + h - 0.047, tail + 0.067],
        0.026,
      );
      for (const y of [bed + 0.18, bed + h - 0.192])
        box(trim, s * 0.972, y, tail + 0.048, 0.203, 0.087, 0.044);
      if (fire) {
        for (let j = 0; j < 3; j++) {
          const z = start + (D * (j + 0.5)) / 3;
          box(steel, s * w, bed + h / 2, z, 0.054, h - 0.154, D / 3 - 0.116, 3);
          detail();
          for (let i = 0; i < 13; i++)
            box(
              chrome,
              s * (w + 0.03),
              bed + 0.144 + i * 0.104,
              z,
              0.022,
              0.024,
              D / 3 - 0.146,
              3,
            );
          detail(false);
        }
        rod(
          chrome,
          [s * 0.37, H - 0.104, nose + 0.191],
          [s * 0.37, H - 0.104, tail],
          0.052,
        );
        box(
          0x1b71ff,
          s * 0.738,
          y + 0.038,
          nose + 0.36,
          0.519,
          0.141,
          0.319,
          5,
          0.053,
        );
      } else {
        const x = s * w * 0.987;
        grid(
          0xffffff,
          [
            [
              [x, H - 0.39, mid + s * 1.87],
              [x, H - 0.39, mid - s * 1.87],
            ],
            [
              [x, H - 1.36, mid + s * 1.87],
              [x, H - 1.36, mid - s * 1.87],
            ],
          ],
          8,
          4,
        );
        box(C, x, bed + 0.251, mid, 0.036, 0.163, D, 0);
      }
    }
    if (fire)
      for (let i = 0; i < 26; i++)
        rod(
          steel,
          [-0.37, H - 0.104, nose + 0.28 + i * 0.311],
          [0.37, H - 0.104, nose + 0.28 + i * 0.311],
          0.024,
        );
  }
  if (t === "crane" || t === "flatbed") {
    for (const s of sides) {
      for (let j = 0; j < 6; j++)
        box(
          trim,
          s * 0.98,
          bed + 0.037,
          start + 0.26 + (j * D) / 6,
          0.129,
          0.079,
          0.118,
        );
      box(C, s * 0.849, y + 0.046, nose + 0.456, 0.194, 0.161, 0.194, 7, 0.064);
    }
    if (t === "crane") {
      rod(trim, [0, bed, start + 1], [0, 1.715, start + 1], 0.884, 1, 20);
      box(C, 0, 2.051, start + 0.94, 1.423, 1.554, 1.037, 0, 0.083);
      box(C, 0, 2.652, mid - 0.41, 0.734, 0.614, D - 0.16, 0, 0.056, -0.153);
      for (const s of sides) {
        rod(
          steel,
          [s * 0.24, 2.788, start + 0.147],
          [s * 0.24, H - 0.05, tail - 0.57],
          0.052,
          3,
        );
        rod(
          trim,
          [s * 0.24, H - 0.05, tail - 0.57],
          [s * 0.24, 3.12, tail - 0.491],
          0.065,
          1,
        );
      }
      box(
        steel,
        0,
        2.166,
        mid + 0.201,
        0.541,
        0.419,
        D - 0.714,
        3,
        0.037,
        -0.153,
      );
      for (const s of sides) {
        rod(
          chrome,
          [s * 0.479, 1.309, start + 1],
          [s * 0.479, 2.716, tail - 0.859],
          0.09,
        );
        box(trim, s * 0.871, 1.497, mid, 0.513, 0.412, 1.68);
        for (let i = 0; i < 7; i++)
          box(
            i % 2 ? trim : C,
            s * 1.139,
            1.496,
            mid - 0.66 + i * 0.22,
            0.034,
            0.36,
            0.169,
          );
      }
      rod(trim, [0, 2.231, tail - 0.395], [0, 1.62, tail - 0.395], 0.021);
      rod(C, [0, 1.632, tail - 0.395], [0, 1.403, tail - 0.395], 0.134, 0);
    } else {
      for (const s of sides) {
        box(steel, s * 0.75, bed + 0.041, mid, 0.533, 0.091, D, 3);
        for (let j = 0; j < 24; j++)
          box(
            trim,
            s * 0.75,
            bed + 0.091,
            start + 0.128 + (j * D) / 24,
            0.413,
            0.018,
            0.061,
          );
        box(C, s * 1.074, bed + 0.181, mid, 0.068, 0.362, D, 0);
        rod(
          steel,
          [s * 0.883, bed, start + 0.101],
          [s * 0.883, 2.28, start + 0.101],
          0.054,
        );
      }
      for (let i = 0; i < 5; i++)
        box(steel, 0, 1.429 + i * 0.201, start + 0.101, 1.804, 0.074, 0.073, 3);
      rod(
        trim,
        [-0.469, 1.47, start + 0.441],
        [0.469, 1.47, start + 0.441],
        0.219,
        1,
        16,
      );
    }
  }
  wheels(b, spec, axles, r, false);
  return r;
}
