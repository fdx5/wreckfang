import { builds } from "./race.js";
import * as T from "three";

// Radial velocity streaks stay near the edges so the sight picture remains crisp.
export function finishPass(gl) {
  const hdr =
    gl.extensions.has("EXT_color_buffer_float") &&
    gl
      .getContext()
      .getInternalformatParameter(
        gl.getContext().RENDERBUFFER,
        gl.getContext().RGBA16F,
        gl.getContext().SAMPLES,
      )
      .some((n) => n >= 2);
  const target = new T.WebGLRenderTarget(1, 1, {
    type: hdr ? T.HalfFloatType : T.UnsignedByteType,
    samples: 2,
    depthTexture: new T.DepthTexture(1, 1),
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mat = new T.ShaderMaterial({
    uniforms: {
      screen: { value: target.texture },
      depthTex: { value: target.depthTexture },
      concussion: { value: new T.Vector4(0, 0, 0, 1) },
      sunUv: { value: new T.Vector3() },
      rush: { value: 0 },
      damage: { value: 0 },
      stepUV: { value: new T.Vector2() },
    },
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader: `varying vec2 v;
 uniform sampler2D screen,depthTex;
 float distanceAt(vec2 uv){
 float z=texture2D(depthTex,uv).r;
 return 135./(900.-z*899.85);
 }
 uniform vec4 concussion; uniform vec3 sunUv; uniform float rush,damage;uniform vec2 stepUV;
 void main(){
 vec2 d=v-vec2(.5,.57);
 float radius=length(d);
 float sides=smoothstep(.145,.48,abs(d.x));
 float power=sides*(1.-smoothstep(.61,.94,v.y))+.23*smoothstep(.38,.72,radius);
 power=clamp(power,0.,1.);
 vec3 col=texture2D(screen,v).rgb;
 // Limit local sharpening to neighbouring luminance, avoiding bright halos.
 vec3 dx=vec3(stepUV.x,0.,0.),dy=vec3(0.,stepUV.y,0.);
 vec3 a=texture2D(screen,v+dx.xy).rgb,b=texture2D(screen,v-dx.xy).rgb;
 vec3 c=texture2D(screen,v+dy.xy).rgb,e=texture2D(screen,v-dy.xy).rgb;
 vec3 range=max(max(a,b),max(c,e))-min(min(a,b),min(c,e));
 col+=clamp((col-.25*(a+b+c+e))*.43,-.17*range,.17*range);
 float z=distanceAt(v);
 float nearFactor=clamp(11./max(4.,z),.1,1.4);
 vec3 sum=vec3(0.);
 for(int i=1;i<=6;i++){
 vec3 tap=texture2D(screen,v-d*(power*rush*.0068*nearFactor*float(i))).rgb;
 sum+=tap;
 }
 col=mix(col,sum/6.,min(.62,power*rush*1.16));
 vec3 glare=vec3(0.);
 for(int i=0;i<6;i++){
 float a=float(i)*1.0472;
 vec2 u=vec2(cos(a),sin(a))*stepUV;
 glare+=max(vec3(0.),texture2D(screen,v+u*6.).rgb-.68);
 glare+=max(vec3(0.),texture2D(screen,v+u*14.).rgb-.7)*.5;
 }
 col+=min(vec3(.21),glare*.018);
 // March toward the projected light, with the resolved depth as sky visibility.
 // Ridges, overhead steel and the player's own roof cut off the amber shafts.
 if(sunUv.z>0.){
 vec2 delta=sunUv.xy-v;
 float r=length(vec2(delta.x*stepUV.y/stepUV.x,delta.y));
 float halo=0.;
 float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
 for(int i=0;i<10;i++){
 vec2 sampleUV=v+delta*(float(i)+phase)*.094;
 halo+=smoothstep(.99972,.99996,texture2D(depthTex,sampleUV).r);
 }
 float visibility=smoothstep(.99972,.99996,texture2D(depthTex,sunUv.xy).r);
 float glow=halo*.015*exp(-r*3.5)+visibility*(.22*exp(-r*7.)+1.73*exp(-r*44.));
 col+=vec3(1.,.565,.19)*sunUv.z*glow;
 }
 // Occlusion at panel seams and where tyres, kerbs and debris touch the ground.
 if(z<56.){
 float occlusion=0.;
 float projected=clamp(.29/(z*stepUV.y),3.,28.);
 for(int i=0;i<6;i++){
 float a=float(i)*.5236+.21;
 vec2 offset=vec2(cos(a),sin(a))*stepUV*projected*(.24+float(i)*.123);
 float s=z-distanceAt(v+offset),t=z-distanceAt(v-offset);
 float variation=abs(s+t);
 occlusion+=smoothstep(.016,.34,s+t)*max(0.,1.-variation*.54);
 }
 col*=1.-min(.52,occlusion*.107)*(1.-smoothstep(30.,56.,z));
 }

 col*=1.-.29*power;
 col+=vec3(.53,.023,.006)*damage*power;
 if(concussion.z>0.){
 vec2 delta=v-concussion.xy;
 float distance=length(delta*vec2(stepUV.y/stepUV.x,1.));
 float t=concussion.w;
 float wave=1.-smoothstep(.005,.078,abs(distance-(.029+.54*t)));
 float intensity=concussion.z*(1.-t)*(1.-t);
 vec2 offset=delta*wave*intensity*.069;
 vec3 sampled=texture2D(screen,v-offset).rgb;
 sampled.r=texture2D(screen,v-offset*1.31).r;
 sampled.b=texture2D(screen,v-offset*.6).b;
 col=mix(col,sampled,clamp(wave*intensity,0.,1.));
 col+=intensity*vec3(.97,.44,.095)*(.16*wave+exp(-7.*distance-12.*t));
 }

 // Filmic shoulder keeps highlights on metal and clouds from clipping.
 col=max(col*1.18-.006,vec3(0.));
 col=mix(col,vec3(.54)+.46*(1.-exp(-max(col-.54,vec3(0.))*2.174)),step(vec3(.54),col));
 col=pow(col,vec3(1.05,1.056,1.044));
 col=mix(vec3(dot(col,vec3(.2126,.7152,.0722))),col,.944);
 col=mix(col,col*vec3(.93,1.06,1.21),1.-smoothstep(.0,.18,dot(col,vec3(.333))));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
  });
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  return (world, cam, rush, damage, enabled, sun, course, shock) => {
    if (!enabled) {
      gl.render(world, cam);
      return;
    }
    const { width, height } = gl.domElement;
    if (width !== target.width || height !== target.height) {
      target.setSize(width, height);
      mat.uniforms.stepUV.value.set(1 / width, 1 / height);
    }
    const pulse = mat.uniforms.concussion.value;
    pulse.z = 0;
    if (shock && shock.age < shock.life) {
      const p = shock.pos.clone().project(cam);
      if (p.z < 1 && p.z > 0)
        pulse.set(
          0.5 + p.x * 0.5,
          0.5 + p.y * 0.5,
          shock.strength,
          shock.age / shock.life,
        );
    }
    const light = mat.uniforms.sunUv.value;
    light.copy(sun).transformDirection(cam.matrixWorldInverse);
    const forward = light.z < -0.02;
    light.applyMatrix4(cam.projectionMatrix).multiplyScalar(0.5).addScalar(0.5);
    light.z = forward
      ? Math.max(
          0,
          Math.min(
            1,
            14 * light.x,
            14 * light.y,
            14 * (1 - light.x),
            14 * (1 - light.y),
          ),
        ) * [1, 0.68, 0.3, 0.46, 0.78, 0.54][course]
      : 0;
    mat.uniforms.rush.value = rush;
    mat.uniforms.damage.value = damage;
    gl.setRenderTarget(target);
    gl.render(world, cam);
    gl.setRenderTarget(null);
    gl.render(scene, camera);
  };
}

// Rear contact points rotated with the body. Smoke and rubber use the same anchors.
export function footprint(c, side) {
  const x = side * builds[c.kit].width,
    axle = builds[c.kit].axle;
  return [
    c.s - axle * Math.cos(c.yaw) - x * Math.sin(c.yaw),
    c.x + x * Math.cos(c.yaw) - axle * Math.sin(c.yaw),
  ];
}
export function tyreMarks(scene, track) {
  const max = 1250,
    points = new Float32Array(max * 18);
  const geo = new T.BufferGeometry();
  const attr = new T.BufferAttribute(points, 3).setUsage(T.DynamicDrawUsage);
  geo.setAttribute("position", attr);
  const mesh = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({
      color: 0x160f0e,
      transparent: true,
      opacity: 0.39,
      depthWrite: false,
      side: T.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -2,
    }),
  );
  mesh.frustumCulled = false;
  scene.add(mesh);
  const prev = Array(16).fill(null);
  let i = 0;
  return (c) => {
    for (const side of [-1, 1]) {
      const index = c.id * 2 + (side === 1 ? 1 : 0);
      if (c.scrub < 0.135 || c.dead || track.at(c.s).dirt) {
        prev[index] = null;
        continue;
      }
      const [s, x] = footprint(c, side);
      const radius = 0.048 + c.scrub * 0.113;
      const ends = [
        track.point(s, x - radius, 0.034),
        track.point(s, x + radius, 0.034),
      ];
      const last = prev[index];
      if (last && last[0].distanceToSquared(ends[0]) < 39) {
        let n = 18 * i;
        for (const p of [
          last[0],
          last[1],
          ends[0],
          ends[0],
          last[1],
          ends[1],
        ]) {
          p.toArray(points, n);
          n += 3;
        }
        i = (i + 1) % max;
        attr.needsUpdate = true;
      }
      prev[index] = ends;
    }
  };
}
