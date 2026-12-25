import * as T from "three";
import { bodyFinish } from "./impact.js";
import { seatDriver } from "./driver.js";
import { fitBuggyCabin, refinePhantom, wingChart } from "./refine.js";
import { glazing, keepSharp, lacquer, parkMotor } from "./showroom.js";
import {
  fitPlayerHardware,
  fitPlayerLights,
  fitWheel,
  factoryGraphics,
  wheelVisibility,
} from "./player-trim.js";

// Modelled bodies for the eight race cars. They keep the hierarchy built by
// vehicle(): a sprung shell, detachable panels, steered wheels and weapons,
// so collisions, dents, repairs and upgrades work as before.
//   key, scale, gun x and z, height above which the tail counts as a wing,
//   lamp positions for bodies whose chart has no lens surfaces
const fittings = [
  { key: "goblin", scale: 1, gun: [0.739, -1.09] },
  { key: "lightbody", scale: 0.95, gun: [0.55, -1.1] },
  { key: "racer", scale: 1.02, gun: [0.72, -1.25], wing: 0.92 },
  {
    key: "formula",
    scale: 1,
    gun: [0.42, 0.1],
    wing: 0.62,
    tail: [[0, 0.36, 2.44, 0.045]],
  },
  {
    key: "buggy",
    scale: 1,
    gun: [0.45, -0.22],
    head: [[0.38, 0.62, -1.9]],
    tail: [[0.7, 0.27, 2.1, 0.04]],
  },
  {
    key: "hotrod",
    scale: 1.03,
    gun: [0.49, -0.366],
    head: [[0.42, 0.72, -1.72]],
    tail: [[0.72, 0.62, 2.16, 0.055]],
  },
  { key: "armored", scale: 0.8, gun: [0.62, -1.75] },
  { key: "placeholder", scale: 1.1, gun: [0.5, -1.2], wing: 1.505 },
];

const ready = new Map();
keepSharp(fittings.map((f) => f.key));

// Bodies already in memory can be fitted at once. Others arrive later.
export const raceBody = (kit) => ready.get(fittings[kit].key) ?? null;

export async function collectBodies(kits, compact = false, patience = 9000) {
  if (compact) return;
  await Promise.race([
    new Promise((done) => setTimeout(done, patience)),
    Promise.all(
      [...new Set(kits)].map(async (kit) => {
        const { key } = fittings[kit];
        if (ready.has(key)) return;
        const motor = await parkMotor(key);
        if (motor && !ready.has(key))
          ready.set(key, {
            ...motor,
            pieces: divide(
              kit === 2
                ? refinePhantom(motor.geo)
                : kit === 4
                  ? fitBuggyCabin(motor.geo)
                  : motor.geo,
              kit,
            ),
          });
      }),
    ),
  ]);
}

export const warmBodies = async (compact) => {
  for (let kit = 0; kit < fittings.length; kit++)
    await collectBodies([kit], compact, 60000);
};

// Copy the listed triangles with their own vertices. Neighbouring vertices
// stay together so a dent only has to visit a few short runs.
function extract(source, triangles, scale, place) {
  const { position, normal, uv, motor } = source.attributes;
  // Pack the cell and its first-seen ordinal into an exact integer.
  // Numeric sorting keeps the original stable dent order without pairs
  // or allocating a hash map for every panel.
  const used = new Uint32Array(Math.min(position.count, triangles.length));
  const keys = new Float64Array(used.length);
  const stride = used.length + 1;
  let count = 0;
  const cell = (i) =>
    (Math.floor((position.getZ(i) + 8) * 4) * 64 +
      Math.floor((position.getY(i) + 1) * 4)) *
      64 +
    Math.floor((position.getX(i) + 4) * 4);
  for (let j = 0; j < triangles.length; j++) {
    const i = triangles[j];
    if (place[i]) continue;
    place[i] = 1;
    used[count] = i;
    keys[count] = cell(i) * stride + count;
    count++;
  }
  const order = keys.subarray(0, count).sort();
  const data = {
    position: new Float32Array(3 * count),
    normal: new Float32Array(3 * count),
    uv: new Uint16Array(2 * count),
    motor: new Uint8Array(2 * count),
  };
  for (let j = 0; j < count; j++) {
    const i = used[order[j] % stride];
    place[i] = j;
    data.position[3 * j] = position.getX(i) * scale;
    data.position[3 * j + 1] = position.getY(i) * scale;
    data.position[3 * j + 2] = position.getZ(i) * scale;
    data.normal[3 * j] = normal.getX(i);
    data.normal[3 * j + 1] = normal.getY(i);
    data.normal[3 * j + 2] = normal.getZ(i);
    data.uv[2 * j] = uv.array[2 * i];
    data.uv[2 * j + 1] = uv.array[2 * i + 1];
    data.motor[2 * j] = motor.array[2 * i];
    data.motor[2 * j + 1] = motor.array[2 * i + 1];
  }
  const index = new Uint32Array(triangles.length);
  for (let j = 0; j < index.length; j++) index[j] = place[triangles[j]];
  for (let j = 0; j < count; j++) place[used[j]] = 0;
  return { ...data, index };
}

