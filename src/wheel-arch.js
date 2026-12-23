import * as T from "three";

// The donor bodies hug narrower tyres than the race wheels, and the Goliath
// has flanks that are closed where the second wheel of its bogie runs. Cut
// real openings around every tyre and line them.
export const bogie = { z: 0.49 };

// Room between tread and bodywork, in metres, for the front and rear wheels.
// Zero leaves the bodywork alone. A tub closes the opening on cars with
// fenders; the buggy and the hot rod only get their clearance.
const fit = [
  { room: [0.036, 0.034], tub: true },
  { room: [0, 0.03], tub: false },
  { room: [0.034, 0.034], tub: true },
  null,
  { room: [0.03, 0.03], tub: false },
  { room: [0.034, 0], tub: false },
  { room: [0, 0.03], tub: true },
  { room: [0.036, 0.036], tub: true },
];

// Convex outline in (z, y), counter-clockwise: a half circle over the hub
// with straight sides down past the sill.
function outline({ z, y, radius }, steps = 34) {
  const points = [
    [z - radius, -1],
    [z + radius, -1],
  ];
  for (let i = 0; i <= steps; i++) {
    const a = (Math.PI * i) / steps;
    points.push([z + radius * Math.cos(a), y + radius * Math.sin(a)]);
  }
  return points.map((p, i) => {
    const q = points[(i + 1) % points.length];
    return [q[0] - p[0], q[1] - p[1], p[0], p[1]];
  });
}

// Subtract wheel openings from a mesh. Untouched triangles keep their
// vertices; cut ones carry every attribute across the new edge. Each arch
// collects the points of that edge, so its lining can follow the panel.
export function openArches(geometry, matrix, arches) {
  const names = Object.keys(geometry.attributes);
  const attrs = names.map((n) => geometry.attributes[n]);
  const { position, index } = Object.assign({}, geometry.attributes, {
    index: geometry.index,
  });
  const at = new Float32Array(position.count * 3);
  const v = new T.Vector3();
  for (let i = 0; i < position.count; i++)
    v.fromBufferAttribute(position, i)
      .applyMatrix4(matrix)
      .toArray(at, i * 3);
  const total = index ? index.count : position.count;
  const order = [];
  const extra = attrs.map(() => []);
  let fresh = position.count,
    cut = 0;
  const mix = (a, b, t) => ({
    p: a.p.map((x, i) => x + (b.p[i] - x) * t),
    data: a.data.map((d, k) => d.map((x, c) => x + (b.data[k][c] - x) * t)),
  });
  const id = (p) => {
    if (p.id === undefined) {
      p.id = fresh++;
      p.data.forEach((d, k) => extra[k].push(...d));
    }
    return p.id;
  };
  for (let i = 0; i + 2 < total; i += 3) {
    const tri = [0, 1, 2].map((j) => (index ? index.getX(i + j) : i + j));
    let pieces = null;
    for (const arch of arches) {
      const { side, inner, z, y, radius } = arch;
      let far = -9,
        z0 = 9,
        z1 = -9,
        low = 9;
      for (const q of tri) {
        far = Math.max(far, side * at[3 * q]);
        z0 = Math.min(z0, at[3 * q + 2]);
        z1 = Math.max(z1, at[3 * q + 2]);
        low = Math.min(low, at[3 * q + 1]);
      }
      if (far < inner || z1 < z - radius || z0 > z + radius || low > y + radius)
        continue;
      pieces ??= [
        tri.map((q) => ({
          id: q,
          p: [at[3 * q], at[3 * q + 1], at[3 * q + 2]],
          data: attrs.map((a) =>
            Array.from({ length: a.itemSize }, (_, c) => a.getComponent(q, c)),
          ),
        })),
      ];
      const planes = [
        (p) => side * p[0] - inner,
        ...(arch.edges ??= outline(arch)).map(
          ([dz, dy, az, ay]) =>
            (p) =>
              dz * (p[1] - ay) - dy * (p[2] - az),
        ),
      ];
      const kept = [];
      for (const piece of pieces) {
        let rest = piece;
        const split = [],
          rim = [];
        for (const [e, plane] of planes.entries()) {
          if (rest.length < 3) break;
          const inside = [],
            outside = [];
          rest.forEach((p, j) => {
            const q = rest[(j + 1) % rest.length],
              a = plane(p.p),
              b = plane(q.p);
            (a >= 0 ? inside : outside).push(p);
            if (a >= 0 !== b >= 0) {
              const m = mix(p, q, a / (a - b));
              inside.push(m);
              outside.push(m);
              if (e > 1) rim.push(m.p);
            }
          });
          if (outside.length > 2) split.push(outside);
          rest = inside;
        }
        if (rest.length < 3) kept.push(piece);
        else {
          cut++;
          kept.push(...split);
          arch.rim.push(...rim);
        }
      }
      pieces = kept;
    }
    if (!pieces) order.push(...tri);
    else
      for (const poly of pieces)
        for (let j = 1; j < poly.length - 1; j++)
          order.push(id(poly[0]), id(poly[j]), id(poly[j + 1]));
  }
  if (!cut) return geometry;
  const result = new T.BufferGeometry();
  names.forEach((n, k) => {
    const source = attrs[k],
      size = source.itemSize;
    // Keep the storage type; the intact panels are merged into batches.
    const all = new source.array.constructor(fresh * size);
    for (let i = 0; i < source.count; i++)
      for (let c = 0; c < size; c++)
        all[i * size + c] =
          source.array[
            source.isInterleavedBufferAttribute
              ? i * source.data.stride + source.offset + c
              : i * size + c
          ];
    const a = new T.BufferAttribute(all, size, source.normalized);
    for (let i = 0; i < extra[k].length; i++)
      a.setComponent(
        source.count + Math.floor(i / size),
        i % size,
        extra[k][i],
      );
    result.setAttribute(n, a);
  });
  if (index) result.setIndex(order);
  else {
    const flat = result.clone();
    flat.setIndex(order);
    const open = flat.toNonIndexed();
    open.userData = geometry.userData;
    return open;
  }
  result.userData = geometry.userData;
  return result;
}

