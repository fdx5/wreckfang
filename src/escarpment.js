import * as T from "three";
import { tessellation } from "./device.js";

const { sin, cos, abs, min, sqrt, PI } = Math;
const hash = (x, y, z) => {
  const v = sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return v - Math.floor(v);
};
// Trilinear value noise in metres, from -1 to 1.
function lumps(x, y, z) {
  const i = Math.floor(x),
    j = Math.floor(y),
    k = Math.floor(z);
  const s = (t) => t * t * (3 - 2 * t);
  const u = s(x - i),
    v = s(y - j),
    w = s(z - k);
  let sum = 0;
  for (let a = 0; a < 2; a++)
    for (let b = 0; b < 2; b++)
      for (let c = 0; c < 2; c++)
        sum +=
          hash(i + a, j + b, k + c) *
          (a ? u : 1 - u) *
          (b ? v : 1 - v) *
          (c ? w : 1 - w);
  return 2 * sum - 1;
}
const edge = (t) => Math.sign(t) * abs(t) ** 0.68;

// Large cliff scans stretched to fill a wall repeat the same overhang.
// Instead build a closed outcrop, with a common bedding plane across
// spurs and eroded joints. Smaller, unscaled scans remain at the toe.
export function escarpment(track, matrix, bounds, emit) {
  const size = bounds.getSize(new T.Vector3());
  const glacier = track.id === 3;
  const broad = size.x > 13;
  const scale = new T.Vector3().setFromMatrixScale(matrix);
  const height = size.y * scale.y;
  if (height < (glacier ? 8 : broad ? 21 : 8.6)) return false;
  const center = new T.Vector3().setFromMatrixPosition(matrix);
  let clearance = Infinity;
  for (let i = 0; i < track.length; i += 5) {
    const { x, z } = track.frames[i].p;
    clearance = min(clearance, (center.x - x) ** 2 + (center.z - z) ** 2);
  }
  // Keep the whole footprint inside a safe disc, even at hairpins.
  const radius = sqrt(clearance) - 14;
  if (radius < 5) return false;
  const phase = center.x * 0.117 + center.z * 0.094;
  const axis = Math.atan2(matrix.elements[2], matrix.elements[0]);
  const width = min(
    radius,
    size.x * scale.x * ((glacier ? 0.87 : 0.62) + 0.12 * sin(phase)),
  );
  const depth = min(radius * 0.83, size.z * scale.z * (glacier ? 0.91 : 0.81));
  // Desktop outcrops carry enough faces for ledges and broken blocks.
  const fine = tessellation.fine && !glacier;
  const sides = fine ? (broad ? 80 : 52) : broad && !glacier ? 48 : 30;
  const top =
    height * (glacier ? 0.72 + 0.14 * cos(phase) : 0.92 + 0.085 * sin(phase));
  const strike = 0.18 * sin(phase * 3.1);
  const ledge = 0.44 + 0.14 * sin(phase * 1.39);
  const steps = glacier
    ? [
        [-0.4, 1.24],
        [0.22, 1.09],
        [ledge, 0.97],
        [ledge + 0.05, 0.78],
        [ledge + 0.09, 0.84],
        [0.84, 0.79],
        [0.94, 0.73],
        [0.985, 0.41],
        [1, 0],
      ]
    : [
        [-0.4, 1.24],
        [0.14, 1.1],
        [ledge - 0.09, 0.89],
        [ledge - 0.025, 0.86],
        [ledge, 0.77],
        [ledge + 0.03, 0.81],
        [0.7, 0.72],
        [0.745, 0.61],
        [0.78, 0.66],
        [0.93, 0.61],
        [0.98, 0.52],
        [1, 0.29],
        [1.02, 0],
      ];
  if (fine) {
    // Beds of uneven thickness: harder ones stand proud of the softer.
    const beds = [steps[0], steps[1]];
    for (let k = 2; k < steps.length; k++) {
      const [f, r] = steps[k - 1],
        [g, q] = steps[k];
      const cuts = Math.max(1, Math.round((g - f) / 0.055));
      for (let n = 1; n < cuts; n++) {
        const t = (n + 0.3 * (hash(phase, k, n) - 0.5)) / cuts;
        const proud = (hash(n, phase, k) - 0.5) * 0.075;
        beds.push([f + (g - f) * t, r + (q - r) * t + proud]);
      }
      beds.push(steps[k]);
    }
    steps.splice(0, steps.length, ...beds);
  }
  const columns = [];
  for (let i = 0; i < sides; i++) {
    const a = (2 * PI * i) / sides;
    const groove = Math.max(0, cos(7 * a + phase + sin(3 * a + phase))) ** 4;
    const jut =
      0.12 * sin(4 * a + phase) +
      0.083 * cos(9 * a - phase) +
      0.046 * sin(13 * a + phase);
    // Offset the rim on either side of the fault, with deeper cuts
    // in the hard ice and a blunter profile for sandstone.
    const drop = glacier
      ? 0.153 * groove + 0.084 * sin(3 * a + phase) + 0.045 * cos(6 * a - phase)
      : 0.11 * groove + 0.048 * sin(5 * a + phase) + 0.067 * cos(2 * a - phase);
    columns.push({ u: edge(cos(a)), v: edge(sin(a)), groove, jut, drop });
  }
  let previous;
  for (const [f, r] of steps) {
    const ring = columns.map(({ u, v, groove, jut, drop }, j) => {
      const erosion = min(1, r * 2.7);
      const fault = groove * (glacier ? 0.34 : 0.23);
      let crest = 0;
      let rough = 0.042 * sin(phase + j * 21 + f * 17);
      if (fine) {
        const px = center.x + width * u,
          pz = center.z + depth * v,
          py = top * f;
        // Terraced noise breaks into blocks rather than soft dunes.
        const block = lumps(px * 0.21, py * 0.17, pz * 0.21) * 3;
        const shelf = Math.floor(block) + min(1, (((block % 1) + 1) % 1) * 2.4);
        rough = 0.066 * shelf + 0.085 * lumps(px * 0.53, py * 0.44, pz * 0.53);
        // Split the summit into separate heads instead of one dome.
        const split = Math.floor(lumps(px * 0.16, 3.7, pz * 0.16) * 4) / 4;
        crest =
          top *
          Math.max(0, f - 0.55) *
          (0.42 * split + 0.16 * lumps(px * 0.47, py * 0.2, pz * 0.47));
      }
      const spur = r * (0.89 + jut - fault + rough);
      const x = width * (u * spur + f * strike);
      const z = depth * (v * spur + 0.14 * f * cos(phase));
      const limit = min(1, radius / Math.max(0.001, Math.hypot(x, z)));
      const y =
        f < 0
          ? min(glacier ? -11 : -44, center.y - 5)
          : center.y +
            top * f * (1 - erosion * drop) +
            strike * x * limit +
            crest;
      return new T.Vector3(
        center.x + (x * cos(axis) - z * sin(axis)) * limit,
        y,
        center.z + (x * sin(axis) + z * cos(axis)) * limit,
      );
    });
    if (!previous) {
      const underside = center.clone();
      underside.y = ring[0].y - 0.3;
      for (let j = 0; j < sides; j += 2)
        emit(underside, ring[j], ring[j + 1], ring[(j + 2) % sides]);
    } else if (r === 0) {
      // Share one summit and pair adjacent facets, avoiding a second
      // triangle with two coincident corners at the top of each face.
      for (let j = 0; j < sides; j += 2)
        emit(ring[0], previous[(j + 2) % sides], previous[j + 1], previous[j]);
    } else
      for (let j = 0; j < sides; j++) {
        const k = (j + 1) % sides;
        emit(previous[j], ring[j], ring[k], previous[k]);
      }
    previous = ring;
  }
  return true;
}