// The buggy's windscreen and the hot rod's radiator bars were drawn into the
// painted chart of the source models. Tell them apart by chart position.
const windscreen = (kit, uv, v) =>
  kit === 4 && uv.getX(v) > 0.93 && uv.getY(v) > 0.7 && uv.getY(v) < 0.88;
const radiatorBar = (kit, p, uv, v) =>
  kit === 5 &&
  p.getZ(v) < -1.95 &&
  Math.abs(p.getX(v)) < 0.3 &&
  uv.getX(v) > 0.086 &&
  uv.getX(v) < 0.18 &&
  uv.getY(v) > 0.29 &&
  uv.getY(v) < 0.41;

// Only the bumper breaks away at the front, never the bonnet above it. The
// height of the cut is a share of the body. The single-seater sheds its wing.
const noseCut = [0.4, 0.4, 0.4, 0.72, 0.4, 0.4, 0.4, 0.4];

// Sort a body into chassis, panels, glass and wheels once per model.
export function divide(geo, kit) {
  const { scale, wing } = fittings[kit];
  const { position: p, axle, motor, uv } = geo.attributes;
  const { near, glass, distant } = geo.userData;
  const index = geo.index.array;
  const span = [Infinity, -Infinity, 0, 0];
  const hubs = [];
  for (let i = 0; i < near; i++) {
    const v = index[i];
    if (axle.getX(v) > 0.5) {
      const side = p.getX(v) < 0 ? -1 : 1,
        y = axle.getY(v),
        z = axle.getZ(v);
      let hub = hubs.find((h) => h.side === side && Math.abs(h.z - z) < 0.3);
      if (!hub) hubs.push((hub = { side, y, z, lo: 9, hi: -9, list: [] }));
      const x = p.getX(v);
      hub.lo = Math.min(hub.lo, x);
      hub.hi = Math.max(hub.hi, x);
    } else {
      span[0] = Math.min(span[0], p.getZ(v));
      span[1] = Math.max(span[1], p.getZ(v));
      span[2] = Math.max(span[2], Math.abs(p.getX(v)));
      span[3] = Math.max(span[3], p.getY(v));
    }
  }
  const [nose, tail, half, height] = span;
  const front = Math.min(...hubs.map((h) => h.z)),
    rear = Math.max(...hubs.map((h) => h.z));
  const radius = geo.userData.radius;
  const lists = {
    body: [],
    hood: [],
    front: [],
    rear: [],
    left: [],
    right: [],
    wing: [],
  };
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3(),
    n = new T.Vector3(),
    delta = new T.Vector3();
  const lens = { head: [], tail: [] };
  const panes = [];
  if (kit === 5)
    for (let v = 0; v < p.count; v++)
      if (motor.getX(v) === 10 && radiatorBar(kit, p, uv, v)) motor.setX(v, 11);
  for (let i = 0; i < near; i += 3) {
    const first = index[i],
      second = index[i + 1],
      third = index[i + 2];
    a.fromBufferAttribute(p, first);
    if (axle.getX(first) > 0.5) {
      const z = axle.getZ(first),
        side = a.x < 0 ? -1 : 1;
      hubs
        .find((h) => h.side === side && Math.abs(h.z - z) < 0.3)
        .list.push(first, second, third);
      continue;
    }
    if (motor.getX(first) === 10 && windscreen(kit, uv, first)) {
      panes.push(first, second, third);
      continue;
    }
    b.fromBufferAttribute(p, second);
    c.fromBufferAttribute(p, third);
    n.copy(b).sub(a).cross(delta.copy(c).sub(a)).normalize();
    a.add(b).add(c).divideScalar(3);
    const kind = motor.getX(first);
    // Cabin and marker lamps do not throw a beam.
    if ((kind === 5 && a.z < front) || (kind === 6 && a.z > rear))
      (kind === 5 ? lens.head : lens.tail).push(a.clone());
    const flank = Math.abs(a.x) > half * 0.72 && Math.abs(n.x) > 0.45;
    let name = "body";
    if (
      wing &&
      ((a.y * scale > wing && a.z > rear - 0.25) ||
        (kind === 12 && Math.abs(uv.getY(first) - wingChart) < 0.01))
    )
      name = "wing";
    else if (a.z < front - radius * 1.02 && a.y < height * noseCut[kit])
      name = "front";
    else if (a.z > rear + radius * 1.05 && a.y < height * 0.82) name = "rear";
    else if (
      a.z < front + radius * 1.15 &&
      n.y > 0.45 &&
      a.y > radius * 1.5 &&
      Math.abs(a.x) < half * 0.7
    )
      name = "hood";
    else if (
      flank &&
      a.z > front + radius * 1.12 &&
      a.z < rear - radius * 1.12 &&
      a.y > height * 0.2 &&
      a.y < height * 0.68
    )
      name = a.x < 0 ? "left" : "right";
    lists[name].push(first, second, third);
  }
  const cut = {};
  const place = new Uint32Array(p.count);
  for (const [name, list] of Object.entries(lists))
    if (list.length) cut[name] = extract(geo, list, scale, place);
  return {
    cut,
    glass:
      glass || panes.length
        ? extract(
            geo,
            [...index.subarray(near, near + glass), ...panes],
            scale,
            place,
          )
        : null,
    far: extract(
      geo,
      index.subarray(near + glass, near + glass + distant),
      scale,
      place,
    ),
    wheels: hubs.map(({ side, y, z, lo, hi, list }) => ({
      side,
      x: ((lo + hi) / 2) * scale,
      y: y * scale,
      z: z * scale,
      data: extract(geo, list, scale, place),
    })),
    radius: radius * scale,
    nose: nose * scale,
    tail: tail * scale,
    half: half * scale,
    height: height * scale,
    lens: lampCentres(lens, scale),
  };
}

