import { relief } from "./trackside.js";
import { MathUtils } from "three";
const { sin, cos } = Math;
const ordinaryRows = Array.from({ length: 9 }, (_, j) => j / 8);
const beachRows = Array.from({ length: 7 }, (_, j) => j / 6);
// One linear sun texture, eight strips per lap. The centre 192 texels
// retain the road mask at 9 px/m. Sample the two cuts in the margins,
// with four texels of guard space against adjacent charts.
export const roadWidth = 192,
  stripWidth = 256;
export const snowRows = [0, 0.045, 0.086, 0.17, 0.36, 0.62, 1];
export function bankChart(i, side, row, count) {
  const x = (n) => side * (100 + (24 * n) / count);
  return [x(row), i, x(row + 1), i + 1];
}

// Interpolate on the actual cross section, including the camber and the
// water line. The last row is already submerged. Extend it under offshore
// outcrops rather than lifting the outcrops with a climbing road.
export function footing(track, i, side, bank, rows, width, x) {
  const t = Math.min(1, Math.max(0, (x - 9.29) / width));
  let j = 1;
  while (rows[j] < t) j++;
  const u = (t - rows[j - 1]) / (rows[j] - rows[j - 1]);
  const height = bank(i, j - 1).y * (1 - u) + bank(i, j).y * u;
  return (height - track.roadside(i, side * x).y) / track.at(i).u.y;
}

// Foliage, aggregate and the two triangles on either side of a joint
// all request the same positions. Only cache the two active integer rows.
export function bankGrid(build) {
  const rows = [[], []],
    keys = [-1, -1];
  return (s, n) => {
    if (!Number.isInteger(s) || !Number.isInteger(n)) return build(s, n);
    const k = s & 1;
    if (keys[k] !== s) {
      keys[k] = s;
      rows[k].length = 0;
    }
    return (rows[k][n] ??= build(s, n));
  };
}

export function makeShoulder(track, side, sectionProfile, noise) {
  const id = track.id,
    p = (s, x, y) => track.roadside(s, x, y);
  const bankWidth = (s) =>
    (id === 3 ? 26 : 18) + 5 * sin(s * 0.033) + 3 * cos(s * 0.071);

  const h = (z) =>
    1.34 * sin(z * 0.048) +
    0.86 * sin(z * 0.149) +
    0.59 +
    (id === 2 ? 1.55 : id === 4 ? 2.65 + 1.65 * sin(z * 0.037) : 0);

  const coast = id === 3 || id === 5;
  const rows = id === 3 ? snowRows : id === 5 ? beachRows : ordinaryRows;
  const beach = (s, n) => {
    // Ploughed snow piles up at the fence and tails off into the moraine.
    const v = rows[n];
    const pt = p(s, side * (9.29 + v * bankWidth(s)), -0.09);
    const seaLevel = id === 5 ? -3 : -8;
    const y = pt.y;
    pt.y =
      MathUtils.lerp(y, seaLevel - 1.3, v * v) +
      sin(v * Math.PI) *
        (0.65 * sin(s * 0.12) + 0.19 * sin(s * 0.82 + n * 1.3));
    if (id === 3 && n > 0 && n < 5) {
      const crest =
        0.92 +
        0.42 * sin(s * 0.117 + side) +
        0.26 * cos(0.032 * s) +
        0.17 * noise(s * side);
      pt.y += crest * [0, 0.76, 1, 0.52, 0.12][n];
    }
    pt.y += relief(id, sectionProfile, s, n);
    return pt;
  };
  const inland = (s, j) => {
    const v = j / 8;
    return p(
      s,
      side * (9.29 + 14.71 * v),
      -0.046 +
        v * h(s) +
        relief(id, sectionProfile, s, j) +
        sin(v * Math.PI) *
          (0.88 * sin(s * 0.083 + v * 8) + 0.25 * sin(s * 0.74 + j * 1.48)),
    );
  };
  const bank = bankGrid(coast ? beach : inland);
  return {
    bank,
    h,
    ground: (s, x) =>
      footing(track, s, side, bank, rows, coast ? bankWidth(s) : 14.71, x),
  };
}
