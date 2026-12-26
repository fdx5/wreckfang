import { tablet } from "./device.js";

const { abs, sin, cos, max, PI } = Math;
const noise = (i) => abs(sin(i * 31.223 + 4.72) * 47813.7) % 1;

// The hillside over a portal: a broken bank that leans back from the
// concrete, with scanned ledges bedded in it. A flat sheet reads as a dome.
function brow(s, sign, p, quad, wall, rocks) {
  const count = tablet ? 24 : 64,
    rings = tablet ? 4 : 11;
  const face = (k, n) => {
    const a = (n * PI) / count,
      r = k / rings;
    const rough =
      sin(a * 9 + s) * 0.5 +
      sin(a * 23 + r * 7) * 0.3 +
      sin(a * 51 - r * 13) * 0.2;
    const step =
      noise(Math.floor(a * 11 + r * 2.4) * 7 + Math.floor(r * 5)) - 0.5;
    const crest = 0.82 + 0.13 * sin(a * 5 + s * 0.7) + 0.1 * sin(a * 13);
    // A squared arch follows the concrete frame at its inner edge.
    const c = cos(a),
      square = 1 / max(abs(c) ** 5 + sin(a) ** 5, 1e-4) ** 0.2;
    const x = 9.75 * c * square * (1 + 0.95 * r),
      h = 8.1 * sin(a) * square * (1 + 0.95 * r * crest);
    return p(
      s - sign * (6.5 * r ** 1.25 + r * (1.1 * rough + 1.5 * step)),
      x + r * 0.6 * rough,
      h - 0.3 + r * (0.55 * rough + 0.5 * step),
    );
  };
  const rows = Array.from({ length: rings + 1 }, (_, k) =>
    Array.from({ length: count + 1 }, (_, n) => face(k, n)),
  );
  for (let k = 0; k < rings; k++)
    for (let n = 0; n < count; n++)
      quad(
        wall,
        rows[k][n],
        rows[k + 1][n],
        rows[k + 1][n + 1],
        rows[k][n + 1],
        [
          k * (1.9 / rings),
          n * (7.6 / count),
          (k + 1) * (1.9 / rings),
          (n + 1) * (7.6 / count),
        ],
      );
  for (const side of [-1, 1])
    for (let layer = 0; layer < 4; layer++) {
      const seed = s + side * 93 + layer * 17;
      rocks.add(
        "crag",
        s - sign * (0.4 + noise(seed) * 1.6),
        side * (14.2 + noise(seed + 8) * 2.4),
        -2 + layer * 3.3,
        -side * 1.56 + 0.3 * (noise(seed + 4) - 0.5),
        1.1 + noise(seed + 51) * 0.5,
        1.2 + noise(seed + 98) * 0.6,
        1.1,
      );
    }
  // Ledges above the lintel stand clear of trucks and the chase camera.
  for (let j = -2; j <= 2; j++) {
    const seed = s + j * 71;
    rocks.add(
      "crag",
      s - sign * (0.7 + noise(seed) * 0.8),
      j * 4.6,
      9.5 - 0.35 * abs(j) + 0.7 * noise(seed + 97),
      noise(seed + 76) * 0.5,
      1.4,
      0.7 + noise(seed + 38) * 0.35,
      tablet ? 1.1 : 0.55,
    );
    rocks.add(
      "crag",
      s - sign * (4 + noise(seed + 3) * 1.5),
      j * 5.9,
      14.2 - 0.5 * abs(j) + noise(seed + 44) * 1.3,
      noise(seed + 11) * 0.5,
      1.9,
      1.4 + noise(seed + 29) * 0.8,
      1.9,
    );
  }
}

