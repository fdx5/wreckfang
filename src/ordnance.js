import { blastMarks } from "./scorch.js";
import { combustion } from "./combustion.js";
import * as T from "three";
import { clamp } from "./race.js";
const V = T.Vector3,
  rand = Math.random;
const axis = new V(0, 0, 1),
  temp = new T.Object3D();
const flameVertex = `
 uniform float life;
 uniform float seed;
 varying vec3 coord;
 varying vec3 norm;
 void main(){
 coord=position;
 norm=normalMatrix*normal;
 vec3 p=position*vec3(8.,6.,9.)+vec3(seed,-life*7.,0.);
 float r=1.+.115*sin(p.x)*cos(p.y+p.z)+.086*sin(p.z*1.69-p.y)*cos(p.x*2.4);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position*r,1.);
 }`;
const flameFragment = `
 uniform float life;
 uniform float seed;
 varying vec3 coord;
 varying vec3 norm;
 float hash(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
 }
 float noise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec2 a=vec2(1.,0.);
 return mix(mix(mix(hash(i),hash(i+a.xyy),f.x),mix(hash(i+a.yxy),hash(i+a.xxy),f.x),f.y),
 mix(mix(hash(i+a.yyx),hash(i+a.xyx),f.x),mix(hash(i+a.yxx),hash(i+a.xxx),f.x),f.y),f.z);
 }
 void main(){
 vec3 p=coord*3.+vec3(seed,-life*4.,0.);
 float n=noise(p)*.48+noise(p*2.)*.25+noise(p*4.)*.16+noise(p*8.)*.09+noise(p*16.)*.04;
 float edge=smoothstep(.35,1.14,abs(normalize(norm).z)+n*.88-.26);
 float heat=clamp(n*1.55+.35-life*1.65,0.,1.);
 vec3 col=mix(vec3(.039,.029,.025),vec3(.83,.075,.002),smoothstep(.24,.52,heat));
 col=mix(col,vec3(2.02,.357,.013),smoothstep(.49,.78,heat));
 col=mix(col,vec3(3.21,1.68,.406),smoothstep(.78,.99,heat));
 gl_FragColor=vec4(col,edge*smoothstep(.28,.55,n)*(1.-smoothstep(.54,1.,life)));
 #include <colorspace_fragment>
 }`;