function lampCentres({ head, tail }, scale) {
  const mean = (list) => {
    if (!list.length) return null;
    const v = new T.Vector3();
    for (const q of list) v.add(new T.Vector3(Math.abs(q.x), q.y, q.z));
    return v.multiplyScalar(scale / list.length);
  };
  return { head: mean(head), tail: mean(tail) };
}

function build(data, pivot = new T.Vector3(), tint = null) {
  const count = data.position.length / 3;
  const geo = new T.BufferGeometry();
  const position = data.position.slice(),
    colour = new Float32Array(3 * count).fill(1);
  for (let i = 0; i < count; i++) {
    position[3 * i] -= pivot.x;
    position[3 * i + 1] -= pivot.y;
    position[3 * i + 2] -= pivot.z;
    if (tint && data.motor[2 * i] !== 4) tint.toArray(colour, 3 * i);
  }
  geo.setAttribute("position", new T.BufferAttribute(position, 3));
  geo.setAttribute("skin", new T.BufferAttribute(data.position, 3));
  geo.setAttribute("normal", new T.BufferAttribute(data.normal.slice(), 3));
  geo.setAttribute("color", new T.BufferAttribute(colour, 3));
  geo.setAttribute("uv", new T.BufferAttribute(data.uv, 2, true));
  geo.setAttribute("motor", new T.BufferAttribute(data.motor, 2));
  geo.setIndex(new T.BufferAttribute(data.index, 1));
  return geo;
}

function centre({ position }) {
  const box = new T.Box3().setFromArray(position);
  return box.getCenter(new T.Vector3());
}

