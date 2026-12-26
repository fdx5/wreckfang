import * as T from "three";
import { tessellation } from "./device.js";

export const trim = 0x171920,
  rubber = 0x101014,
  steel = 0x767e86,
  chrome = 0xd2d7de,
  glass = 0x192936;
export const sides = [-1, 1];
const up = new T.Vector3(0, 1, 0);
const rotation = new T.Quaternion(),
  axis = new T.Vector3();
const parts = new Map();
// Cache only unit primitives. Bake a single indexed body and an optional
// tail of fine details. Movement pivots travel with the vertices.
function unit(key, build) {
  if (!parts.has(key)) parts.set(key, build());
  return parts.get(key);
}
// Insert one interpolated section between each pair of stations. The original
// stations stay in place, so neighbouring panels still share their seams.
export function refine(rows) {
  const at = (j) => rows[Math.max(0, Math.min(rows.length - 1, j))];
  const result = [];
  for (let j = 0; j < rows.length; j++) {
    result.push(rows[j]);
    if (j === rows.length - 1) break;
    result.push(
      rows[j].map((b, i) =>
        b.map((v, k) => {
          const c = at(j + 1)[i][k],
            a = at(j - 1)[i][k],
            d = at(j + 2)[i][k];
          // Limit the overshoot beside a crease such as a bumper return.
          const bulge = (v + c - a - d) / 16,
            limit = Math.abs(c - v) * 0.12 + 0.004;
          return (v + c) / 2 + Math.max(-limit, Math.min(limit, bulge));
        }),
      ),
    );
  }
  return result;
}

