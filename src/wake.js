import { wheelSpray } from "./wheel-spray.js";
import * as T from "three";
import { footprint } from "./traces.js";

// Dust, burnt rubber and exhaust share one depth-tested draw. Project each puff
// in view space, keeping the point of emission and the advected trail in 3D.
export function wake(scene, track, vapour, detailed = false) {
  const spray = detailed ? wheelSpray(scene, track) : null;
  const capacity = 340;
  const pool = [],
    free = [],
    dummy = new T.Object3D(),
    color = new T.Color();
  const geo = new T.PlaneGeometry(1, 1);
  const props = new T.InstancedBufferAttribute(
    new Float32Array(capacity * 4),
    4,
  ).setUsage(T.DynamicDrawUsage);
  geo.setAttribute("props", props);
  const material = new T.ShaderMaterial({
    uniforms: { vapour: { value: vapour } },
    transparent: true,
    depthWrite: false,
    vertexShader: `
 attribute vec4 props;
 varying vec2 local;
 varying vec3 tint;
 varying vec4 params;
 varying float fade;
 void main(){
 vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,0.,0.,1.);
 fade=smoothstep(1.8,4.4,-p.z);
 p.xy+=position.xy*vec2(props.x,props.x*.76);
 local=uv*2.-1.;
 params=props;tint=instanceColor;
 gl_Position=projectionMatrix*p;
 }`,
    fragmentShader: `
 varying vec2 local;
 varying vec3 tint;
 varying vec4 params;
 varying float fade;
 uniform sampler2D vapour;
 void main(){
 // Hold the field in the expanding parcel. Feather its whole perimeter,
 // independent of the noise, so a dense eddy cannot reveal a quad edge.
 float r2=dot(local,local);
 if(r2>=1.)discard;
 vec2 q=local*.43+vec2(params.z,-params.w*.21);
 float flow=texture2D(vapour,q).r;
 float billow=texture2D(vapour,q*2.7+flow*.14).r;
 float n=clamp(1.8*flow+.78*billow-.75,0.,1.);
 float edge=1.-smoothstep(.045,1.,r2);
 float opacity=fade*params.y*edge*edge*(.19+1.27*n);
 gl_FragColor=vec4(tint*(.59+n*.64+.14*local.y),opacity);
 #include <colorspace_fragment>
 }`,
  });
  const cloud = new T.InstancedMesh(geo, material, capacity);
  cloud.instanceMatrix.setUsage(T.DynamicDrawUsage);
  cloud.frustumCulled = false;
  cloud.count = 0;
  cloud.setColorAt(0, color);
  cloud.renderOrder = 2;
  scene.add(cloud);
  const accum = new Float32Array(8);
  function puff(p, v, r, opacity, hue, life) {
    if (pool.length >= capacity) return;
    const a = free.pop() || {};
    Object.assign(a, {
      p,
      v,
      r,
      opacity,
      hue,
      life,
      t: 0,
      seed: Math.random() * 30,
    });
    pool.push(a);
  }
  function tyres(c, dt) {
    const frame = track.at(c.s);
    const dirt = frame.dirt || c.off;
    const rain = track.id === 2;
    const load = dirt
      ? Math.min(1, c.v / 41)
      : rain
        ? Math.min(1, c.v / 57)
        : c.scrub;
    if (c.dead || load < 0.089 || c.v < 7) return;
    // The far wake stays a low-frequency mist. Near wheels also eject
    // individual particles without adding any sprites to the CPU pool.
    if (spray) spray.emit(c, dt, Math.min(1, load + 0.22 * (c.scrub || 0)));
    accum[c.id] += dt * (c.id ? 16 : 52) * Math.sqrt(load);
    while (accum[c.id] >= 1) {
      accum[c.id]--;
      for (const side of [-1, 1]) {
        const [s, x] = footprint(c, side);
        const pos = track.point(s, x, 0.119);
        const v = frame.f
          .clone()
          .multiplyScalar(c.v * (c.id ? 0.21 : 0.51))
          .addScaledVector(
            frame.r,
            side * (1.42 + Math.random() * 2) + c.side * 0.34,
          )
          .addScaledVector(frame.u, 0.86 + Math.random() * 1.6);
        puff(
          pos,
          v,
          (rain ? 1.28 : dirt ? 2.03 : 1.47) + Math.random() * 0.81,
          load *
            (rain
              ? c.id
                ? spray
                  ? 0.147
                  : 0.175
                : 0.085
              : dirt
                ? track.id === 3
                  ? spray
                    ? 0.225
                    : 0.29
                  : c.id
                    ? 0.33
                    : 0.24
                : 0.39),
          dirt
            ? [0xba875e, 0x97775e, 0x8a9195, 0xe1f5ff, 0x877658, 0xead2a0][
                track.id
              ]
            : rain
              ? 0xadc2d4
              : 0xd2d7e1,
          rain ? 0.45 : c.id ? 0.94 : 0.63,
        );
      }
    }
  }
  function draw(dt) {
    spray?.draw(dt);
    let count = 0;
    for (const a of pool) {
      a.t += dt;
      const t = a.t / a.life;
      if (t >= 1) {
        free.push(a);
        continue;
      }
      pool[count] = a;
      a.v.multiplyScalar(Math.exp(-dt * 1.62));
      a.p.addScaledVector(a.v, dt);
      a.p.y += dt * t * 1.6;
      dummy.position.copy(a.p);
      dummy.updateMatrix();
      cloud.setMatrixAt(count, dummy.matrix);
      cloud.setColorAt(count, color.set(a.hue));
      props.setXYZW(
        count,
        a.r * (0.22 + Math.sqrt(t) * 1.67),
        a.opacity * (1 - t) ** 1.59,
        a.seed,
        t,
      );
      count++;
    }
    pool.length = cloud.count = count;
    if (count)
      props.needsUpdate =
        cloud.instanceMatrix.needsUpdate =
        cloud.instanceColor.needsUpdate =
          true;
  }
  return { tyres, puff, draw };
}