// The player retains the race paint pipeline (body-space flakes, local
// parallax, wet coat, wear and livery). Do not tint the grille, leather,
// rubber or lamps with the workshop swatch. Split only the player's mesh.
const separated = new WeakMap();
function paintGroups(piece, door) {
  if (separated.has(piece)) return separated.get(piece);
  const shell = [],
    trim = [];
  for (let j = 0; j < piece.index.length; j += 3) {
    const id = piece.motor[2 * piece.index[j]];
    const list = id === 0 || id === 10 || (door && id === 9) ? shell : trim;
    list.push(piece.index[j], piece.index[j + 1], piece.index[j + 2]);
  }
  // Remap once. Sharing the full vertex buffer between both materials
  // would also double the number of points visited by every dent.
  const surface = (indices) => {
    if (!indices.length) return null;
    if (indices.length === piece.index.length) return piece;
    const used = [...new Set(indices)].sort((a, b) => a - b);
    const remap = new Uint32Array(piece.position.length / 3);
    used.forEach((v, i) => {
      remap[v] = i;
    });
    const copy = (a, size) => {
      const b = new a.constructor(used.length * size);
      for (let j = 0; j < used.length; j++)
        for (let k = 0; k < size; k++) b[j * size + k] = a[used[j] * size + k];
      return b;
    };
    return {
      position: copy(piece.position, 3),
      normal: copy(piece.normal, 3),
      motor: copy(piece.motor, 2),
      uv: copy(piece.uv, 2),
      index: Uint32Array.from(indices, (i) => remap[i]),
    };
  };
  const groups = [surface(shell), surface(trim)];
  separated.set(piece, groups);
  return groups;
}

function playerPanel(piece, pivot, coat, door) {
  const [base, trim] = paintGroups(piece, door);
  const enamel = base && build(base, pivot);
  if (enamel) {
    const { skin, color, motor } = enamel.attributes;
    if (motor.getX(0) === 10)
      enamel.setAttribute("chartUV", enamel.attributes.uv);
    const uv = new T.BufferAttribute(new Float32Array(2 * skin.count), 2);
    const paint = new T.Color(coat);
    for (let i = 0; i < skin.count; i++) {
      const x = skin.getX(i),
        y = skin.getY(i),
        z = skin.getZ(i);
      const ao = 0.24 + (0.76 * motor.getY(i)) / 255;
      color.setXYZ(i, paint.r * ao, paint.g * ao, paint.b * ao);
      uv.setXY(i, (x + 0.62 * z) * 0.26 + 0.5, (y + 0.19 * z) * 0.55);
    }
    enamel.setAttribute("uv", uv);
  }
  return { enamel, hardware: trim && build(trim, pivot) };
}

// Height of the outer skin below a point, from the light silhouette mesh.
function surface(far, x, z) {
  const mesh = new T.Mesh(far, new T.MeshBasicMaterial({ side: 2 }));
  const ray = new T.Raycaster(
    new T.Vector3(x, 5, z),
    new T.Vector3(0, -1, 0),
    0,
    5,
  );
  return ray.intersectObject(mesh)[0]?.point.y ?? null;
}

