import { exhaustFit } from "./exhaust.js";
import * as T from "three";
const V = T.Vector3;
// Emission is measured in puffs per second. Keep the driver's sightline
// clearer and leave most of the shared wake pool for tyres and projectiles.
export function smokeRate(damage, lit, remote) {
  const stress = T.MathUtils.smoothstep(damage, 0.36, 1);
  return (stress * 16 + (lit ? 7 : 0)) * (remote ? 0.42 : 1);
}

function smokeTrail(race, wake) {
  const carry = new Float32Array(race.cars.length);
  const tint = new T.Color(),
    soot = new T.Color(0x221e1c);
  return (c, f, damage, dt) => {
    const lit = c.burn || c.ignite;
    const remote = c.id !== 0;
    const rate = smokeRate(damage, lit, remote);
    if (!rate) {
      carry[c.id] = 0;
      return;
    }
    const far = remote && Math.abs(race.gap(race.player, c)) > 55;
    carry[c.id] += Math.min(dt, 0.1) * rate * (far ? 0.36 : 1);
    if (carry[c.id] < 1) return;
    const severity = lit ? 0.26 + 0.74 * damage : damage;
    const speed = Math.min(1, Math.abs(c.v) / 55);
    const hue = tint
      .set(0xb7bdc0)
      .lerp(soot, 1 - (1 - severity) ** 2)
      .getHex();
    while (carry[c.id] >= 1) {
      carry[c.id]--;
      const p = race
        .pos(c, c.height * 0.76 + (lit ? 0.47 + 0.29 * severity : 0.19))
        .addScaledVector(
          f.f,
          (c.ignite ? -1.52 : 1.32) - (c.v * carry[c.id]) / rate,
        )
        .addScaledVector(f.r, (Math.random() - 0.5) * 0.84);
      const v = f.f
        .clone()
        .multiplyScalar(c.v * (0.62 + 0.11 * Math.random()))
        .addScaledVector(f.r, Math.random() * 1.65 - 0.825 + c.side * 0.17)
        .addScaledVector(
          f.u,
          1.82 + severity * 3.64 + Math.random() * 1.2 - speed * 1.07,
        );
      wake.puff(
        p,
        v,
        (0.63 + severity * 1.08) * (0.87 + Math.random() * 0.26),
        (0.17 + severity * 0.61) * (remote ? 1 : 1 - speed * 0.37),
        hue,
        (0.54 + severity * 0.93) * (far ? 0.58 : 1),
      );
    }
  };
}
// Animate the noise in flame coordinates. The cores and ragged tongues
// follow 3D segments of the actual fuel stream, not the camera.
export function combustion(scene, race, wake) {
  const smoke = smokeTrail(race, wake);
  const capacity = 170;
  const shape = new T.SphereGeometry(1, 16, 14).rotateX(Math.PI / 2);
  const fx = new T.InstancedBufferAttribute(
    new Float32Array(4 * capacity),
    4,
  ).setUsage(T.DynamicDrawUsage);
  shape.setAttribute("fx", fx);
  const material = new T.ShaderMaterial({
    uniforms: { clock: { value: 0 } },
    transparent: true,
    depthWrite: false,
    vertexShader: `
 uniform float clock;
 attribute vec4 fx;
 varying vec3 local;
 varying vec4 props;
 void main(){
 local=position; props=fx;
 vec3 p=position;
 float tip=.5+.5*p.z;
 float wave=sin(fx.x*16.+p.z*4.-clock*27.);
 p.xy*=1.+.13*wave+.14*sin(13.*p.y+clock*31.+fx.x);
 p.xy+=vec2(wave,cos(clock*23.+p.z*5.))*.23*tip;
 if(fx.z>.5){
   // Reuse the stream batch, but anchor the inlet cap to the
   // aperture. Only the downstream part curls in the slipstream.
   float inner=step(.8,fx.y);
   vec2 radial=position.xy/max(.045,length(position.xy));
   float scale=mix(1.,.68,inner);
   float phase=tip*mix(22.,14.,inner)+fx.x*.73+.22*sin(clock*19.);
   float open=1.-smoothstep(.15,1.,tip);
   float spread=(.89+1.32*smoothstep(.0,.38,tip))*(.91+.105*cos(phase))*open;
   float flutter=tip*tip;
   p.xy=radial*spread*scale;
   p.xy+=vec2(wave,.87*cos(clock*23.+p.z*5.+fx.x))*flutter*.46;
   p.z=position.z/1.22;
   local.xy=radial;
 }
 gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(p,1.);
 }`,
    fragmentShader: `
 uniform float clock;
 varying vec3 local;
 varying vec4 props;
 float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+33.33);return fract((p.x+p.y)*p.z);}
 float noise(vec3 p){
 vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec2 a=vec2(1.,0.);
 return mix(mix(mix(hash(i),hash(i+a.xyy),f.x),mix(hash(i+a.yxy),hash(i+a.xxy),f.x),f.y),
 mix(mix(hash(i+a.yyx),hash(i+a.xyx),f.x),mix(hash(i+a.yxx),hash(i+a.xxx),f.x),f.y),f.z);}
 void main(){
 vec3 p=local*vec3(2.9,2.9,2.2)+vec3(props.x*4.,0.,-clock*9.);
 float n=.59*noise(p)+.28*noise(p*2.19)+.13*noise(p*4.72);
 float t=clamp(.51+props.y+n*1.59-.72-local.z*.41-length(local.xy)*.41,0.,1.);
 vec3 c=mix(vec3(.59,.022,.001),vec3(2.84,.25,.005),smoothstep(.12,.45,t));
 c=mix(c,vec3(2.51,.68,.038),smoothstep(.43,.77,t));
 c=mix(c,vec3(3.,1.88,.63),smoothstep(.91,1.,t));
 if(props.z>.5){
   float axial=local.z*.5+.5;
   float inner=step(.8,props.y);
   float phase=axial*mix(22.,14.,inner)+props.x*.73+.26*sin(clock*17.);
   float cells=pow(.5+.5*cos(phase+.9*n),3.);
   float hot=clamp(1.04-.91*axial+.48*(n-.47)+.24*cells,0.,1.);
   vec3 border=mix(vec3(.12,.017,.58),vec3(.018,.41,1.91),hot);
   vec3 core=mix(vec3(.024,.53,2.16),vec3(1.65,2.47,3.06),
      smoothstep(.49,1.,hot+.18*cells));
   c=mix(border,core,inner);
   float breakup=smoothstep(.12,.55,n+.61-.92*axial);
   float transmission=mix(.56,.87,inner)*(.55+.41*hot+.31*cells);
   gl_FragColor=vec4(c,props.w*transmission*breakup*(1.-smoothstep(.57,.99,axial)));
   #include <colorspace_fragment>
   return;
 }
 gl_FragColor=vec4(c,props.w*smoothstep(.035,.49,t));
 #include <colorspace_fragment>
 }`,
  });
  const mesh = new T.InstancedMesh(shape, material, capacity);
  mesh.frustumCulled = false;
  mesh.count = 0;
  mesh.renderOrder = 3;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene.add(mesh);
  const pilot = new T.PointLight(0x168bff, 0, 5, 1.6),
    fire = new T.PointLight(0xff690d, 0, 8, 1.7);
  scene.add(pilot, fire);
  const dummy = new T.Object3D(),
    axis = new V(0, 0, 1);
  const delta = new V(),
    tail = new V(),
    head = new V(),
    inner = new V();
  function jet(start, end, r, hue, heat, opacity, seed) {
    const i = mesh.count;
    if (i >= capacity) return;
    delta.subVectors(end, start);
    dummy.position.lerpVectors(start, end, 0.5);
    dummy.scale.set(r, r, delta.length() * 0.61);
    dummy.quaternion.setFromUnitVectors(axis, delta.normalize());
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    fx.setXYZW(i, seed, heat, hue, opacity);
    mesh.count++;
  }
  const fit = new T.Vector4();
  const heat = { power: 0, points: Array.from({ length: 4 }, () => new V()) };
  const streams = new Map();
  function event(name, e) {
    if (name === "shot" && e.kind === "flame") {
      const last = streams.get(e.owner);
      const ongoing = last && last.t < 0.15;
      streams.set(e.owner, {
        e,
        t: 0,
        range: ongoing ? Math.min(15, last.range + 1.6) : 15,
        age: ongoing ? last.age : 0,
      });
    }
    const source = e.owner || e.source;
    const fuel = streams.get(source);
    if (
      (name === "hit" || name === "impact" || name === "block") &&
      e.kind === "flame" &&
      fuel
    ) {
      const hit = e.impact || e.p;
      if (hit)
        fuel.range = Math.min(
          fuel.range,
          race.pos(source, 1).distanceTo(hit) - 1.92,
        );
    }
  }
  function render(dt, models) {
    mesh.count = 0;
    const time = (material.uniforms.clock.value += dt);
    pilot.intensity = fire.intensity = 0;
    heat.power = 0;
    for (const [owner, fuel] of streams) {
      if (owner.dead || !models[owner.id].visible) {
        streams.delete(owner);
        continue;
      }
      const { e } = fuel;
      fuel.t += dt;
      fuel.age += dt;
      const length = Math.max(0.5, Math.min(fuel.range, fuel.age * 74));
      const frame = race.track.at(e.owner.s);
      const power = T.MathUtils.clamp(1 - (fuel.t - 0.09) * 6, 0, 1);
      const pos = race.muzzle(e.owner, e.side);
      for (const side of [-1, 1]) {
        const start = race.muzzle(e.owner, side);
        const at = (t) =>
          start
            .clone()
            .lerp(pos, Math.min(1, t * 1.35))
            .addScaledVector(e.d, length * t)
            .addScaledVector(
              frame.u,
              t * (0.76 + 0.32 * Math.sin(10 * t - time * 13 + side)),
            )
            .addScaledVector(
              frame.r,
              0.29 * t * Math.sin(t * 14 - time * 11 + side),
            );
        for (let i = 0; i < 14; i++) {
          const t = i / 14;
          jet(
            at(t),
            at(t + 0.123),
            (0.194 + t * 0.97) * power,
            0,
            0.395 - t * 0.385,
            power * (1 - t * 0.42),
            i + side * 0.71,
          );
        }
      }
      fire.position.copy(pos).addScaledVector(e.d, length * 0.46);
      fire.intensity = 31 * power;
      if (power <= 0) streams.delete(owner);
    }
    for (const c of race.cars) {
      const obj = models[c.id];
      if (!obj.visible || c.dead) continue;
      const f = race.track.at(c.s);
      if (c.thrust > 0.06) {
        const burn = c.thrust;
        // At distance the inner cone is narrower than a pixel. Keep
        // both outlets, and fold the blue core into the outer flame.
        const distant = c.id && Math.abs(race.gap(race.player, c)) > 36;
        const nozzle = obj.userData.nozzle;
        exhaustFit(c, obj.userData, fit);
        if (nozzle) obj.userData.shell.updateWorldMatrix(true, false);
        const plume =
          (0.99 + 0.62 * burn + 0.11 * Math.sin(time * 41 + c.id)) * burn;
        const sweep = Math.min(0.36, Math.max(-0.36, c.side * 0.016));
        for (const s of [-1, 1]) {
          const { x, y, z, w: bore } = fit;
          const start = tail.set(x * s, y, z);
          const end = head.set(
            x * s - sweep * plume,
            y + 0.073 * plume,
            z + plume * (1 + s * 0.058 * Math.sin(time * 27)),
          );
          if (nozzle) {
            start.applyMatrix4(obj.userData.shell.matrixWorld);
            end.applyMatrix4(obj.userData.shell.matrixWorld);
          } else {
            start.applyQuaternion(obj.quaternion).add(obj.position);
            end.applyQuaternion(obj.quaternion).add(obj.position);
          }
          jet(
            start,
            end,
            bore,
            1,
            distant ? 0.67 : 0.449,
            0.94 * burn,
            s + c.id * 0.97,
          );
          if (!distant)
            jet(
              start,
              inner.lerpVectors(start, end, 0.64),
              bore,
              1,
              0.91,
              Math.min(1, 1.65 * burn),
              s + c.id * 0.97,
            );
          if (!c.id) {
            const first = s < 0 ? 0 : 2;
            heat.points[first].copy(start);
            heat.points[first + 1].lerpVectors(start, end, 1.41);
            heat.power = burn;
            obj.userData.exhaustHeat = heat;
            if (s < 0) pilot.position.copy(start);
            else pilot.position.lerp(start, 0.5).addScaledVector(f.f, -0.47);
            pilot.intensity = (5.8 + 0.83 * Math.sin(time * 33)) * burn;
          }
        }
      }
      const damage = 1 - c.hp / c.maxHP;
      smoke(c, f, damage, dt);
      if (c.burn || c.ignite || damage > 0.63) {
        const intensity = c.ignite ? 1 : c.burn ? 0.61 + 0.44 * damage : 0.29;
        for (let k = 0; k < 5; k++) {
          const s = k % 2 ? 1 : -1;
          const start = race
            .pos(c, c.height * 0.713)
            .addScaledVector(f.f, c.ignite ? -1.52 : 1.38)
            .addScaledVector(f.r, s * (0.27 + 0.14 * (k % 3)));
          const end = start
            .clone()
            .addScaledVector(
              f.u,
              (0.97 + 0.41 * Math.sin(18 * time + k)) * intensity,
            )
            .addScaledVector(f.f, -intensity * (0.47 + c.v * 0.019));
          jet(
            start,
            end,
            (0.24 + 0.058 * (k % 3)) * intensity,
            0,
            0.18,
            0.89,
            k,
          );
          if (k === 0 && (!c.id || fire.intensity === 0)) {
            fire.position.copy(start).addScaledVector(f.u, 0.46);
            fire.intensity = intensity * (15 + Math.random() * 17);
          }
        }
      }
    }
    for (const b of race.bullets)
      if (b.rocket || b.kind === "shell") {
        const p = b.p.clone().addScaledVector(b.d, -0.55);
        jet(p, p.clone().addScaledVector(b.d, -2.31), 0.213, 0, 0.66, 1, time);
        for (let j = 0; j < 3; j++)
          wake.puff(
            p.clone().addScaledVector(b.d, (-b.speed * dt * j) / 3),
            new V(0, 0.81, 0),
            0.68,
            0.61,
            0xc8bca9,
            0.64,
          );
      }
    if (mesh.count) {
      for (const attr of [mesh.instanceMatrix, fx]) {
        attr.clearUpdateRanges();
        attr.addUpdateRange(0, mesh.count * attr.itemSize);
        attr.needsUpdate = true;
      }
    }
  }
  return { event, render };
}