export function builder(spec) {
  const positions = [],
    normals = [],
    colors = [],
    finish = [],
    motion = [],
    uv = [],
    solid = [],
    fine = [],
    distant = [];
  let indices = solid,
    pivot = [0, 0, 0];
  const rgb = new T.Color(),
    p = new T.Vector3(),
    n = new T.Vector3();
  const detail = (yes = true) => (indices = yes ? fine : solid);
  const curved = spec && !spec.heavy;
  const overhang = curved ? spec.length * 0.5 : 0;
  const sweep = curved
    ? (spec.height < 1.36 ? 0.174 : spec.height < 1.61 ? 0.143 : 0.087) /
      (spec.width * 0.5) ** 2
    : 0;
  function vertex(x, y, z, nx, ny, nz, kind, u = 0, v = 0) {
    // Carry the lamp lenses, chrome and bumper around the same corner.
    // Apply the inverse transpose of the bend to the shading normals.
    if (curved && !pivot[0] && Math.abs(z) > overhang - 0.48) {
      const t = Math.min(1, (Math.abs(z) - overhang + 0.48) / 0.48);
      const side = Math.sign(z);
      const amplitude = sweep * (side > 0 ? 0.66 : 1);
      const bend = amplitude * t * t * (3 - 2 * t);
      z -= side * bend * x * x;
      nz /= 1 - (6 / 0.48) * amplitude * t * (1 - t) * x * x;
      nx += side * 2 * bend * x * nz;
      const inv = 1 / (Math.hypot(nx, ny, nz) || 1);
      nx *= inv;
      ny *= inv;
      nz *= inv;
    }
    positions.push(x, y, z);
    normals.push(
      Math.round(nx * 32767),
      Math.round(ny * 32767),
      Math.round(nz * 32767),
    );
    colors.push(
      Math.round(rgb.r * 65535),
      Math.round(rgb.g * 65535),
      Math.round(rgb.b * 65535),
    );
    finish.push(kind);
    motion.push(...pivot);
    uv.push(Math.round(u * 65535), Math.round(v * 65535));
  }
  function add(g, col, kind, x, y, z, w, h, d, q, radius = 0) {
    const start = positions.length / 3;
    rgb.set(col);
    const a = g.attributes;
    for (let i = 0; i < a.position.count; i++) {
      p.fromBufferAttribute(a.position, i);
      if (radius) {
        // Each face uses a shared 4x4 grid. Offset its eight corner centres
        // along the unit bevel normals, keeping the fillet radius in metres.
        const sx = Math.sign(p.x),
          sy = Math.sign(p.y),
          sz = Math.sign(p.z);
        n.set(p.x - sx / 6, p.y - sy / 6, p.z - sz / 6).normalize();
        p.set(
          sx * (w * 0.5 - radius),
          sy * (h * 0.5 - radius),
          sz * (d * 0.5 - radius),
        ).addScaledVector(n, radius);
      } else {
        n.fromBufferAttribute(a.normal, i);
        p.set(p.x * w, p.y * h, p.z * d);
        n.set(n.x / w, n.y / h, n.z / d).normalize();
      }
      if (q) {
        p.applyQuaternion(q);
        n.applyQuaternion(q);
      }
      // The bus and truck windows use box faces instead of grid patches.
      // Keep their local window coordinates for the frit and sun strip too.
      vertex(
        p.x + x,
        p.y + y,
        p.z + z,
        n.x,
        n.y,
        n.z,
        kind,
        kind === 2 ? a.uv.getX(i) / 4 : 0,
        kind === 2 ? 1 - a.uv.getY(i) / 9 : 0,
      );
    }
    for (const i of g.index.array) indices.push(start + i);
    if (indices === fine) return;
    if (radius) {
      for (let k = start; k < start + 96; k += 16)
        distant.push(k, k + 12, k + 3, k + 12, k + 15, k + 3);
    } else if (g.type === "CylinderGeometry") {
      if (w < 0.028 && kind !== 5 && kind !== 6) return;
      // The two rings are enough for a capped octagon at distance.
      const count = g.parameters.radialSegments;
      const other = start + count + 1;
      const segments = Math.min(count, 8);
      for (let i = 0; i < segments; i++) {
        const a = Math.floor((i * count) / segments),
          b = Math.floor(((i + 1) * count) / segments);
        distant.push(
          start + a,
          other + a,
          start + b,
          other + a,
          other + b,
          start + b,
        );
        if (i > 0 && i < segments - 1)
          distant.push(
            start,
            start + a,
            start + b,
            other,
            other + b,
            other + a,
          );
      }
    } else if (Math.max(w, h, d) > 0.145 || kind >= 5) {
      for (const i of g.index.array) distant.push(start + i);
    }
  }
  function box(col, x, y, z, w, h, d, kind = 1, r = 0, rx = 0, ry = 0, rz = 0) {
    const q =
      rx || ry || rz ? rotation.setFromEuler(new T.Euler(rx, ry, rz)) : null;
    if (r)
      add(
        unit("fillet", () => new T.BoxGeometry(1, 1, 1, 3, 3, 3)),
        col,
        kind,
        x,
        y,
        z,
        w,
        h,
        d,
        q,
        Math.min(w / 2, h / 2, d / 2, r),
      );
    else
      add(
        unit("box", () => new T.BoxGeometry()),
        col,
        kind,
        x,
        y,
        z,
        w,
        h,
        d,
        q,
      );
  }
  function rod(col, a, b, r, kind = 3, count = 8, end = r) {
    if (tessellation.fine && count > 6)
      count = Math.ceil(count * (r > 0.16 ? 1.75 : 1.5));
    axis.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const h = axis.length();
    if (h < 0.00001) return;
    const q = rotation.setFromUnitVectors(up, axis.normalize());
    const g =
      r === end
        ? unit(count, () => new T.CylinderGeometry(1, 1, 1, count))
        : new T.CylinderGeometry(end / r, 1, 1, count);
    add(
      g,
      col,
      kind,
      (a[0] + b[0]) * 0.5,
      (a[1] + b[1]) * 0.5,
      (a[2] + b[2]) * 0.5,
      r,
      h,
      r,
      q,
    );
  }
  // A grid of connected sections, with continuous normals along the body.
  function grid(col, rows, kind = 0, decal = 0, farStride = 1) {
    if (tessellation.fine && kind === 0 && !decal && rows.length > 4) {
      rows = refine(rows);
      farStride *= 2;
    }
    const width = rows[0].length,
      base = positions.length / 3;
    const a = new T.Vector3(),
      b = new T.Vector3();
    rgb.set(col);
    for (let j = 0; j < rows.length; j++) {
      const row = rows[j];
      for (let i = 0; i < width; i++) {
        a.fromArray(row[Math.min(i + 1, width - 1)]).sub(
          p.fromArray(row[Math.max(0, i - 1)]),
        );
        b.fromArray(rows[Math.min(j + 1, rows.length - 1)][i]).sub(
          p.fromArray(rows[Math.max(0, j - 1)][i]),
        );
        n.crossVectors(a, b).normalize();
        const u = i / (width - 1),
          v = j / (rows.length - 1);
        vertex(
          ...row[i],
          n.x,
          n.y,
          n.z,
          kind,
          ((decal % 4) + u) / 4,
          1 - (Math.floor(decal / 4) + v) / 9,
        );
        if (i && j) {
          const k = base + j * width + i;
          indices.push(k - width - 1, k - width, k, k, k - 1, k - width - 1);
          // Keep the end rings of each grid so adjacent panels still meet.
          if (
            indices === solid &&
            (j % farStride === 0 || j === rows.length - 1)
          ) {
            const rowOffset = (j % farStride || farStride) * width;
            distant.push(
              k - rowOffset - 1,
              k - rowOffset,
              k,
              k,
              k - 1,
              k - rowOffset - 1,
            );
          }
        }
      }
    }
  }
  function geometry() {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    geo.setAttribute("normal", new T.Int16BufferAttribute(normals, 3, true));
    geo.setAttribute("color", new T.Uint16BufferAttribute(colors, 3, true));
    geo.setAttribute("surfaceKind", new T.Uint8BufferAttribute(finish, 1));
    geo.setAttribute("axle", new T.Float32BufferAttribute(motion, 3));
    geo.setAttribute("uv", new T.Uint16BufferAttribute(uv, 2, true));
    geo.setIndex(solid.concat(fine, distant));
    geo.userData.near = solid.length + fine.length;
    geo.userData.distant = distant.length;
    geo.setDrawRange(0, geo.userData.near);
    geo.computeBoundingSphere();
    return geo;
  }
  return { box, rod, grid, geometry, detail, rotate: (...v) => (pivot = v) };
}

