import { labelFields } from "./language.js";
import * as T from "three";
import { texture } from "./car.js";
import { arsenal, wrap } from "./race.js";
export const supplies = {
  weapon: ["무기", 0xffaf37],
  shield: ["실드", 0x43ccff],
  repair: ["수리", 0x65ffa0],
  emp: ["EMP", 0xc58aff],
};
labelFields(supplies, [0]);
function label(type) {
  const ink = "#" + supplies[type][1].toString(16);
  return texture(176, 176, (c) => {
    c.lineJoin = "round";
    c.lineCap = "round";
    c.lineWidth = 9;
    c.strokeStyle = ink;
    c.fillStyle = "#05131eee";
    const path = new Path2D("M88 7 L164 50 V126 L88 169 L12 126 V50 Z");
    c.fill(path);
    c.stroke(path);
    c.fillStyle = ink;
    const glyph = new Path2D(
      {
        weapon:
          "M45 118 V68 L56 48 L67 68 V118 Z M76 118 V55 L88 34 L100 55 V118 Z M109 118 V68 L120 48 L131 68 V118 Z M45 126 H131 V136 H45Z",
        shield: "M88 39 L126 55 Q126 113 88 137 Q50 113 50 55 Z",
        repair: "M74 43 H102 V74 H133 V102 H102 V133 H74 V102 H43 V74 H74Z",
        emp: "M106 31 L52 97 H86 L70 145 L129 79 H94 Z",
      }[type],
    );
    if (type === "shield") c.stroke(glyph);
    else c.fill(glyph);
  });
}
export function suppliesFX(scene, g, models) {
  const icons = Object.fromEntries(
    Object.keys(supplies).map((k) => [k, label(k)]),
  );
  const pads = g.pads.map((p) => {
    const color = supplies[p.type][1];
    const group = new T.Group();
    const base = new T.Mesh(
      new T.RingGeometry(1, 1.19, 36),
      new T.MeshBasicMaterial({ color, side: T.DoubleSide }),
    );
    base.rotation.x = -Math.PI / 2;
    const icon = new T.Mesh(
      new T.PlaneGeometry(1.98, 1.98),
      new T.MeshBasicMaterial({
        map: icons[p.type],
        transparent: true,
        side: T.DoubleSide,
        depthWrite: false,
      }),
    );
    group.position.copy(g.track.point(p.s, p.x, 0.067));
    group.quaternion.copy(g.track.at(p.s).q);
    const dock = new T.Group();
    const alloy = new T.MeshStandardMaterial({
      color: 0x384454,
      metalness: 0.72,
      roughness: 0.28,
    });
    const lit = new T.MeshBasicMaterial({ color });
    // A chamfered armoured case with a three-dimensional insert and a luminous rim.
    const path = new T.Shape();
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      path[i ? "lineTo" : "moveTo"](Math.sin(a) * 0.918, Math.cos(a) * 0.918);
    }
    path.closePath();
    const body = new T.Mesh(
      new T.ExtrudeGeometry(path, {
        depth: 0.42,
        bevelSegments: 2,
        bevelSize: 0.067,
        bevelThickness: 0.065,
      }),
      alloy,
    );
    body.position.z = -0.21;
    body.castShadow = true;
    const bezel = new T.Mesh(new T.TorusGeometry(0.936, 0.044, 5, 6), lit);
    bezel.rotation.z = Math.PI / 6;
    bezel.position.z = 0.25;
    icon.position.z = 0.288;
    dock.add(body, bezel, icon);
    const halo = new T.Mesh(
      new T.RingGeometry(1.49, 1.56, 48),
      new T.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.64,
        depthWrite: false,
      }),
    );
    halo.rotation.x = -Math.PI / 2;
    const chevrons = [];
    for (let i = 0; i < 3; i++)
      for (const side of [-1, 1]) {
        const x = side * 1.92,
          z = 2 + i * 1.06;
        chevrons.push(
          x,
          0.105,
          z,
          x * 0.6,
          0.105,
          z - 0.51,
          x * 0.6,
          0.105,
          z - 0.21,
          x,
          0.105,
          z,
          x * 0.6,
          0.105,
          z - 0.21,
          x,
          0.105,
          z + 0.3,
        );
      }
    const guide = new T.BufferGeometry();
    guide.setAttribute("position", new T.Float32BufferAttribute(chevrons, 3));
    const approach = new T.Mesh(guide, base.material);
    group.add(dock, base, halo, approach);
    if (p.type === "weapon") {
      const paintLabel = (ctx) => {
        ctx.fillStyle = "#140e08fa";
        ctx.fillRect(0, 0, 320, 88 * g.laps);
        ctx.fillStyle = "#ffc465";
        ctx.font = "900 53px KR, sans-serif";
        ctx.textAlign = "center";
        for (let i = 0; i < g.laps; i++)
          ctx.fillText(
            arsenal[g.crate(g.player, p, i + 1)].name,
            160,
            88 * i + 63,
            304,
          );
      };
      const map = texture(320, 88 * g.laps, paintLabel);
      group.userData.refreshLabel = () => {
        paintLabel(map.image.getContext("2d"));
        map.needsUpdate = true;
      };
      map.repeat.y = 1 / g.laps;
      const plate = new T.Mesh(
        new T.PlaneGeometry(3.5, 0.96),
        new T.MeshBasicMaterial({
          map,
          transparent: true,
          depthWrite: false,
          side: T.DoubleSide,
        }),
      );
      plate.position.y = 1.51;
      dock.add(plate);
    }
    scene.add(group);
    return { group, dock, halo, p };
  });
  const shields = models.map((obj) => {
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      uniforms: { pulse: { value: 0 }, ink: { value: new T.Color(0x42bfff) } },
      vertexShader: `varying vec3 n;varying vec2 v;
 void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 n;varying vec2 v;uniform float pulse;uniform vec3 ink;
 void main(){
 vec2 p=v*vec2(26.,13.);
 p.x+=mod(floor(p.y),2.)*.5;
 float line=step(.944,max(fract(p.x),fract(p.y)));
 float edge=pow(1.-abs(normalize(n).z),2.);
 gl_FragColor=vec4(ink,.032+.14*line+.71*edge+pulse*(.27+.72*line));
 #include <colorspace_fragment>
 }`,
    });
    const bubble = new T.Mesh(new T.SphereGeometry(1, 40, 24), mat);
    bubble.position.y = 0.87;
    bubble.scale.set(1.58, 1.53, 3.05);
    const wave = new T.Mesh(
      new T.RingGeometry(0.934, 1, 80),
      new T.MeshBasicMaterial({
        transparent: true,
        color: 0xc78bff,
        blending: T.AdditiveBlending,
        depthWrite: false,
        side: T.DoubleSide,
      }),
    );
    wave.rotation.x = -Math.PI / 2;
    obj.add(bubble);
    scene.add(wave);
    return { bubble, wave, life: 0 };
  });
  return {
    refreshLabels() {
      for (const { group } of pads) group.userData.refreshLabel?.();
    },
    activate(c, type) {
      const fx = shields[c.id];
      fx.life = type === "emp" ? 0.48 : 0.32;
      fx.type = type;
      fx.wave.position.copy(g.pos(c, 0.64));
      fx.wave.material.color.set(supplies[type][1]);
    },
    update(dt) {
      for (const { group, dock, halo, p } of pads) {
        group.visible =
          !g.player.finish &&
          (p.type === "weapon"
            ? p.taken[0] !== g.player.lap
            : g.t >= p.ready) &&
          Math.abs(
            wrap(p.s - g.player.s + g.track.length / 2, g.track.length) -
              g.track.length / 2,
          ) < 186;
        if (group.visible && p.type === "weapon")
          dock.children[3].material.map.offset.y = 1 - g.player.lap / g.laps;
        if (!group.visible) continue;
        const phase = g.t * 2.4 + p.s;
        dock.position.y = 1.35 + 0.14 * Math.sin(phase);
        dock.rotation.y = 0.48 * Math.sin(phase * 0.67);
        dock.rotation.x = -0.15 + 0.052 * Math.cos(phase);
        const pulse = (g.t * 1.38) % 1;
        halo.scale.setScalar(0.74 + 0.62 * pulse);
        halo.material.opacity = 0.75 * (1 - pulse);
      }
      shields.forEach((fx, i) => {
        const { bubble, wave } = fx,
          c = g.cars[i];
        bubble.visible =
          !c.dead &&
          !(models[i].userData.fade > 0.28) &&
          !!(c.shield || c.deflect || c.jam);
        if (bubble.visible) {
          bubble.material.uniforms.ink.value.set(c.jam ? 0xc47aff : 0x42caff);
          bubble.material.uniforms.pulse.value =
            c.deflect * 3 + (c.jam ? 0.12 * Math.sin(46 * g.t) : 0);
        }
        fx.life = Math.max(0, fx.life - dt);
        wave.visible = !!fx.life;
        if (fx.life) {
          const t = fx.life / (fx.type === "emp" ? 0.48 : 0.32);
          wave.scale.setScalar((1 - t) * (fx.type === "emp" ? 22 : 4));
          wave.material.opacity = t;
        }
      });
    },
  };
}