// Outer edge of the opening by angle. Gaps mean the car is already open there.
function edgeOf(arch, bins = 36) {
  const reach = new Float32Array(bins + 1);
  for (const [x, y, z] of arch.rim) {
    const a = Math.atan2(y - arch.y, z - arch.z);
    if (a < -0.02 || Math.abs(x) < arch.inner + 0.05) continue;
    const k = Math.min(bins, Math.max(0, Math.round((a / Math.PI) * bins)));
    reach[k] = Math.max(reach[k], Math.abs(x));
  }
  return reach;
}

// Give every wheel of a finished player car its own clear opening.
export function wheelArches(root, kit, coat) {
  const spec = fit[kit];
  if (!spec) return;
  const { shell, wheels, mats } = root.userData;
  root.updateMatrixWorld(true);
  const toRoot = root.matrixWorld.clone().invert();
  const box = new T.Box3(),
    part = new T.Box3(),
    m = new T.Matrix4();
  const arches = [];
  for (const w of wheels) {
    const { x, y, z } = w.position;
    const middle = kit === 6 && Math.abs(z - bogie.z) < 0.1;
    const room = spec.room[z > 0 ? 1 : 0];
    if (!room && !middle) continue;
    box.makeEmpty();
    w.traverse((c) => {
      if (!c.isMesh || c.material !== mats.tire) return;
      c.geometry.computeBoundingBox();
      m.multiplyMatrices(toRoot, c.matrixWorld);
      box.union(part.copy(c.geometry.boundingBox).applyMatrix4(m));
    });
    if (box.isEmpty()) continue;
    const side = Math.sign(x);
    arches.push({
      side,
      z,
      y,
      radius: (box.max.y - box.min.y) / 2 + room + (middle ? 0.034 : 0),
      inner: (side > 0 ? box.min.x : -box.max.x) - 0.025,
      middle,
      rim: [],
    });
  }
  const meshes = [];
  shell.traverse((o) => {
    let q = o;
    while (q && q !== shell && q.name !== "coilover") q = q.parent;
    if (
      q === shell &&
      o.isMesh &&
      !o.isInstancedMesh &&
      (o.material === mats.trim ||
        o.material === mats.paint ||
        o.material.isMeshPhysicalMaterial)
    )
      meshes.push(o);
  });
  for (const o of meshes) {
    const before = o.geometry;
    o.geometry = openArches(
      before,
      m.multiplyMatrices(toRoot, o.matrixWorld),
      arches,
    );
    if (o.geometry !== before) before.dispose();
  }
  if (spec.tub) shell.add(archLining(arches, coat));
}

