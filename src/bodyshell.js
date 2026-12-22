import * as T from "three";
import { tablet } from "./device.js";
import { bodyFinish } from "./impact.js";
import { livery } from "./custom.js";
import { glazing, lacquer, parkMotor } from "./showroom.js";

// Modelled bodies for the eight race cars. They keep the hierarchy built by
// vehicle(): a sprung shell, detachable panels, steered wheels and weapons,
// so collisions, dents, repairs and upgrades work as before.
//   key, scale, gun x and z, height above which the tail counts as a wing,
//   lamp positions for bodies whose chart has no lens surfaces
const fittings = [
  { key: "goblin", scale: 1, gun: [0.7, -0.62] },
  { key: "lightbody", scale: 0.95, gun: [0.55, -1.1] },
  { key: "racer", scale: 1.02, gun: [0.7, -0.75], wing: 0.92 },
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
    gun: [0.4, -0.1],
    head: [[0.38, 0.62, -1.9]],
    tail: [[0.7, 0.27, 2.1, 0.04]],
  },
  {
    key: "hotrod",
    scale: 1.03,
    gun: [0.4, 0.05],
    head: [[0.42, 0.72, -1.72]],
    tail: [[0.72, 0.62, 2.16, 0.055]],
  },
  { key: "armored", scale: 0.8, gun: [0.62, -1.75] },
  { key: "placeholder", scale: 1.1, gun: [0.5, -1.2], wing: 1.12 },
];

const ready = new Map();

// Bodies already in memory can be fitted at once. Others arrive later.
export const raceBody = (kit) => ready.get(fittings[kit].key) ?? null;

