import * as T from "three";

// Downsample linear radiance before tone mapping. The soft knee avoids
// flicker from small lights and bounds the energy of a single hot texel.
export function highlights(source, hdr) {
  const buffer = new T.WebGLRenderTarget(1, 1, {
    depthBuffer: false,
    type: hdr ? T.HalfFloatType : T.UnsignedByteType,
    minFilter: T.LinearMipmapLinearFilter,
    generateMipmaps: true,
  });
  const mat = new T.ShaderMaterial({
    uniforms: { frame: { value: source }, texel: { value: new T.Vector2() } },
    vertexShader:
      "varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `uniform sampler2D frame;uniform vec2 texel;varying vec2 coord;
    vec3 bright(vec2 offset){
      vec3 c=max(texture2D(frame,coord+offset*texel).rgb,vec3(0.));
      float peak=max(c.r,max(c.g,c.b));
      return min(c,vec3(7.))*smoothstep(.52,1.35,peak);
    }
    void main(){
      gl_FragColor=vec4(.25*(bright(vec2(-1.,-1.))+bright(vec2(1.,1.))+bright(vec2(1.,-1.))+bright(vec2(-1.,1.))),1.);
    }`,
  });
  const layer = new T.Scene();
  layer.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  return {
    texture: buffer.texture,
    draw(gl, camera, width, height) {
      buffer.setSize(Math.max(1, width >> 2), Math.max(1, height >> 2));
      mat.uniforms.texel.value.set(1 / width, 1 / height);
      gl.setRenderTarget(buffer);
      gl.render(layer, camera);
    },
  };
}

// Reconstruct the road plane at the shaded pixel, then intersect the
// reflected view ray with the resolved depth buffer. Keep sky lighting
// for rays that leave the viewport or go behind an occluder.
export const optics = `
 uniform sampler2D brightMap;
 uniform mat4 lens,invLens,motion;
 uniform float shutter;
 vec3 viewAt(vec2 uv,float depth){
    vec4 p=invLens*vec4(uv*2.-1.,1.,1.);
    return p.xyz*(-depth/p.z);
 }
 vec2 projectView(vec3 view){
    vec4 clip=lens*vec4(view,1.);
    return .5+.5*clip.xy/max(.001,clip.w);
 }
 vec3 reflectionAt(vec3 color,vec3 pos,vec3 surface,float film){
   vec3 eye=normalize(pos);
   float cosine=abs(dot(surface,eye));
   vec3 ray=reflect(eye,surface);
   if(ray.z>-.09||cosine<.041||cosine>.84)return color;
   float low=.08;
   float stride=clamp(-pos.z*.027,.17,1.1);
   float travel=stride;
   for(int i=0;i<16;i++){
     vec3 nextPoint=pos+ray*travel;
     vec2 uv=projectView(nextPoint);
     if(any(greaterThan(abs(uv-.5),vec2(.499))))break;
     float diff=-nextPoint.z-distanceAt(uv);
     if(diff>0.){
       float hi=travel;
       for(int j=0;j<4;j++){
         float mid=.5*(low+hi);
         vec3 pt=pos+mid*ray;
         if(-pt.z>distanceAt(projectView(pt)))hi=mid;
         else low=mid;
       }
       vec3 hit=pos+ray*hi;
       uv=projectView(hit);
       float err=abs(hit.z+distanceAt(uv));
       float fade=(1.-smoothstep(.32,1.35,err))*(1.-smoothstep(22.,46.,hi));
       fade*=1.-smoothstep(.425,.5,max(abs(uv.x-.5),abs(uv.y-.5)));
       if(fade<.015)break;
       vec2 blur=stepUV*vec2(.73,1.78)*clamp(hi*.21,.54,2.8)*(1.6-film);
       vec3 bounce=textureLod(screen,uv,0.).rgb*.4+
         .15*(textureLod(screen,uv+blur,0.).rgb+textureLod(screen,uv-blur,0.).rgb+
            textureLod(screen,uv+vec2(blur.x,-blur.y),0.).rgb+
            textureLod(screen,uv+vec2(-blur.x,blur.y),0.).rgb);
       float fresnel=.075+.925*pow(1.-cosine,4.);
       return mix(color,min(bounce,vec3(3.)),fade*film*(.19+.73*fresnel));
     }
     low=travel;
     stride*=1.23;
     travel+=stride;
   }
   return color;
 }
 // Reproject the static world to the last camera pose. The central car
 // travels with the camera and is excluded from the scenery smear.
 vec3 exposeMotion(vec3 col,vec3 pos,float power,float rush){
    vec4 old=motion*vec4(pos,1.);
    vec2 delta=(.5+.5*old.xy/max(.01,old.w)-v)*shutter;
    delta*=min(1.,.073/max(.0001,length(delta)));
    float amount=smoothstep(.006,.24,power)*clamp(.42+rush*.94,0.,1.);
    if(length(delta)<stepUV.y||amount<.02||old.w<0.)return col;
    vec3 sum=col*2.;
    float weights=2.;
    for(int i=1;i<=6;i++){
       vec2 uv=v+delta*(float(i)/6.);
       float weight=smoothstep(.69,.96,distanceAt(uv)/(-pos.z));
       sum+=textureLod(screen,uv,0.).rgb*weight;
       weights+=weight;
    }
    return mix(col,sum/weights,amount);
 }
 vec3 grade(vec3 rgb){
    // Luminance-preserving shoulder with gradual highlight desaturation.
    vec3 c=max(vec3(0.),rgb*1.17-.0045);
    float peak=max(max(c.r,c.g),c.b);
    float shoulder=max(0.,peak-.46);
    c*=min(1.,(.46+.54*shoulder/(shoulder+.54))/max(peak,.00001));
    float y=dot(c,vec3(.2126,.7152,.0722));
    c=mix(vec3(y),c,1.035-.29*smoothstep(1.4,5.,peak));
    c*=mix(vec3(.91,1.,1.11),vec3(1.035,1.008,.982),smoothstep(.006,.33,y));
    return pow(max(c,vec3(0.)),vec3(1.079,1.077,1.07));
 }
`;
// Integrate distance haze close to the track elevation. Use world coordinates
// so the light bands stay on the terrain through camera yaw and elevation changes.
export const air = `
 uniform mat4 cameraWorld;
 uniform vec3 towardSun,airTint;
 uniform float hazeStrength,time;
 vec3 aerial(vec3 col,vec3 pos){
    float distanceToCamera=length(pos);
    if(distanceToCamera<18.||distanceToCamera>840.)return col;
    vec3 dir=mat3(cameraWorld)*normalize(pos);
    vec3 posWorld=cameraWorld[3].xyz+dir*min(distanceToCamera,205.)*.72;
    float low=exp(-max(.0,dir.y*min(distanceToCamera,164.)+1.)*.072);
    vec2 drift=posWorld.xz*vec2(.047,.073)+vec2(time*.047,time*.036);
    float mist=.84+.16*sin(drift.x+.87*sin(drift.y))+.1*sin(drift.y*.79+.41*sin(drift.x*1.31));
    float facing=max(.0,dot(towardSun,dir));
    float shafts=pow(facing,11.);
    float weight=low*mist*hazeStrength*(1.-exp(-max(0.,distanceToCamera-18.)*.012));
    vec3 light=mix(airTint,vec3(.96,.72,.48),shafts*.73);
    col=mix(col,light,weight*(1.-smoothstep(390.,720.,distanceToCamera)));
    return col+shafts*weight*light;
 }
`;
// Render single scattering at a third of the linear resolution. March only
// the near, shadow-mapped part of the ray, stopping at the first opaque surface.
export function sunlight(depth) {
  const target = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const mat = new T.ShaderMaterial({
    uniforms: {
      depth: { value: depth },
      atlas: { value: null },
      worldToLight: { value: null },
      inverseLens: { value: null },
      cameraWorld: { value: null },
    },
    vertexShader:
      "varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `
   varying vec2 coord;
   uniform sampler2D depth;
   uniform highp sampler2DShadow atlas;
   uniform mat4 worldToLight,inverseLens,cameraWorld;
   void main(){
     float d=texture2D(depth,coord).r;
     vec4 point=inverseLens*vec4(coord*2.-1.,d*2.-1.,1.);
     vec3 ray=mat3(cameraWorld)*(point.xyz/point.w);
     float dist=min(43.,length(ray));
     vec3 start=(worldToLight*cameraWorld[3]).xyz;
     vec3 stepLight=mat3(worldToLight)*normalize(ray)*(dist/18.);
     float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
     float flux=0.;
     for(int i=0;i<18;i++){
       vec3 p=start+stepLight*(phase+float(i));
       float margin=max(abs(p.x-.5),abs(p.y-.5));
       flux+=texture(atlas,p)*(1.-smoothstep(.416,.498,margin));
     }
     gl_FragColor=vec4(flux*dist/(43.*18.),dist/43.,0.,1.);
   }`,
  });
  const scene = new T.Scene();
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  return {
    texture: target.texture,
    draw(gl, quad, cam, sun, w, h) {
      const uniforms = mat.uniforms;
      uniforms.worldToLight.value = sun.shadow.matrix;
      uniforms.inverseLens.value = cam.projectionMatrixInverse;
      uniforms.cameraWorld.value = cam.matrixWorld;
      uniforms.atlas.value = sun.shadow.map.depthTexture;
      target.setSize(Math.max(1, (w / 3) | 0), Math.max(1, (h / 3) | 0));
      gl.setRenderTarget(target);
      gl.render(scene, quad);
    },
  };
}
