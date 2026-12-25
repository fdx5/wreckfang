import * as T from "three";

import { tablet } from "./device.js";
import { burstVertex, burstFragment } from "./fire-volume.js";

// A small repeating volume shared by every billow. Linear 3D filtering
// replaces forty scalar noise hashes per fragment in the old fire shader.
export function turbulence() {
  const edge = 32,
    samples = new Uint8Array(edge ** 3);
  let seed = 337;
  for (let i = 0; i < samples.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    samples[i] = seed >>> 24;
  }
  const map = new T.Data3DTexture(samples, edge, edge, edge);
  map.format = T.RedFormat;
  map.minFilter = map.magFilter = T.LinearFilter;
  map.wrapS = map.wrapT = map.wrapR = T.RepeatWrapping;
  map.needsUpdate = true;
  return map;
}

export function fireballs(pool) {
  const volume = turbulence();
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { volume: { value: volume } },
    vertexShader: `
    varying vec3 coord, norm, state;
    void main(){
      coord=position;
      state=instanceColor;
      mat3 m=mat3(instanceMatrix);
      norm=normalMatrix*m*(normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      vec3 p=position*vec3(8.,6.,9.)+vec3(state.y,-state.x*7.,0.);
      float r=1.+.138*sin(p.x)*cos(p.y+p.z)+.097*sin(p.z*1.69-p.y)*cos(p.x*2.4);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position*r,1.);
    }`,
    fragmentShader: `
    uniform highp sampler3D volume;
    varying vec3 coord, norm, state;
    void main(){
      float life=state.x;
      vec3 p=coord*.096+vec3(state.y,-life*.18,0.);
      float swirl=texture(volume,p).r;
      p+=.061*vec3(swirl-.5,abs(swirl-.5),-swirl);
      float cloud=.42*swirl+.31*texture(volume,p*2.03).r+
        .178*texture(volume,p*4.17).r+.092*texture(volume,p*9.5).r;
      float face=abs(normalize(norm).z);
      float edge=smoothstep(.15,.86,face+1.45*(cloud-.48));
      float heat=clamp(3.15*(cloud-.5)+1.32-life*1.58-.21*coord.y+.12*face,0.,1.);
      vec3 soot=mix(vec3(.018,.013,.012),vec3(.13,.107,.087),cloud*max(0.,coord.y+.43));
      vec3 fire=mix(soot,vec3(.84,.052,.003),smoothstep(.26,.52,heat));
      fire=mix(fire,vec3(3.85,.88,.038),smoothstep(.46,.81,heat));
      fire=mix(fire,vec3(5.1,2.41,.57),smoothstep(.8,1.,heat));
      vec3 arc=mix(soot,vec3(.07,.52,2.63),smoothstep(.26,.72,heat));
      arc=mix(arc,vec3(2.6,3.97,5.8),smoothstep(.65,.99,heat));
      gl_FragColor=vec4(mix(fire,arc,state.z),edge*smoothstep(.13,.36,cloud)*(1.-smoothstep(.56,1.,life)));
      #include <colorspace_fragment>
    }`,
  });
  if (!tablet) {
    material.vertexShader = burstVertex;
    material.fragmentShader = burstFragment;
    material.premultipliedAlpha = true;
  }
  material.addEventListener("dispose", () => volume.dispose());
  const mesh = pool(new T.SphereGeometry(1, 24, 16), material, 52);
  mesh.renderOrder = 1;
  mesh.setColorAt(0, new T.Color());
  const slots = Array.from({ length: 52 }, (_, i) => ({
    seed: (i * 0.618034) % 1,
    center: new T.Vector3(),
  }));
  const visible = [],
    m = new T.Matrix4(),
    params = new T.Color();
  let cursor = 0;
  return {
    emit(fx) {
      slots[cursor++ % slots.length].fx = fx;
    },
    draw(dt, eye) {
      visible.length = 0;
      for (const slot of slots) {
        const fx = slot.fx;
        if (!fx) continue;
        const t = (fx.age += dt) / fx.duration;
        if (t >= 1) {
          slot.fx = null;
          continue;
        }
        if (t <= 0) continue;
        const p = slot.center
          .copy(fx.p)
          .addScaledVector(fx.dir, fx.size * Math.sqrt(t) * 1.37);
        if (fx.drift) p.addScaledVector(fx.drift, t * (1 - t * 0.43));
        if (fx.flow) p.addScaledVector(fx.flow, fx.age);
        p.y += t * t * (fx.flow ? 0.04 : 1.63);
        slot.depth = eye.distanceToSquared(p);
        visible.push(slot);
      }
      visible.sort((a, b) => b.depth - a.depth);
      mesh.count = visible.length;
      mesh.visible = mesh.count > 0;
      if (!mesh.visible) return;
      visible.forEach(({ fx, seed, center }, i) => {
        const t = fx.age / fx.duration,
          size = fx.size * (0.23 + Math.sqrt(t));
        const rise = fx.rise ?? 1;
        m.makeScale(
          size * (1.24 - 0.31 * t),
          size * (0.64 + 0.79 * t) * rise,
          size * (1.1 - 0.15 * t),
        );
        mesh.setMatrixAt(i, m.setPosition(center));
        mesh.setColorAt(i, params.setRGB(t, seed, fx.arc || 0));
      });
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
    },
  };
}