// Rolled fender lip outside, pressed steel tub inside.
function archLining(arches, coat) {
  const group = new T.Group();
  const tub = { p: [], i: [] },
    lip = { p: [], i: [] };
  for (const arch of arches) {
    const { side, z, y, radius: r, inner, middle } = arch;
    const reach = edgeOf(arch),
      bins = reach.length - 1;
    const widest = Math.max(...reach);
    const sweep = (out, stations, section) => {
      let last = -1;
      for (const [a, x, foot] of stations) {
        if (!x) {
          last = -1;
          continue;
        }
        const row = section(x),
          n = row.length,
          base = out.p.length / 3;
        for (const [px, dr] of row)
          out.p.push(
            side * px,
            foot ?? y + (r + dr) * Math.sin(a),
            z + (r + dr) * Math.cos(a),
          );
        if (last >= 0)
          for (let j = 0; j < n - 1; j++) {
            const q = last + j,
              k = base + j;
            out.i.push(q, q + 1, k + 1, q, k + 1, k);
          }
        last = base;
      }
    };
    const path = Array.from(reach, (x, k) => [(Math.PI * k) / bins, x]);
    // Bridge single empty bins between two cut edges.
    for (let k = 1; k < bins; k++)
      if (!path[k][1] && path[k - 1][1] && path[k + 1][1])
        path[k][1] = (path[k - 1][1] + path[k + 1][1]) / 2;
    if (path[0][1]) path.unshift([0, path[0][1], 0.24]);
    if (path.at(-1)[1]) path.push([Math.PI, path.at(-1)[1], 0.24]);
    sweep(tub, path, (x) => [
      [inner, -r * 0.35],
      [inner, 0.004],
      [Math.max(inner + 0.02, x - 0.002), 0.004],
    ]);
    if (!middle) continue;
    // The rear flare takes over where the two openings meet.
    const front = [];
    for (let k = 0; k <= 30; k++)
      front.push([0.64 + ((Math.PI - 0.64) * k) / 30, widest]);
    front.push([Math.PI, widest, 0.375]);
    sweep(lip, front, (x) => [
      [x - 0.03, -0.004],
      [x + 0.028, -0.012],
      [x + 0.043, 0.002],
      [x + 0.044, 0.028],
      [x + 0.03, 0.052],
      [x - 0.004, 0.066],
    ]);
  }
  const mesh = (data, material, name) => {
    if (!data.i.length) return;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(data.p, 3));
    g.setIndex(data.i);
    g.computeVertexNormals();
    const m = new T.Mesh(g, material);
    m.name = name;
    m.castShadow = m.receiveShadow = true;
    m.userData.impactProxy = false;
    group.add(m);
  };
  mesh(
    tub,
    new T.MeshStandardMaterial({
      color: 0x0c0d0f,
      roughness: 0.93,
      side: T.DoubleSide,
    }),
    "arch-tub",
  );
  mesh(
    lip,
    new T.MeshPhysicalMaterial({
      // The body lacquer sits in its own shade under the flank.
      color: new T.Color(coat).multiplyScalar(0.36),
      metalness: 0.32,
      roughness: 0.354,
      clearcoat: 0.96,
      clearcoatRoughness: 0.083,
      side: T.DoubleSide,
    }),
    "arch-lip",
  );
  group.name = "wheel-arches";
  return group;
}
