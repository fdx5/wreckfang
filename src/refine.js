import * as T from "three";
import { aerofoil } from "./hardware.js";

// Chart row that marks the fitted wing, so its pylons leave with the blade.
export const wingChart = 0.05;
const crease = Math.cos((40 * Math.PI) / 180);

// Weld triangle corners by position. Charts and materials may split there.
function weld(points) {
  const ids = new Map(),
    id = new Uint32Array(points.length / 3);
  for (let i = 0; i < id.length; i++) {
    const key =
      (Math.round((points[3 * i] + 8) * 4000) * 65536 +
        Math.round((points[3 * i + 1] + 4) * 4000)) *
        131072 +
      Math.round((points[3 * i + 2] + 8) * 4000);
    let v = ids.get(key);
    if (v === undefined) ids.set(key, (v = ids.size));
    id[i] = v;
  }
  return id;
}

// Unordered edges of a corner list: edge id per corner, and its triangles.
function edgesOf(id) {
  const lookup = new Map(),
    edge = new Uint32Array(id.length),
    sides = [];
  for (let c = 0; c < id.length; c++) {
    const next = c - (c % 3) + ((c + 1) % 3);
    const a = Math.min(id[c], id[next]),
      b = Math.max(id[c], id[next]);
    const key = a * 4194304 + b;
    let e = lookup.get(key);
    if (e === undefined) {
      lookup.set(key, (e = sides.length));
      sides.push([]);
    }
    edge[c] = e;
    sides[e].push(c);
  }
  return { edge, sides };
}

// Average the faces around each corner that meet below the crease angle.
function smoothNormals(points, id, { sides }) {
  const faces = points.length / 9,
    plane = new Float32Array(faces * 3),
    area = new Float32Array(faces);
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3();
  for (let f = 0; f < faces; f++) {
    a.fromArray(points, 9 * f);
    b.fromArray(points, 9 * f + 3).sub(a);
    c.fromArray(points, 9 * f + 6).sub(a);
    b.cross(c);
    area[f] = b.length();
    b.multiplyScalar(1 / Math.max(area[f], 1e-12)).toArray(plane, 3 * f);
  }
  const group = Uint32Array.from(id, (_, i) => i);
  const root = (i) => {
    while (group[i] !== i) i = group[i] = group[group[i]];
    return i;
  };
  const soft = sides.map((list) => {
    if (list.length !== 2) return false;
    const f = Math.floor(list[0] / 3) * 3,
      g = Math.floor(list[1] / 3) * 3;
    const dot =
      plane[f] * plane[g] +
      plane[f + 1] * plane[g + 1] +
      plane[f + 2] * plane[g + 2];
    if (dot < crease) return false;
    for (const one of [list[0], f + ((list[0] + 1) % 3)])
      for (let k = 0; k < 3; k++)
        if (id[g + k] === id[one]) group[root(g + k)] = root(one);
    return true;
  });
  const sum = new Float32Array(points.length);
  for (let i = 0; i < id.length; i++) {
    const r = root(i),
      f = Math.floor(i / 3);
    for (let k = 0; k < 3; k++) sum[3 * r + k] += plane[3 * f + k] * area[f];
  }
  const normal = new Float32Array(points.length);
  for (let i = 0; i < id.length; i++)
    a.fromArray(sum, 3 * root(i))
      .normalize()
      .toArray(normal, 3 * i);
  return { normal, soft, group: group.map((_, i) => root(i)) };
}

