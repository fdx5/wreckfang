import { highlights, optics, air, sunlight, cloudMap } from "./optics.js";
import { builds } from "./race.js";
import * as T from "three";

// Resolve the HDR frame once, keeping depth and the road reflection mask.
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
  const glare = highlights(target.texture, hdr);
  const rays = sunlight(target.depthTexture);
  const previous = new T.Matrix4();
  let lastWorld;
  const mat = new T.ShaderMaterial({
    uniforms: {
      cameraWorld: { value: null },
      towardSun: { value: null },
      airTint: { value: null },
      hazeStrength: { value: 0 },
      clouds: { value: cloudMap() },
      coverStrength: { value: 0 },
      terrainHeight: { value: null },
      terrainShadow: { value: null },
      terrainLight: { value: new T.Matrix4() },
      terrainStrength: { value: 0 },
      time: { value: 0 },
      shaftMap: { value: rays.texture },
      rayDensity: { value: 0 },
      brightMap: { value: glare.texture },
      lens: { value: null },
      invLens: { value: null },
      motion: { value: new T.Matrix4() },
      shutter: { value: 0 },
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
 float z=textureLod(depthTex,uv,0.).r;
 return 135./(900.-z*899.85);
 }
 uniform vec4 concussion; uniform vec3 sunUv; uniform float rush,damage;uniform vec2 stepUV;
 ${optics}
 ${air}
 uniform sampler2D shaftMap;
 uniform float rayDensity;
 void main(){
 vec2 d=v-vec2(.5,.57);
 float radius=length(d);
 float sides=smoothstep(.145,.48,abs(d.x));
 float power=sides*(1.-smoothstep(.61,.94,v.y))+.23*smoothstep(.38,.72,radius);
 power=clamp(power,0.,1.);
 vec4 pixel=texture2D(screen,v);
 vec3 col=pixel.rgb;
 // Limit local sharpening to neighbouring luminance, avoiding bright halos.
 vec3 dx=vec3(stepUV.x,0.,0.),dy=vec3(0.,stepUV.y,0.);
 vec3 a=texture2D(screen,v+dx.xy).rgb,b=texture2D(screen,v-dx.xy).rgb;
 vec3 c=texture2D(screen,v+dy.xy).rgb,e=texture2D(screen,v-dy.xy).rgb;
 vec3 range=max(max(a,b),max(c,e))-min(min(a,b),min(c,e));
 vec3 avg=.25*(a+b+c+e);
 float edge=dot(range,vec3(.2126,.7152,.0722));
 float z=distanceAt(v);
 vec3 point=viewAt(v,z);
 vec3 n=normalize(cross(dFdx(point),dFdy(point)));
 float wetness=clamp((1.-pixel.a)*1.12,0.,1.);
 // Use neighbour information to suppress high-contrast jaggies.
 vec3 along=length(a-b)<length(c-e)?.5*(a+b):.5*(c+e);
 col=mix(col,along,.22*smoothstep(.105,.34,edge));
 float sharpen=.15+.19*smoothstep(.004,.064,edge)*(1.-smoothstep(.13,.53,edge));
 col+=clamp((col-avg)*sharpen,-.124*range,.124*range);
 if(wetness>.07&&z<83.)col=reflectionAt(col,point,n,wetness);
 col=aerial(col,point);
 if(rayDensity>0.){
    vec2 step2=stepUV*1.6;
    vec2 flux=.25*(texture2D(shaftMap,v+step2).rg+texture2D(shaftMap,v-step2).rg+
              texture2D(shaftMap,v+vec2(step2.x,-step2.y)).rg+
              texture2D(shaftMap,v+vec2(-step2.x,step2.y)).rg);
    float path=clamp(length(point)/43.,0.,1.);
    float visibility=flux.x*min(1.,path/max(.001,flux.y));
    float phase=max(0.,dot(towardSun,mat3(cameraWorld)*normalize(point)));
    col+=vec3(1.,.742,.42)*visibility*rayDensity*(.29+pow(phase,5.));
 }
 col=exposeMotion(col,point,power,rush);
 vec3 bloom=textureLod(brightMap,v,.62).rgb*.099+textureLod(brightMap,v,1.95).rgb*.075+textureLod(brightMap,v,3.37).rgb*.063;
 col+=bloom;
 // A short horizontal lens streak on bright lamps and sunlit metal.
 vec2 streak=vec2(stepUV.x*14.,0.);
 vec3 hot=textureLod(brightMap,v+streak,1.7).rgb+textureLod(brightMap,v-streak,1.7).rgb;
 col+=max(hot-vec3(.52),vec3(0.))*.036*vec3(.86,.96,1.08);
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

 col*=1.-.206*power;
 float lightness=dot(col,vec3(.2126,.7152,.0722));
 col*=mix(vec3(.958,1.005,1.056),vec3(1.026,1.003,.982),smoothstep(.04,.72,lightness));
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

 gl_FragColor=vec4(grade(col),1.);
 #include <colorspace_fragment>
 }`,
  });
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  return (
    world,
    cam,
    rush,
    damage,
    enabled,
    sun,
    course,
    shock,
    dt,
    keyLight,
    seconds,
    skylight,
  ) => {
    if (!enabled) {
      lastWorld = null;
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
    mat.uniforms.cameraWorld.value = cam.matrixWorld;
    mat.uniforms.towardSun.value = sun;
    mat.uniforms.airTint.value = world.fog.color;
    mat.uniforms.terrainHeight.value = skylight?.height ?? null;
    mat.uniforms.terrainShadow.value = skylight?.shadow ?? null;
    if (skylight) mat.uniforms.terrainLight.value.copy(skylight.matrix);
    mat.uniforms.terrainStrength.value = skylight
      ? [1, 0.89, 0.55, 0.78, 1, 0.92][course] *
        Math.min(1, keyLight.intensity / 1.5)
      : 0;
    mat.uniforms.hazeStrength.value = [0.147, 0.123, 0.122, 0.12, 0.131, 0.08][
      course
    ];
    mat.uniforms.time.value = seconds;
    mat.uniforms.coverStrength.value =
      [0.79, 0.68, 0.53, 0.69, 0.81, 0.92][course] *
      Math.min(1, keyLight.intensity / 1.5);
    if (course === 4)
      mat.uniforms.hazeStrength.value *= Math.min(1, keyLight.intensity / 2.9);
    const scatter = [0.06, 0.081, 0, 0, 0.19, 0][course];
    const shafts =
      scatter > 0 && keyLight.shadow.map?.depthTexture?.compareFunction != null;
    mat.uniforms.rayDensity.value = shafts
      ? scatter * Math.min(1, keyLight.intensity / 2.5)
      : 0;
    if (shafts) rays.draw(gl, camera, cam, keyLight, width, height);
    mat.uniforms.lens.value = cam.projectionMatrix;
    mat.uniforms.invLens.value = cam.projectionMatrixInverse;
    mat.uniforms.motion.value.multiplyMatrices(previous, cam.matrixWorld);
    mat.uniforms.shutter.value =
      lastWorld === world.id && dt > 0 && dt < 0.1
        ? Math.min(0.93, 0.0068 / dt)
        : 0;
    previous.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    lastWorld = world.id;
    glare.draw(gl, camera, width, height);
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
