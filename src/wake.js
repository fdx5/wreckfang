import { wheelSpray } from "./wheel-spray.js";
import * as T from "three";
import { footprint } from "./traces.js";
import { turbulence } from "./fireball.js";
import { trafficCount } from "./civilian.js";
const tyreSlots = 8 + trafficCount;

// Dust, burnt rubber and exhaust share one depth-tested draw. Project each puff
// in view space, keeping the point of emission and the advected trail in 3D.
export function wake(
  scene,
  track,
  vapour,
  detailed = false,
  sun = new T.Vector3(0, 1, 0),
) {
  const spray = detailed ? wheelSpray(scene, track) : null;
  const volume = detailed ? turbulence() : null;
  const lamps = detailed
    ? Array.from({ length: tyreSlots * 2 }, () => new T.Vector4(0, 0, 0, 0))
    : null;
  // Changing the number of nearby wheels must not consume random draws
  // from the simulation (or change the grid on the following race).
  let seed = 15839;
  function sample() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const capacity = 340;
  const color = new T.Color(),
    time = { value: 0 };
  const geo = new T.InstancedBufferGeometry();
  const plane = new T.PlaneGeometry(1, 1);
  geo.setIndex(plane.index);
  geo.setAttribute("position", plane.attributes.position);
  geo.setAttribute("uv", plane.attributes.uv);
  function channel(name, size) {
    const attr = new T.InstancedBufferAttribute(
      new Float32Array(capacity * size),
      size,
    ).setUsage(T.DynamicDrawUsage);
    geo.setAttribute(name, attr);
    return attr;
  }
  const origins = channel("birth", 4),
    speeds = channel("drift", 4);
  const props = channel("props", 4),
    colors = channel("plume", 4);
  const channels = [origins, speeds, props, colors];
  const material = new T.ShaderMaterial({
    uniforms: {
      vapour: { value: vapour },
      seconds: time,
      keyDir: { value: sun },
      densityField: { value: volume },
      tail: { value: lamps },
    },
    defines: { SCATTER: detailed ? 1 : 0, STORM: track.id === 2 ? 1 : 0 },
    transparent: true,
    depthWrite: false,
    vertexShader: `
 attribute vec4 birth,drift;
 attribute vec4 props,plume;
 uniform float seconds;
 uniform vec3 keyDir;
 varying vec3 lighting;
 #if SCATTER
 uniform vec4 tail[${tyreSlots * 2}];
 #endif
 varying vec2 local;
 varying vec3 tint;
 varying vec4 params;
 varying float fade;
 void main(){
 float age=seconds-birth.w;
 if(age>=drift.w||age<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float t=age/drift.w;
 // Integrate exponential drag and buoyancy directly from birth. No
 // dependence on frame rate, including the first frame after a hitch.
 vec3 point=birth.xyz+drift.xyz*((1.-exp(-1.62*age))/1.62);
 point.y+=.8*t*age;
 vec4 p=modelViewMatrix*vec4(point,1.);
 ${
   detailed
     ? `// Parcels leave the contact patch thin and gather behind the car.
 fade=smoothstep(2.8,10.5,-p.z)*smoothstep(0.,.115,t);`
     : "fade=smoothstep(2.15,5.36,-p.z);"
 }
 if(fade<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float radius=props.x*(.22+sqrt(t)*1.67);
 #if SCATTER
 float solar=clamp(dot(mat3(viewMatrix)*keyDir,normalize(p.xyz)),0.,1.);
 lighting=vec3(plume.w,STORM==1?.04:pow(solar,7.),0.);
 if(props.w>0.){
   vec4 source=tail[int(props.w)-1];
   vec3 separation=point-source.xyz;
   lighting.z=source.w/(1.+.82*dot(separation,separation));
 }
 // Stretch the eddies along the projected flow, including in a side view.
 vec3 flow=mat3(viewMatrix)*drift.xyz;
 vec2 axis=flow.xy-flow.z*p.xy/min(-.1,p.z);
 float speed=length(axis);
 vec2 unit=axis/max(.01,speed);
 p.xy+=unit*dot(unit,position.xy)*min(radius*.85,speed*age*.52);
 #endif
 p.xy+=position.xy*vec2(radius,radius*.76);
 local=uv*2.-1.;
 params=vec4(radius,props.y*pow(1.-t,1.59),props.z,t);
 tint=plume.rgb;
 gl_Position=projectionMatrix*p;
 }`,
    fragmentShader: `
 varying vec2 local;
 varying vec3 tint;
 varying vec4 params;
 varying float fade;
 uniform sampler2D vapour;
 varying vec3 lighting;
 #if SCATTER
 uniform highp sampler3D densityField;
 uniform vec3 keyDir;
 #endif
 void main(){
 // Hold the field in the expanding parcel. Feather its whole perimeter,
 // independent of the noise, so a dense eddy cannot reveal a quad edge.
 float r2=dot(local,local);
 if(r2>=1.)discard;
 #if SCATTER
 // Integrate four slices along a chord of the expanding parcel. Anchor
 // the noise axes in the world so a panning camera sees a different face.
 float chord=sqrt(1.-r2);
 vec3 origin=vec3(params.z*.41,-params.w*.103,params.z*.17);
 vec3 stepRay=vec3(0.,0.,.052*chord)*mat3(viewMatrix);
 vec3 q=origin+vec3(local*.104,0.)*mat3(viewMatrix)+stepRay*1.5;
 float depth=0.,lit=0.;
 for(int i=0;i<4;i++){
   float cloud=texture(densityField,q).r;
   float detail=texture(densityField,q*2.77+.052*cloud).r;
   float column=smoothstep(.22,.79,.73*cloud+.27*detail);
   float occluder=texture(densityField,q+.046*keyDir).r;
   float transmission=clamp(.56+1.16*(cloud-occluder),.04,1.);
   lit+=column*transmission;
   depth+=column;
   q-=stepRay;
 }
 float beam=lit/max(.001,depth);
 vec3 ambient=mix(vec3(.28,.315,.38),vec3(.53,.62,.75),lighting.x);
 vec3 key=STORM==1?vec3(.49,.53,.56):vec3(1.04,.86,.63);
 vec3 radiance=tint*(ambient+key*lighting.x*beam*(.91+1.97*lighting.y));
 radiance+=vec3(1.,.052,.013)*lighting.z*(.53+.55*beam);
 float tau=fade*params.y*chord*(1.-smoothstep(.06,1.,r2))*(.053+.48*depth);
 gl_FragColor=vec4(radiance,1.-exp(-tau));
 #else
 vec2 q=local*.43+vec2(params.z,-params.w*.21);
 float flow=texture2D(vapour,q).r;
 float billow=texture2D(vapour,q*2.7+flow*.14).r;
 float n=clamp(1.8*flow+.78*billow-.75,0.,1.);
 float edge=1.-smoothstep(.045,1.,r2);
 float opacity=fade*params.y*edge*edge*(.13+1.31*n);
 // A thin illuminated perimeter and denser shadowed interior.
 gl_FragColor=vec4(tint*(.89-.29*n+.26*billow+.18*local.y),opacity);
 #endif
 #include <colorspace_fragment>
 }`,
  });
  if (volume) material.addEventListener("dispose", () => volume.dispose());
  const cloud = new T.Mesh(geo, material);
  cloud.name = "wake";
  cloud.userData.launchDraw = true;
  cloud.frustumCulled = false;
  geo.instanceCount = 0;
  cloud.renderOrder = 2;
  scene.add(cloud);
  const accum = new Float32Array(tyreSlots);
  let cursor = 0,
    dirty = 0,
    until = 0;
  function puff(p, v, r, opacity, hue, life, lamp = 0, sunlit = 1) {
    if (dirty >= capacity || life <= 0 || opacity <= 0) return;
    color.set(hue);
    origins.setXYZW(cursor, p.x, p.y, p.z, time.value);
    speeds.setXYZW(cursor, v.x, v.y, v.z, life);
    colors.setXYZW(cursor, color.r, color.g, color.b, sunlit);
    props.setXYZW(cursor, r, opacity, sample() * 30, lamp);
    until = Math.max(until, time.value + life);
    cursor = (cursor + 1) % capacity;
    dirty++;
  }
  const centre = new T.Vector3();
  // Match the damp approaches in the road shader. Suspended stations
  // must not inherit a dry zone from the buried ground route.
  function shelter(s) {
    const station = track.groundAt ? track.groundAt(s) : s;
    if (station == null || station < 610 || station >= 2440) return 0;
    const d = station % 610;
    return T.MathUtils.smoothstep(Math.min(d, 72 - d), 0, 23);
  }
  function tyres(c, dt, model, vehicle, distance) {
    const frame = track.at(c.s);
    const anchors = model?.userData.lensAnchors;
    const rear = vehicle?.rear;
    if (lamps && rear) {
      const { root, lenses, power } = vehicle;
      const lens = lenses[1];
      for (let i = 0; i < 2; i++) {
        centre
          .set(i ? lens.x : -lens.x, lens.y, lens.z)
          .applyQuaternion(root.quaternion)
          .add(root.position);
        const strength = (c.braking ? 2.05 : 0.22) * (i ? power.w : power.z);
        lamps[2 * c.id + i].set(centre.x, centre.y, centre.z, strength);
      }
    }
    if (lamps && anchors) {
      // Re-light even old parcels when the brakes are released or a lens
      // breaks. Use the current vehicle transform, never a frozen red tint.
      for (let i = 0; i < 2; i++) {
        centre
          .fromBufferAttribute(anchors, 4 + 8 * i)
          .applyQuaternion(model.quaternion)
          .add(model.position);
        const hit = model.userData.finish.glow[2 + i];
        const watts = c.dead || c.flight ? 0 : c.braking ? 2.4 : 0.26;
        lamps[c.id * 2 + i].set(
          centre.x,
          centre.y,
          centre.z,
          watts * (1 - T.MathUtils.smoothstep(hit, 9, 29)),
        );
      }
    }
    const dirt = frame.dirt || c.off || (rear && track.id === 3);
    const rain = track.id === 2;
    const enclosed = rain ? shelter(c.s) : 0;
    const speed = Math.abs(c.v);
    let load = dirt
      ? Math.min(1, speed / 41)
      : rain
        ? Math.min(1, speed / 57) * (1 - 0.59 * enclosed)
        : c.scrub || 0;
    if (rear) {
      // A wider tread throws more water. Keep the existing pool for the
      // whole field and taper emission well before the traffic LOD switch.
      load *=
        vehicle.car.material.opacity *
        (1 - T.MathUtils.smoothstep(distance, 27, 56));
      load = Math.min(1, load * (0.82 + 1.84 * rear.z));
    }
    if (c.dead || c.flight || load < 0.089 || speed < 7 || dt <= 0) return;
    // The far wake stays a low-frequency mist. Near wheels also eject
    // individual particles without adding any sprites to the CPU pool.
    if (spray)
      spray.emit(
        c,
        dt,
        Math.min(1, load + 0.22 * (c.scrub || 0)),
        rear,
        vehicle?.power,
      );
    accum[c.id] +=
      Math.min(dt, 0.075) * (rear ? 16 : c.id ? 16 : 52) * Math.sqrt(load);
    while (accum[c.id] >= 1) {
      accum[c.id]--;
      for (const side of [-1, 1]) {
        const [s, x] = footprint(c, side, [], rear);
        const pos = track.point(s, x, 0.119);
        const v = frame.f
          .clone()
          .multiplyScalar(c.v * (c.id ? 0.21 : 0.51))
          .addScaledVector(
            frame.r,
            side * (rear ? Math.cos(c.yaw) : 1) * (1.42 + sample() * 2) +
              c.side * 0.34,
          )
          .addScaledVector(frame.u, 0.86 + sample() * 1.6);
        puff(
          pos,
          v,
          (rain ? (detailed ? 1.98 : 1.28) : dirt ? 2.03 : 1.47) +
            sample() * 0.81,
          load *
            (rain
              ? c.id
                ? spray
                  ? 0.23
                  : 0.175
                : detailed
                  ? 0.14
                  : 0.085
              : dirt
                ? track.id === 3
                  ? spray
                    ? 0.225
                    : 0.29
                  : c.id
                    ? 0.29
                    : 0.19
                : 0.39),
          dirt
            ? [0xba875e, 0x97775e, 0x8a9195, 0xe1f5ff, 0x877658, 0xead2a0][
                track.id
              ]
            : rain
              ? 0xadc2d4
              : 0xd2d7e1,
          rain ? 0.45 : c.id ? 0.94 : 0.63,
          lamps && (anchors || rear) ? c.id * 2 + (side < 0 ? 1 : 2) : 0,
          frame.cave ? 0 : 1 - enclosed,
        );
      }
    }
  }
  function traffic(fleet, player, dt) {
    for (const vehicle of fleet) {
      const { c, root, rear } = vehicle;
      const range = root.visible
        ? root.position.distanceToSquared(player.position)
        : Infinity;
      if (!rear || c.ghost || c.dead || range > 3600) {
        if (lamps) lamps[c.id * 2].w = lamps[c.id * 2 + 1].w = 0;
        accum[c.id] = 0;
        spray?.reset(c.id);
        continue;
      }
      tyres(c, dt, null, vehicle, Math.sqrt(range));
    }
  }
  function draw(dt) {
    spray?.draw(dt);
    time.value += dt;
    cloud.visible = time.value < until;
    if (!cloud.visible) {
      cursor = dirty = geo.instanceCount = 0;
      return;
    }
    if (!dirty) return;
    // Only transfer newly emitted parcels, splitting once at ring wrap.
    geo.instanceCount = Math.min(capacity, geo.instanceCount + dirty);
    const start = (cursor + capacity - dirty) % capacity;
    const first = Math.min(dirty, capacity - start);
    for (const channel of channels) {
      const width = channel.itemSize;
      channel.clearUpdateRanges();
      channel.addUpdateRange(start * width, first * width);
      if (first < dirty) channel.addUpdateRange(0, (dirty - first) * width);
      channel.needsUpdate = true;
    }
    dirty = 0;
  }
  return { tyres, traffic, puff, draw };
}