// Rigid car surfaces are merged in construction order. Bounds over short
// runs keep adjacent triangles together without reordering the vertex buffers
// (their order is also used by the baked body shading).
const sections = new WeakMap();
function impactSections(geometry) {
  let list = sections.get(geometry);
  if (list) return list;
  const p = geometry.attributes.position;
  list = [];
  const size = 48 * 3,
    v = new T.Vector3();
  for (let start = 0; start < p.count; start += size) {
    const end = Math.min(p.count, start + size),
      box = new T.Box3();
    for (let j = start; j < end; j++)
      box.expandByPoint(v.fromBufferAttribute(p, j));
    list.push({ box, start, end });
  }
  sections.set(geometry, list);
  return list;
}

export function prepareImpacts(shell) {
  shell.traverse((mesh) => {
    if (mesh.isMesh && mesh.geometry.attributes.skin && !mesh.geometry.index)
      impactSections(mesh.geometry);
  });
}

// Find only the closest struck face. Skip tyres, decals and detached parts,
// and avoid computing, allocating and sorting a list of UVs and normals.
export function impactPoint(shell, target, center) {
  const inward = center.clone().sub(target).normalize();
  if (!inward.lengthSq()) return target;
  const ray = new T.Ray(target.clone().addScaledVector(inward, -0.86), inward);
  const local = new T.Ray(),
    inverse = new T.Matrix4(),
    point = new T.Vector3();
  const a = new T.Vector3(),
    b = new T.Vector3(),
    c = new T.Vector3(),
    best = new T.Vector3();
  let distance = Infinity;
  shell.traverseVisible((mesh) => {
    if (!mesh.isMesh || !mesh.geometry.attributes.skin) return;
    const g = mesh.geometry;
    if (g.index) {
      const hit = new T.Raycaster(ray.origin, inward, 0, 3.6).intersectObject(
        mesh,
        false,
      )[0];
      if (hit && hit.distance < distance) {
        distance = hit.distance;
        best.copy(hit.point);
      }
      return;
    }
    local.copy(ray).applyMatrix4(inverse.copy(mesh.matrixWorld).invert());
    const p = g.attributes.position,
      side = mesh.material.side;
    for (const { box, start, end } of impactSections(g)) {
      if (!local.intersectsBox(box)) continue;
      for (let j = start; j < end; j += 3) {
        a.fromBufferAttribute(p, j);
        b.fromBufferAttribute(p, j + 1);
        c.fromBufferAttribute(p, j + 2);
        const hit =
          side === T.BackSide
            ? local.intersectTriangle(c, b, a, true, point)
            : local.intersectTriangle(a, b, c, side !== T.DoubleSide, point);
        if (!hit) continue;
        const d = point.applyMatrix4(mesh.matrixWorld).distanceTo(ray.origin);
        if (d <= 3.6 && d < distance) {
          distance = d;
          best.copy(point);
        }
      }
    }
  });
  return distance < Infinity ? best : target;
}

