import { wheelSpray } from "./wheel-spray.js";
import * as T from "three";
import { footprint } from "./traces.js";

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
  const props = channel("props", 3),
    colors = channel("plume", 3);
  const channels = [origins, speeds, props, colors];
  const material = new T.ShaderMaterial({
    uniforms: {
      vapour: { value: vapour },
      seconds: time,
      keyDir: { value: sun },
    },
    defines: { SCATTER: detailed ? 1 : 0, STORM: track.id === 2 ? 1 : 0 },
    transparent: true,
    depthWrite: false,
    vertexShader: `
 attribute vec4 birth,drift;
 attribute vec3 props,plume;
 uniform float seconds;
 uniform vec3 keyDir;
 varying vec3 lighting;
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
 vec3 light=mat3(viewMatrix)*keyDir;
 float solar=clamp(dot(light,normalize(p.xyz)),0.,1.);
 lighting=vec3(light.xy,STORM==1?.05:pow(solar,7.));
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
 tint=plume;
 gl_Position=projectionMatrix*p;
 }`,
    fragmentShader: `
 varying vec2 local;
 varying vec3 tint;
 varying vec4 params;
 varying float fade;
 uniform sampler2D vapour;
 varying vec3 lighting;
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
 float opacity=fade*params.y*edge*edge*(.13+1.31*n);
 // A thin illuminated perimeter and denser shadowed interior.
 gl_FragColor=vec4(tint*(.89-.29*n+.26*billow+.18*local.y),opacity);
 #if SCATTER
 // Approximate the optical depth on the side facing the light. Dense
 // cores absorb the key while the sun shines through a thin fringe.
 float blocker=texture2D(vapour,q+lighting.xy*.103).r;
 float rim=clamp(.52+dot(local,lighting.xy)*.68+1.35*(flow-blocker),0.,1.);
 float scatter=lighting.z*(.36+rim*1.85);
 gl_FragColor.rgb*=vec3(.69,.76,.86)+vec3(1.,.86,.67)*(.42*rim+scatter);
 gl_FragColor.a=1.-exp(-opacity*(1.09+.39*rim));
 #endif
 #include <colorspace_fragment>
 }`,
  });
  const cloud = new T.Mesh(geo, material);
  cloud.name = "wake";
  cloud.userData.launchDraw = true;
  cloud.frustumCulled = false;
  geo.instanceCount = 0;
  cloud.renderOrder = 2;
  scene.add(cloud);
  const accum = new Float32Array(8);
  let cursor = 0,
    dirty = 0,
    until = 0;
  function puff(p, v, r, opacity, hue, life) {
    if (dirty >= capacity || life <= 0 || opacity <= 0) return;
    color.set(hue);
    origins.setXYZW(cursor, p.x, p.y, p.z, time.value);
    speeds.setXYZW(cursor, v.x, v.y, v.z, life);
    colors.setXYZ(cursor, color.r, color.g, color.b);
    props.setXYZ(cursor, r, opacity, Math.random() * 30);
    until = Math.max(until, time.value + life);
    cursor = (cursor + 1) % capacity;
    dirty++;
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
    if (c.dead || c.flight || load < 0.089 || c.v < 7) return;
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
          (rain ? (detailed ? 1.98 : 1.28) : dirt ? 2.03 : 1.47) +
            Math.random() * 0.81,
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
        );
      }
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
  return { tyres, puff, draw };
}