export function wheels(b, spec, axles, r, sport) {
  const { box, rod, rotate, detail, grid } = b;
  const w = spec.width / 2;
  const thickness = spec.heavy ? 0.32 : sport ? 0.27 : 0.215;
  // Only spokes rotate in the compact mesh. Keep the static rubber's
  // width and axle stations for the contact shadow and road deposits.
  b.treads = axles.map((z) => ({
    z,
    radius: r,
    inside: w + 0.009 - thickness,
    outside: w + 0.004,
  }));
  const rim = r * (sport ? 0.79 : spec.heavy ? 0.58 : 0.68);
  const spokes = spec.heavy ? 8 : sport ? 5 : 7;
  for (const side of sides)
    for (const z of axles) {
      const x = side * (w + 0.009);
      const disk = (color, u, v, radius, kind, count = 24) =>
        rod(
          color,
          [x + u * side, r, z],
          [x + v * side, r, z],
          radius,
          kind,
          count,
        );
      // Rolled tyre shoulder, rim bead, brake disc and inset barrel.
      disk(rubber, -thickness, -0.022, r, 4, 32);
      disk(0x212125, -0.024, -0.005, r * 0.96, 4, 32);
      disk(trim, -0.006, 0.002, rim, 1);
      detail();
      disk(steel, 0.002, 0.005, rim * 0.77, 3);
      disk(0x28292c, 0.005, 0.009, rim * 0.54, 1);
      for (const [rad, depth, col] of [
        [rim, 0.011, chrome],
        [r * 0.88, 0.001, 0x303033],
        [rim * 0.9, 0.009, steel],
      ]) {
        const band = [];
        const steps = tessellation.fine ? 56 : 32;
        for (let k = 0; k <= steps; k++) {
          const a = (k * 2 * Math.PI) / steps;
          band.push(
            [rad - 0.009, rad].map((v) => [
              x + depth * side,
              r + v * Math.sin(a),
              z + v * Math.cos(a),
            ]),
          );
        }
        grid(col, band, col === chrome ? 3 : 1);
      }
      if (sport)
        box(
          0xd4271b,
          x + 0.011 * side,
          r,
          z + rim * 0.68,
          0.033,
          0.144,
          0.056,
          0,
          0.009,
        );
      rotate(1, r, z);
      const point = (angle, d, depth) => [
        x + side * depth,
        r + Math.sin(angle) * d,
        z + Math.cos(angle) * d,
      ];
      for (let j = 0; j < spokes; j++) {
        const a = (2 * Math.PI * j) / spokes;
        for (const skew of sport ? [-0.15, 0.15] : [0.065]) {
          grid(
            sport ? 0x939aa4 : chrome,
            [
              [
                point(a - 0.23, rim * 0.19, 0.029),
                point(a + 0.23, rim * 0.19, 0.029),
              ],
              [
                point(a + skew - 0.078, rim * 0.81, 0.017),
                point(a + skew + 0.078, rim * 0.81, 0.017),
              ],
              [
                point(a + skew - 0.083, rim * 0.99, 0.011),
                point(a + skew + 0.083, rim * 0.99, 0.011),
              ],
            ],
            3,
          );
        }
        if (spec.heavy)
          rod(trim, point(a, 0.11, 0.032), point(a, 0.11, 0.046), 0.016, 1, 6);
      }
      disk(steel, 0.011, 0.032, rim * 0.32, 3, 16);
      disk(trim, 0.032, 0.036, rim * 0.18, 1, 12);
      rotate(0, 0, 0);
      detail(false);
    }
}