// Keep original vertex buffers until the next pit reset. Local metal deforms where the impact occurred.
// Rigid panels use a local pivot. Include the struck removable panel in
// deformation and track its original geometry until the next respawn.
export function crumple(
  obj,
  point,
  amount,
  part,
  kind = "contact",
  queue = null,
) {
  const hit = obj.userData.shell.worldToLocal(point.clone());
  const dir = new T.Vector3(
    part === "right" ? -1 : part === "left" ? 1 : 0,
    part === "hood" ? -1 : 0.085,
    part === "rear" ? -1 : part === "front" ? 1 : 0,
  );
  const radius =
    { gun: 0.405, scatter: 0.321, twin: 0.58, laser: 0.49, rail: 0.76 }[kind] ??
    (amount > 19 ? 1.46 : 0.72);
  const { shell, parts } = obj.userData;
  const panel = parts[part];
  for (const mesh of panel?.visible
    ? [...shell.children, ...panel.children]
    : shell.children) {
    if (!mesh.isMesh || !mesh.geometry.attributes.color) continue;
    const localHit =
      mesh.parent === shell ? hit : mesh.parent.worldToLocal(point.clone());
    const job = {
      mesh,
      localHit,
      dir,
      radius,
      amount,
      list: impactSections(mesh.geometry),
      next: 0,
    };
    if (queue) queue.add(obj, job);
    else deform(job, 0, job.list.length);
  }
  const loose = obj.userData.parts[part];
  if (loose && loose.visible) {
    loose.rotation.z += 0.031 * (hit.x > 0 ? 1 : -1);
    loose.rotation.x = Math.min(0.145, loose.rotation.x + 0.031);
  }
}

