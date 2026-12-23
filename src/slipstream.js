import * as T from "three";
const { max, min, exp, abs } = Math;
const clamp = (x) => max(0, min(1, x));

// Air made visible: dust and moisture drawn into streaks around the car, and
// condensation that peels off the rear deck at the very top of the speed
// range. World-anchored particles, so their length comes from real motion.
export function slipstream(scene, track, compact = false) {
  const count = compact ? 220 : 620;
  const g = new T.InstancedBufferGeometry();
  const place = new Float32Array(count * 4);
  let seed = 977;
  for (let i = 0; i < place.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    place[i] = seed / 4294967296;
  }
  g.setAttribute("spot", new T.InstancedBufferAttribute(place, 4));
  g.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [-0.5, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0.5, 1, 0],
      3,
    ),
  );
  g.setIndex([0, 1, 2, 2, 1, 3]);
  g.instanceCount = count;
  const uniforms = {
    travel: { value: new T.Vector3() },
    velocity: { value: new T.Vector3() },
    power: { value: 0 },
    tone: {
      value: new T.Color(
        [0xffd9b0, 0xffd2a0, 0xcfe2f2, 0xeaf7ff, 0xf2f3d8, 0xf4fdff][track.id],
      ),
    },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    blending: T.AdditiveBlending,
    vertexShader: `
    attribute vec4 spot;uniform vec3 velocity;uniform float power;
    varying float glow,edge;
    void main(){
      vec3 rel=mod(spot.xyz*64.-cameraPosition+32.,64.)-32.;
      vec3 head=(viewMatrix*vec4(cameraPosition+rel,1.)).xyz;
      vec3 trail=mat3(viewMatrix)*velocity*(.010+.016*power);
      vec3 tail=head+trail;
      float off=length(head.xy);
      // Keep a clear tunnel around the car and the driving line.
      float ring=smoothstep(2.6,8.,off)*(1.-smoothstep(17.,30.,length(rel)));
      vec3 eye=mix(head,tail,position.y);
      vec2 way=head.xy/max(.4,-head.z)-tail.xy/max(.4,-tail.z);
      way=length(way)<1e-5?vec2(0.,1.):normalize(way);
      float width=max(.006+.012*spot.w,-eye.z*.0009);
      eye.xy+=vec2(way.y,-way.x)*position.x*width;
      glow=ring*(.35+.65*spot.w)*power;edge=position.y;
      if(glow<.002||head.z>-.8||tail.z>-.8){gl_Position=vec4(2.,2.,2.,1.);return;}
      gl_Position=projectionMatrix*vec4(eye,1.);
    }`,
    fragmentShader: `
    varying float glow,edge;uniform vec3 tone;
    void main(){gl_FragColor=vec4(tone*glow*.42*sin(edge*3.1416),1.);}`,
  });
  const mesh = new T.Mesh(g, mat);
  mesh.name = "slipstream";
  mesh.frustumCulled = false;
  mesh.renderOrder = 14;
  mesh.userData.skipProbe = true;
  scene.add(mesh);
  let level = 0;
  return {
    get level() {
      return level;
    },
    update(car, frame, dt, still) {
      const pace = clamp((car.v - 52) / 58);
      const drive = clamp((car.launcher || 0) / 0.55);
      const goal = still
        ? 0
        : pace * pace * 0.8 + drive * 0.55 + (car.thrust || 0) * 0.3;
      level += (min(1.2, goal) - level) * (1 - exp(-dt * 6));
      uniforms.power.value = level;
      uniforms.velocity.value
        .copy(frame.f)
        .multiplyScalar(car.v)
        .addScaledVector(frame.r, abs(car.side) > 0.01 ? car.side : 0);
      mesh.visible = level > 0.015;
    },
  };
}
