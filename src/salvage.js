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

// Keep original vertex buffers until the next pit reset. Local metal deforms where the impact occurred.
// Rigid panels use a local pivot. Include the struck removable panel in
// deformation and track its original geometry until the next respawn.
export function crumple(obj, point, amount, part, kind = "contact") {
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
    const { position: p, color, normal } = mesh.geometry.attributes;
    const saved = mesh.userData;
    if (!saved.initial) {
      saved.initial = p.array.slice();
      saved.rgb = color.array.slice();
      saved.normals = normal.array.slice();
    }
    const v = new T.Vector3(),
      n = new T.Vector3(),
      gradient = new T.Vector3();
    for (let j = 0; j < p.count; j++) {
      v.fromBufferAttribute(p, j);
      const k = 1 - v.distanceTo(localHit) / radius;
      if (k <= 0) continue;
      const rust = Math.sin(v.x * 21 + v.z * 19 + v.y * 24);
      const crease = 0.74 + 0.26 * Math.cos((v.x + v.y * 0.55 + v.z) * 18);
      const strength = k * crease * (0.011 + Math.min(36, amount) * 0.0059);
      n.fromBufferAttribute(normal, j);
      gradient.subVectors(v, localHit).normalize();
      n.addScaledVector(gradient, strength * n.dot(dir) * 2.68).normalize();
      normal.setXYZ(j, n.x, n.y, n.z);
      v.addScaledVector(dir, strength * (1 + rust * 0.42));
      v.y += rust * strength * 0.46;
      // Bound repeated deformation relative to the factory skin, even under a shotgun burst.
      for (let i = 0; i < 3; i++) {
        const home = saved.initial[j * 3 + i];
        v.setComponent(
          i,
          T.MathUtils.clamp(v.getComponent(i), home - 0.234, home + 0.234),
        );
      }
      p.setXYZ(j, v.x, v.y, v.z);
      const mult = 1 - 0.79 * k;
      color.setXYZ(
        j,
        color.getX(j) * mult,
        color.getY(j) * mult,
        color.getZ(j) * mult,
      );
    }
    p.needsUpdate = normal.needsUpdate = true;
    color.needsUpdate = true;
  }
  const loose = obj.userData.parts[part];
  if (loose && loose.visible) {
    loose.rotation.z += 0.031 * (hit.x > 0 ? 1 : -1);
    loose.rotation.x = Math.min(0.145, loose.rotation.x + 0.031);
  }
}
export function straighten(obj) {
  obj.userData.shell.traverse((mesh) => {
    const { initial, rgb } = mesh.userData;
    if (!initial) return;
    const { position, color, normal } = mesh.geometry.attributes;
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
