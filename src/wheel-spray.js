import * as T from "three";
import { footprint } from "./traces.js";
import { trafficCount } from "./civilian.js";

// Emit from actual tyre positions. Store initial conditions once, rather
// than recalculating every droplet on the CPU on every frame.
export function wheelSpray(scene, track) {
  if (track.id !== 2 && track.id !== 3) return null;
  const snow = track.id === 3;
  const capacity = 2048;
  const geo = new T.InstancedBufferGeometry();
  geo.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [-0.5, -0.5, 0, 0.5, -0.5, 0, -0.5, 0.5, 0, 0.5, 0.5, 0],
      3,
    ),
  );
  geo.setIndex([0, 1, 2, 2, 1, 3]);
  function channel(key) {
    const a = new T.InstancedBufferAttribute(
      new Float32Array(capacity * 4),
      4,
    ).setUsage(T.DynamicDrawUsage);
    geo.setAttribute(key, a);
    return a;
  }
  const origins = channel("startPoint"),
    speeds = channel("ejection");
  const time = { value: 0 };
  const mat = new T.ShaderMaterial({
    uniforms: { seconds: time },
    defines: { POWDER: snow ? 1 : 0 },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `
   attribute vec4 startPoint,ejection;
   uniform float seconds;
   varying vec2 spot; varying float opacity;varying vec3 colour;
   void main(){
    float age=seconds-startPoint.w;
    float seed=abs(ejection.w);
    float lifetime=mix(.24,.55,seed);
    if(age<0.||age>=lifetime){
      gl_Position=vec4(2.,2.,2.,1.);
      return;
    }
    float drag=2.7-1.4*seed;
    float t=(1.-exp(-drag*age))/drag;
    vec3 head=startPoint.xyz+ejection.xyz*t;
    head.y-=(age-t)*9.81/drag;
    vec3 velocity=ejection.xyz*(1.-drag*t);
    velocity.y-=9.81*t;
    vec4 eye=viewMatrix*vec4(head,1.);
    float z=max(1.,-eye.z);
    vec3 v=mat3(viewMatrix)*velocity;
    vec2 ds=v.xy+v.z*eye.xy/z;
    float speed=length(ds);
    vec2 dir=speed<.001?vec2(1.,0.):ds/speed;
    float size=mix(.006,.024,seed);
    #if POWDER
      size*=1.88;
    #endif
    float width=max(size,.0014*z);
    float lengthM=width+min(.087,speed*.0042);
    eye.xy+=position.x*width*vec2(-dir.y,dir.x)+position.y*lengthM*dir;
    gl_Position=projectionMatrix*eye;
    spot=position.xy*2.;
    float fade=smoothstep(1.45,3.6,z)*(1.-smoothstep(22.,54.,z));
    opacity=fade*min(1.,size/width)*(1.-smoothstep(.36,1.,age/lifetime));
    #if POWDER
     colour=vec3(.81,.91,1.)*(.82+.73*seed);
     opacity*=.84;
    #else
     colour=vec3(.59,.76,.93)*(.65+1.32*seed*seed);
     // Fast, nearby drops distribute their light over the shutter path.
     opacity*=.56*sqrt(width/lengthM);
    #endif
    if(ejection.w<0.)colour+=vec3(1.86,.067,.009)*(1.-smoothstep(0.,.18,age));
   }`,
    fragmentShader: `
   varying vec2 spot;varying float opacity;varying vec3 colour;
   void main(){
     float edge=1.-smoothstep(.02,1.,dot(spot,spot));
     gl_FragColor=vec4(colour,edge*opacity);
     #include <colorspace_fragment>
   }`,
  });
  const mesh = new T.Mesh(geo, mat);
  mesh.userData.skipProbe = true;
  mesh.name = "wheel-spray";
  mesh.visible = false;
  mesh.renderOrder = 3;
  mesh.frustumCulled = false;
  scene.add(mesh);
  const credit = new Float32Array(8 + trafficCount);
  const foot = [],
    velocity = new T.Vector3();
  let cursor = 0,
    alive = 0,
    until = 0,
    dirty = 0;
  // Keep visual sampling independent of the race simulation random stream.
  let state = 31741;
  function sample() {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  }
  function emit(c, dt, load, rear, lamps) {
    if (dt <= 0 || load < 0.07 || c.dead || c.flight || Math.abs(c.v) < 9)
      return;
    const frame = track.at(c.s);
    const rate = (rear ? 142 : c.id ? 194 : 585) * (snow ? 0.87 : 1) * load;
    credit[c.id] += Math.min(0.05, dt) * rate;
    const pairs = Math.floor(credit[c.id]);
    if (!pairs) return;
    credit[c.id] -= pairs;
    for (const side of [-1, 1]) {
      const [s, x] = footprint(c, side, foot, rear);
      const outward = rear ? side * Math.cos(c.yaw) : side;
      const lit =
        c.braking && (!lamps || (side < 0 ? lamps.z : lamps.w) > 0.45);
      const p = track.point(s, x, 0.105);
      for (let j = 0; j < pairs; j++) {
        const seed = 0.001 + sample() * 0.998;
        const age = (Math.min(0.05, dt) * (j + sample())) / pairs;
        const lateral =
          outward * (sample() - 0.32) * (rear ? 2 * rear.z : 0.265);
        const trailing = -c.v * age;
        const rise = (0.88 + sample() * 3.31) * (0.52 + 0.64 * load);
        velocity
          .copy(frame.f)
          .multiplyScalar(c.v * (0.21 + 0.46 * sample()))
          .addScaledVector(frame.u, rise)
          .addScaledVector(
            frame.r,
            outward * (0.7 + 3.9 * sample()) + (c.side || 0) * 0.21,
          );
        origins.setXYZW(
          cursor,
          p.x + trailing * frame.f.x + lateral * frame.r.x,
          p.y + trailing * frame.f.y + lateral * frame.r.y,
          p.z + trailing * frame.f.z + lateral * frame.r.z,
          time.value + dt - age,
        );
        speeds.setXYZW(
          cursor,
          velocity.x,
          velocity.y,
          velocity.z,
          lit ? -seed : seed,
        );
        cursor = (cursor + 1) % capacity;
        alive = Math.min(capacity, alive + 1);
        dirty++;
      }
    }
    until = time.value + dt + 0.56;
  }
  function draw(dt) {
    time.value += dt;
    mesh.visible = time.value < until;
    if (!mesh.visible) {
      alive = cursor = dirty = 0;
    }
    geo.instanceCount = alive;
    if (!dirty) return;
    // At most two contiguous updates per buffer when the ring wraps.
    for (const a of [origins, speeds]) {
      const n = Math.min(capacity, dirty);
      const first = (cursor + capacity - n) % capacity;
      const run = Math.min(n, capacity - first);
      a.addUpdateRange(first * 4, run * 4);
      if (run < n) a.addUpdateRange(0, (n - run) * 4);
      a.needsUpdate = true;
    }
    dirty = 0;
  }
  return {
    emit,
    draw,
    reset(id) {
      credit[id] = 0;
    },
  };
}