// One level of curved subdivision. Each edge has a single midpoint shared by
// everything that touches it, so panels stay watertight. A crease follows the
// curvature of both sides, which turns a polygonal arch lip into an arc.
function split({ points, extra, size }) {
  const id = weld(points),
    topology = edgesOf(id),
    { normal, soft } = smoothNormals(points, id, topology);
  const middle = new Float32Array(topology.sides.length * 3);
  const a = new T.Vector3(),
    b = new T.Vector3(),
    n = new T.Vector3(),
    m = new T.Vector3(),
    bend = new T.Vector3();
  topology.sides.forEach((list, e) => {
    bend.set(0, 0, 0);
    for (const [i, c] of list.entries()) {
      const next = c - (c % 3) + ((c + 1) % 3);
      a.fromArray(points, 3 * c);
      b.fromArray(points, 3 * next);
      if (list.length > 2 || (i && soft[e])) continue;
      const along = m.copy(b).sub(a);
      const from = along.dot(n.fromArray(normal, 3 * c));
      bend.addScaledVector(n, -from / 8);
      const to = along.dot(n.fromArray(normal, 3 * next));
      bend.addScaledVector(n, to / 8);
    }
    bend.clampLength(0, 0.09 * a.distanceTo(b));
    a.add(b)
      .multiplyScalar(0.5)
      .add(bend)
      .toArray(middle, 3 * e);
  });
  const out = new Float32Array(points.length * 4),
    more = new Float32Array(extra.length * 4);
  let at = 0;
  const corner = (c) => {
    out.set(points.subarray(3 * c, 3 * c + 3), 3 * at);
    more.set(extra.subarray(size * c, size * c + size), size * at++);
  };
  const mid = (c) => {
    const next = c - (c % 3) + ((c + 1) % 3),
      e = 3 * topology.edge[c];
    out.set(middle.subarray(e, e + 3), 3 * at);
    for (let k = 0; k < size; k++)
      more[size * at + k] = (extra[size * c + k] + extra[size * next + k]) / 2;
    at++;
  };
  for (let c = 0; c < id.length; c += 3) {
    (corner(c), mid(c), mid(c + 2));
    (mid(c), corner(c + 1), mid(c + 1));
    (mid(c + 2), mid(c + 1), corner(c + 2));
    (mid(c), mid(c + 1), mid(c + 2));
  }
  return { points: out, extra: more, size };
}

// Swan-neck rear wing: two aerofoil elements, shaped end plates and pylons.
function wingParts() {
  const parts = [];
  const put = (g, x, y, z) =>
    parts.push((g.index ? g.toNonIndexed() : g).translate(x, y, z));
  put(aerofoil(1.68, 0.27, 0.03, 0.045), 0, 1.0, 2.1);
  put(aerofoil(1.68, 0.095, 0.017, 0.055), 0, 1.062, 2.262);
  const plate = new T.Shape()
    .moveTo(-0.17, -0.1)
    .lineTo(0.12, -0.13)
    .quadraticCurveTo(0.17, -0.13, 0.175, -0.08)
    .lineTo(0.2, 0.08)
    .quadraticCurveTo(0.2, 0.115, 0.165, 0.115)
    .lineTo(-0.06, 0.095)
    .quadraticCurveTo(-0.17, 0.07, -0.17, -0.1);
  const pylon = new T.Shape()
    .moveTo(-0.42, -0.53)
    .lineTo(-0.2, -0.53)
    .bezierCurveTo(-0.17, -0.3, -0.13, -0.05, 0.05, 0.0)
    .lineTo(0.05, 0.035)
    .bezierCurveTo(-0.2, 0.06, -0.33, -0.2, -0.42, -0.53);
  const cut = (shape, depth) =>
    new T.ExtrudeGeometry(shape, {
      depth,
      bevelSize: 0.003,
      bevelThickness: 0.003,
      bevelSegments: 2,
      curveSegments: 14,
    })
      .translate(0, 0, -depth / 2)
      .rotateY(-Math.PI / 2);
  for (const s of [-1, 1]) {
    put(cut(plate, 0.012), s * 0.845, 1.03, 2.13);
    put(cut(pylon, 0.016), s * 0.27, 1.005, 2.17);
  }
  return parts;
}