export async function collectBodies(kits, compact = false, patience = 9000) {
  if (tablet || compact) return;
  await Promise.race([
    new Promise((done) => setTimeout(done, patience)),
    Promise.all(
      [...new Set(kits)].map(async (kit) => {
        const { key } = fittings[kit];
        if (ready.has(key)) return;
        const motor = await parkMotor(key);
        if (motor) ready.set(key, { ...motor, pieces: divide(motor.geo, kit) });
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
function extract(source, triangles, scale) {
  const { position, normal, uv, motor } = source.attributes;
  const used = [...new Set(triangles)];
  const cell = (i) =>
    (Math.floor((position.getZ(i) + 8) * 4) * 64 +
      Math.floor((position.getY(i) + 1) * 4)) *
      64 +
    Math.floor((position.getX(i) + 4) * 4);
  const order = used.map((i) => [cell(i), i]).sort((a, b) => a[0] - b[0]);
  const place = new Map(order.map(([, i], j) => [i, j]));
  const data = {
    position: new Float32Array(3 * used.length),
    normal: new Float32Array(3 * used.length),
    uv: new Uint16Array(2 * used.length),
    motor: new Uint8Array(2 * used.length),
  };
  order.forEach(([, i], j) => {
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
  });
  return { ...data, index: Uint32Array.from(triangles, (i) => place.get(i)) };
}

// Sort a body into chassis, panels, glass and wheels once per model.
export function divide(geo, kit) {
  const { scale, wing } = fittings[kit];
  const { position: p, axle, motor } = geo.attributes;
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
    n = new T.Vector3();
  const lens = { head: [], tail: [] };
  for (let i = 0; i < near; i += 3) {
    const tri = [index[i], index[i + 1], index[i + 2]];
    a.fromBufferAttribute(p, tri[0]);
    if (axle.getX(tri[0]) > 0.5) {
      const z = axle.getZ(tri[0]),
        side = a.x < 0 ? -1 : 1;
      hubs
        .find((h) => h.side === side && Math.abs(h.z - z) < 0.3)
        .list.push(...tri);
      continue;
    }
    b.fromBufferAttribute(p, tri[1]);
    c.fromBufferAttribute(p, tri[2]);
    n.copy(b).sub(a).cross(c.clone().sub(a)).normalize();
    a.add(b).add(c).divideScalar(3);
    const kind = motor.getX(tri[0]);
    // Cabin and marker lamps do not throw a beam.
    if ((kind === 5 && a.z < front) || (kind === 6 && a.z > rear))
      (kind === 5 ? lens.head : lens.tail).push(a.clone());
    const flank = Math.abs(a.x) > half * 0.72 && Math.abs(n.x) > 0.45;
    let name = "body";
    if (wing && a.y * scale > wing && a.z > rear - 0.25) name = "wing";
    else if (a.z < front - radius * 1.02 && a.y < height * 0.72) name = "front";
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
    lists[name].push(...tri);
  }
  const cut = {};
  for (const [name, list] of Object.entries(lists))
    if (list.length) cut[name] = extract(geo, list, scale);
  return {
    cut,
    glass: glass
      ? extract(geo, index.subarray(near, near + glass), scale)
      : null,
    far: extract(
      geo,
      index.subarray(near + glass, near + glass + distant),
      scale,
    ),
    wheels: hubs.map(({ side, y, z, lo, hi, list }) => ({
      side,
      x: ((lo + hi) / 2) * scale,
      y: y * scale,
      z: z * scale,
      data: extract(geo, list, scale),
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
  { kit, player, coat, colorIndex, equipped, wear, probe, rim, stripe },
) {
  const { pieces } = body;
  const { gun: gunSpot, head, tail } = fittings[kit];
  const data = root.userData;
  const { shell, parts, wheels, guns, mats, finish } = data;
  const old = new Set([mats.paint, mats.trim, mats.glass, mats.light]);
  for (const group of [shell, ...Object.values(parts)])
    for (const mesh of [...group.children]) {
      if (!mesh.isMesh) continue;
      const plate =
        mesh.geometry.type === "PlaneGeometry" && mesh.material.emissiveMap;
      if (!old.has(mesh.material) && !plate) continue;
      mesh.removeFromParent();
      mesh.geometry.dispose();
    }

  const state = new T.Vector4(0, 0, 1, 1.49);
  const paint = lacquer({ ...body, coat }, probe, state, true);
  const glass = glazing(probe, state);
  if (player) livery(paint, colorIndex, equipped);
  const surfaceFinish = bodyFinish({ paint, glass }, wear, player);
  mats.paint.dispose();
  mats.glass.dispose();
  mats.paint = paint;
  mats.glass = glass;
  // Guns, brackets and lamps keep the original damage uniforms.
  data.finish = {
    ...surfaceFinish,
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
    if (name === "body") {
      const chassis = mesh(build(piece), paint);
      chassis.userData.impactProxy = far;
      shell.add(chassis);
      continue;
    }
    const pivot = centre(piece);
    const panel = (parts[name] ??= new T.Group());
    panel.name = name;
    panel.position.copy(pivot);
    panel.add(mesh(build(piece, pivot), paint));
    shell.add(panel);
  }
  for (const name of Object.keys(parts))
    if (!pieces.cut[name]) {
      parts[name].removeFromParent();
      delete parts[name];
    }
  if (pieces.glass) shell.add(mesh(build(pieces.glass), glass, false));

  // Refill the steering pivots with the modelled wheels.
  const sorted = [...pieces.wheels].sort(
    (a, b) => a.side - b.side || a.z - b.z,
  );
  while (wheels.length > sorted.length) wheels.pop().removeFromParent();
  const tint = rim == null ? null : new T.Color(rim).multiplyScalar(1.6);
  sorted.forEach((wheel, i) => {
    const w = wheels[i];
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

  // Seat each weapon on the bodywork below it.
  const bracket = [];
  for (const side of [-1, 1]) {
    const gun = guns[side];
    gun.scale.multiplyScalar(0.82);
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
    const y = surface(far, x, z) ?? pieces.height * 0.7;
    gun.position.set(
      x - (box.min.x + box.max.x) / 2,
      y + 0.075 - box.min.y,
      z - (box.min.z + box.max.z) / 2,
    );
    data.guns[side].userData.home = gun.position.z;
    bracket.push([x, y, z]);
  }
  const steel = new T.MeshStandardMaterial({
    color: 0x1b1d20,
    metalness: 0.7,
    roughness: 0.42,
  });
  for (const [x, y, z] of bracket)
    for (const dz of [-0.14, 0.14]) {
      const post = new T.Mesh(new T.BoxGeometry(0.07, 0.2, 0.05), steel);
      post.position.set(x, y + 0.03, z + dz);
      post.castShadow = true;
      shell.add(post);
    }

  // Move the lamp glare onto the modelled lenses.
  const spots = {
    head: pieces.lens.head ?? new T.Vector3(...(head?.[0] ?? [0.4, 0.4, 9])),
    tail:
      pieces.lens.tail ??
      new T.Vector3(...(tail?.[0].slice(0, 3) ?? [0.6, 0.7, 2.2])),
  };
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
        spot.z + (back ? 0.05 : -0.05),
      );
    }
  }
  if (!pieces.lens.tail && tail) {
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
    if (spill) spill.intensity *= 0.4;
    state.z = c.dead ? 0 : 1;
    state.w = c.braking ? 6.4 : 1.49;
  };

  // Upgrades are bolted on in shell coordinates; give them real surfaces.
  data.fit = {
    hood: surface(far, 0, -1.6) ?? undefined,
    side: pieces.half,
    nose: pieces.nose,
    tail: pieces.tail,
  };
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
