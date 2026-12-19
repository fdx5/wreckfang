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

// Top, shoulder and lower half-widths as fractions of the front track.
// Punch the grille into a bright surround and taper each slat to its edge.
function fascia(b, spec, cy, low, nose, w) {
  const { grid, box, detail } = b;
  const t = spec.style;
  const lightBar = ["Volt", "Nomad", "Voyager", "Kite", "Meteor"].includes(
    spec.name,
  );
  const vertical = ["Crest", "Atlas", "Ranger", "Field", "Aria"].includes(
    spec.name,
  );
  const high = ["pickup", "offroad", "suv", "van", "minibus"].includes(t);
  const sport = ["gt", "roadster", "coupe"].includes(t);
  const top = cy + (lightBar ? -0.085 : sport ? -0.032 : high ? 0.077 : 0.047);
  const bottom = Math.max(
    low + 0.126,
    top -
      (high
        ? 0.359
        : sport
          ? 0.167
          : vertical
            ? 0.249
            : lightBar
              ? 0.126
              : 0.174),
  );
  const profile = lightBar
    ? [0.28, 0.35, 0.414]
    : vertical
      ? [0.368, 0.413, 0.341]
      : high
        ? [0.39, 0.413, 0.409]
        : sport
          ? [0.298, 0.373, 0.31]
          : t === "hatch"
            ? [0.261, 0.39, 0.273]
            : [0.41, 0.366, 0.26];
  const y = (u) => top + (bottom - top) * u;
  const half = (u) =>
    w *
    (u < 0.3
      ? profile[0] + ((profile[1] - profile[0]) * u) / 0.3
      : profile[1] + ((profile[2] - profile[1]) * (u - 0.3)) / 0.7);
  const inlet = (color, margin, z, kind) =>
    grid(
      color,
      [0, 0.3, 1].map((u) =>
        [-1, 0, 1].map((s) => [
          s * (half(u) + margin),
          y(u) + margin * (1 - 2 * u),
          nose - z,
        ]),
      ),
      kind,
    );
  inlet(
    vertical || high ? chrome : trim,
    0.022,
    0.015,
    vertical || high ? 3 : 1,
  );
  inlet(rubber, 0, 0.023, 4);
  if (lightBar) {
    box(trim, 0, cy, nose - 0.016, w * 0.91, 0.079, 0.033, 1);
    box(0xe0f5ff, 0, cy + 0.019, nose - 0.041, w * 0.89, 0.016, 0.013, 5);
  }
  if (high && !vertical) {
    box(steel, 0, low + 0.077, nose - 0.058, w * 1.29, 0.082, 0.092, 3, 0.021);
    for (const side of sides)
      box(
        0xffeba4,
        side * w * 0.824,
        cy - 0.052,
        nose - 0.051,
        0.023,
        0.215,
        0.026,
        5,
      );
  }
  detail();
  const count = vertical ? 11 : high ? 6 : 3;
  for (let i = 1; i <= count; i++) {
    const u = i / (count + 1);
    if (vertical)
      box(
        chrome,
        (u * 2 - 1) * Math.min(half(0), half(1)),
        y(0.5),
        nose - 0.036,
        0.018,
        top - bottom,
        0.027,
        3,
      );
    else
      box(
        high ? steel : 0x41444a,
        0,
        y(u),
        nose - 0.033,
        half(u) * 2,
        0.012,
        0.018,
        3,
      );
  }
  box(
    chrome,
    0,
    lightBar ? cy : y(0.36),
    nose - 0.054,
    0.103,
    0.052,
    0.018,
    3,
    0.008,
  );
  detail(false);
  box(
    trim,
    0,
    low + 0.123,
    nose - 0.039,
    w * (sport ? 0.719 : 0.865),
    0.067,
    0.037,
    1,
  );
}