// Collision, health, panel release and shader marks are immediate. Spread
// cosmetic vertex edits across frames during pileups or shotgun bursts.
// Each job captures the hit in the panel's own space before the car moves.
export function dentQueue() {
  let pending = [];
  return {
    add(obj, job) {
      // Bound cosmetic work even on devices unable to sustain the target.
      if (pending.length < 96) pending.push({ obj, job });
    },
    reset(obj) {
      pending = pending.filter((entry) => entry.obj !== obj);
    },
    draw(budgetMs) {
      if (!pending.length) return;
      const deadline = performance.now() + budgetMs;
      do {
        const { job } = pending[0];
        const end = Math.min(job.list.length, job.next + 8);
        deform(job, job.next, end);
        job.next = end;
        if (end === job.list.length) pending.shift();
      } while (pending.length && performance.now() < deadline);
    },
  };
}

function deform({ mesh, localHit, dir, radius, amount, list }, from, to) {
  const { position: p, color, normal } = mesh.geometry.attributes;
  const saved = mesh.userData;
  const v = new T.Vector3(),
    n = new T.Vector3();
  const force = 0.011 + Math.min(36, amount) * 0.0059;
  const positions = p.array;
  let first = p.count,
    last = -1;
  for (let index = from; index < to; index++) {
    const { box, start, end } = list[index];
    if (box.distanceToPoint(localHit) >= radius) continue;
    for (let j = start; j < end; j++) {
      const offset = j * 3;
      const x = positions[offset],
        y = positions[offset + 1],
        z = positions[offset + 2];
      const dx = x - localHit.x,
        dy = y - localHit.y,
        dz = z - localHit.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 >= radius * radius) continue;
      const distance = Math.sqrt(d2);
      const k = 1 - distance / radius;
      if (!saved.initial) {
        saved.initial = p.array.slice();
        saved.rgb = color.array.slice();
        saved.normals = normal.array.slice();
      }

      first = Math.min(first, j);
      last = j;
      const rust = Math.sin(x * 21 + z * 19 + y * 24);
      const crease = 0.74 + 0.26 * Math.cos((x + y * 0.55 + z) * 18);
      const strength = k * crease * force;
      n.fromBufferAttribute(normal, j);
      const slope = (strength * n.dot(dir) * 2.68) / (distance || 1);
      n.set(n.x + dx * slope, n.y + dy * slope, n.z + dz * slope).normalize();
      normal.setXYZ(j, n.x, n.y, n.z);
      const push = strength * (1 + rust * 0.42);
      const home = saved.initial;
      // Bound cumulative displacement relative to the factory skin.
      v.set(
        T.MathUtils.clamp(
          x + dir.x * push,
          home[offset] - 0.234,
          home[offset] + 0.234,
        ),
        T.MathUtils.clamp(
          y + dir.y * push + rust * strength * 0.46,
          home[offset + 1] - 0.234,
          home[offset + 1] + 0.234,
        ),
        T.MathUtils.clamp(
          z + dir.z * push,
          home[offset + 2] - 0.234,
          home[offset + 2] + 0.234,
        ),
      );
      p.setXYZ(j, v.x, v.y, v.z);
      // Retain both damaged and factory positions for repair and repeat hits.
      box.expandByPoint(v);
      const mult = 1 - 0.79 * k;
      color.setXYZ(
        j,
        color.getX(j) * mult,
        color.getY(j) * mult,
        color.getZ(j) * mult,
      );
    }
  }
  if (last < 0) return;
  for (const attr of [p, normal, color]) {
    if (attr.updateRanges.length < 8)
      attr.addUpdateRange(3 * first, 3 * (last - first + 1));
    else {
      attr.clearUpdateRanges();
      attr.addUpdateRange(0, attr.array.length);
    }
    attr.needsUpdate = true;
  }
}

export function straighten(obj) {
  obj.userData.shell.traverse((mesh) => {
    const { initial, rgb } = mesh.userData;
    if (!initial) return;
    const { position, color, normal } = mesh.geometry.attributes;
    // A repair must replace the full buffers even if another impact
    // arrives before the car next becomes visible.
    for (const attr of [position, color, normal]) {
      attr.clearUpdateRanges();
      attr.addUpdateRange(0, attr.array.length);
    }
    normal.array.set(mesh.userData.normals);
    normal.needsUpdate = true;
    position.array.set(initial);
    color.array.set(rgb);
    position.needsUpdate = color.needsUpdate = true;
  });
  for (const p of Object.values(obj.userData.parts)) {
    p.visible = true;
    p.rotation.set(0, 0, 0);
  }
  for (const w of obj.userData.wheels) w.visible = true;
}