export function lamps(b, spec, y, span, front, sport = false) {
  const { box, rod, grid, detail } = b;
  const d = front ? -1 : 1;
  const z = spec.length * 0.5 * d;
  const type = front ? 5 : 6,
    light = front ? 0xe3f5ff : 0xff1c0d;
  const width = spec.width * (spec.heavy ? 0.174 : sport ? 0.235 : 0.209);
  const h = spec.heavy ? 0.204 : sport ? 0.098 : 0.144;
  const round = ["roadster", "offroad", "coupe"].includes(spec.style);
  const narrow = ["fastback", "gt", "cross"].includes(spec.style);
  for (const side of sides) {
    const x = side * span;
    if (round) {
      const radius = spec.style === "offroad" ? 0.132 : 0.088;
      for (const offset of spec.style === "offroad" ? [0] : [-0.106, 0.106]) {
        const at = (delta) => [x + offset, y, z + d * delta];
        rod(trim, at(-0.036), at(0.021), radius + 0.027, 1, 24);
        rod(chrome, at(0.021), at(0.036), radius + 0.009, 3, 24);
        rod(front ? 0x405468 : 0x871308, at(0.036), at(0.042), radius, 0, 24);
        rod(light, at(0.042), at(0.047), radius * 0.81, type, 24);
        rod(trim, at(0.047), at(0.051), radius * 0.62, 1, 24);
        rod(light, at(0.051), at(0.058), radius * 0.32, type, 16);
      }
      continue;
    }
    if (narrow) {
      const wing = (f, g) => [
        x + side * f * width,
        y + f * 0.064 + g,
        z + d * 0.043,
      ];
      grid(
        trim,
        [
          [wing(-0.53, 0.043), wing(0.52, 0.071)],
          [wing(-0.53, -0.036), wing(0.52, -0.067)],
        ],
        1,
      );
      const bar = (a, b) =>
        rod(
          light,
          [a[0], a[1], a[2] + d * 0.009],
          [b[0], b[1], b[2] + d * 0.009],
          0.014,
          type,
        );
      bar(wing(-0.47, 0.021), wing(0.44, 0.044));
      bar(wing(0.44, 0.044), wing(0.31, -0.029));
      bar(wing(0.31, -0.029), wing(-0.24, -0.016));
      continue;
    }
    box(trim, x, y, z, width + 0.052, h + 0.042, 0.052, 1, 0.022);
    box(
      front ? 0x8295a5 : 0x8b0b0d,
      x,
      y,
      z + d * 0.026,
      width,
      h,
      0.024,
      front ? 3 : 0,
      0.011,
    );
    box(
      light,
      x,
      y + h * 0.29,
      z + d * 0.041,
      width * 0.94,
      0.029,
      0.012,
      type,
    );
    detail();
    for (let j = -1; j <= 1; j++) {
      const cx = x + j * width * 0.265;
      if (front) {
        rod(
          trim,
          [cx, y - 0.012, z + d * 0.039],
          [cx, y - 0.012, z + d * 0.045],
          h * 0.29,
          1,
          12,
        );
        rod(
          light,
          [cx, y - 0.012, z + d * 0.046],
          [cx, y - 0.012, z + d * 0.05],
          h * 0.19,
          5,
          12,
        );
      } else
        box(
          light,
          cx,
          y - h * 0.113,
          z + d * 0.044,
          width * 0.173,
          h * 0.34,
          0.015,
          6,
        );
    }
    box(
      0xf28818,
      x + side * width * 0.45,
      y - 0.016,
      z + d * 0.043,
      0.036,
      h * 0.52,
      0.016,
      7,
    );
    detail(false);
  }
}

export function badge(b, spec, y) {
  const { box, grid, detail } = b;
  const z = spec.length / 2;
  detail();
  box(trim, 0, y, z + 0.012, 0.565, 0.157, 0.046, 1, 0.016);
  grid(
    0xffffff,
    [
      [
        [-0.254, y + 0.062, z + 0.037],
        [0.254, y + 0.062, z + 0.037],
      ],
      [
        [-0.254, y - 0.062, z + 0.037],
        [0.254, y - 0.062, z + 0.037],
      ],
    ],
    8,
    5 + spec.index,
  );
  box(chrome, 0, y + 0.123, z + 0.024, 0.102, 0.037, 0.026, 3, 0.011);
  detail(false);
}