// Recessed rockfall galleries on the ridge road. Interpolate each short span
// along the same banked centreline as the wheels.
export function gallery(i, p, slab, quad, mat, lens, wall, rocks) {
  const t = i % 610;
  const portal = t === 0 || t === 71;
  const at = (j, x, h) => p(i + j, x, h);
  const rail = (x, y, u, v, color, material = mat, lining = false) =>
    quad(
      material,
      at(0, x, y),
      at(1, x, y),
      at(1, u, v),
      at(0, u, v),
      lining
        ? [5000 + i, y, 5001 + i, v]
        : [i * 0.2, y * 0.18, (i + 1) * 0.2, v * 0.18],
      color,
    );
  if (portal) brow(i + (t ? 1 : 0), t ? 1 : -1, p, quad, wall, rocks);
  for (const s of [-1, 1]) {
    const profile = [
      [9.65, 0],
      [9.65, 4.24],
      [9.25, 5.41],
      [8.15, 6.61],
      [6.1, 7.39],
      [3, 7.84],
      [0, 8],
    ];
    for (let j = 1; j < profile.length; j++) {
      const [x, h] = profile[j - 1],
        [u, v] = profile[j];
      const rib = i % 6 === 0 || portal;
      rail(s * x, h, s * u, v, rib ? 0x323238 : 0x807d79, mat, true);
      if (rib) {
        const a = i % 610 === 71 ? 1 : 0;
        quad(
          mat,
          at(a, x * s, h),
          at(a, u * s, v),
          at(a, u * s * 0.97, v * 0.96),
          at(a, x * s * 0.97, h * 0.96),
          undefined,
          0x292932,
        );
        rail(s * x * 0.97, h * 0.96, s * u * 0.97, v * 0.96, 0x494346);
      }
      if (portal) {
        const front = t === 0 ? -0.16 : 1.16;
        quad(
          mat,
          at(front, x * s, h),
          at(front, u * s, v),
          at(front, u * s * 1.083, v * 1.08),
          at(front, x * s * 1.083, h * 1.08),
          undefined,
          0x454348,
        );
        quad(
          lens,
          at(front * 1.01, x * s * 1.017, h * 1.017),
          at(front * 1.01, u * s * 1.017, v * 1.017),
          at(front * 1.01, u * s * 1.024, v * 1.024),
          at(front * 1.01, x * s * 1.024, h * 1.024),
          undefined,
          0xff8926,
        );
      }
    }
    for (let j = 0; j < 4; j++)
      rail(9.26 * s, 3.03 + j * 0.15, 9.26 * s, 3.12 + j * 0.15, 0x362d2b);
    rail(9.29 * s, 1.42, 9.29 * s, 1.61, 0xc49151);
    rail(9.29 * s, 1.62, 9.29 * s, 1.74, 0xded3a1);
    // Close the channel behind the luminaires. The reflector edges
    // and the dark gap between fittings read separately at a low angle.
    rail(5.87 * s, 6.98, 5.87 * s, 7.17, 0x17191c);
    if (!tablet) {
      rail(5.48 * s, 7.24, 5.48 * s, 6.93, 0x55555c);
      rail(5.47 * s, 6.92, 5.94 * s, 6.86, 0x202126);
      if (i % 6 < 4) {
        rail(5.46 * s, 6.91, 5.55 * s, 6.94, 0xb1a99c);
        rail(5.88 * s, 6.87, 5.96 * s, 6.84, 0xb1a99c);
      }
    }
    if (i % 6 < 4) rail(5.53 * s, 6.9, 5.88 * s, 6.84, 0xf8e6bf, lens);
    if (i % 6 === 0) {
      slab(i, 9.21 * s, 1.28, 0.19, 0.81, 0.25, 0x151618);
      quad(
        lens,
        at(-0.135, 9.08 * s, 1.45),
        at(-0.135, 9.29 * s, 1.45),
        at(-0.135, 9.29 * s, 1.97),
        at(-0.135, 9.08 * s, 1.97),
        undefined,
        0xff7e24,
      );
      if (!tablet) {
        // Steel brackets for the service conduits and a recessed emergency
        // cabinet every fourth bay, clear of the road collision envelope.
        slab(i + 0.38, 9.21 * s, 2.91, 0.21, 0.81, 0.094, 0x77787b);
        if (i % 24 === 0) {
          slab(i + 2.5, 9.46 * s, 0.86, 0.26, 2.08, 1.44, 0x232327);
          slab(i + 2.5, 9.3 * s, 0.98, 0.12, 1.82, 1.2, 0xb93420);
          slab(i + 2.5, 9.22 * s, 1.68, 0.07, 0.78, 0.84, 0x242831);
          slab(i + 2.5, 9.16 * s, 1.52, 0.08, 0.044, 0.49, 0xb6b7b9);
          slab(i + 2.5, 9.27 * s, 2.79, 0.43, 0.126, 1.47, 0x14171d);
          quad(
            lens,
            at(2.02, 9.14 * s, 2.66),
            at(2.98, 9.14 * s, 2.66),
            at(2.98, 9.14 * s, 2.75),
            at(2.02, 9.14 * s, 2.75),
            undefined,
            0xffdfbb,
          );
        }
      }
      slab(i, 9.47 * s, 0.14, 0.46, 4.01, 0.41, 0x373538);
    }
    if (portal) {
      const a = t === 0 ? -0.38 : 1.38;
      slab(i + a, 10.65 * s, -0.61, 2.3, 7.41, 0.99, 0x55505a);
      slab(i + a, 10 * s, 0.21, 0.74, 4.22, 1.16, 0x231e1e);
      for (let j = 0; j < 6; j++)
        slab(i + a, 10 * s, 0.24 + j * 0.71, 0.751, 0.341, 1.18, 0xf49115);
    }
  }
}
