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
 col=mix(col,vec3(1.,.61,.044),smoothstep(.49,.78,heat));
 col=mix(col,vec3(1.,.99,.79),smoothstep(.78,.99,heat));
 gl_FragColor=vec4(col,edge*smoothstep(.28,.55,n)*(1.-smoothstep(.54,1.,life)));
 #include <colorspace_fragment>
 }`;
export class Ordnance {
  constructor(scene, race) {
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
    this.bright = this.pool(
      new T.OctahedronGeometry(1),
      new T.MeshBasicMaterial({
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
      1200,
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
  chip(p, v, s, type, life) {
    if (this.chips.length < 680)
      this.chips.push({ p: p.clone(), v, s, type, life, t: 0, k: rand() });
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
    if (name === "shot") {
      const { p, d, owner: c, s } = e,
        frame = this.track.at(s);
      this.flare.intensity = c.id ? 12 : 31;
      this.flare.position.copy(p).addScaledVector(d, 0.3);
      if (!e.rocket) {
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
      for (let j = 0; j < 9; j++) {
        const v = d
          .clone()
          .multiplyScalar(c.v + 12 + rand() * 10)
          .add(new V(rand() * 6 - 3, rand() * 6 - 3, rand() * 6 - 3));
        this.chip(p, v, s, "flash", 0.054 + rand() * 0.048);
      }
    } else if (name === "wreck" || name === "impact" || name === "hit") {
      const big = name === "wreck",
        fire = big || e.rocket;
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
        const size = big ? 2.2 : 0.92;
        for (let j = 0; j < (big ? 11 : 5); j++) {
          const obj = this.fires[this.count++ % this.fires.length];
          obj.userData = {
            p: pos.clone(),
            dir: new V(rand() * 2 - 1, rand() * 1.66, rand() * 2 - 1),
            size: size * (0.46 + rand() * 0.49),
            age: -rand() * 0.093,
            duration: 0.55 + rand() * 0.5,
          };
        }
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
  render(dt) {
    this.flare.intensity *= Math.exp(-dt * 33);
    const bright = this.bright,
      shard = this.shard;
    bright.count = shard.count = 0;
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
    // Keep short, fading sections of the actual swept path, including the last step into the impact.
    for (const t of this.race.trails) {
      const delta = t.to.clone().sub(t.from),
        span = delta.length();
      if (span < 0.001) continue;
      const radius = 0.035 * (1 - t.age / 0.035);
      stamp(
        bright,
        t.from.clone().lerp(t.to, 0.5),
        delta,
        radius,
        radius,
        span * 0.57,
        t.age < 0.015 ? 0xffc448 : 0xff6c18,
      );
    }
    for (const b of this.race.bullets) {
      if (b.rocket) {
        stamp(shard, b.p, b.d, 0.18, 0.18, 0.81, 0x44505d);
        stamp(
          bright,
          b.p.clone().addScaledVector(b.d, -0.84),
          b.d,
          0.135,
          0.135,
          0.65,
          0xff9620,
        );
        this.chip(b.p, b.d.clone().multiplyScalar(-3), b.s, "spark", 0.17);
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
      if (b.type === "flash") {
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
          Math.min(0.38, b.v.length() * 0.015),
          t < 0.35 ? 0xffed84 : 0xff6109,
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
    for (const m of [bright, shard]) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
    for (const m of this.fires) {
      const fx = m.userData;
      if (!fx.p) continue;
      fx.age += dt;
      const t = fx.age / fx.duration;
      m.visible = t > 0 && t < 1;
      if (!m.visible) continue;
      m.material.uniforms.life.value = t;
      m.position
        .copy(fx.p)
        .addScaledVector(fx.dir, fx.size * Math.sqrt(t) * 1.37);
      if (fx.flow) m.position.addScaledVector(fx.flow, fx.age);
      m.position.y += t * t * (fx.flow ? 0.04 : 1.63);
      m.scale.setScalar(fx.size * (0.23 + Math.sqrt(t)));
    }
  }
}
