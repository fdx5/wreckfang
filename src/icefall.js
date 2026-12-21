import * as T from "three";

// Individual seracs share a flow direction, but split along different
// planes. A recessed throat, cantilevered lip and snow cornice are all
// geometry, including the underside visible from a low chase camera.
export function icefall(track, s, side, mass, r, emit) {
  const { sin, cos, PI } = Math;
  const at = (z, x, y) => track.roadside(s + z, side * Math.max(11.86, x), y);
  const flow = (r(13) - 0.5) * 3.21,
    tilt = (r(64) - 0.5) * 0.34;
  const height = 2.97 + mass * (5.91 + 4.97 * r(610));
  const width = 18 + 5.8 * r(444);
  const count = 4 + Math.floor(2 * r(279));
  const cell = width / count;

  function face(a, b, c, d, tone, scale = 0.19) {
    const u = (a.distanceTo(b) + c.distanceTo(d)) * 0.5 * scale;
    const v = (a.distanceTo(d) + c.distanceTo(b)) * 0.5 * scale;
    emit(a, b, c, d, [0, 0, u, 0, u, v, 0, v], new T.Color().setScalar(tone));
  }
  function belt(a, b, light) {
    for (let i = 0; i < a.length; i++) {
      const j = (i + 1) % a.length;
      face(
        a[i],
        a[j],
        b[j],
        b[i],
        light *
          (a.length === 12
            ? [
                0.59, 0.86, 1, 0.66, 0.39, 0.87, 1.12, 0.8, 0.59, 0.61, 0.58,
                0.62,
              ][i]
            : 0.94),
      );
    }
  }
  function seal(ring, offset, tint) {
    const center = ring
      .reduce((v, p) => v.add(p), new T.Vector3())
      .multiplyScalar(1 / ring.length);
    center.y += offset;
    for (let k = 0; k < ring.length; k += 2)
      face(center, ring[k], ring[k + 1], ring[(k + 2) % ring.length], tint);
  }
  function fringe(a, mid, b, key, h) {
    // Gravity, not the camber of the road, determines the drip direction.
    const n = 4 + Math.floor(4 * r(key + 8));
    const right = b.clone().sub(a);
    right.y = 0;
    right.normalize();
    const across = new T.Vector3(-right.z, 0, right.x);
    for (let j = 0; j < n; j++) {
      const u = (j + 0.32 + 0.34 * r(key + 12 + j)) / n;
      const p =
        u < 0.5 ? a.clone().lerp(mid, 2 * u) : mid.clone().lerp(b, 2 * u - 1);
      const radius = 0.053 + 0.137 * r(key + 24 + j);
      const length = Math.min(
        h * 0.48,
        0.32 + radius * (3.1 + 9.7 * r(key + 33 + j)),
      );
      const ring = (y, size) =>
        [right, across, right, across].map((axis, i) => {
          const q = p
            .clone()
            .addScaledVector(axis, (i > 1 ? -1 : 1) * size * radius);
          q.y += y;
          return q;
        });
      const foot = ring(0.18, 1),
        tip = ring(-length, 0.095);
      belt(foot, tip, 1.23);
      face(...foot.reverse(), 0.85);
      face(...tip, 1.14);
    }
  }
  const breaks = Array.from(
    { length: count + 1 },
    (_, j) =>
      (j - count * 0.5 + (j && j < count ? (r(217 + j) - 0.5) * 0.51 : 0)) *
      cell,
  );
  for (let j = 0; j < count; j++) {
    const key = j * 137 + 440;
    const z = (breaks[j] + breaks[j + 1]) * 0.5;
    const w = (breaks[j + 1] - breaks[j]) * 0.5;
    const depth = 4.1 + 2.3 * r(key);
    const x = 13.63 + 2.62 * r(key + 3) + 0.81 * sin(z * 0.42 + s);
    const h = height * (0.41 + 0.86 * r(key + 4)) * (1 - 0.024 * Math.abs(z));
    const pitch = (r(key + 43) - 0.5) * 0.66;
    // A split starts at the exposed rim and penetrates the column.
    // Keep its two lips close at the foot, splayed at the top.
    const fissure = 0.19 + 0.28 * r(key + 82);
    const shearAngle = (r(key + 41) - 0.5) * 1.93;
    const points = [
      [-1, 0.49],
      [-0.94, 0.14],
      [-0.76, -0.045],
      [-0.52, 0.021],
      [-0.34, -0.09],
      [-0.18, fissure],
      [0.006, -0.084],
      [0.33, 0.022 + 0.15 * r(key + 44)],
      [0.69, -0.08],
      [0.99, 0.22],
      [0.84, 0.97],
      [-0.76, 1],
    ];
    const opening = r(key + 21) ** 1.5;
    // Hold each shear plane through the height. The fissure widens
    // towards the crest; flared bases lock into the moraine below it.
    const ring = (level, spread, step, skew) =>
      points.map(([u, v], i) => {
        const t = Math.max(0, level);
        const shear = (flow + shearAngle) * t + pitch * (v - 0.5);
        // A single shear line runs through the ablation zone. Vary the
        // height of each bed without opening seams between the belts.
        const furrow = sin(6.4 * u + 1.9 * v + key) + 0.53 * sin(11 * u - key);
        const scallop =
          sin(t * PI) * (0.13 * furrow + 0.12 * (r(key + i + 76) - 0.5));
        const dz =
          z +
          (u * spread + 0.096 * t * furrow) * w +
          shear +
          (i === 6 ? 0.29 : i === 4 ? -0.14 : 0) * t;
        const split = i === 5 ? 1 : 0;
        const flake = (r(key + i + Math.floor(193 * t)) - 0.5) * t;
        const lip = (1 - v) * (step + skew * (r(key + 62 + i) - 0.5));
        const cut =
          (r(key + i + 12) - 0.5) * 0.22 +
          0.072 * furrow +
          pitch * u * 0.81 -
          (i === 5 ? 0.28 : i === 7 ? 0.09 : 0);
        const y =
          level < 0
            ? -8.8
            : level * h +
              t * h * cut +
              0.57 * h * scallop +
              tilt * dz +
              0.16 * (v - 0.5);
        return at(
          dz,
          x +
            v * depth +
            lip +
            0.36 * furrow * t +
            0.69 * flake +
            split * t * 0.81,
          y,
        );
      });
    const notch = 0.26 + 0.39 * r(key + 77);
    const base = ring(-1, 1.12, -1.27, 0.62);
    const foot = ring(0.14, 1.04, -0.51, 1.1);
    const throat = ring(notch, 1.01, -0.21 + opening * 1.29, 1.19);
    const lip = ring(notch + 0.049, 0.99, -0.31 - opening * 0.58, 1.07);
    const wall = ring(0.814 + 0.065 * r(key + 71), 0.937, 0.09, 1.41);
    const rim = ring(0.936, 0.85, -0.18, 1.12);
    const cap = ring(1, 0.52 + 0.23 * r(key + 71), 0.93, 1.18);
    // Break a cornice along the principal plane and lower one side
    // of the fracture. Keep the two sides connected below its lip.
    const splitDepth = h * (0.071 + 0.199 * r(key + 61));
    for (const edge of [wall, rim, cap]) {
      const top = edge === wall ? 0.24 : 1;
      edge[5].y -= top * splitDepth;
      edge[4].y -= top * splitDepth * 0.36;
      edge[6].y += top * splitDepth * 0.21;
      edge[9].y -= top * h * 0.102 * r(key + 74);
    }
    seal(base.slice().reverse(), -0.12, 0.27);
    belt(base, foot, 0.51);
    belt(foot, throat, 0.79);
    belt(throat, lip, 0.64 - 0.34 * opening);
    if (h > 6 && notch < 0.54) {
      const flake = ring((notch + 0.89) * 0.5, 0.97, -0.43, 1.58);
      belt(lip, flake, 0.84);
      belt(flake, wall, 1.1);
    } else belt(lip, wall, 0.94 + 0.22 * r(key + 90));
    belt(wall, rim, 1.25);
    belt(rim, cap, 1.49);
    seal(cap, 0.19 + 0.073 * h * r(key + 2), 1.3);
    // Rubble collects near either end of the wall, where the top has
    // broken away. A flared base and shear face replace vertical ends.
    if (j === 0 || j === count - 1) {
      const sign = j === 0 ? -1 : 1;
      const debris = (level, rad, shift) =>
        Array.from({ length: 6 }, (_, i) => {
          const a = (i * PI) / 3 + 0.18,
            offset = cos(a) * w * rad;
          return at(
            z + sign * (w * 0.94 + shift) + offset,
            x + 0.36 + sin(a) * rad * 1.97,
            level < 0
              ? -5.3
              : level *
                  h *
                  (0.25 + 0.17 * r(key + 88)) *
                  (1 - 0.38 * sign * cos(a) + 0.19 * sin(a * 2)),
          );
        });
      const base = debris(-1, 1.61, 0.67),
        ledge = debris(0.68, 1.19, 0.16),
        top = debris(1, 0.68, -0.19);
      seal(base.slice().reverse(), -0.16, 0.44);
      belt(base, ledge, 0.71);
      belt(ledge, top, 1.29);
      seal(top, 0.16, 1.24);
    }
    if (j === 1 || (j === count - 1 && h > 6.4))
      fringe(lip[6], lip[7], lip[8], key + 81, h);
    // Leaning slabs broken off the exposed front. These intersect the
    // buried toe, while the openings behind them remain real gaps.
    const split = r(key + 32) > 0.47;
    const tall = split
      ? h * (0.52 + 0.43 * r(key + 49))
      : Math.min(3.1, h * (0.19 + 0.17 * r(key + 27)));
    const lean = (r(key + 28) - 0.5) * 1.74;
    const half = split ? 0.24 * w : (0.49 + 0.52 * r(key + 72)) * w;
    const front = x - 0.79 - 1.06 * r(key + 46);
    const shell = (level, rad, shift) =>
      Array.from({ length: 6 }, (_, i) => {
        const angle = (i * PI) / 3 + 0.41;
        const along = cos(angle) * half * rad;
        return at(
          z + along + shift + (split ? -0.41 : 0.18) * w,
          front + sin(angle) * rad * (0.62 + 0.76 * r(key + 22)),
          level < 0 ? -3.8 : tall * (level + 0.32 * cos(angle + 0.42) * level),
        );
      });
    const lower = shell(-1, 1, 0),
      upper = shell(0.84, 0.91, lean * 0.7),
      tip = shell(1, 0.46, lean);
    seal(lower.slice().reverse(), -0.07, 0.36);
    belt(lower, upper, 0.69);
    belt(upper, tip, 1.22);
    seal(tip, 0.13, 1.27);
  }
}

