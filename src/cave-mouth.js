import { caves } from "./race.js";

// Centreline stations in Echo Woods. Move both portal gantries and
// the one inside the second vault to clear the crown and the lamps.
export function echoGate(s) {
  if (s <= 1680) return s === 596 || s === 1237 || s === 1641;
  return s % 560 === 0;
}

export function caveShade(station) {
  if (station == null) return 0;
  for (const [start, end] of caves) {
    if (station < start || station >= end) continue;
    const d = Math.min(station - start, end - station);
    const t = Math.min(1, d / 34);
    return t * t * (3 - 2 * t);
  }
  return 0;
}

// The bore and the cut stone arch have different vertex counts. Zip
// the two polylines with triangles at the exact existing vertices.
// No T-junctions, and no back of an exterior scan visible between them.
export function joinPortal(bore, arch, face) {
  let i = 0,
    j = 0;
  const n = bore.length - 1,
    m = arch.length - 1;
  while (i < n || j < m) {
    const a = (i + 1) * m,
      b = (j + 1) * n;
    const u = (i * m) / n,
      v = j;
    const start = bore[i],
      end = arch[j];
    if (a <= b) i++;
    if (b <= a) j++;
    face(start, bore[i], arch[j], end, [u, (i * m) / n, j, v]);
  }
}

// The closed scan can extend below or behind its photographed face.
// Bound that return as well, after scaling and yaw, in the road frame.
export function clearPortal(bounds, side, rotation, sx, sy, sz) {
  if (!side) return 10.38 - bounds.min.y * sy;
  const u = side * Math.cos(rotation) * sx,
    v = side * Math.sin(rotation) * sz;
  const back =
    Math.min(bounds.min.x * u, bounds.max.x * u) +
    Math.min(bounds.min.z * v, bounds.max.z * v);
  return 13.35 - back;
}
