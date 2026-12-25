import * as T from "three";

// A single, camera-relative cell of world-anchored hydrometeors.
// Repetition happens past the opacity cutoff. Compute the projected
// shutter travel of each volume element before expanding it to a quad.
export function precipitation(scene, track, clock) {
  const snow = track.id === 3;
  const count = snow ? 8000 : 15600;
  const g = new T.InstancedBufferGeometry();
  const initial = new Float32Array(count * 4);
  let seed = 211;
  for (let i = 0; i < initial.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    initial[i] = seed / 4294967296;
  }
  g.setAttribute("fall", new T.InstancedBufferAttribute(initial, 4));
  g.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [-0.5, -0.5, 0, 0.5, -0.5, 0, -0.5, 0.5, 0, 0.5, 0.5, 0],
      3,
    ),
  );
  g.setIndex([0, 1, 2, 2, 1, 3]);
  g.instanceCount = count;
  const velocity = { value: new T.Vector3() },
    anchor = { value: new T.Vector4() },
    direction = { value: new T.Vector3() };
  const mat = new T.ShaderMaterial({
    uniforms: { seconds: clock, velocity, anchor, direction },
    defines: { SNOW: snow ? 1 : 0 },
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    vertexShader: `
   uniform float seconds;
   uniform vec3 velocity,direction;
   uniform vec4 anchor;
   attribute vec4 fall;
   varying vec2 spot;
   varying vec4 tint;
   void main(){
    // Concentrate rain near the lens. Keep the distant layer soft and
    // avoid repeating a visible streak when the camera crosses a cell.
    float cell=SNOW==1?54.:39.;
    vec3 initial=fall.xyz*cell;
    float radius=fall.w*fall.w;
    #if SNOW
      float phase=seconds*(1.03+.74*fall.w)+initial.y+initial.x;
      vec3 wind=vec3(2.17+.72*fall.z,-1.12-2.14*radius,.78);
      vec3 swirl=vec3(1.37*sin(phase),.29*sin(phase*2.2),.69*cos(phase));
      float width=mix(.008,.031,radius);
      float shutter=.0041;
    #else
      vec3 wind=vec3(3.5+fall.z,-10.1-6.4*radius,1.52);
      vec3 swirl=vec3(0.);
      float width=mix(.003,.012,radius);
      float shutter=.012;
    #endif
    vec3 rel=mod(initial+wind*seconds+swirl-cameraPosition+.5*cell,cell)-.5*cell;
    vec3 worldPoint=cameraPosition+rel;
    float range=length(rel);
    float visibility=smoothstep(1.1,3.8,range)*(1.-smoothstep(.28*cell,.49*cell,range));
    #if !SNOW
      // Clip each drop separately at the tunnel mouth so the driver
      // still sees rain outside, looking forward or in the rear view.
      float metre=anchor.w+dot(worldPoint-anchor.xyz,direction);
      float gate=mod(metre,610.);
      if(metre>=610.&&metre<2440.)visibility*=1.-smoothstep(.1,2.,gate)*(1.-smoothstep(69.,72.,gate));
    #endif
    vec4 eye=viewMatrix*vec4(worldPoint,1.);
    if(visibility<.001||eye.z>-.35){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec3 v=mat3(viewMatrix)*(wind-velocity);
    vec2 path=shutter*(v.xy+v.z*eye.xy/max(.75,-eye.z));
    float span=length(path);
    vec2 axis=span<.0001?vec2(0.,1.):path/span;
    float stroke=max(width,-eye.z*.00135);
    eye.xy+=axis*position.y*(stroke+span)+vec2(axis.y,-axis.x)*stroke*position.x;
    gl_Position=projectionMatrix*eye;
    spot=position.xy*2.;
    #if SNOW
      float flutter=.77+.23*cos(phase*4.);
      tint=vec4(vec3(1.09,1.21,1.36)*flutter,visibility*min(1.,width/stroke)*.83/(1.+span*8.));
    #else
      tint=vec4(.54,.68,.86,visibility*min(1.,width/stroke)*(.21+.26*radius));
    #endif
   }`,
    fragmentShader: `
   varying vec4 tint;
   varying vec2 spot;
   void main(){
    float shape=1.-smoothstep(.02,1.,dot(spot,spot));
    #if !SNOW
     shape*=.68+.32*spot.y;
    #endif
    gl_FragColor=vec4(tint.rgb,tint.a*shape);
    #include <colorspace_fragment>
   }`,
  });
  const mesh = new T.Mesh(g, mat);
  mesh.name = snow ? "windblown-snow" : "rain-streaks";
  mesh.frustumCulled = false;
  mesh.userData.skipProbe = true;
  scene.add(mesh);
  clock.updateWeather = (car, frame = track.at(car.s), aloft = false) => {
    direction.value.copy(frame.f);
    velocity.value
      .copy(frame.f)
      .multiplyScalar(car.v)
      .addScaledVector(frame.r, car.side || 0);
    // No tunnel mouths up on the suspended course.
    const s = aloft
      ? 0
      : ((car.s % track.length) + track.length) % track.length;
    anchor.value.set(frame.p.x, frame.p.y, frame.p.z, s);
    const covered = s >= 610 && s < 2440 && s % 610 < 72;
    clock.rainfall = snow || covered ? 0 : T.MathUtils.smoothstep(car.v, 4, 46);
  };
  return clock;
}
