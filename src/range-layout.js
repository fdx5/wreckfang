// A full turn of elevation samples followed by a finer RG lighting field.
// The last meridian wraps to column zero, so there is no duplicate seam.
export const columns = 512,
  rings = 80,
  lightWidth = 1536,
  lightHeight = 384;
export const rangeNames = [
  "zion",
  "wasatch",
  "yosemite",
  "rainier",
  "glacier",
  "kauai",
];
export const sunlight = [
  [0.44, 0.268, -0.857],
  [0.842, 0.48, 0.246],
  [0.792, 0.15, 0.592],
  [-0.62, 0.51, -0.59],
  [0.46, 0.41, -0.813],
  [-0.64, 0.46, -0.44],
];
export const radiusAt = (t) => 426 + 1510 * t + 680 * t * t;
