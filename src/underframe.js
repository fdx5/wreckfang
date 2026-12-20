import * as T from "three";

export const axleStations = (kit, spec) =>
  kit === 6 ? [-1.593, 0.56, spec.axle] : [-spec.axle, spec.axle];

const carbon = 0x161b22,
  steel = 0x606a73,
  dark = 0x090c0f,
  sides = [-1, 1];

// All of this stays with the chassis when panels break off. Only use the trim batch.
export function underframe(
  kit,
  id,
  spec,
  { box, beam, face, cyl, add, accent },
) {
  const ladder = [1, 4, 5, 6].includes(kit),
    open = kit >= 3 && kit <= 5;
  const rear = [2.35, 2.31, 2.315, 2.287, 2.284, 2.318, 2.34, 2.285][kit];
  const [offset, y] = spec.exhaust;
  const ride = ladder ? 0.36 : kit === 3 ? 0.15 : 0.207;
  const rail = ladder ? 0.518 : kit === 3 ? 0.29 : 0.447;
  const axles = axleStations(kit, spec);
  const profile = [
    [-2.01, 0.86, 0.105],
    [axles[0], 1, 0.167],
    [axles[0] + 0.52, 1.06, 0],
    [axles[1] - 0.49, 1.06, 0],
    [axles[1], 1, 0.173],
    [rear - 0.15, 0.84, 0.144],
  ];
  for (const side of sides) {
    // Folded rectangular section with a kick-up over each axle.
    const corner = ([z, w, h], a, b) => [
      side * (rail * w + a * 0.057),
      ride + h + b * 0.063,
      z,
    ];
    for (let i = 1; i < profile.length; i++) {
      const a = profile[i - 1],
        b = profile[i];
      for (const s of sides) {
        face(
          [
            corner(a, s, -1),
            corner(b, s, -1),
            corner(b, s, 1),
            corner(a, s, 1),
          ],
          carbon,
          "trim",
        );
        face(
          [
            corner(a, -1, s),
            corner(a, 1, s),
            corner(b, 1, s),
            corner(b, -1, s),
          ],
          0x343941,
          "trim",
        );
      }
      if (!ladder)
        face(
          [
            corner(a, 1, -1),
            corner(b, 1, -1),
            [0, ride + b[2] - 0.06, b[0]],
            [0, ride + a[2] - 0.06, a[0]],
          ],
          carbon,
          "trim",
        );
    }
    if (ladder)
      beam(
        [side * rail, ride, axles[0] + 0.52],
        [-side * rail, ride, axles[1] - 0.49],
        0.038,
        steel,
      );
    const ex = side * offset;
    const bore = kit === 3 ? 0.079 : kit === 2 || ladder ? 0.102 : 0.086;
    beam(
      [side * rail * 0.68, ride + 0.082, 0.93],
      [ex, y, rear - 0.15],
      bore * 0.79,
      0x80644b,
    );
    // Turn the titanium sleeve back into its own bore. Leave the lip open.
    const sleeve = (color, pts) =>
      add(
        new T.LatheGeometry(
          pts.map(([r, z]) => new T.Vector2(r * bore, z)),
          id ? 12 : 32,
        ),
        color,
        ex,
        y,
        rear,
        Math.PI / 2,
      );
    sleeve(steel, [
      [0.8, -0.22],
      [0.97, -0.155],
      [0.97, 0.02],
    ]);
    sleeve(0x403941, [
      [0.97, 0.02],
      [1.115, 0.051],
      [1.115, 0.122],
    ]);
    sleeve(ladder ? 0xae754a : 0x627797, [
      [1.115, 0.122],
      [1.09, 0.146],
    ]);
    sleeve(0xd4ced0, [
      [1.09, 0.146],
      [1.04, 0.157],
      [0.945, 0.157],
      [0.89, 0.145],
    ]);
    // Recess the sooty bore and weld the outer double wall to the
    // sleeve. Cast rings share its draw and use the same heat tint.
    sleeve(0x171617, [
      [0.89, 0.145],
      [0.83, 0.041],
      [0.77, -0.066],
      [0, -0.066],
    ]);
    if (!id) {
      sleeve(0x8d8078, [
        [1.115, 0.076],
        [1.161, 0.081],
        [1.16, 0.087],
        [1.115, 0.091],
      ]);
      sleeve(0x52404a, [
        [0.89, 0.141],
        [0.816, 0.135],
        [0.77, 0.108],
      ]);
      for (let j = 0; j < 18; j++) {
        const tip = (i, t) => [
          ex + bore * (0.82 + 0.035 * t) * Math.cos((i * Math.PI) / 9),
          y + bore * (0.82 + 0.035 * t) * Math.sin((i * Math.PI) / 9),
          rear + 0.093 + 0.032 * t,
        ];
        face(
          [tip(j, 0), tip(j + 0.47, 0), tip(j + 0.47, 1), tip(j, 1)],
          0x18151a,
          "trim",
        );
      }
    }
    beam(
      [ex, y + bore * 0.87, rear - 0.09],
      [side * rail, ride + 0.22, rear - 0.19],
      0.019,
      steel,
    );
    if (ladder) {
      const z = spec.axle + 0.55;
      box(carbon, side * 0.94, 0.418, z, 0.328, 0.494, 0.034);
      box(0x964930, side * 0.94, 0.233, z + 0.018, 0.309, 0.029, 0.006);
    }
  }
  beam([0, ride + 0.084, axles[0]], [0, ride + 0.084, spec.axle], 0.059, steel);
  for (const z of axles) {
    const r = kit === 5 && z < 0 ? 0.371 : spec.rim;
    box(carbon, 0, ride + 0.169, z, rail * 2.1, 0.095, 0.13);
    cyl(0x363a3e, 0, r, z, 0.054, spec.width * 2, "x", "trim", 10);
    if (z > 0) {
      cyl(0x36373a, 0, r, z, ladder ? 0.171 : 0.126, 0.29, "z", "trim", 12);
      cyl(
        steel,
        0,
        r,
        z + 0.15,
        ladder ? 0.139 : 0.094,
        0.019,
        "z",
        "trim",
        12,
      );
    }
    for (const s of sides) {
      const hub = s * (spec.width - 0.14);
      for (const k of sides) {
        beam(
          [s * rail, ride + 0.095, z + k * 0.318],
          [hub, r - 0.075, z],
          0.031,
          steel,
        );
        if (open)
          beam(
            [s * rail * 0.82, r + 0.144, z + k * 0.182],
            [hub, r + 0.081, z],
            0.022,
            carbon,
          );
      }
      if (!ladder) continue;
      const sx = s * 0.673;
      beam(
        [sx, r - 0.106, z + 0.086],
        [sx, r + 0.314, z + 0.086],
        0.046,
        0xa96d36,
      );
      beam([sx, r + 0.312, z + 0.086], [s * rail, r + 0.23, z], 0.043, steel);
      if (id || (z < 0 && !open)) continue;
      const turns = Array.from({ length: 61 }, (_, i) => {
        const t = i / 60,
          a = 12 * Math.PI * t;
        return new T.Vector3(
          0.078 * Math.cos(a),
          0.334 * t,
          0.078 * Math.sin(a),
        );
      });
      add(
        new T.TubeGeometry(new T.CatmullRomCurve3(turns), 60, 0.013, 5),
        accent,
        sx,
        r - 0.056,
        z + 0.086,
      );
    }
  }
  if (!open && kit !== 6) {
    for (const end of sides) {
      const h = (end > 0 ? spec.rear : spec.front)[1] - 0.083;
      const z = end > 0 ? 2.113 : -2.102;
      box(dark, 0, h, z, 1.33, 0.361, 0.138);
      for (let i = -4; i <= 4; i++)
        box(
          i % 2 ? steel : 0x454954,
          0,
          h + i * 0.034,
          z + 0.076 * end,
          1.27,
          0.012,
          0.015,
        );
      for (const s of sides) {
        box(steel, s * 0.578, h, z + 0.09 * end, 0.032, 0.399, 0.026);
        beam(
          [s * 0.69, h - 0.185, z + 0.104 * end],
          [s * 0.27, h + 0.169, z + 0.104 * end],
          0.022,
          0x454953,
        );
      }
    }
  }
  return rear + 0.157;
}