// The Phantom's source model has about two thousand triangles in its outer
// skin. Round it, mark its unpainted panels as carbon fibre and fit the wing.
export function refinePhantom(geo) {
  const { position, normal, uv, axle, motor } = geo.attributes;
  const { near, glass, distant } = geo.userData;
  const index = geo.index.array;
  const count = near / 3;
  const corners = new Float32Array(near * 3);
  for (let i = 0; i < near; i++)
    for (let k = 0; k < 3; k++)
      corners[3 * i + k] = position.array[3 * index[i] + k];
  const id = weld(corners);
  const parent = Uint32Array.from(id, (_, i) => i);
  const root = (i) => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  };
  for (let f = 0; f < near; f += 3) {
    parent[root(id[f + 1])] = root(id[f]);
    parent[root(id[f + 2])] = root(id[f]);
  }
  const bodies = new Map();
  for (let f = 0; f < count; f++) {
    const r = root(id[3 * f]);
    if (!bodies.has(r)) bodies.set(r, { faces: [], y: -9, z: -9, half: 0 });
    const body = bodies.get(r);
    body.faces.push(f);
    for (let c = 9 * f; c < 9 * f + 9; c += 3) {
      body.half = Math.max(body.half, Math.abs(corners[c]));
      body.y = Math.max(body.y, corners[c + 1]);
      body.z = Math.max(body.z, corners[c + 2]);
    }
  }
  const carbon = (v) =>
    motor.getX(v) === 9 && Math.abs(uv.getX(v) - 0.166) < 0.004;
  const kept = [],
    skin = [],
    small = [];
  for (const { faces, y, z } of bodies.values()) {
    const first = index[3 * faces[0]];
    if (axle.getX(first) < 0.5 && y > 0.97 && z > 2.1 && faces.length < 60)
      continue; // The flat donor wing.
    // The outer skin, and small loose parts such as the door mirrors.
    const list = !faces.some((f) => carbon(index[3 * f]))
      ? kept
      : faces.length > 2000
        ? skin
        : faces.length > 16 && faces.length < 200
          ? small
          : kept;
    for (const f of faces) {
      // The rounded deck rises through the middle of the donor lamp strip.
      const c = 9 * f;
      const x = (corners[c] + corners[c + 3] + corners[c + 6]) / 3;
      if (motor.getX(index[3 * f]) === 6 && Math.abs(x) < 0.35) continue;
      list.push(f);
    }
  }
  // Corner attributes: uv, surface id, baked shade.
  const size = 4;
  const gather = (list) => {
    const mesh = {
      points: new Float32Array(list.length * 9),
      extra: new Float32Array(list.length * 3 * size),
      size,
    };
    list.forEach((f, i) => {
      mesh.points.set(corners.subarray(9 * f, 9 * f + 9), 9 * i);
      for (let k = 0; k < 3; k++) {
        const v = index[3 * f + k];
        mesh.extra.set(
          [
            uv.getX(v),
            uv.getY(v),
            carbon(v) ? 12 : motor.getX(v),
            motor.getY(v),
          ],
          size * (3 * i + k),
        );
      }
    });
    return mesh;
  };
  const meshes = [split(split(gather(skin))), split(gather(small))];

  const wing = wingParts();
  const extraCount =
    meshes.reduce((n, m) => n + m.points.length / 3, 0) +
    wing.reduce((n, g) => n + g.attributes.position.count, 0);
  const total = position.count + extraCount;
  const out = {
    position: new Float32Array(total * 3),
    normal: new Float32Array(total * 3),
    uv: new Uint16Array(total * 2),
    axle: new Float32Array(total * 3),
    motor: new Uint8Array(total * 2),
  };
  out.position.set(position.array);
  out.uv.set(uv.array);
  out.axle.set(axle.array);
  out.motor.set(motor.array);
  for (let i = 0; i < position.count; i++) {
    out.normal[3 * i] = normal.getX(i);
    out.normal[3 * i + 1] = normal.getY(i);
    out.normal[3 * i + 2] = normal.getZ(i);
    if (carbon(i)) out.motor[2 * i] = 12;
  }
  const fresh = [];
  let next = position.count;
  for (const { points, extra } of meshes) {
    const id = weld(points),
      { normal: bent, group } = smoothNormals(points, id, edgesOf(id));
    // Share a vertex between smooth neighbours of the same material.
    const seen = new Map();
    for (let c = 0; c < id.length; c++) {
      const [u, v, kind, shade] = extra.subarray(size * c, size * c + size);
      const key = (group[c] * 16 + kind) * 1024 + Math.round(u * 1000);
      let i = seen.get(key);
      if (i === undefined) {
        seen.set(key, (i = next++));
        out.position.set(points.subarray(3 * c, 3 * c + 3), 3 * i);
        out.normal.set(bent.subarray(3 * c, 3 * c + 3), 3 * i);
        out.uv.set([u * 65535, v * 65535], 2 * i);
        out.motor.set([kind, shade], 2 * i);
      }
      fresh.push(i);
    }
  }
  for (const g of wing) {
    const { position: p, normal: n } = g.attributes;
    out.position.set(p.array, 3 * next);
    out.normal.set(n.array, 3 * next);
    for (let i = 0; i < p.count; i++) {
      out.uv.set([0.166 * 65535, wingChart * 65535], 2 * next);
      out.motor.set([12, 255], 2 * next);
      fresh.push(next++);
    }
  }
  const indices = new Uint32Array(
    kept.length * 3 + fresh.length + glass + distant,
  );
  kept.forEach((f, i) => indices.set(index.subarray(3 * f, 3 * f + 3), 3 * i));
  indices.set(fresh, kept.length * 3);
  const solid = kept.length * 3 + fresh.length;
  indices.set(index.subarray(near, near + glass + distant), solid);
  const refined = new T.BufferGeometry();
  const attribute = (name, width, unit = false) =>
    refined.setAttribute(
      name,
      new T.BufferAttribute(out[name].slice(0, next * width), width, unit),
    );
  attribute("position", 3);
  attribute("normal", 3);
  attribute("uv", 2, true);
  attribute("axle", 3);
  attribute("motor", 2);
  refined.setIndex(new T.BufferAttribute(indices, 1));
  refined.userData = { ...geo.userData, near: solid };
  return refined;
}