// Approximate the visible sky at shared ice corners before refining them.
// A single metre grid per strip covers both sides of the road. Integrate
// eight horizons once at load time and carry the shading in vertex colour.
const horizons = [1, 129, 128, 127, -1, -129, -128, -127];
export function shadeIce({ joints, colors }) {
  if (!joints?.size) return;
  let x0 = Infinity,
    z0 = Infinity;
  for (const p of joints.keys()) {
    x0 = Math.min(x0, p.x);
    z0 = Math.min(z0, p.z);
  }
  const field = new Float32Array(128 * 128).fill(-Infinity);
  const index = (p) => {
    const x = Math.round(p.x - x0) + 6,
      z = Math.round(p.z - z0) + 6;
    return x < 122 && z < 122 ? x + z * 128 : -1;
  };
  for (const p of joints.keys()) {
    const k = index(p);
    if (k >= 0 && field[k] < p.y) field[k] = p.y;
  }
  for (const [p, indices] of joints) {
    const k = index(p);
    if (k < 0) continue;
    let cover = 0;
    for (const step of horizons) {
      const slope = Math.max(
        0,
        field[k + step] - p.y - 0.24,
        (field[k + 2 * step] - p.y - 0.31) * 0.5,
        (field[k + 3 * step] - p.y - 0.39) * 0.333,
        (field[k + 5 * step] - p.y - 0.46) * 0.2,
      );
      cover += slope / (slope + 1.4);
    }
    const roof = Math.min(1, Math.max(0, field[k] - p.y - 0.33) * 0.35);
    const ao = Math.min(0.61, cover * 0.094 + roof * 0.092);
    for (const i of indices) {
      colors[i * 3] *= 1 - ao;
      colors[i * 3 + 1] *= 1 - 0.87 * ao;
      colors[i * 3 + 2] *= 1 - 0.71 * ao;
    }
  }
}