// Replace the compact coachwork of a finished vehicle() with a modelled body.
export function dress(
  root,
  body,
  { kit, player, coat, equipped, wear, probe, rim, stripe, tools, spec },
) {
  const { pieces } = body;
  const { gun: gunSpot, head, tail } = fittings[kit];
  const data = root.userData;
  const { shell, parts, wheels, guns, mats, finish } = data;
  const factoryWing = player && (kit === 0 || kit === 1) ? parts.wing : null;
  const state = new T.Vector4(0, 0, 1, 1.49);
  if (player && wear)
    factoryGraphics(
      mats.paint,
      kit,
      body.map,
      kit === 4 || kit === 5 ? null : tools.plateMap(tools.number),
    );
  const paint = lacquer({ ...body, coat }, probe, state, true);
  const glass = player ? mats.glass : glazing(probe, state);
  const surfaceFinish = bodyFinish(
    player ? { trim: paint } : { paint, glass },
    wear,
    false,
    wheels,
  );
  if (!player) {
    mats.paint.dispose();
    mats.glass.dispose();
    mats.paint = paint;
    mats.glass = glass;
  }
  // Guns, brackets and lamps keep the original damage uniforms.
  data.finish = {
    ...(player ? finish : surfaceFinish),
    hit(...args) {
      finish.hit(...args);
      surfaceFinish.hit(...args);
    },
    wreck(kind) {
      finish.wreck(kind);
      return surfaceFinish.wreck(kind);
    },
    reset() {
      finish.reset();
      surfaceFinish.reset();
    },
    tick(...args) {
      finish.tick(...args);
      surfaceFinish.tick(...args);
    },
  };

  root.scale.x = 1;
  const far = build(pieces.far);
  const mesh = (geometry, material, cast = true) => {
    const m = new T.Mesh(geometry, material);
    m.castShadow = cast;
    m.receiveShadow = true;
    // Aim at the light silhouette, once per car.
    m.userData.impactProxy = false;
    return m;
  };
  for (const [name, piece] of Object.entries(pieces.cut)) {
    const fixed = name === "body";
    const pivot = fixed ? new T.Vector3() : centre(piece);
    const panel = fixed ? shell : (parts[name] ??= new T.Group());
    if (!fixed) {
      panel.name = name;
      panel.position.copy(pivot);
      shell.add(panel);
    }
    const { enamel, hardware } = player
      ? playerPanel(
          piece,
          pivot,
          coat,
          kit === 7 && (name === "left" || name === "right"),
        )
      : { hardware: build(piece, pivot) };
    const chassis = mesh(hardware ?? enamel, hardware ? paint : mats.paint);
    if (fixed) chassis.userData.impactProxy = far;
    panel.add(chassis);
    if (hardware && enamel) panel.add(mesh(enamel, mats.paint));
  }
  for (const name of Object.keys(parts))
    if (!pieces.cut[name] && parts[name] !== factoryWing) {
      parts[name].removeFromParent();
      delete parts[name];
    }
  if (pieces.glass) {
    const window = build(pieces.glass);
    if (player) {
      window.computeBoundingBox();
      const { min, max } = window.boundingBox;
      glass.userData.paneLimits = new T.Vector2(
        min.y,
        Math.max(min.y + 0.01, max.y),
      );
      const { color } = window.attributes;
      for (let i = 0; i < color.count; i++)
        color.setXYZ(i, 0.035, 0.062, 0.087);
    }
    shell.add(mesh(window, glass, false));
  }

  // Refill the steering pivots with the modelled wheels.
  const sorted = [...pieces.wheels].sort(
    (a, b) => a.side - b.side || a.z - b.z,
  );
  wheels.sort(
    (a, b) =>
      Math.sign(a.position.x) - Math.sign(b.position.x) ||
      a.position.z - b.position.z,
  );
  if (player && kit === 6 && sorted.length === 4) {
    // The armoured donor has two axles. The Goliath has a tandem bogie.
    for (const side of [-1, 1]) {
      const rear = sorted.find((h) => h.side === side && h.z > 0);
      sorted.push({ ...rear, x: side * 0.953, z: 0.49 });
    }
    sorted.sort((a, b) => a.side - b.side || a.z - b.z);
  }
  if (wheels.length === 6 && sorted.length === 4) {
    for (const i of [4, 1]) wheels.splice(i, 1)[0].removeFromParent();
  }
  while (wheels.length > sorted.length) wheels.pop().removeFromParent();
  const tint = rim == null ? null : new T.Color(rim).multiplyScalar(1.6);
  sorted.forEach((wheel, i) => {
    const w = wheels[i];
    if (player) {
      fitWheel(w, wheel);
      return;
    }
    for (const child of [...w.children]) {
      child.removeFromParent();
      child.geometry?.dispose();
    }
    w.scale.setScalar(1);
    w.position.set(wheel.x, wheel.y, wheel.z);
    w.add(mesh(build(wheel.data, w.position, tint), paint));
    if (stripe) {
      const band = new T.Mesh(
        new T.TorusGeometry(wheel.y * 0.86, 0.009, 6, 56),
        new T.MeshStandardMaterial({ color: stripe, roughness: 0.6 }),
      );
      const box = new T.Box3().setFromArray(wheel.data.position);
      band.rotation.y = Math.PI / 2;
      band.position.x =
        wheel.side *
        (Math.max(Math.abs(box.min.x), Math.abs(box.max.x)) -
          Math.abs(wheel.x) -
          0.012);
      w.add(band);
    }
  });

  if (player) data.showWheelFaces = wheelVisibility(root);
  // Seat each weapon on the bodywork below it.
  const bracket = [];
  for (const side of [-1, 1]) {
    const gun = guns[side];
    gun.scale.multiplyScalar(
      player ? [0.76, 0.87, 0.83, 0.69, 0.72, 0.73, 0.91, 0.74][kit] : 0.82,
    );
    gun.updateMatrixWorld(true);
    gun.position.set(0, 0, 0);
    gun.updateMatrixWorld(true);
    const box = new T.Box3();
    const local = new T.Box3();
    for (const part of gun.children) {
      if (!part.isMesh) continue;
      part.geometry.computeBoundingBox();
      box.union(local.copy(part.geometry.boundingBox));
    }
    box.min.multiply(gun.scale);
    box.max.multiply(gun.scale);
    const x = side * gunSpot[0],
      z = gunSpot[1];
    const y = [0.794, 1.136, 0.702, 0.647, 1.5, 1.664, 1.446, 1.02][kit];
    gun.position.set(
      x - (box.min.x + box.max.x) / 2,
      y + (player ? 0.053 : 0.075) - box.min.y,
      z - (box.min.z + box.max.z) / 2,
    );
    data.guns[side].userData.home = gun.position.z;
    if (player && side === 1)
      data.primaryTip = [x, gun.position.y, gun.position.z - gun.scale.z];
    if (player) {
      gun.updateMatrix();
      gun.traverse((m) => {
        if (!m.geometry?.attributes.skin) return;
        m.geometry.attributes.skin
          .copy(m.geometry.attributes.position)
          .applyMatrix4(gun.matrix);
      });
    }
    bracket.push([x, y, z]);
  }
  const steel =
    !player &&
    new T.MeshStandardMaterial({
      color: 0x1b1d20,
      metalness: 0.7,
      roughness: 0.42,
    });
  for (const [x, y, z] of bracket)
    for (const dz of [-0.14, 0.14]) {
      if (player) {
        const station = z + dz * 0.83;
        const measured = surface(far, x, station);
        const foot =
          measured && Math.abs(y - measured) < 0.19
            ? Math.min(measured, y)
            : y - 0.042;
        tools.box(
          0x11161d,
          x,
          foot - 0.019,
          station,
          0.173,
          0.072,
          0.154,
          0.013,
        );
        tools.box(
          0x46505a,
          x,
          (foot + y) * 0.5 + 0.027,
          station,
          0.12,
          y - foot + 0.102,
          0.097,
          0.012,
        );
        tools.box(0x181c22, x, y + 0.056, station, 0.17, 0.021, 0.125);
        tools.cyl(
          0xa2a6aa,
          x,
          y + 0.041,
          station,
          0.016,
          0.151,
          "x",
          "trim",
          6,
        );
        continue;
      }
      const post = new T.Mesh(new T.BoxGeometry(0.07, 0.2, 0.05), steel);
      post.position.set(x, y + 0.03, z + dz);
      post.castShadow = true;
      shell.add(post);
    }

  // Move the lamp glare onto the modelled lenses.
  const spots = {
    head:
      pieces.lens.head?.clone() ??
      new T.Vector3(...(head?.[0] ?? [0.4, 0.4, 9])),
    tail:
      pieces.lens.tail?.clone() ??
      new T.Vector3(...(tail?.[0].slice(0, 3) ?? [0.6, 0.7, 2.2])),
  };
  if (player) fitPlayerLights(root, kit, spots, tools);
  const flare = shell.children.find((o) => o.geometry?.attributes.corner);
  if (flare) {
    const anchors = flare.geometry.attributes.position;
    for (let i = 0; i < anchors.count; i++) {
      const back = Math.floor(i / 4) % 2,
        side = i < 8 ? -1 : 1;
      const spot = back ? spots.tail : spots.head;
      anchors.setXYZ(
        i,
        side * spot.x,
        // A car without headlights hides the front pair under the road.
        spot.z === 9 ? -9 : spot.y,
        spot.z + (back ? 0.05 : 0),
      );
    }
  }
  if (!player && !pieces.lens.tail && tail) {
    const lens = [];
    for (const [x, y, z, r] of tail)
      for (const side of x ? [-1, 1] : [1]) {
        const g = new T.CylinderGeometry(r, r, 0.03, 20).rotateX(Math.PI / 2);
        g.translate(side * x, y, z);
        lens.push(g);
      }
    for (const g of lens) {
      g.setAttribute("skin", g.attributes.position);
      const rgb = new Float32Array(g.attributes.position.count * 3);
      const red = new T.Color(0x940307);
      for (let i = 0; i < rgb.length; i += 3) red.toArray(rgb, i);
      g.setAttribute("color", new T.BufferAttribute(rgb, 3));
      shell.add(mesh(g, mats.light, false));
    }
  }
  const setLamps = data.setLamps;
  // The rear spill was tuned for a flat panel right behind the lamps.
  const spill = root.children.find((o) => o.isPointLight);
  if (spill) spill.position.z = pieces.tail + 0.55;
  data.setLamps = (c, fade) => {
    setLamps(c, fade);
    state.z = c.dead ? 0 : 1;
    state.w = c.braking ? 6.4 : 1.49;
  };

  // Upgrades are bolted on in shell coordinates; give them real surfaces.
  // Mounting coordinates are measured on the painted panels. Mirrors and
  // mudguards extend beyond the sills; the original race hitboxes stay fixed.
  const [side, sill, wingZ, deck, exhaustZ, bumperY] = [
    [0.97, 0.55, 1.83, 0.86, 2.16, 0.344],
    [0.83, 0.74, 1.92, 1.08, 2.12, 0.57],
    [0.85, 0.46, 1.73, 0.725, 2.03, 0.335],
    [0.62, 0.414, 2, 0.658, 2.11, 0.293],
    [0.64, 0.435, 1.72, 0.81, 1.77, 0.294],
    [0.72, 0.58, 1.82, 0.87, 2.025, 0.42],
    [0.947, 0.785, 2.08, 2.136, 2.51, 0.53],
    [0.858, 0.61, 1.39, 1.44, 1.89, 0.41],
  ][kit];
  data.fit = {
    coat,
    hood: surface(far, 0, -1.6) ?? undefined,
    roof: Math.max(
      surface(far, 0, 0) ?? 0,
      surface(far, 0.48, 0.22) ?? 0,
      pieces.height * 0.66,
    ),
    wingZ,
    deck,
    exhaustZ,
    bumperY,
    sill,
    height: pieces.height,
    side,
    nose: pieces.nose,
    tail: pieces.tail,
  };
  if (factoryWing) {
    factoryWing.position.set(0, deck + 0.356, wingZ);
    factoryWing.scale.set(0.93, 0.85, 0.94);
  }
  data.nozzle = exhaustZ + 0.113;
  seatDriver(kit, tools, player);
  if (player) fitPlayerHardware(root, kit, tools, spec, equipped);
  else tools.finish(shell);
  if (!player) data.detail = distantBody(root, far, paint, coat);
  data.dressed = true;
}

// One silhouette mesh beyond about forty metres, and an unlit copy which the
// player's reflection cube can draw.
function distantBody(root, far, paint, coat) {
  const { shell, wheels } = root.userData;
  const body = new T.Mesh(far, paint);
  body.name = "distant-body";
  body.receiveShadow = true;
  body.visible = false;
  const image = new T.Mesh(
    far,
    new T.MeshBasicMaterial({
      color: new T.Color(coat).multiplyScalar(0.55),
      side: T.DoubleSide,
    }),
  );
  image.name = "reflected-rival";
  image.layers.set(2);
  image.visible = false;
  root.add(body, image);
  return (distance, intact, wrecked = false) => {
    image.visible = intact && !wrecked && distance < 38;
    const simple = intact && distance > (body.visible ? 46 : 52);
    if (simple !== body.visible) {
      body.visible = simple;
      shell.visible = !simple;
      for (const wheel of wheels) wheel.visible = !simple;
    }
    for (const m of [body, image])
      if (m.visible) {
        m.position.copy(shell.position);
        m.quaternion.copy(shell.quaternion);
      }
  };
}