export class Ordnance {
  constructor(scene, race, wake) {
    this.mark = blastMarks(scene, race.track);
    this.jet = combustion(scene, race, wake);
    this.wake = wake;
    this.pulses = [];
    this.blasts = [];

    this.track = race.track;
    this.race = race;
    this.chips = [];
    this.pool = (geo, material, n) => {
      const m = new T.InstancedMesh(geo, material, n);
      m.instanceMatrix.setUsage(T.DynamicDrawUsage);
      m.frustumCulled = false;
      m.count = 0;
      scene.add(m);
      return m;
    };
    // Soft volumetric envelope around the barrel, moving round and contact.
    // The normalized view in ellipsoid space keeps the halo circular end-on.
    this.aura = this.pool(
      new T.SphereGeometry(1, 12, 8),
      new T.ShaderMaterial({
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        vertexShader: `
        varying vec3 rgb;varying vec3 surface;varying vec3 eye;
        void main(){
          vec4 center=modelViewMatrix*instanceMatrix[3];
          mat3 basis=mat3(modelViewMatrix*instanceMatrix);
          vec3 axes=vec3(dot(basis[0],basis[0]),dot(basis[1],basis[1]),dot(basis[2],basis[2]));
          eye=(-center.xyz*basis)/max(vec3(.00001),axes);
          surface=position;
          rgb=instanceColor;
          gl_Position=projectionMatrix*(center+vec4(basis*position,0.));
        }`,
        fragmentShader: `
        varying vec3 rgb;varying vec3 surface;varying vec3 eye;
        void main(){
          float a=max(0.,dot(normalize(surface),normalize(eye-surface)));
          gl_FragColor=vec4(rgb,.46*pow(a,4.)+.39*pow(a,18.));
        }`,
      }),
      156,
    );
    this.aura.setColorAt(0, new T.Color());
    this.bright = this.pool(
      new T.OctahedronGeometry(1),
      new T.MeshBasicMaterial({
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
      1200,
    );
    this.beams = this.pool(
      new T.CylinderGeometry(1, 1, 1, 10).rotateX(Math.PI / 2),
      this.bright.material,
      64,
    );
    this.ring = this.pool(
      new T.TorusGeometry(1, 0.025, 5, 48),
      new T.MeshBasicMaterial({
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
      12,
    );
    this.missiles = this.pool(
      new T.CylinderGeometry(0.095, 0.158, 1, 14).rotateX(Math.PI / 2),
      new T.MeshStandardMaterial({ metalness: 0.8, roughness: 0.31 }),
      32,
    );
    this.shard = this.pool(
      new T.BoxGeometry(1, 1, 1),
      new T.MeshStandardMaterial({ metalness: 0.72, roughness: 0.39 }),
      400,
    );
    this.fires = Array.from({ length: 52 }, () => {
      const mat = new T.ShaderMaterial({
        vertexShader: flameVertex,
        fragmentShader: flameFragment,
        uniforms: { life: { value: 0 }, seed: { value: rand() * 60 } },
        transparent: true,
        depthWrite: false,
      });
      const m = new T.Mesh(new T.SphereGeometry(1, 31, 21), mat);
      m.visible = false;
      scene.add(m);
      return m;
    });
    this.count = 0;
    this.flare = new T.PointLight(0xff8b29, 0, 9, 1.75);
    scene.add(this.flare);
  }
  chip(p, v, s, type, life, tint) {
    if (this.chips.length < 680)
      this.chips.push({
        p: p.clone(),
        v,
        s,
        type,
        life,
        t: 0,
        k: rand(),
        tint,
      });
  }
  flame(p, size, forward, v) {
    const m = this.fires[this.count++ % this.fires.length];
    m.userData = {
      p,
      dir: new V(0, 1.23, 0),
      size,
      age: 0,
      duration: 0.21,
      flow: forward.clone().multiplyScalar(v * 0.84),
    };
  }
  event(name, e) {
    this.jet.event(name, e);
    if (
      name === "hit" &&
      (e.kind === "rocket" || e.kind === "shell" || e.kind === "blast")
    )
      return;
    if (name === "hit" && (e.kind === "burn" || e.kind === "flame")) return;
    if (name === "shot" && e.kind === "flame") return;
    if (name === "shot") {
      this.pulses.push({ e, t: 0 });
      const { p, d, owner: c, s } = e,
        frame = this.track.at(s);
      this.flare.intensity = c.id ? 12 : 31;
      this.flare.position.copy(p).addScaledVector(d, 0.3);
      if (["gun", "scatter", "twin"].includes(e.kind)) {
        const origin = p.clone().addScaledVector(frame.f, -0.51);
        this.chip(
          origin,
          frame.f
            .clone()
            .multiplyScalar(c.v * 0.86)
            .addScaledVector(frame.r, 3.4 * e.side)
            .addScaledVector(frame.u, 2.6),
          s,
          "brass",
          0.92,
        );
      }
      for (let j = 0; j < (e.kind === "gun" ? 5 : 0); j++) {
        const v = d
          .clone()
          .multiplyScalar(c.v + 12 + rand() * 10)
          .add(new V(rand() * 6 - 3, rand() * 6 - 3, rand() * 6 - 3));
        this.chip(p, v, s, "flash", 0.054 + rand() * 0.048);
      }
    } else if (name === "wreck" || name === "impact" || name === "hit") {
      const big = name === "wreck",
        fire = big || e.rocket || e.kind === "shell";
      const pos =
        e.impact ||
        e.p ||
        this.race.track.point(
          e.c.s + (e.part === "rear" ? -2.21 : e.part === "front" ? 2.21 : 0),
          e.c.x + (e.part === "left" ? -1 : e.part === "right" ? 1 : 0),
          big ? 0.88 : 0.58,
        );
      const s = e.c?.s ?? e.s,
        frame = this.track.at(s);
      if (fire) {
        const size = big ? 3.13 : 2.01;
        this.blasts.push({ p: pos.clone(), t: 0, size, u: frame.u });
        this.mark(pos, s, big ? 3.86 : 2.1);
        // Outward pressure displaces road dust. Large, hot fragments leave
        // separate trails instead of inflating the central fireball.
        for (let j = 0; j < (big ? 23 : 13); j++) {
          const a = j * 2.4;
          const dir = frame.r
            .clone()
            .multiplyScalar(Math.cos(a))
            .addScaledVector(frame.f, Math.sin(a));
          const center = this.track.point(
            s,
            pos.clone().sub(frame.p).dot(frame.r),
            0.092,
          );
          this.wake.puff(
            center.addScaledVector(dir, 0.62),
            dir
              .multiplyScalar(8 + rand() * 9)
              .addScaledVector(frame.u, 0.39 + rand()),
            1.16 + rand() * 1.29,
            0.37,
            frame.dirt ? 0xae7952 : 0x6a6259,
            0.49 + rand() * 0.35,
          );
        }
        for (let j = 0; j < (big ? 12 : 6); j++) {
          const v = frame.u
            .clone()
            .multiplyScalar(5 + 11 * rand())
            .addScaledVector(frame.r, rand() * 21 - 10.5)
            .addScaledVector(frame.f, rand() * 22 - 11 + (e.c?.v || 0) * 0.64);
          this.chip(pos, v, s, "ember", 0.75 + rand() * 0.73);
        }
        for (let j = 0; j < 13; j++) {
          const v = frame.r
            .clone()
            .multiplyScalar(rand() * 21 - 10)
            .addScaledVector(frame.f, rand() * 19 - 9)
            .addScaledVector(frame.u, 1 + rand() * 6);
          this.wake.puff(
            pos.clone(),
            v,
            1.32 + rand() * 2.33,
            0.48,
            j % 3 ? 0x382c27 : 0x9d6948,
            0.74 + rand() * 1.32,
          );
        }
        for (let j = 0; j < (big ? 11 : 5); j++) {
          const obj = this.fires[this.count++ % this.fires.length];
          obj.userData = {
            p: pos.clone(),
            dir: new V(rand() * 2 - 1, rand() * 1.36, rand() * 2 - 1),
            drift: frame.f.clone().multiplyScalar((e.c?.v || 0) * 0.48),
            size: size * (0.49 + rand() * 0.51),
            age: -rand() * 0.168,
            duration: 0.51 + rand() * 0.67,
          };
        }
      }
      if (!fire && e.impact) {
        const high =
          e.impact.clone().sub(frame.p).dot(frame.u) > e.c.height * 0.62;
        if (high || e.amount >= 19)
          for (let i = 0; i < 14; i++) {
            const v = frame.f
              .clone()
              .multiplyScalar(e.c.v * 0.65 - rand() * 8)
              .addScaledVector(frame.r, rand() * 13 - 6.5)
              .addScaledVector(frame.u, rand() * 6);
            this.chip(
              pos,
              v,
              s,
              high ? "glass" : "steel",
              0.41 + 0.53 * rand(),
            );
          }
        const dir = frame.f
          .clone()
          .multiplyScalar((e.c.v || 0) * 0.72)
          .addScaledVector(frame.u, 2);
        this.wake.puff(pos.clone(), dir, 0.89, 0.63, 0x82786c, 0.42);
        this.chip(
          pos,
          dir.clone(),
          s,
          "hit",
          e.amount > 15 ? 0.178 : 0.111,
          { laser: 0x5ebaff, rail: 0xbc4cff, pulse: 0x21ffdd }[e.kind] ||
            0xff8624,
        );
        for (let i = 0; i < 6; i++)
          this.chip(
            pos,
            dir
              .clone()
              .addScaledVector(frame.r, rand() * 31 - 15)
              .addScaledVector(frame.u, rand() * 13)
              .addScaledVector(frame.f, -rand() * 17),
            s,
            "spark",
            0.18 + rand() * 0.18,
          );
      }
      for (
        let j = 0;
        j < (big ? 140 : fire ? 59 : e.amount > 12 ? 44 : 14);
        j++
      ) {
        const v = frame.f
          .clone()
          .multiplyScalar((e.c?.v || 0) * 0.57 - rand() * 22)
          .add(
            new V(rand() * 20 - 10, rand() * (big ? 15 : 8), rand() * 20 - 10),
          );
        this.chip(
          pos,
          v,
          s,
          j % 4 ? "spark" : "steel",
          rand() * 0.55 + (big ? 0.72 : 0.25),
        );
      }
    }
  }
  render(dt, models) {
    this.jet.render(dt, models);
    this.flare.intensity *= Math.exp(-dt * 33);
    const bright = this.bright,
      shard = this.shard;
    this.beams.count =
      this.aura.count =
      this.ring.count =
      this.missiles.count =
      bright.count =
      shard.count =
        0;
    function stamp(m, p, v, x, y, z, color) {
      if (m.count >= m.instanceMatrix.count) return;
      temp.position.copy(p);
      if (v.isEuler) temp.rotation.copy(v);
      else temp.quaternion.setFromUnitVectors(axis, v.clone().normalize());
      temp.scale.set(x, y, z);
      temp.updateMatrix();
      m.setMatrixAt(m.count, temp.matrix);
      m.setColorAt(m.count++, new T.Color(color));
    }
    this.blasts = this.blasts.filter((b) => {
      const t = (b.t += dt) / 0.42;
      if (t >= 1) return false;
      const r = b.size * (0.4 + Math.sqrt(t) * 2.23);
      stamp(
        this.ring,
        b.p,
        b.u,
        r,
        r,
        1,
        new T.Color(0.36, 0.17, 0.051).multiplyScalar((1 - t) ** 4),
      );
      if (t < 0.32)
        stamp(
          bright,
          b.p,
          b.u,
          r * 0.78,
          r * 0.78,
          r * 0.93,
          new T.Color(4, 1.42, 0.193).multiplyScalar(1 - t / 0.32),
        );
      return true;
    });
    this.pulses = this.pulses.filter((a) => {
      const b = a.e,
        heavy = b.rocket || b.kind === "shell" || b.kind === "scatter";
      const t =
        (a.t += dt) / (heavy ? 0.161 : b.kind === "gun" ? 0.088 : 0.121);
      if (t >= 1) return false;
      const start = b.special
        ? this.race.socket(b.owner, b.socket)
        : this.race.muzzle(b.owner, b.side);
      const frame = this.track.at(b.owner.s);
      const blue = ["laser", "rail", "pulse"].includes(b.kind);
      const tint =
        b.kind === "rail"
          ? new T.Color(1.1, 0.18, 3.2)
          : b.kind === "pulse"
            ? new T.Color(0.07, 2, 1.37)
            : blue
              ? new T.Color(0.21, 1.51, 4)
              : new T.Color(4, 1.36, 0.149);
      const w =
        (heavy ? 0.56 : blue ? 0.44 : 0.33) *
        Math.sqrt(1 - t) *
        (b.owner.id ? 0.74 : 1);
      stamp(
        this.aura,
        start.clone().addScaledVector(b.d, w * 2.1),
        b.d,
        w * 2.48,
        w * 2.48,
        w * 4.6,
        tint.clone().multiplyScalar(0.72),
      );
      if (heavy || blue)
        stamp(
          this.ring,
          start.clone().addScaledVector(b.d, t * 3.45),
          b.d,
          0.25 + t * 0.93,
          0.25 + t * 0.93,
          1,
          tint.clone().multiplyScalar(1 - t),
        );
      for (let i = 0; i < 6; i++) {
        const dir = b.d
          .clone()
          .multiplyScalar(0.72)
          .addScaledVector(frame.r, 0.74 * Math.cos(i * 1.047))
          .addScaledVector(frame.u, 0.74 * Math.sin(i * 1.047));
        stamp(
          bright,
          start.clone().addScaledVector(dir, w * 1.54),
          dir,
          w * 0.37,
          w * 0.37,
          w * 2.36,
          tint,
        );
      }
      stamp(
        bright,
        start.clone().addScaledVector(b.d, w * 2),
        b.d,
        w,
        w,
        w * 3.94,
        tint,
      );
      this.flare.color.copy(tint);
      this.flare.position.copy(start).addScaledVector(frame.u, 0.22);
      this.flare.intensity = (heavy ? 38 : 16) * (1 - t);
      return true;
    });
    // Keep short, fading sections of the actual swept path, including the last step into the impact.
    for (const t of this.race.trails) {
      const beam = t.kind === "laser" || t.kind === "rail";
      const origin = beam
        ? t.socket !== undefined
          ? this.race.socket(t.owner, t.socket)
          : this.race.muzzle(t.owner, t.side)
        : t.from;
      const delta = t.to.clone().sub(origin),
        span = delta.length();
      if (span < 0.001 || (beam && delta.dot(t.to.clone().sub(t.from)) <= 0))
        continue;
      const glow = beam || t.kind === "pulse";
      const radius =
        (beam
          ? 0.168
          : t.kind === "scatter"
            ? 0.048
            : t.kind === "twin"
              ? 0.108
              : 0.081) *
        Math.sqrt(1 - t.age / t.life) *
        (t.player ? 1 : 0.72);
      if (beam) {
        const color =
          t.kind === "rail"
            ? new T.Color(1.07, 0.034, 2.08)
            : t.socket !== undefined
              ? new T.Color(0.02, 1.6, 1.38)
              : new T.Color(0.009, 0.376, 1.37);
        const mid = origin.clone().lerp(t.to, 0.5);
        stamp(
          this.aura,
          mid,
          delta,
          radius * 4.9,
          radius * 4.9,
          span * 0.5,
          color.clone().multiplyScalar(0.95),
        );
        stamp(this.beams, mid, delta, radius, radius, span, color);
        stamp(
          this.beams,
          mid,
          delta,
          radius * 0.41,
          radius * 0.41,
          span,
          0xeeffff,
        );
        for (let j = 1; j <= 4; j++)
          stamp(
            this.ring,
            origin.clone().lerp(t.to, (t.age / t.life) * 0.61 + j * 0.073),
            delta,
            radius * (2 + j * 0.51),
            radius * (2 + j * 0.51),
            1.21,
            color,
          );
        continue;
      }
      stamp(
        bright,
        t.from.clone().lerp(t.to, 0.5),
        delta,
        radius,
        radius,
        span * 0.57,
        glow
          ? t.kind === "rail"
            ? 0xa648ff
            : 0x38ffd1
          : t.age < 0.02
            ? 0xffdb68
            : 0xff7926,
      );
    }
    for (const b of this.race.bullets) {
      if (b.kind === "flame") continue;
      const aura =
        b.kind === "scatter"
          ? 0.175
          : b.kind === "pulse"
            ? 0.89
            : b.rocket || b.kind === "shell"
              ? 0.54
              : 0.345;
      stamp(
        this.aura,
        b.p,
        b.d,
        aura,
        aura,
        aura * 3.6,
        b.kind === "pulse" ? 0x41ffd7 : 0xff7b1a,
      );
      if (b.rocket || b.kind === "shell") {
        stamp(this.missiles, b.p, b.d, 1, 1, 0.99, 0x485561);
        stamp(
          this.missiles,
          b.p.clone().addScaledVector(b.d, 0.509),
          b.d,
          0.61,
          0.61,
          0.21,
          0xff641c,
        );
        const tail = b.p.clone().addScaledVector(b.d, -0.368);
        stamp(shard, tail, b.d, 0.059, 0.613, 0.338, 0x35363a);
        stamp(shard, tail, b.d, 0.607, 0.059, 0.338, 0x35363a);
      } else if (b.kind === "pulse") {
        stamp(this.ring, b.p, b.d, 0.51, 0.51, 1.4, 0x76ffdc);
        stamp(bright, b.p, b.d, 0.29, 0.29, 0.61, 0x74ffed);
      } else {
        stamp(bright, b.p, b.d, 0.054, 0.054, 1.9, 0xffd65c);
        stamp(bright, b.p, b.d, 0.025, 0.025, 2.1, 0xfffeeb);
      }
    }
    for (const b of this.chips) {
      b.t += dt;
      b.v.y -= dt * 19;
      b.p.addScaledVector(b.v, dt);
      const f = this.track.at(b.s);
      b.s += dt * b.v.dot(f.f);
      const height = b.p.clone().sub(f.p).dot(f.u);
      if (height < 0.04 && b.v.dot(f.u) < 0) {
        b.v.addScaledVector(f.u, -b.v.dot(f.u) * 1.42).multiplyScalar(0.73);
        b.p.addScaledVector(f.u, 0.04 - height);
      }
      const t = clamp(b.t / b.life);
      if (b.type === "ember") {
        if (t < 0.68 && rand() < dt * 28) {
          this.wake.puff(
            b.p.clone(),
            new V(0, 1.5, 0),
            0.27 + 0.54 * t,
            0.55,
            0x272323,
            0.84,
          );
        }
        const w = 0.073 * (1 - t * 0.73);
        stamp(
          shard,
          b.p,
          new T.Euler(b.t * 14, b.k * 7, b.t * 5),
          0.096,
          0.058,
          0.196,
          0x272324,
        );
        if (t < 0.68)
          stamp(
            bright,
            b.p,
            b.v,
            w,
            w,
            0.29 * (1 - t),
            new T.Color(4, 1.13, 0.098).multiplyScalar(1 - t),
          );
      } else if (b.type === "glass") {
        stamp(
          shard,
          b.p,
          new T.Euler(b.t * 29, b.t * 18, b.k * 8),
          0.024 + b.k * 0.056,
          0.004,
          0.08,
          b.k > 0.5 ? 0xa7bdc2 : 0x477079,
        );
      } else if (b.type === "pickup") {
        stamp(
          bright,
          b.p,
          b.v,
          0.054 * (1 - t),
          0.054 * (1 - t),
          0.45 * (1 - t),
          b.tint,
        );
      } else if (b.type === "hit") {
        const r = (b.life > 0.12 ? 0.73 : 0.42) * (1 - t);
        stamp(this.aura, b.p, b.v, r * 2.61, r * 2.61, r * 2.61, b.tint);
        stamp(bright, b.p, b.v, r, r, r * 1.7, new T.Color(3, 1.4, 0.39));
      } else if (b.type === "flash") {
        const size = (1 - t) * 0.137;
        stamp(
          bright,
          b.p,
          b.v,
          size,
          size,
          0.5 * (1 - t),
          t < 0.55 ? 0xfff6bf : 0xff8c20,
        );
      } else if (b.type === "spark") {
        stamp(
          bright,
          b.p,
          b.v,
          0.028 * (1 - t),
          0.028 * (1 - t),
          Math.min(0.72, b.v.length() * 0.025),
          t < 0.31 ? new T.Color(3.2, 1.43, 0.24) : 0xff6109,
        );
      } else {
        const size = b.type === "brass" ? 0.035 : 0.085;
        stamp(
          shard,
          b.p,
          new T.Euler(b.t * 18, b.t * 24, b.k * 6),
          size,
          0.017,
          size * 1.65,
          b.type === "brass" ? 0xc68c36 : 0x3a3834,
        );
      }
    }
    this.chips = this.chips.filter((b) => b.t < b.life);
    for (const m of [
      bright,
      shard,
      this.aura,
      this.beams,
      this.ring,
      this.missiles,
    ]) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    for (const m of this.fires) {
      const fx = m.userData;
      if (!fx.p) continue;
      fx.age += dt;
      const t = fx.age / fx.duration;
      m.visible = t > 0 && t < 1;
      m.renderOrder = 1;
      if (!m.visible) continue;
      m.material.uniforms.life.value = t;
      m.position
        .copy(fx.p)
        .addScaledVector(fx.dir, fx.size * Math.sqrt(t) * 1.37);
      if (fx.drift) m.position.addScaledVector(fx.drift, t * (1 - t * 0.43));
      if (fx.flow) m.position.addScaledVector(fx.flow, fx.age);
      m.position.y += t * t * (fx.flow ? 0.04 : 1.63);
      const size = fx.size * (0.23 + Math.sqrt(t));
      if (fx.flow) m.scale.setScalar(size);
      else
        m.scale.set(
          size * (1.24 - 0.31 * t),
          size * (0.64 + 0.79 * t),
          size * (1.1 - 0.15 * t),
        );
    }
  }
}
