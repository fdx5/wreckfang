import * as T from "three";

// Integrate a short free flight under linear air resistance and gravity.
// The road station follows the particle, including on steep banked turns.
const delta = new T.Vector3();
export function flySpark(b, dt, track) {
  if (dt <= 0) return;
  const f = track.at(b.s);
  const drag = (b.type === "pickup" ? 1.1 : 1.75) + 1.65 * b.k;
  const free = -Math.expm1(-drag * dt) / drag;
  delta.copy(b.v).multiplyScalar(free);
  delta.y -= (9.81 * (dt - free)) / drag;
  b.p.add(delta);
  b.s += delta.dot(f.f);
  b.v.multiplyScalar(1 - drag * free);
  b.v.y -= 9.81 * free;
  const ground = track.at(b.s);
  if (ground.gap) return;
  const height = delta.subVectors(b.p, ground.p).dot(ground.u);
  if (height >= 0.022) return;
  b.p.addScaledVector(ground.u, 0.022 - height);
  const down = b.v.dot(ground.u);
  if (down >= 0) return;
  // Lose heat and momentum at each bounce. End the trace when it settles.
  b.v.addScaledVector(ground.u, -down * 1.43).multiplyScalar(0.76);
  b.heat = (b.heat ?? 1) * 0.71;
  if (down > -0.44 || b.heat < 0.14) b.t = b.life;
}

const hue = new T.Color();
export function drawSpark(b, stamp, batch) {
  const age = b.t / b.life;
  if (age >= 1) return;
  const pickup = b.type === "pickup";
  const fresh = 1 - age;
  const size =
    (pickup ? 0.046 : 0.022) * (0.69 + 0.52 * b.k) * (0.52 + 0.48 * fresh);
  const exposure = (pickup ? 0.009 : 0.013) * (0.68 + 0.58 * b.k);
  const length = Math.min(pickup ? 0.35 : 0.56, exposure * b.v.length());
  if (b.tint != null) {
    hue.set(b.tint).multiplyScalar(pickup ? 2.45 : 1.55);
  } else {
    // The hot white centre fades to amber before the last red pinpoints.
    hue.setRGB(
      4.8 * fresh + 0.28,
      2.82 * fresh ** 3 + 0.017,
      0.89 * fresh ** 7,
    );
  }
  hue.multiplyScalar(
    (b.heat ?? 1) * Math.min(1, 2.25 * fresh) * (0.8 + 0.42 * b.k),
  );
  stamp(batch, b.p, b.v, size, size, Math.max(length, 0.004), hue);
}

// One quad per shutter path. Extend the ends in the image plane to
// preserve round highlights for particles heading towards the camera.
export function strokeMaterial() {
  return new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    blending: T.AdditiveBlending,
    vertexShader: `
      varying vec3 ink;
      varying vec2 point;
      varying float span;
      void main(){
        mat4 basis=modelViewMatrix*instanceMatrix;
        vec3 head=basis[3].xyz;
        vec3 tail=head-basis[2].xyz;
        if(max(head.z,tail.z)>-.35){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        vec2 vector=head.xy/(-head.z)-tail.xy/(-tail.z);
        float extent=length(vector);
        vec2 dir=extent<1.e-7?vec2(1.,0.):vector/extent;
        float size=length(basis[0].xyz);
        float depth=-.5*(head.z+tail.z);
        float width=max(size,.0026*depth);
        float u=position.y*.5+.5;
        vec3 eye=mix(tail,head,u);
        eye.xy+=width*(position.x*vec2(-dir.y,dir.x)+position.y*dir);
        span=extent*depth/width;
        point=vec2(position.x,mix(-1.,span+1.,u));
        ink=instanceColor*min(1.,size/width)*smoothstep(.48,2.5,depth);
        gl_Position=projectionMatrix*vec4(eye,1.);
      }`,
    fragmentShader: `
      varying vec3 ink;
      varying vec2 point;
      varying float span;
      void main(){
        float t=clamp((point.y+.4)/(span+.8),0.,1.);
        float d=length(vec2(point.x,point.y-clamp(point.y,0.,span)));
        float core=1.-smoothstep(.0,.35,d);
        float glow=1.-smoothstep(.0,1.,d);
        float fade=mix(.18+.82*t,1.,1.-smoothstep(.0,2.,span));
        gl_FragColor=vec4((ink*(1.18*core+.43*glow*glow)+.12*max(ink.r,max(ink.g,ink.b))*core*core)*fade,1.);
        #include <colorspace_fragment>
      }`,
  });
}
