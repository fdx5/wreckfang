import { MathUtils } from "three";
const { sin, cos, min, max, abs } = Math;
const hash = (n) => abs(sin(n * 131.38 + 49.64) * 26841.5) % 1;
const metal = [-10, 0, -10, 1];
const steel = 0x4d555a,
  edge = 0x959992,
  oxide = 0xa44822;

// One continuous shoulder profile per side. Sample in metres so cut ends
// and benches share vertices across the scenery chunk boundaries.
export function cutProfile(track, spans) {
  const { id, length } = track;
  const profiles = [new Float32Array(length + 1), new Float32Array(length + 1)];
  const cuts = new Map();
  for (let start = 132; start < length - 170; start += 80) {
    const seed = start + id * 313;
    const side = id === 5 ? 1 : hash(seed) > 0.5 ? 1 : -1;
    const width = 36 + 4 * Math.floor(hash(seed + 1) * 8);
    const end = start + width;
    if (spans.some(([a, b]) => end >= a - 4 && start <= b + 4)) continue;
    let valid = true;
    for (let s = start - 3; s <= end + 3; s++) {
      const f = track.at(s);
      if (
        f.k * side > 0.016 ||
        f.cave ||
        f.gap ||
        f.ramp ||
        f.landing ||
        f.deck ||
        f.works ||
        f.loop
      ) {
        valid = false;
        break;
      }
    }
    if (!valid) continue;
    const height =
      [5.1, 2.5, 3.4, 3.9, 4.8, 3.2][id] * (0.69 + 0.65 * hash(seed + 3));
    const data = profiles[side > 0 ? 1 : 0];
    for (let s = start; s <= end; s++) {
      const envelope = MathUtils.smoothstep(min(s - start, end - s), 0, 12);
      data[s] =
        height *
        envelope *
        (1 + 0.16 * sin(s * 0.219) + 0.073 * cos(s * 0.568) + 0.06 * hash(s));
    }
    if (id === 1 || hash(seed + 73) > 0.31)
      cuts.set(start, { side, width, height });
  }
  return { profiles, cuts };
}

// Toe, a steep excavated face, a broken bench, and a second receding ledge.
const frost = [0, 0.024, 0.35, 0.95, 1.32, 0.69, 0],
  shore = [0, 0.58, 1, 0.91, 1.25, 0.74, 0],
  upland = [0, 0.29, 0.98, 1.02, 0.88, 1.36, 1.11, 0.69, 0];
export function relief(id, profile, s, j) {
  const rise = profile[s];
  if (!rise) return 0;
  const layers = id === 3 ? frost : id === 5 ? shore : upland;
  return (
    rise *
    layers[j] *
    (1 + 0.096 * sin(0.47 * s + 2.8 * j) + 0.061 * cos(0.17 * s - j))
  );
}

