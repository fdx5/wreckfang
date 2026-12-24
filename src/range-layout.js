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
// The camera sees past the last ridge. Depth precision hangs on the near
// plane alone, so every surface can keep its true distance. Drawing the
// ranges at a shortened one put them in front of the suspended road.
export const viewRange = 4200;
export const radiusAt = (t) => 426 + 1510 * t + 680 * t * t;

// Remove the least visible cross sections first. Measure error in metres
// at the true radial spacing. Share one layout across all wedges so that
// their common edges always have identical vertices.
export function reliefRows(heights, budget) {
  const rows = Array.from({ length: rings }, (_, i) => i);
  const radii = rows.map((i) => radiusAt(i / (rings - 1)));
  const cost = new Float64Array(rings);
  function measure(i) {
    if (i <= 0 || i >= rows.length - 1) return;
    const a = rows[i - 1],
      b = rows[i + 1];
    if (b - a > 4) {
      cost[rows[i]] = Infinity;
      return;
    }
    let sum = 0,
      peak = 0;
    for (let j = a + 1; j < b; j++) {
      const t = (radii[j] - radii[a]) / (radii[b] - radii[a]);
      for (let k = 0; k < columns; k++) {
        const err =
          heights[j * columns + k] -
          (1 - t) * heights[a * columns + k] -
          t * heights[b * columns + k];
        sum += err * err;
        peak = Math.max(peak, err * err);
      }
    }
    cost[rows[i]] = (sum / columns + 0.018 * peak) * (b - a);
  }
  if (budget >= rings) return rows;
  for (let i = 1; i < rows.length - 1; i++) measure(i);
  while (rows.length > budget) {
    let best = 1;
    for (let i = 2; i < rows.length - 1; i++)
      if (cost[rows[i]] < cost[rows[best]]) best = i;
    if (!Number.isFinite(cost[rows[best]])) break;
    rows.splice(best, 1);
    measure(best - 1);
    measure(best);
  }
  return rows;
}
