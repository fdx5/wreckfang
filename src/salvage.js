import { pickupCase, pickupClearance } from "./pickup-case.js";
import { deflector, pulseRing } from "./deflector.js";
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
  return texture(352, 352, (c) => {
    c.scale(2, 2);
    c.lineJoin = "round";
    c.lineCap = "round";
    c.lineWidth = 9;
    c.strokeStyle = ink;
    const panel = c.createLinearGradient(0, 20, 24, 173);
    panel.addColorStop(0, "#36495b");
    panel.addColorStop(0.46, "#101d29");
    panel.addColorStop(0.49, "#0a121d");
    panel.addColorStop(1, "#182536");
    c.fillStyle = panel;
    const path = new Path2D("M88 7 L164 50 V126 L88 169 L12 126 V50 Z");
    c.fill(path);
    c.lineWidth = 5;
    c.stroke(path);
    c.save();
    c.clip(path);
    c.fillStyle = "#0004";
    for (let y = 8; y < 172; y += 5) c.fillRect(8, y, 159, 1.24);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3,
        x = 88 + 68 * Math.sin(a),
        y = 88 + 68 * Math.cos(a);
      c.beginPath();
      c.arc(x, y, 4.15, 0, Math.PI * 2);
      c.fillStyle = "#030a12";
      c.fill();
      c.beginPath();
      c.arc(x, y - 0.65, 2.33, 0, Math.PI * 2);
      c.fillStyle = "#909fa8";
      c.fill();
    }
    const reflection = c.createLinearGradient(30, 12, 109, 142);
    reflection.addColorStop(0, "#c9e5ff6b");
    reflection.addColorStop(0.29, "#accbe518");
    reflection.addColorStop(0.3, "#abc9ea05");
    reflection.addColorStop(1, "#00000017");
    c.fillStyle = reflection;
    c.fillRect(0, 0, 176, 176);
    c.restore();
    c.shadowColor = ink;
    c.shadowBlur = 8;
    c.lineWidth = 9;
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
// The case casts a soft contact pool. Composite the luminous rim, moving
// wave and approach marks in that same footprint instead of three meshes.
function projector(color, cycle) {
  const geometry = new T.PlaneGeometry(4.56, 6.84);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, 0, 1.14);
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    uniforms: {
      cycle,
      ink: { value: new T.Color(color) },
      footprint: { value: new T.Vector4(1, 0, 1, 1.35) },
    },
    vertexShader: `
      varying vec2 road;
      void main(){
        road=position.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader: `
      varying vec2 road;
      uniform float cycle;
      uniform vec3 ink;
      uniform vec4 footprint;
      void main(){
        float r=length(road);
        float aa=clamp(fwidth(r),.01,.15);
        float lit=1.-smoothstep(.045,.09+aa,abs(r-1.09));
        float fade=1.-smoothstep(1.78,2.21,r);
        float pulse=1.-smoothstep(.016,.062+aa,abs(r-1.16-cycle*.96));
        float x=abs(road.x);
        float z=road.y-.66*x;
        float stripe=1.-smoothstep(.053,.124+aa,abs(mod(z-.8+.53,1.06)-.53));
        float marks=stripe*smoothstep(1.08,1.22,x)*(1.-smoothstep(1.79,1.93,x))*
          smoothstep(.43,.58,z)*(1.-smoothstep(3.16,3.27,z));
        float beam=max(lit,max(marks*.91,pulse*(1.-cycle)*fade*.71));
        float glow=fade*(.09+.2/(1.+42.*(r-1.09)*(r-1.09)));
        // The physical projector stays put while the case pivots and
        // lowers into it. Keep the occlusion beneath the current housing.
        vec2 local=mat2(footprint.x,footprint.y,-footprint.y,footprint.x)*road;
        float h=footprint.w;
        vec2 size=footprint.z*vec2(.86,.29)+h*vec2(.23,.42);
        float contact=(.76-.18*h)*(1.-smoothstep(.14,1.,length(local/size)));
        // Recessed dark lip around the annular light, with short lens
        // segments that merge to a continuous ring in the distance.
        float lens=1.-smoothstep(.008,.025+aa,abs(r-.936));
        float angle=atan(road.x,road.y+.0001);
        float segment=smoothstep(-.24,.18,cos(angle*36.));
        beam=max(beam,lens*segment*.77*(1.-smoothstep(.022,.108,aa)));
        float seat=1.-smoothstep(.09,.18+aa,abs(r-1.03));
        contact+=.4*seat*(1.-lit);
        float alpha=clamp(beam*.83+glow+contact,0.,.95);
        gl_FragColor=vec4(ink*(beam*.94+glow*.84)/max(alpha,.01),alpha);
        #include <colorspace_fragment>
      }`,
  });
  return new T.Mesh(geometry, mat);
}
export function suppliesFX(scene, g, models, sun = new T.Vector3(0, 1, 0)) {
  const cycle = { value: 0 };
  const icons = Object.fromEntries(
    Object.keys(supplies).map((k) => [k, label(k)]),
  );
  const prepared = new Set();
  const housing = pickupCase();
  const alloy = new T.MeshStandardMaterial({
    vertexColors: true,
    metalness: 0.7,
    roughness: 0.31,
  });
  const lip = new T.TorusGeometry(0.945, 0.016, 5, 6);
  const screen = new T.PlaneGeometry(1.98, 1.98);
  const pads = g.pads.map((p) => {
    const color = supplies[p.type][1];
    const group = new T.Group();
    const base = projector(color, cycle);
    const icon = new T.Mesh(
      screen,
      new T.MeshStandardMaterial({
        // Keep the backlit symbol legible in shade. The clear front
        // still picks up sky and light sources as the case rotates.
        emissiveMap: icons[p.type],
        emissive: 0xffffff,
        emissiveIntensity: 0.87,
        roughness: 0.32,
        color: 0x747d8a,
        metalness: 0.13,
        map: icons[p.type],
        forceSinglePass: true,
        transparent: true,
        side: T.DoubleSide,
        depthWrite: false,
      }),
    );
    group.position.copy(g.track.point(p.s, p.x, 0.067));
    group.quaternion.copy(g.track.at(p.s).q);
    const dock = new T.Group();
    const body = new T.Mesh(housing, alloy);
    body.castShadow = true;
    const lit = new T.MeshBasicMaterial({ color });
    const bezel = new T.Mesh(lip, lit);
    bezel.rotation.z = Math.PI / 6;
    bezel.position.z = 0.273;
    icon.position.z = 0.288;
    dock.add(body, bezel, icon);
    group.add(dock, base);
    let plate;
    if (p.type === "weapon") {
      const paintLabel = (ctx) => {
        ctx.clearRect(0, 0, 320, 88 * g.laps);
        ctx.textAlign = "center";
        ctx.font = "900 53px KR, sans-serif";
        for (let i = 0; i < g.laps; i++) {
          ctx.save();
          ctx.translate(0, 88 * i);
          ctx.beginPath();
          ctx.moveTo(3, 20);
          for (const [x, y] of [
            [19, 5],
            [301, 5],
            [317, 20],
            [317, 68],
            [301, 83],
            [19, 83],
            [3, 68],
          ])
            ctx.lineTo(x, y);
          ctx.closePath();
          const finish = ctx.createLinearGradient(0, 5, 0, 83);
          finish.addColorStop(0, "#442f22");
          finish.addColorStop(0.46, "#191714");
          finish.addColorStop(1, "#0d0c0a");
          ctx.fillStyle = finish;
          ctx.fill();
          ctx.strokeStyle = "#d59951";
          ctx.lineWidth = 2.5;
          ctx.stroke();
          ctx.fillStyle = "#ffc465";
          ctx.fillRect(9, 30, 4, 28);
          ctx.fillRect(307, 30, 4, 28);
          ctx.fillText(arsenal[g.crate(g.player, p, i + 1)].name, 160, 63, 280);
          ctx.restore();
        }
      };
      const map = texture(320, 88 * g.laps, paintLabel);
      group.userData.refreshLabel = () => {
        paintLabel(map.image.getContext("2d"));
        map.needsUpdate = true;
      };
      map.repeat.y = 1 / g.laps;
      plate = new T.Mesh(
        new T.PlaneGeometry(3.5, 0.96),
        new T.MeshBasicMaterial({
          map,
          forceSinglePass: true,
          transparent: true,
          depthWrite: false,
          side: T.DoubleSide,
        }),
      );
      plate.position.y = 1.51;
      dock.add(plate);
    }
    // One representative for each icon, projector and case layout.
    if (!prepared.has(p.type)) {
      prepared.add(p.type);
      group.traverse((o) => {
        if (o.isMesh) o.userData.launchDraw = true;
      });
    }
    scene.add(group);
    return {
      group,
      dock,
      p,
      plate,
      footprint: base.material.uniforms.footprint.value,
    };
  });
  // First contact can happen immediately after the lights go out. Bind the
  // shared shield and pulse layouts during staging, before update hides them.
  const dome = new T.SphereGeometry(1, 40, 24);
  const ring = new T.RingGeometry(0.74, 1, 80);
  const shields = models.map((obj, index) => {
    const shell = deflector(dome, sun);
    const { bubble } = shell;
    const wave = pulseRing(ring);
    if (!index) bubble.userData.launchDraw = wave.userData.launchDraw = true;
    wave.rotation.x = -Math.PI / 2;
    obj.add(bubble);
    scene.add(wave);
    return { ...shell, wave, life: 0 };
  });
  return {
    refreshLabels() {
      for (const { group } of pads) group.userData.refreshLabel?.();
    },
    block(c, impact, source) {
      // Ramming and EMP supply an attacker but no projectile. Barrier
      // strikes have neither, so locate them on the outside flank.
      const contact =
        impact ??
        (source && source !== c
          ? g.pos(source)
          : g.pos(c).addScaledVector(g.track.at(c.s).r, c.x < 0 ? -1 : 1));
      shields[c.id].block(g.pos(c, 0), contact, g.t);
    },
    activate(c, type) {
      const fx = shields[c.id];
      fx.life = type === "emp" ? 0.48 : 0.32;
      fx.type = type;
      if (type === "shield") fx.arm(g.t);
      fx.wave.quaternion.copy(g.track.at(c.s).q);
      fx.wave.rotateX(-Math.PI / 2);
      fx.wave.position.copy(g.pos(c, 0.64));
      fx.wave.material.uniforms.hue.value.set(supplies[type][1]);
    },
    update(dt) {
      cycle.value = (g.t * 1.38) % 1;
      for (const { group, dock, p, plate, footprint } of pads) {
        const gap =
          wrap(p.s - g.player.s + g.track.length / 2, g.track.length) -
          g.track.length / 2;
        group.visible =
          !g.player.finish &&
          (p.type === "weapon"
            ? p.taken[0] !== g.player.lap
            : // Unclaimed pickups are already in place on the grid.
              // Keep the actual acquisition and respawn clocks in Race.
              p.ready === 0 || g.t >= p.ready) &&
          Math.abs(gap) < 186;
        if (!group.visible) continue;
        const phase = g.t * 2.4 + p.s;
        const clear = pickupClearance(gap, p.x - g.player.x);
        if (plate) {
          plate.material.map.offset.y = 1 - g.player.lap / g.laps;
          plate.material.opacity = T.MathUtils.smoothstep(clear, 0.18, 0.84);
          plate.visible = plate.material.opacity > 0.01;
        }
        dock.scale.setScalar(0.42 + 0.58 * clear);
        dock.position.y = 0.48 + clear * (0.87 + 0.14 * Math.sin(phase));
        dock.rotation.y = 0.48 * Math.sin(phase * 0.67);
        dock.rotation.x = -0.15 + 0.052 * Math.cos(phase);
        footprint.set(
          Math.cos(dock.rotation.y),
          Math.sin(dock.rotation.y),
          dock.scale.x,
          dock.position.y,
        );
      }
      shields.forEach((fx, i) => {
        const { wave } = fx;
        fx.update(g.cars[i], g.t, models[i].userData.fade > 0.28);
        fx.life = Math.max(0, fx.life - dt);
        wave.visible = !!fx.life;
        if (fx.life) {
          const t = fx.life / (fx.type === "emp" ? 0.48 : 0.32);
          wave.scale.setScalar((1 - t) * (fx.type === "emp" ? 22 : 4));
          wave.material.uniforms.life.value = t;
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
    if (
      !mesh.isMesh ||
      !mesh.geometry.attributes.skin ||
      mesh.parent.name === "factory-panels" ||
      mesh.userData.impactProxy === false
    )
      return;
    if (mesh.userData.impactProxy) {
      const shape = new T.Mesh(mesh.userData.impactProxy, mesh.material);
      shape.matrixWorld.copy(mesh.matrixWorld);
      const hit = new T.Raycaster(ray.origin, inward, 0, 3.6).intersectObject(
        shape,
      )[0];
      if (hit && hit.distance < distance) {
        distance = hit.distance;
        best.copy(hit.point);
      }
      return;
    }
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
  // Centre a shallow bowl on projectile impacts. Broad impacts crease a
  // larger area, with most of the displacement along the panel normal.
  const impactType =
    kind === "contact"
      ? "contact"
      : ["rocket", "blast", "shell"].includes(kind)
        ? "blast"
        : "round";
  const force = T.MathUtils.clamp(amount / 48, 0, 1);
  const radius =
    impactType === "round"
      ? kind === "rail"
        ? 0.37
        : 0.18
      : impactType === "blast"
        ? 0.73 + 0.36 * force
        : 0.47 + 0.62 * force;
  if (part === "wing") dir.set(0, -0.67, -0.57);
  const { shell, parts } = obj.userData;
  const panel = parts[part];
  for (const mesh of panel?.visible
    ? [...shell.children, ...panel.children]
    : shell.children) {
    if (!mesh.isMesh || !mesh.geometry.attributes.color) continue;
    if (mesh.material === obj.userData.mats?.glass && impactType === "round")
      continue;
    const localHit =
      mesh.parent === shell ? hit : mesh.parent.worldToLocal(point.clone());
    const job = {
      mesh,
      localHit,
      dir,
      radius,
      amount,
      impactType,
      list: impactSections(mesh.geometry),
      next: 0,
    };
    if (queue) queue.add(obj, job);
    else deform(job, 0, job.list.length);
  }
  const loose = obj.userData.parts[part];
  if (loose && loose.visible) {
    const buckle = impactType === "round" ? 0.001 : 0.009 + 0.045 * force;
    loose.rotation.x = T.MathUtils.clamp(
      loose.rotation.x + (hit.z > 0 ? 1 : -1) * buckle,
      -0.128,
      0.128,
    );
    loose.rotation.y = T.MathUtils.clamp(
      loose.rotation.y + buckle * hit.x * 0.55,
      -0.12,
      0.12,
    );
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

function deform(
  { mesh, localHit, dir, radius, amount, impactType, list },
  from,
  to,
) {
  const { position: p, color, normal } = mesh.geometry.attributes;
  const saved = mesh.userData;
  const v = new T.Vector3(),
    n = new T.Vector3();
  const force =
    (impactType === "round"
      ? 0.0016
      : impactType === "blast"
        ? 0.0041
        : 0.0031) * Math.min(49, amount);
  const sideways = Math.abs(dir.x) > 0.5;
  const sign = sideways ? dir.x : dir.z;
  const axis = sideways ? localHit.z : localHit.x;
  const shear = 0.13 + 0.24 * Math.sin(axis * 4.7 + sign);
  const limit = sideways ? 0.157 : 0.22;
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
      const along = sideways ? dz : dx;
      const d2 =
        dx * dx + dy * dy * (impactType === "contact" ? 2.35 : 1.18) + dz * dz;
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
      const weight = k * k * (3 - 2 * k);
      const fold = (dy + along * shear) / radius;
      const ridge = Math.exp(-34 * fold * fold);
      const strength = force * weight * (0.79 + 0.21 * ridge);
      n.fromBufferAttribute(normal, j);
      const slope =
        (force * 6 * k * (1 - k) * n.dot(dir)) / (radius * (distance || 1));
      const crease = (force * weight * ridge * fold * 9) / radius;
      n.set(
        n.x + dx * slope,
        n.y + dy * slope + crease,
        n.z + dz * slope,
      ).normalize();
      normal.setXYZ(j, n.x, n.y, n.z);
      const push = strength;
      const home = saved.initial;
      // Bound cumulative displacement relative to the factory skin.
      v.set(
        T.MathUtils.clamp(
          x + dir.x * push,
          home[offset] - limit,
          home[offset] + limit,
        ),
        T.MathUtils.clamp(
          y + dir.y * push + fold * strength * 0.21,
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
      const mult = 1 - 0.22 * weight;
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
  if (obj.userData.knuckle) obj.userData.knuckle.visible = false;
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
    p.userData.buckled = false;
  }
  for (const w of obj.userData.wheels) {
    w.visible = true;
    w.rotation.z = 0;
    w.userData.bend = 0;
  }
}