// The buggy's cabin was modelled around a much larger person. Bring the seat,
// the cushion and the steering wheel within reach of a normal driver. Every
// loose part moves as a whole; the column stretches out of the dashboard.
export function fitBuggyCabin(geo) {
  if (geo.userData.cabin) return geo;
  geo.userData.cabin = true;
  const p = geo.attributes.position,
    index = geo.index.array,
    { near } = geo.userData;
  const corners = new Float32Array(near * 3);
  for (let i = 0; i < near; i++)
    for (let k = 0; k < 3; k++) corners[3 * i + k] = p.array[3 * index[i] + k];
  const id = weld(corners);
  const parent = Uint32Array.from(id, (_, i) => i);
  const root = (i) => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  };
  for (let f = 0; f < near; f += 3) {
    parent[root(id[f + 1])] = root(id[f]);
    parent[root(id[f + 2])] = root(id[f]);
  }
  const pieces = new Map();
  for (let i = 0; i < near; i++) {
    const r = root(id[i]);
    if (!pieces.has(r))
      pieces.set(r, { list: new Set(), box: new T.Box3(), n: 0 });
    const piece = pieces.get(r);
    piece.list.add(index[i]);
    piece.n++;
    piece.box.expandByPoint(at.fromArray(corners, 3 * i));
  }
  for (const { list, box, n } of pieces.values()) {
    const { min: a, max: b } = box;
    if (geo.attributes.axle.getX(list.values().next().value) > 0.5) continue;
    let move = null;
    if (a.x > -0.43 && b.x < 0.43 && a.z > -0.45 && a.z < 0.45 && b.z < 0.7) {
      // Seat, harness and buckles, but not the rails or the roll cage.
      if (b.y > 0.5 && a.y > 0.15)
        move =
          a.z < -0.3
            ? (z) => b.z - (b.z - z) * 0.74 - 0.28 // the cushion
            : (z) => z - 0.28;
    } else if (a.x > -0.2 && b.x < 0.2 && a.y > 0.66 && a.z > -0.7 && b.z < 0)
      move = (z) => z + 0.15; // the wheel and its stalks
    else if (n > 600 && a.x > -0.13 && b.x < 0.13 && a.z < -1.4 && b.z < -0.4)
      move = (z) => z + 0.15 * T.MathUtils.clamp((z + 1.02) / 0.32, 0, 1);
    if (move) for (const v of list) p.setZ(v, move(p.getZ(v)));
  }
  return geo;
}
const at = new T.Vector3();