export function engineering(
  track,
  profile,
  { p, quad, slab, plain, light, meshWire },
) {
  // Extruded steel section in a local plane. Exposed webs and flanges
  // have independent normals even on the inverted part of the track.
  function beam(point, x, y, X, Y, width, depth, color) {
    const scale = (width * 0.5) / Math.hypot(X - x, Y - y);
    const a = (y - Y) * scale,
      b = (X - x) * scale;
    const path = [
      [x + a, y + b],
      [X + a, Y + b],
      [X - a, Y - b],
      [x - a, y - b],
    ];
    const front = path.map(([x, y]) => point(x, y, -depth / 2));
    const back = path.map(([x, y]) => point(x, y, depth / 2));
    quad(plain, ...front, metal, color);
    quad(plain, ...back, metal, color);
    for (const j of [0, 2])
      quad(
        plain,
        front[j],
        front[j + 1],
        back[j + 1],
        back[j],
        metal,
        j ? steel : edge,
      );
  }
  function portal(s) {
    for (const side of [-1, 1]) {
      const plane = (x, y, z) => p(s + z, x * side, y);
      const post = (x, y, X, Y, w, d, col) =>
        beam(plane, x, y, X, Y, w, d, col);
      slab(s, side * 9.46, -1.34, 1.59, 2.96, 1.47, steel);
      slab(s, side * 9.46, 1.5, 1.72, 0.18, 1.62, oxide);
      post(9.33, 1.65, 9.33, 6.49, 0.64, 0.82, oxide);
      post(9.33, 6.3, 5.63, 9.45, 0.7, 0.82, oxide);
      post(5.83, 9.38, 0, 9.38, 0.58, 0.82, steel);
      post(9.72, 2.2, 10.54, 7.11, 0.29, 0.55, edge);
      post(10.6, 7, 6.03, 10.87, 0.33, 0.55, edge);
      post(6.21, 10.8, 0, 10.8, 0.32, 0.55, edge);
      for (let j = 0; j < 4; j++)
        post(
          j * 1.5,
          j % 2 ? 10.78 : 9.4,
          (j + 1) * 1.5,
          j % 2 ? 9.4 : 10.78,
          0.17,
          0.33,
          oxide,
        );
      post(9.34, 6.36, 8.51, 8.75, 0.27, 0.46, steel);
      post(8.51, 8.75, 6.69, 8.65, 0.27, 0.46, steel);
      post(8.93, 4.31, 5.01, 9.17, 0.23, 0.42, steel);
      slab(s, side * 4.18, 8.71, 2.61, 0.46, 1.01, 0x282b2d);
      quad(
        light,
        plane(3.04, 8.7, -0.48),
        plane(5.31, 8.7, -0.48),
        plane(5.31, 8.7, 0.47),
        plane(3.04, 8.7, 0.47),
        undefined,
        0xffce87,
      );
      quad(
        light,
        plane(9.11, 3, -0.415),
        plane(9.57, 3, -0.415),
        plane(9.57, 3.21, -0.415),
        plane(9.11, 3.21, -0.415),
        undefined,
        0xff4622,
      );
    }
  }
  function retaining(s, { width, side, height }) {
    const cap = id === 3 ? 0xf6faff : 0xbeb9a8;
    const base = [0xa2846c, 0x93918b, 0x797b6c, 0x849196, 0x838172, 0xafa99b][
      id
    ];
    const offset = id === 3 ? 10.31 : 10.68;
    for (let i = 8; i < width - 8; i += 4) {
      const a = s + i,
        b = a + 4;
      const h =
        0.72 + height * 0.54 * min(1, (i - 4) / 10, (width - i - 8) / 10);
      const at = (z, y, x = 0) => p(z, side * (offset + 0.16 * y + x), y);
      const face = (u, v, l, r, x, color, mat = plain) =>
        quad(
          mat,
          at(u, l, x),
          at(v, l, x),
          at(v, r, x),
          at(u, r, x),
          [10000 + u, 3 + l, 10000 + v, 3 + r],
          color,
        );
      face(a, b, -1, h, 0, base);
      if (id !== 1 && h > 1.29) {
        // A drainage outlet with a recessed throat and a rusted collar.
        const pipe = (j, r, depth) =>
          at(
            a + 2.13 + r * cos((j * Math.PI) / 4),
            0.86 + r * sin((j * Math.PI) / 4),
            depth,
          );
        for (let j = 0; j < 8; j++) {
          quad(
            plain,
            pipe(j, 0.122, -0.02),
            pipe(j + 1, 0.122, -0.02),
            pipe(j + 1, 0.087, -0.083),
            pipe(j, 0.087, -0.083),
            metal,
            0x795239,
          );
          quad(
            plain,
            pipe(j, 0.087, -0.083),
            pipe(j + 1, 0.087, -0.083),
            pipe(j + 1, 0.081, -0.021),
            pipe(j, 0.081, -0.021),
            metal,
            0x292621,
          );
        }
        face(a + 2.045, a + 2.215, 0.775, 0.945, -0.017, 0x161718);
        if (meshWire && height > 2.85 && i >= 16 && i + 18 <= width) {
          // Rockfall net, angled uprights, continuous top tension cable.
          const post = (z, up, shift = 0) =>
            at(z, h + 0.06 + up, 0.13 - 0.314 * up + shift);
          const span = 1.36 + 0.24 * hash(s);
          quad(
            meshWire,
            post(a, 0),
            post(b, 0),
            post(b, span),
            post(a, span),
            [0, 0, 3.4, 1.21],
          );
          beam(post, a, 0, a, span + 0.085, 0.099, 0.107, steel);
          if (i + 22 > width)
            beam(post, b, 0, b, span + 0.085, 0.099, 0.107, steel);
          beam(post, a, span, b, span, 0.049, 0.059, edge);
          beam(post, a, 0.49, a + 0.57, 0, 0.069, 0.058, oxide);
          slab(
            a,
            side * (offset + 0.16 * h + 0.12),
            h,
            0.29,
            0.143,
            0.277,
            steel,
          );
        }
      }
      face(a, b, 0.12, 0.46, -0.014, 0x4c4a40);
      face(a, b, h - 0.12, h + 0.06, -0.06, cap);
      quad(
        plain,
        at(a, h + 0.06, -0.06),
        at(b, h + 0.06, -0.06),
        at(b, h + 0.06, 1),
        at(a, h + 0.06, 1),
        undefined,
        cap,
      );
      for (const z of [a, b])
        quad(
          plain,
          at(z, -0.47),
          at(z, h + 0.06, -0.06),
          at(z, h + 0.06, 1),
          at(z, -0.47, 1),
          undefined,
          base,
        );
      face(a, a + 0.073, 0.12, h, -0.03, 0x383636);
      const brace = (z, y, x) => at(z, y, x - 0.12);
      beam(
        brace,
        a + 0.15,
        0.07,
        a + 0.15,
        h,
        0.26,
        0.24,
        id === 1 ? oxide : steel,
      );
      if (id === 1) {
        for (let j = 0; j < 2; j++) {
          const y = 0.87 + 0.52 * j;
          for (let n = 0; n < 6; n++) {
            const v = (k) =>
              at(
                k,
                y + 0.204 * cos((n * Math.PI) / 3),
                -0.41 + 0.204 * sin((n * Math.PI) / 3),
              );
            const u = (k) =>
              at(
                k,
                y + 0.204 * cos(((n + 1) * Math.PI) / 3),
                -0.41 + 0.204 * sin(((n + 1) * Math.PI) / 3),
              );
            quad(plain, v(a), v(b), u(b), u(a), metal, j ? 0xb45a2a : 0x8b9088);
          }
        }
      } else {
        for (const z of [a + 1.14, b - 0.89]) {
          const y = 0.67 * h;
          const wd = 0.08 + hash(z) * 0.24;
          quad(
            plain,
            at(z - wd, 0.46, -0.019),
            at(z + 0.1, 0.46, -0.019),
            at(z + 0.19, y, -0.019),
            at(z - wd * 0.63, y, -0.019),
            undefined,
            0x635b4c,
          );
          slab(
            z,
            side * (offset + 0.16 * y - 0.074),
            y - 0.18,
            0.21,
            0.36,
            0.39,
            steel,
          );
          slab(
            z,
            side * (offset + 0.16 * y - 0.216),
            y - 0.066,
            0.134,
            0.132,
            0.132,
            0x988065,
          );
        }
      }
    }
  }
  const { id, stunt } = track;
  return (i, feature) => {
    const cut = profile.cuts.get(i);
    if (cut) retaining(i, cut);
    if (!stunt) return;
    const d = i - stunt.start;
    if (feature.deck) {
      if (d >= 0 && d <= stunt.span && d % 36 === 0) portal(i);
      if (d % 12 === 0 && d + 12 <= stunt.span + 64) {
        for (const side of [-1, 1]) {
          const plane = (z, y, x) => p(i + z, side * (9.48 + x), y);
          beam(plane, 0, 1.08, 6, 2.64, 0.16, 0.17, edge);
          beam(plane, 6, 2.64, 12, 1.08, 0.16, 0.17, edge);
          for (let j = 0; j < 12; j += 4)
            beam(plane, j, 2.64, j + 4, 2.64, 0.18, 0.21, steel);
          slab(i + 6, side * 9.48, 0.9, 0.31, 1.91, 0.36, oxide);
          slab(i, side * 9.48, 0.9, 0.23, 1.81, 0.28, steel);
        }
      }
    } else if (feature.ramp && d % 6 === 0) {
      for (const side of [-1, 1]) {
        slab(i, side * 9.72, -1, 0.59, 3.42, 0.64, steel);
        slab(i, side * 9.72, 1.65, 0.65, 0.58, 0.72, oxide);
        const at = (x, y) => p(i - 0.37, side * x, y);
        quad(
          light,
          at(9.48, 1.78),
          at(9.96, 1.78),
          at(9.96, 2.1),
          at(9.48, 2.1),
          undefined,
          0xff8f28,
        );
      }
    }
    if (stunt.gap && (d === stunt.gap || d === -1)) {
      const s = i + (d > 0 ? 0.57 : -0.57);
      slab(s, 0, -2.18, 21.4, 2.14, 1.14, steel);
      for (const y of [-2.23, -0.48]) slab(s, 0, y, 21.55, 0.24, 1.55, oxide);
      for (let x = -10; x <= 10; x += 2) slab(s, x, -2, 0.16, 1.6, 1.36, edge);
      for (const side of [-1, 1]) {
        slab(s, side * 7, -26, 2.13, 24, 2.2, 0x908e82, [0, 0, 1, 1]);
        slab(s, side * 7, -3, 3.41, 0.91, 2.6, 0xb4ac96, [0, 0, 1, 1]);
        beam(
          (x, y, z) => p(s + z, side * x, y),
          7,
          -7,
          2,
          -2,
          0.59,
          0.85,
          steel,
        );
      }
    }
  };
}
