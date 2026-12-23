import { strip } from "./road-kit.js";

const graphite = 0x1c232b,
  shadow = 0x080d13,
  steel = 0x4c5864,
  aluminium = 0x939ca6,
  red = 0xe2180d;

// Formed parts in the body frame. All solids join the existing paint,
// trim and lens batches, including the damage and braking shaders.
export function exterior(kit, { box, cyl, add, body }, equipped) {
  const rib = (from, to, y, z, h, d, bow, col, type = "trim", rise = 0) => {
    add(
      strip(from, to, h, d, (x, v, w) => [
        x,
        y + v + rise * x * x,
        z + w + bow * x * x,
      ]),
      col,
      0,
      0,
      0,
      0,
      0,
      0,
      type,
    );
  };
  if (kit === 2) {
    // Split intake with an uninterrupted painted blade and lateral vanes.
    rib(
      -0.807,
      0.807,
      0.287,
      -2.266,
      0.085,
      0.126,
      0.718,
      body,
      "paint",
      0.075,
    );
    rib(-0.44, 0.44, 0.213, -2.247, 0.111, 0.085, 0.596, shadow);
    for (let j = 0; j < 3; j++)
      rib(-0.413, 0.413, 0.177 + j * 0.034, -2.29, 0.009, 0.026, 0.596, steel);
    if (!equipped.bumper) {
      rib(
        -0.855,
        0.855,
        0.123,
        -2.28,
        0.038,
        0.196,
        0.752,
        graphite,
        "trim",
        0.047,
      );
      rib(
        -0.848,
        0.848,
        0.142,
        -2.362,
        0.009,
        0.016,
        0.752,
        steel,
        "trim",
        0.047,
      );
    }
    for (const s of [-1, 1]) {
      rib(
        0.49 * s,
        0.823 * s,
        0.237,
        -2.245,
        0.137,
        0.111,
        0.718,
        shadow,
        "trim",
        0.053,
      );
      for (const y of [0.199, 0.244, 0.289])
        rib(
          0.502 * s,
          0.805 * s,
          y,
          -2.301,
          0.012,
          0.024,
          0.718,
          steel,
          "trim",
          0.053,
        );
      rib(
        0.49 * s,
        0.749 * s,
        0.388,
        -2.252,
        0.024,
        0.07,
        0.684,
        0xcdeaff,
        "light",
        0.068,
      );
      for (const x of [0.09, 0.18, 0.27, 0.36])
        box(graphite, s * x, 0.213, -2.304 + 0.596 * x * x, 0.011, 0.11, 0.011);
      box(
        graphite,
        s * 0.865,
        0.143,
        0.014,
        0.089,
        0.053,
        1.61,
        0,
        "trim",
        0,
        s * 0.006,
      );
      box(steel, s * 0.912, 0.152, 0.015, 0.008, 0.01, 1.49);
      // Brake cooling duct sweeps into the rear arch.
      for (let j = 0; j < 3; j++) {
        const z = 0.441 + j * 0.083;
        box(
          shadow,
          s * (0.893 + j * 0.012),
          0.392,
          z,
          0.038,
          0.29 - j * 0.031,
          0.064,
          0,
          "trim",
          -0.32,
        );
        box(
          steel,
          s * (0.912 + j * 0.012),
          0.394,
          z - 0.026,
          0.009,
          0.283 - j * 0.031,
          0.009,
          0,
          "trim",
          -0.32,
        );
      }
      rib(0.232 * s, 0.709 * s, 0.493, 2.054, 0.107, 0.071, -0.511, shadow);
      for (let j = 0; j < 4; j++)
        rib(
          0.238 * s,
          0.702 * s,
          0.457 + j * 0.024,
          2.095,
          0.008,
          0.012,
          -0.511,
          steel,
        );
      for (const x of [0.312, 0.461, 0.617]) {
        box(
          graphite,
          s * x,
          0.222,
          1.855,
          0.024,
          0.186,
          0.514,
          0,
          "trim",
          -0.18,
        );
        box(
          aluminium,
          s * x,
          0.267,
          2.107,
          0.009,
          0.175,
          0.009,
          0,
          "trim",
          -0.18,
        );
      }
    }
    // The diffuser climbs in three plates, with a turned-up trailing lip.
    for (const [y, z, d, rise] of [
      [0.134, 1.79, 0.2, 0.06],
      [0.156, 1.955, 0.19, 0.18],
      [0.19, 2.085, 0.12, 0.36],
    ])
      box(graphite, 0, y, z, 1.38, 0.018, d, 0.006, "trim", -rise);
    box(steel, 0, 0.213, 2.14, 1.36, 0.009, 0.012);
  }
  if (kit === 6) {
    // Recessed twin service doors, keep both rear windows clear.
    box(shadow, 0, 1.472, 2.406, 0.024, 1.176, 0.026);
    for (const s of [-1, 1]) {
      const x = s * 0.748;
      box(graphite, x, 1.493, 2.406, 0.087, 1.131, 0.055);
      box(steel, x, 1.493, 2.437, 0.023, 1.101, 0.01);
      for (const y of [1.034, 1.454, 1.902]) {
        box(graphite, x, y, 2.444, 0.209, 0.076, 0.037);
        cyl(aluminium, x, y, 2.472, 0.022, 0.109, "y", "trim", 10);
        for (const dx of [-0.073, 0.073])
          cyl(aluminium, x + dx, y, 2.465, 0.012, 0.013, "z", "trim", 6);
      }
      box(shadow, s * 0.395, 1.155, 2.408, 0.471, 0.214, 0.022);
      for (let i = 0; i < 5; i++)
        box(
          steel,
          s * 0.395,
          1.079 + i * 0.039,
          2.43,
          0.449,
          0.018,
          0.047,
          0,
          "trim",
          -0.27,
        );
      box(graphite, s * 0.091, 1.394, 2.419, 0.093, 0.248, 0.036);
      cyl(aluminium, s * 0.091, 1.397, 2.467, 0.012, 0.171, "y", "trim", 10);
      for (const y of [1.31, 1.48])
        box(steel, s * 0.091, y, 2.441, 0.036, 0.029, 0.073);
      box(shadow, s * 0.756, 1.777, 2.445, 0.108, 0.184, 0.042);
      for (const y of [1.731, 1.782, 1.833])
        box(red, s * 0.756, y, 2.471, 0.074, 0.028, 0.02, 0, "light");
      // Side rub strip, louvred radiator panel and roof clearance lamps.
      box(graphite, s * 0.929, 1.054, 1.131, 0.042, 0.079, 2.43);
      box(steel, s * 0.953, 1.063, 1.131, 0.012, 0.014, 2.43);
      box(shadow, s * 0.933, 1.507, 1.714, 0.026, 0.338, 0.838);
      for (let j = 0; j < 7; j++)
        box(
          steel,
          s * 0.959,
          1.367 + j * 0.047,
          1.714,
          0.064,
          0.016,
          0.795,
          0,
          "trim",
          0,
          0,
          s * 0.29,
        );
      for (let j = 0; j < 6; j++) {
        const z = 0.089 + j * 0.418;
        cyl(aluminium, s * 0.963, 1.054, z, 0.013, 0.014, "x", "trim", 6);
        if (j % 2 === 0)
          box(0xff8119, s * 0.933, 2.024, z, 0.034, 0.034, 0.085, 0, "light");
      }
      box(graphite, s * 0.408, 0.534, -2.644, 0.201, 0.058, 0.033);
      for (let j = 0; j < 3; j++)
        box(
          0xe4f8ff,
          s * (0.348 + 0.06 * j),
          0.535,
          -2.667,
          0.041,
          0.026,
          0.017,
          0,
          "light",
        );
    }
    box(graphite, 0, 2.019, 2.423, 0.453, 0.072, 0.051);
    box(0x920909, 0, 2.019, 2.456, 0.407, 0.036, 0.018, 0, "light");
  }
  if (kit === 7) {
    rib(-0.466, 0.466, 0.695, -2.025, 0.182, 0.052, 0.181, shadow);
    for (let j = 0; j < 5; j++)
      rib(
        -0.454,
        0.454,
        0.626 + j * 0.034,
        -2.056,
        0.013,
        0.018,
        0.181,
        j === 4 ? aluminium : steel,
      );
    for (const s of [-1, 1]) {
      for (const x of [0.086, 0.172, 0.258, 0.344, 0.43])
        box(
          graphite,
          s * x,
          0.693,
          -2.064 + 0.181 * x * x,
          0.012,
          0.163,
          0.016,
        );
      box(graphite, s * 0.845, 0.294, 0.022, 0.086, 0.065, 1.69);
      box(steel, s * 0.884, 0.316, 0.022, 0.017, 0.012, 1.666);
    }
    rib(-0.667, 0.667, 0.404, -2.023, 0.041, 0.09, 0.099, graphite);
    rib(-0.661, 0.661, 0.411, -2.068, 0.011, 0.013, 0.099, steel);
    rib(-0.608, 0.608, 0.796, 1.943, 0.047, 0.049, -0.115, graphite);
    rib(-0.553, 0.553, 0.803, 1.976, 0.013, 0.014, -0.115, red, "light");
  }
  if (kit === 1)
    for (const s of [-1, 1]) {
      // Serrated access step under each pickup door.
      box(graphite, s * 0.827, 0.419, 0.044, 0.165, 0.065, 1.734);
      box(steel, s * 0.909, 0.431, 0.044, 0.011, 0.022, 1.706);
      for (const z of [-0.565, 0.634])
        box(steel, s * 0.691, 0.438, z, 0.314, 0.048, 0.085);
      for (let j = 0; j < 14; j++)
        box(steel, s * 0.845, 0.455, j * 0.116 - 0.706, 0.109, 0.009, 0.023);
      box(shadow, s * 0.535, 0.632, 2.347, 0.294, 0.087, 0.026);
      box(red, s * 0.535, 0.633, 2.367, 0.242, 0.028, 0.015, 0, "light");
    }
}