export function passenger(b, spec) {
  const { grid, rod, box, detail } = b;
  const { length: L, height: H, style: t, color: C, roofStart, roofEnd } = spec;
  const w = spec.width * 0.5,
    nose = -L * 0.5,
    tail = L * 0.5;
  const sport = ["gt", "coupe", "roadster"].includes(t);
  const van = t === "van" || t === "minibus";
  const truck = t === "pickup",
    off = t === "offroad";
  const tall = H > 1.6,
    wagon = off || van || ["mpv", "wagon", "hatch", "suv", "cross"].includes(t);
  const r = van ? 0.397 : tall ? 0.384 : sport ? 0.346 : 0.321;
  const axles = [
    nose + L * (van ? 0.193 : 0.203),
    tail - L * (wagon ? 0.18 : 0.211),
  ];
  const belt = H * (van ? 0.525 : tall ? 0.611 : sport ? 0.681 : 0.637);
  const low = tall ? 0.285 : sport ? 0.139 : 0.193;
  const front = nose + L * roofStart,
    back = nose + L * roofEnd;
  const wind = front - L * (van ? 0.111 : off ? 0.074 : sport ? 0.204 : 0.17);
  const screen =
    back +
    Math.min(
      tail - back - 0.068,
      L * (truck ? 0.034 : wagon ? 0.079 : t === "fastback" ? 0.251 : 0.15),
    );
  const height = H - 0.061;
  const roofW = w * (van || off ? 0.91 : sport ? 0.727 : 0.802);
  const sill = w * 0.931;
  function deck(z) {
    const hood = Math.max(0, (wind - z) / (wind - nose));
    const boot = Math.max(0, (z - screen) / (tail - screen));
    return (
      belt -
      (sport ? 0.226 : off ? 0.062 : van ? 0.096 : 0.135) * hood ** 2 -
      (sport ? 0.087 : 0.036) * boot ** 2
    );
  }
  function breadth(z) {
    const end = Math.max(0, (Math.abs(z) / tail - 0.822) / 0.178);
    const waist = Math.exp(-((z - 0.09) ** 2) / 1.03);
    return (
      w *
      (1 -
        (sport ? 0.128 : off ? 0.049 : 0.087) * end ** 2 -
        (sport ? 0.043 : 0.013) * waist)
    );
  }
  // Stamped shoulder and rocker profiles follow the cut-out at both wheels.
  const line = [nose, nose + 0.065, wind, screen, tail - 0.073, tail];
  for (let i = 1; i < 19; i++) line.push(nose + (L * i) / 19);
  for (const z of axles)
    for (let i = 0; i <= 16; i++)
      line.push(z + (r + 0.065) * Math.cos((i * Math.PI) / 16));
  line.sort((a, b) => a - b);
  const sections = line.filter((v, i) => !i || v - line[i - 1] > 0.0001);
  const arch = (z) => {
    const dz = Math.min(...axles.map((a) => Math.abs(a - z)));
    return dz > r + 0.065
      ? low
      : r + Math.sqrt(Math.max(0, (r + 0.065) ** 2 - dz * dz));
  };
  for (const s of sides) {
    grid(
      C,
      sections.map((z) => {
        const h = deck(z),
          x = s * breadth(z),
          cut = Math.min(h - 0.104, arch(z));
        const shoulder = Math.max(0, Math.min(1, (wind - z) / (wind - nose)));
        const fold = 0.68 - shoulder * (sport ? 0.27 : 0.16);
        const rise = (sport ? 0.045 : 0.026) * Math.sin(shoulder * Math.PI);
        return [
          [x * 0.922, cut, z],
          [x * 0.968, cut + 0.052, z],
          [x * 0.987, (h + cut) * 0.5, z],
          [x, h - 0.117, z],
          [x * 0.994, h - 0.062, z],
          [x * 0.936, h, z],
          [x * (fold + 0.085), h + 0.014 + rise * 0.49, z],
          [x * fold, h + 0.018 + rise, z],
          [x * (fold - 0.038), h + 0.019 + rise * 0.26, z],
          [0, h + 0.029, z],
        ];
      }),
      0,
      0,
      2,
    );
    for (const axle of axles) {
      const band = [];
      for (let j = 0; j <= 24; j++) {
        const a = (Math.PI * j) / 24;
        band.push(
          [r + 0.031, r + 0.05, r + (tall ? 0.098 : 0.07)].map((v, i) => [
            s * (w + (i === 1 ? 0.018 : -0.003)),
            r + Math.sin(a) * v,
            axle + Math.cos(a) * v,
          ]),
        );
      }
      grid(tall ? trim : C, band, tall ? 1 : 0, 0, 2);
    }
    const az = axles[0] + r + 0.06,
      bz = axles[1] - r - 0.06;
    box(
      tall ? trim : C,
      s * w * 0.96,
      low + 0.017,
      (az + bz) / 2,
      0.096,
      0.094,
      bz - az,
      tall ? 1 : 0,
      0.031,
    );
    box(
      steel,
      s * w * 0.998,
      low + 0.014,
      (az + bz) / 2,
      0.036,
      0.022,
      bz - az,
      3,
    );
    if (tall && t !== "cross")
      box(
        steel,
        s * (w + 0.04),
        low - 0.029,
        (az + bz) / 2,
        0.146,
        0.047,
        bz - az,
        3,
        0.018,
      );
  }
  box(trim, 0, low + 0.063, 0, w * 1.72, 0.153, L - 0.19, 1, 0.071);
  for (const s of sides) {
    const z = s * tail,
      h = deck(z),
      width = breadth(z) * 2;
    // A crowned bumper skin follows the same swept cross-sections as the
    // bonnet. The recessed volume behind it closes the wheel-well returns.
    const face = [
      -0.96, -0.86, -0.72, -0.52, -0.32, 0, 0.32, 0.52, 0.72, 0.86, 0.96,
    ];
    grid(
      C,
      face.map((u) => {
        const x = u * width * 0.5,
          edge = u * u;
        return [
          [x, low + 0.047, z - s * 0.024],
          [x, low + 0.111, z + s * 0.012],
          [x, h - 0.17, z + s * 0.004],
          [x, h - 0.048, z + s * 0.002],
          [x, h + 0.029 - 0.028 * edge, z],
        ];
      }),
      0,
      0,
      2,
    );
    box(
      C,
      0,
      (h + low) / 2,
      z - s * 0.162,
      width,
      h - low + 0.017,
      0.297,
      0,
      0.113,
    );
    box(trim, 0, low + 0.052, z - s * 0.052, width, 0.128, 0.143, 1, 0.037);
    box(
      sport ? trim : chrome,
      0,
      low + 0.012,
      z + s * 0.024,
      width * 0.936,
      0.026,
      0.047,
      3,
    );
  }
  // Swept windscreen, pillars, rear backlight and curved roof panel.
  const mid = (front + back) / 2;
  const roofColor = t === "roadster" || t === "cross" ? trim : C;
  const roof = Array.from({ length: 9 }, (_, i) => {
    const f = i / 8,
      z = front + f * (back - front);
    return [-1, -0.95, -0.72, 0, 0.72, 0.95, 1].map((k) => [
      roofW * k * (1 + 0.032 * Math.sin(f * Math.PI)),
      height + 0.038 * (1 - k * k) + 0.022 * Math.sin(f * Math.PI),
      z,
    ]);
  });
  grid(roofColor, roof, t === "roadster" ? 4 : 0, 0, 2);
  for (const s of sides) {
    const edge = s < 0 ? wind : screen,
      top = s < 0 ? front : back;
    const slope = (k, u) => [
      k * (sill + (roofW - sill) * u),
      belt +
        0.016 +
        (height - belt - 0.016) * u +
        (1 - k * k) * (0.016 + 0.021 * u),
      edge + (top - edge) * u + s * 0.049 * (1 - k * k) * (1 - u),
    ];
    grid(
      glass,
      [0, 0.5, 1].map((u) =>
        Array.from({ length: 11 }, (_, j) => slope(j / 5 - 1, u)),
      ),
      2,
    );
    for (const d of sides)
      rod(
        roofColor,
        slope(d, 0),
        slope(d, 1),
        s > 0 && wagon ? 0.065 : 0.046,
        0,
      );
    detail();
    for (let i = 0; i < (s > 0 ? 8 : 2); i++) {
      const u = s > 0 ? 0.16 + i * 0.084 : 0.064;
      const a = slope(s > 0 ? -0.84 : -0.87 + i * 0.9, u),
        end = slope(s > 0 ? 0.84 : -0.14 + i * 0.9, u + (s > 0 ? 0 : 0.045));
      a[2] += 0.021 * s;
      end[2] += 0.021 * s;
      rod(s > 0 ? 0x673c27 : trim, a, end, s > 0 ? 0.002 : 0.011, 1, 5);
    }
    detail(false);
  }
  const doors = sport || (truck && back - mid < 0.5) || off ? 1 : 2;
  const pillar =
    doors === 1
      ? back - 0.055
      : front + (back - front) * (wagon ? 0.408 : 0.505);
  const cargo = van ? front + 1.06 : back;
  for (const s of sides) {
    const lower = (z) => [s * sill, belt + 0.004, z],
      upper = (z) => [s * roofW, height, z];
    const rearPillar = van ? cargo : back - (wagon ? 0.065 : 0.142);
    const rearFoot = van
      ? cargo + 0.081
      : screen - (wagon ? 0.135 : sport ? 0.377 : 0.303);
    grid(
      glass,
      [
        [lower(wind), lower(rearFoot)],
        [upper(front), upper(rearPillar)],
      ],
      2,
    );
    grid(roofColor, [
      [lower(rearFoot), lower(screen)],
      [upper(rearPillar), upper(back)],
    ]);
    rod(trim, lower(rearFoot), upper(rearPillar), 0.019, 1);
    rod(trim, upper(front), upper(back), 0.028, 1);
    rod(chrome, lower(wind), lower(screen), 0.017, 3);
    if (!van && doors > 1)
      rod(trim, lower(pillar + 0.041), upper(pillar), 0.046, 1);
    if (wagon && !van)
      rod(roofColor, lower(back - 0.16), upper(back - 0.247), 0.051, 0);
    if (van && t === "minibus") {
      for (let i = 0; i < 3; i++) {
        const z = cargo + (i * (back - cargo)) / 3 + 0.041,
          d = (back - cargo) / 3 - 0.082;
        grid(
          glass,
          [
            [z, z + d].map((o) => [s * (sill + 0.01), belt + 0.032, o]),
            [z, z + d].map((o) => [s * (roofW + 0.018), height - 0.13, o]),
          ],
          2,
        );
      }
    }
    detail();
    // Flush pulls, panel gaps, character line and side repeater.
    for (const z of [
      axles[0] + r + 0.1,
      pillar + 0.06,
      ...(doors > 1 ? [Math.min(back + 0.06, axles[1] - r - 0.086)] : []),
    ]) {
      const x = s * breadth(z);
      rod(
        trim,
        [x * 0.965, low + 0.082, z],
        [x * 0.988, (low + belt) * 0.5, z],
        0.008,
        1,
        5,
      );
      rod(
        trim,
        [x * 0.988, (low + belt) * 0.5, z],
        [x, belt - 0.098, z],
        0.008,
        1,
        5,
      );
      rod(trim, [x, belt - 0.098, z], [s * sill, belt, z], 0.008, 1, 5);
    }
    for (const z of [
      pillar - 0.103,
      ...(doors > 1 ? [Math.min(back - 0.14, axles[1] - r - 0.16)] : []),
    ]) {
      box(trim, s * breadth(z), belt - 0.133, z, 0.027, 0.044, 0.192, 1, 0.012);
      box(
        chrome,
        s * (breadth(z) + 0.019),
        belt - 0.12,
        z,
        0.021,
        0.028,
        0.153,
        3,
        0.01,
      );
    }
    box(
      0xff9c18,
      s * w,
      belt - 0.13,
      axles[0] + r + 0.027,
      0.025,
      0.032,
      0.11,
      7,
    );
    for (let j = 0; j < 8; j++) {
      const point = (i) => {
        const z = axles[0] + (i * (axles[1] - axles[0])) / 8;
        return [s * breadth(z), belt - 0.094 + (0.023 * i) / 8, z];
      };
      rod(C, point(j), point(j + 1), 0.009, 0);
    }
    detail(false);
    rod(
      trim,
      [s * sill, belt + 0.063, wind + 0.19],
      [s * (w + 0.106), belt + 0.14, wind + 0.25],
      0.033,
      1,
    );
    box(
      C,
      s * (w + 0.125),
      belt + 0.155,
      wind + 0.25,
      0.213,
      0.122,
      0.145,
      0,
      0.052,
    );
    box(
      steel,
      s * (w + 0.125),
      belt + 0.155,
      wind + 0.322,
      0.174,
      0.086,
      0.018,
      3,
      0.009,
    );
    if (wagon && tall && !van) {
      for (const z of [front + 0.14, back - 0.148])
        box(trim, s * roofW * 0.87, H, z, 0.061, 0.095, 0.151);
      rod(
        steel,
        [s * roofW * 0.87, H + 0.035, front + 0.12],
        [s * roofW * 0.87, H + 0.035, back - 0.12],
        0.027,
      );
    }
    if (truck) {
      box(
        C,
        s * (w - 0.065),
        belt + 0.041,
        (tail + screen) / 2,
        0.094,
        0.15,
        tail - screen,
        0,
        0.034,
      );
      box(
        trim,
        s * (w - 0.066),
        belt + 0.114,
        (tail + screen) / 2,
        0.097,
        0.032,
        tail - screen,
      );
    }
    if (sport || s > 0) {
      const a = [s * w * 0.68, low + 0.059, tail],
        end = [s * w * 0.68, low + 0.059, tail + 0.094];
      rod(chrome, a, end, 0.071, 3, 16);
      rod(rubber, end, [end[0], end[1], end[2] + 0.006], 0.055, 4, 16);
    }
  }
  if (truck) {
    box(
      rubber,
      0,
      belt + 0.035,
      (tail + screen) / 2,
      w * 1.82,
      0.028,
      tail - screen,
      4,
    );
    for (let i = -6; i <= 6; i++)
      box(
        trim,
        i * w * 0.124,
        belt + 0.054,
        (tail + screen) / 2,
        0.046,
        0.024,
        tail - screen,
      );
    box(C, 0, belt + 0.042, tail - 0.051, w * 1.85, 0.146, 0.102, 0, 0.022);
  }
  if (t === "taxi") {
    box(trim, 0, H + 0.016, mid, 0.66, 0.046, 0.249);
    box(0xffb62b, 0, H + 0.107, mid, 0.61, 0.162, 0.2, 7, 0.035);
    grid(
      0xffffff,
      [
        [
          [-0.212, H + 0.166, mid + 0.103],
          [0.212, H + 0.166, mid + 0.103],
        ],
        [
          [-0.212, H + 0.046, mid + 0.103],
          [0.212, H + 0.046, mid + 0.103],
        ],
      ],
      8,
      1,
    );
    for (const s of sides)
      for (let i = 0; i < 24; i++)
        box(
          trim,
          s * w,
          belt - 0.205 - (i % 2) * 0.064,
          -0.78 + 0.065 * i,
          0.016,
          0.065,
          0.065,
        );
  }
  if (t === "gt" || (wagon && !van)) {
    const z = t === "gt" ? tail - 0.139 : back + 0.065,
      y = t === "gt" ? belt + 0.23 : height + 0.017;
    for (const s of sides)
      box(trim, s * 0.52, y - 0.097, z, 0.049, 0.203, 0.085);
    box(roofColor, 0, y, z, w * 1.69, 0.056, 0.229, 0, 0.023, -0.095);
  }
  if (t === "gt" || t === "coupe")
    for (const s of sides)
      for (let j = 0; j < 5; j++) {
        const z = nose + 0.354 + j * 0.068;
        box(
          trim,
          s * 0.444,
          deck(z) + 0.038,
          z,
          0.197,
          0.024,
          0.049,
          1,
          0.011,
          -0.17,
          s * 0.16,
        );
      }
  const cy = deck(nose) - 0.124;
  fascia(b, spec, cy, low, nose, w);
  lamps(b, spec, cy, w * 0.652, true, sport);
  lamps(b, spec, deck(tail) - 0.136, w * 0.661, false, sport);
  badge(b, spec, deck(tail) - 0.298);
  const rear = deck(tail) - 0.136;
  // Recessed lower valances, side intakes and model-specific tail treatments.
  for (const s of sides) {
    const x = s * w;
    box(
      trim,
      x * 0.654,
      low + 0.167,
      nose - 0.009,
      sport ? 0.493 : 0.324,
      tall ? 0.15 : 0.114,
      0.053,
      1,
      0.026,
      0,
      0,
      -s * 0.096,
    );
    for (let j = 0; j < 3; j++)
      box(
        steel,
        x * 0.654,
        low + 0.138 + j * 0.031,
        nose - 0.036,
        0.263,
        0.009,
        0.014,
        3,
      );
    if (tall || van)
      box(
        0xffe4b2,
        x * 0.683,
        low + 0.165,
        nose - 0.047,
        0.13,
        0.064,
        0.032,
        5,
        0.015,
      );
    box(trim, x * 0.684, low + 0.159, tail, 0.345, 0.061, 0.062, 1, 0.028);
    box(
      0xb51911,
      x * 0.684,
      low + 0.163,
      tail + 0.037,
      0.25,
      0.027,
      0.021,
      6,
      0.01,
    );
    for (const d of sides) {
      const z = d * tail;
      const h = deck(z) - 0.136;
      grid(
        d === 1 ? 0x980912 : 0x636c77,
        [
          [
            [x * 0.79, h + 0.081, z + d * 0.022],
            [x * 0.79, h - 0.078, z + d * 0.022],
          ],
          [
            [s * breadth(z), h + 0.053, z],
            [s * breadth(z), h - 0.053, z],
          ],
          [
            [s * breadth(z - d * 0.33), h + 0.038, z - d * 0.33],
            [s * breadth(z - d * 0.33), h - 0.029, z - d * 0.33],
          ],
        ],
        d === 1 ? 0 : 3,
      );
    }
    if (sport) {
      const z = axles[1] - r - 0.14;
      grid(
        trim,
        [
          [
            [x, low + 0.077, z],
            [x, low + 0.114, z - 0.414],
          ],
          [
            [x, belt - 0.208, z + 0.063],
            [x, belt - 0.267, z - 0.033],
          ],
        ],
        1,
      );
    }
    if (van || truck || t === "hatch") {
      box(
        0x731519,
        x * 0.801,
        rear - 0.124,
        tail + 0.015,
        0.121,
        0.385,
        0.065,
        0,
        0.032,
      );
      box(
        0xff3822,
        x * 0.801,
        rear - 0.129,
        tail + 0.052,
        0.052,
        0.284,
        0.015,
        6,
      );
    }
    if (tall)
      box(
        trim,
        x * 0.61,
        low + 0.064,
        tail + 0.019,
        0.25,
        0.123,
        0.119,
        1,
        0.039,
      );
  }
  if (t === "fastback" || t === "gt" || t === "cross") {
    box(trim, 0, rear, tail + 0.019, w * 1.31, 0.101, 0.041);
    box(0xff1708, 0, rear + 0.029, tail + 0.043, w * 1.38, 0.026, 0.019, 6);
  }
  if (sport) {
    box(trim, 0, low + 0.071, tail + 0.02, 1.238, 0.156, 0.175, 1, 0.045);
    for (let i = -3; i <= 3; i++)
      box(0x353642, i * 0.159, low + 0.024, tail + 0.066, 0.023, 0.141, 0.181);
  }
  if (off) {
    rod(
      rubber,
      [0, belt - 0.062, tail + 0.035],
      [0, belt - 0.062, tail + 0.296],
      r,
      4,
      32,
    );
    rod(
      steel,
      [0, belt - 0.062, tail + 0.292],
      [0, belt - 0.062, tail + 0.318],
      r * 0.63,
      3,
      24,
    );
    rod(
      trim,
      [0, belt - 0.062, tail + 0.315],
      [0, belt - 0.062, tail + 0.331],
      r * 0.38,
      1,
      20,
    );
  }
  box(0xff1111, 0, height - 0.032, back + 0.052, 0.381, 0.028, 0.018, 6);
  wheels(b, spec, axles, r, sport);
  return r;
}
