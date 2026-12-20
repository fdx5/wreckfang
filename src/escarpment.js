import * as T from "three";

const { sin, cos, abs, min, sqrt, PI } = Math;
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
  const sides = broad && !glacier ? 48 : 30;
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
      const spur =
        r * (0.89 + jut - fault + 0.042 * sin(phase + j * 21 + f * 17));
      const x = width * (u * spur + f * strike);
      const z = depth * (v * spur + 0.14 * f * cos(phase));
      const limit = min(1, radius / Math.max(0.001, Math.hypot(x, z)));
      const y =
        f < 0
          ? min(glacier ? -11 : -44, center.y - 5)
          : center.y + top * f * (1 - erosion * drop) + strike * x * limit;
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
