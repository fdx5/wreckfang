import { skyField } from "./cloud-deck.js";
import { displayCurve } from "./adaptation.js";
import * as T from "three";

// Tileable density field in metres. Generate once, independent of window size,
// to avoid evaluating five octaves of noise for every shaded fragment.
export function cloudMap() {
  const size = 256;
  const values = new Float32Array(size * size);
  const smooth = (x) => x * x * (3 - 2 * x);
  for (let n = 4; n <= 64; n *= 2) {
    const grid = Float32Array.from(
      { length: n * n },
      (_, i) => Math.abs(Math.sin(i * 37.137 + n * 7.1) * 47622.39) % 1,
    );
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) {
        const u = (x * n) / size,
          v = (y * n) / size;
        const a = u | 0,
          b = v | 0,
          fx = smooth(u - a),
          fy = smooth(v - b);
        const row = (j) =>
          grid[j * n + a] * (1 - fx) + grid[j * n + ((a + 1) % n)] * fx;
        values[y * size + x] +=
          (row(b) * (1 - fy) + row((b + 1) % n) * fy) * (2 / n);
      }
  }
  const t = new T.DataTexture(
    Uint8Array.from(values, (v) => v * 255),
    size,
    size,
    T.RedFormat,
  );
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.magFilter = t.minFilter = T.LinearFilter;
  t.needsUpdate = true;
  return t;
}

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
    vec4 bright(vec2 offset){
      vec3 c=max(texture2D(frame,coord+offset*texel).rgb,vec3(0.));
      float peak=max(c.r,max(c.g,c.b));
      // Meter the scene in stops. A few hot pixels from a muzzle flash
      // should contribute to glare without closing the entire iris.
      float meter=log2(1.+64.*min(1.5,dot(c,vec3(.2126,.7152,.0722))))/7.;
      return vec4(min(c,vec3(7.))*smoothstep(.66,1.63,peak),meter);
    }
    void main(){
      gl_FragColor=.25*(bright(vec2(-1.,-1.))+bright(vec2(1.,1.))+bright(vec2(1.,-1.))+bright(vec2(-1.,1.)));
    }`,
  });
  const layer = new T.Scene();
  layer.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  return {
    texture: buffer.texture,
    draw(gl, camera, width, height, frame = source) {
      mat.uniforms.frame.value = frame;
      buffer.setSize(Math.max(1, width >> 2), Math.max(1, height >> 2));
      mat.uniforms.texel.value.set(1 / width, 1 / height);
      gl.setRenderTarget(buffer);
      gl.render(layer, camera);
    },
  };
}

// Meter just the four corners of the fullscreen quad, not every pixel.
export const metering = `
 uniform bool lean;
 #ifdef ADAPT_EYE
 uniform sampler2D eyeState;
 #endif
 uniform sampler2D brightMap;
 varying vec2 v;
 varying float exposure;
 // Meter a centre-weighted area around the road ahead. Match the footprint
 // at different resolutions without another render pass or CPU readback.
 float exposureScale(){
    float level=log2(float(textureSize(brightMap,0).y)) - 1.8;
    float lane=textureLod(brightMap,vec2(.5,.49),level).a;
    float frame=textureLod(brightMap,vec2(.5),16.).a;
    float meter=mix(lane,frame,.63);
    return exp2(clamp((.388-meter)*2.34,-.29,.76));
 }
 void main(){
    #ifdef ADAPT_EYE
    exposure=lean?1.:exp2(texelFetch(eyeState,ivec2(0),0).r);
    #else
    exposure=lean?1.:exposureScale();
    #endif
    v=uv;
    gl_Position=vec4(position.xy,0.,1.);
 }
`;

// Reconstruct the road plane at the shaded pixel, then intersect the
// reflected view ray with the resolved depth buffer. Keep sky lighting
// for rays that leave the viewport or go behind an occluder.
export const optics = `
 uniform sampler2D brightMap;
 varying float exposure;
 uniform mat4 lens,invLens,motion,toChassis;
 uniform float shutter;
 vec3 viewAt(vec2 uv,float depth){
    vec4 p=invLens*vec4(uv*2.-1.,1.,1.);
    return p.xyz*(-depth/p.z);
 }
 vec2 projectView(vec3 view){
    vec4 clip=lens*vec4(view,1.);
    return .5+.5*clip.xy/max(.001,clip.w);
 }
 uniform samplerCube localScene;
 uniform float probeWeight;
 vec3 reflectionAt(vec3 color,vec3 pos,vec3 surface,float film,mat3 toWorld){
   bool ocean=film<0.;
   film=abs(film);
   vec3 eye=normalize(pos);
   float cosine=abs(dot(surface,eye));
   vec3 ray=reflect(eye,surface);
   if(ray.z>-.09||cosine<.041||cosine>.84)return color;
   float confidence=smoothstep(.041,.108,cosine)*(1.-smoothstep(.65,.84,cosine))*smoothstep(.09,.22,-ray.z);
   // Fade reflections leaving the screen into the same environment as the paint.
   vec3 worldRay=toWorld*ray;
   float fresnel=.075+.925*pow(1.-cosine,4.);
   float specular=confidence*probeWeight*film*(.105+.58*fresnel)*smoothstep(.015,.12,worldRay.y);
   vec3 fallback=color;
   if(!ocean && probeWeight>0.){
     vec3 local=textureLod(localScene,worldRay,1.35+2.6*(1.-film)).rgb;
     fallback=mix(color,min(local,vec3(2.)),specular);
   }
   #ifdef TABLET
   // Only resolved pools trace the scene. Between them the existing
   // filtered local reflection supplies the rough wet sheen.
   float low=.06;
   float stride=clamp(-pos.z*.071,.4,1.35);
   float travel=stride;
   const int STEPS=7, REFINE=2;
   #else
   // A thin, rough film scatters the reflection beyond a legible image.
   // Fade to the filtered track probe before abandoning the depth trace.
   if(film<.205 && probeWeight>.99)return fallback;
   float low=.08;
   float stride=ocean?clamp(-pos.z*.027,.68,2.9):clamp(-pos.z*.027,.17,1.1);
   float travel=stride;
   const int STEPS=18, REFINE=5;
   #endif
   for(int i=0;i<STEPS;i++){
     vec3 nextPoint=pos+ray*travel;
     vec2 uv=projectView(nextPoint);
     if(any(greaterThan(abs(uv-.5),vec2(.499))))break;
     float diff=-nextPoint.z-distanceAt(uv);
     if(diff>0.){
       float hi=travel;
       for(int j=0;j<REFINE;j++){
         float mid=.5*(low+hi);
         vec3 pt=pos+mid*ray;
         if(-pt.z>distanceAt(projectView(pt)))hi=mid;
         else low=mid;
       }
       vec3 hit=pos+ray*hi;
       uv=projectView(hit);
       float err=abs(hit.z+distanceAt(uv));
       float fade=(1.-smoothstep(.32,1.35,err))*(1.-smoothstep(22.,46.,hi));
       if(ocean){
         float height=(toWorld*(hit-pos)).y;
         fade=(1.-smoothstep(.58,3.8,err))*(1.-smoothstep(71.,135.,hi))*
           smoothstep(.31,1.3,height)*(1.-smoothstep(124.,184.,-pos.z));
       }
       fade*=confidence*(1.-smoothstep(.425,.5,max(abs(uv.x-.5),abs(uv.y-.5))));
       if(fade<.015)break;
       vec2 blur=stepUV*vec2(.76,2.28)*clamp(hi*.21,.54,2.8)*(1.6-film);
       #ifdef TABLET
       vec3 bounce=.5*(textureLod(screen,uv+blur,0.).rgb+textureLod(screen,uv-blur,0.).rgb);
       #else
       fade*=mix(1.,smoothstep(.205,.43,film),probeWeight);
       // Rough ice and damp asphalt scatter a reflected object over a
       // wider cone than still water does. Keep reflections on the ocean.
       if(!ocean)blur*=1.+2.6*(1.-film)*(1.-film);
       vec3 bounce=textureLod(screen,uv,0.).rgb*.4+
         .15*(textureLod(screen,uv+blur,0.).rgb+textureLod(screen,uv-blur,0.).rgb+
            textureLod(screen,uv+vec2(blur.x,-blur.y),0.).rgb+
            textureLod(screen,uv+vec2(-blur.x,blur.y),0.).rgb);
       if(!ocean){
         // Ripples smaller than a pixel spread a lamp into a soft column.
         // Read that energy from the glare pyramid, already filtered, and
         // keep the mirror image for everything below lamp brightness.
         float hot=max(bounce.r,max(bounce.g,bounce.b));
         bounce*=min(1.,.42/max(hot,.001)+.12);
         bounce+=.34*(textureLod(brightMap,uv,1.6).rgb+textureLod(brightMap,uv+blur*4.,2.6).rgb);
       }
       #endif
       if(ocean) return mix(fallback,min(bounce,vec3(1.6))*vec3(.73,.91,.96),fade*(.21+.49*fresnel));
       // Replace the environment estimate at a confirmed hit, so the
       // distant skyline cannot shine through the reflected vehicle.
       float resolved=film*(.21+.79*fresnel);
       return mix(fallback,mix(color,min(bounce,vec3(3.)),resolved),fade);
     }
     low=travel;
     stride*=STEPS==7?1.51:1.23;
     travel+=stride;
   }
   return fallback;
 }
 // Reproject the static world to the last camera pose. The central car
 // travels with the camera and is excluded from the scenery smear.
 vec3 exposeMotion(vec3 col,vec3 pos,float power,float rush){
    if(shutter<=0.)return col;
    // A chase camera can look at the car from the side or above. Keep
    // the shell in focus in those shots too, even outside screen centre.
    vec3 body=(toChassis*vec4(pos,1.)).xyz;
    if(all(lessThan(abs(body-vec3(0.,1.22,0.)),vec3(1.38,1.18,3.18))))return col;
    vec4 old=motion*vec4(pos,1.);
    #ifdef ADAPT_EYE
    old=reprojectCars(pos,old);
    #endif
    vec2 delta=(.5+.5*old.xy/max(.01,old.w)-v)*shutter;
    // Keep details at the vanishing point crisp. Limit exposure in pixels
    // so high-resolution views do not turn kerbs into long streaks.
    float span=length(delta/stepUV);
    float amount=mix(.25,.91,smoothstep(.014,.39,power))+rush*.58;
    amount=min(.98,amount)*smoothstep(1.1,5.2,span)*(1.-smoothstep(110.,220.,span));
    if(span<1.1||amount<.02||old.w<0.)return col;
    delta*=min(1.,(21.+8.*rush)/span);
    vec3 sum=vec3(0.);
    float weights=0.;
    // Centre the shutter on the current pose. A tapered interval keeps
    // repeated rail posts from splitting into equally bright copies.
    int taps=span<5.?2:span<10.?4:8;
    for(int i=1;i<=taps;i++){
       float t=(float(i)-.5)/float(taps)-.5;
       vec2 uv=v+delta*t;
       float ratio=distanceAt(uv)/(-pos.z);
       float weight=(1.-1.65*t*t)*smoothstep(.84,.985,ratio);
       // Prevent distant sky or road colours from bleeding into a
       // near silhouette. Occluders still replace their own background.
       weight*=1.-smoothstep(1.09,1.53,ratio);
       sum+=textureLod(screen,uv,0.).rgb*weight;
       weights+=weight;
    }
    // Keep the local exposure and water reflection computed for this
    // pixel. Only apply the motion difference from the ungraded source.
    vec3 center=textureLod(screen,v,0.).rgb;
    // Transfer radiance as a ratio on the wet road. Subtraction alone
    // can punch black holes through dark reflected shapes.
    vec3 diff=(sum-weights*center)*(amount/max(1.,weights));
    return max(vec3(0.),col+diff*min(vec3(1.),(col+.012)/(center+.012)));
 }
 vec3 grade(vec3 rgb){
    #ifndef TABLET
    ${displayCurve}
    #else
    // Luminance-preserving shoulder with gradual highlight desaturation.
    vec3 c=max(vec3(0.),rgb*1.29-.0014);
    float peak=max(max(c.r,c.g),c.b);
    float shoulder=max(0.,peak-.39);
    c*=min(1.,(.39+.61*shoulder/(shoulder+.61))/max(peak,.00001));
    float y=dot(c,vec3(.2126,.7152,.0722));
    // Cross-channel compression keeps blue snow and orange rock neutral
    // in strong sunlight without washing out brake lamps and race paint.
    float sat=1.-min(c.r,min(c.g,c.b))/max(.005,max(c.r,max(c.g,c.b)));
    c=mix(vec3(y),c,1.-.045*smoothstep(.18,.69,sat)-.46*smoothstep(1.2,6.,peak));
    c*=mix(vec3(.965,.998,1.035),vec3(1.022,1.006,.988),smoothstep(.005,.38,y));
    // S-curve with a shallow toe to keep rubber and shaded metal distinct.
    // Restore local contrast in the middle of the shoulder. Separate
    // deep reflected blues from the warmer directly illuminated surfaces.
    float key=smoothstep(.026,.33,y);
    c*=mix(vec3(.81,.83,.86),vec3(1.17,1.15,1.14),key);
    c*=1.-.125*smoothstep(.56,.94,y);
    return pow(max(c,vec3(0.)),vec3(1.067,1.064,1.058))+.0007;
    #endif
 }
`;
// Integrate distance haze close to the track elevation. Use world coordinates
// so the light bands stay on the terrain through camera yaw and elevation changes.
export const air = `
 #ifndef TABLET
 ${skyField}
 uniform bool hasDeck;
 #endif
 uniform mat4 cameraWorld;
 uniform vec3 towardSun,airTint;
 uniform float hazeStrength,time;
 uniform sampler2D clouds;
 #ifndef TABLET
 uniform float lensRain;
 // Water pinned to the protective glass. Work in screen-height units so
 // the caps stay round at any aspect ratio. The centre stays clear.
 vec3 behindGlass(vec3 col,vec2 xy){
    vec2 scale=vec2(stepUV.y/stepUV.x,1.);
    vec2 p=(xy-.5)*scale;
    float border=smoothstep(.36,.62,length(p*vec2(.84,1.22)));
    if(border<=0.)return col;
    vec2 grid=mat2(.93,.368,-.368,.93)*p*12.8;
    vec3 seed=fract(floor(grid).xyx*vec3(.1031,.1089,.1379));
    seed+=dot(seed,seed.yzx+23.17);
    vec3 key=fract((seed.xxy+seed.yzz)*seed.zyx);
    float cycle=time*(.32+.47*key.z)+key.y;
    float t=fract(cycle);
    vec2 place=fract(key.xy+floor(cycle)*vec2(.618,.373));
    vec2 q=fract(grid)-(.26+.48*place);
    q=mat2(.93,-.368,.368,.93)*q;
    float size=.028+.119*key.z*key.z;
    float travel=smoothstep(.22,1.,t)*key.z;
    q.y+=.115*travel-.047;
    q.x+=.013*sin(21.*q.y+key.x*17.);
    q.y*=1.-.22*travel;
    vec2 d=q/size;
    float r2=dot(d,d);
    if(r2>1.6||key.x>.39)return col;
    float wet=border*lensRain*smoothstep(0.,.051,t)*(1.-smoothstep(.55,1.,t));
    float edge=1.-smoothstep(.21,1.58,r2);
    // Gather a defocused patch through the convex meniscus. The top
    // edge reflects the sky while the opposing edge focuses that light.
    vec2 tap=xy-.035*d/scale;
    vec2 r=vec2(.003,-.004)/scale;
    vec3 bend=.5*(textureLod(screen,tap+r,0.).rgb+textureLod(screen,tap-r,0.).rgb);
    float rim=smoothstep(.13,.82,r2);
    vec3 sky=textureLod(screen,vec2(xy.x,.92),0.).rgb;
    vec3 sheen=min(sky,vec3(1.3))*rim*(.15+.73*max(0.,d.y));
    float caustic=max(0.,1.-length(d+vec2(.18,.63))*2.8);
    vec3 bead=bend*(.88-.54*rim)+sheen+caustic*vec3(.42,.5,.62);
    return mix(col,bead,wet*edge*.78);
 }
 #endif
 uniform float coverStrength;
 uniform sampler2D terrainHeight;
 uniform highp sampler2DShadow terrainShadow;
 uniform mat4 terrainLight;
 uniform float terrainStrength;
 uniform bool volumeLight;
 vec3 terrainVisibility(vec3 surface,float dist){
    vec2 uv=(surface.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5;
    float envelope=1.-smoothstep(.45,.49,max(abs(uv.x-.5),abs(uv.y-.5)));
    float nearHill=textureLod(terrainHeight,uv,2.).r*191.25-48.;
    float ridge=textureLod(terrainHeight,uv,4.4).r*191.25-48.;
    float canopy=smoothstep(.35,8.,nearHill-surface.y);
    float valley=smoothstep(.6,13.,ridge-surface.y);
    float occlusion=(.29*canopy+.26*valley)*envelope;
    // A lateral sample separates the skyline-facing slopes from sheltered
    // cuts. Warm rock light bounces into the base of the cut.
    vec2 toward=vec2(towardSun.x,-towardSun.z);
    float shoulder=textureLod(terrainHeight,uv+toward*.012,3.5).r*191.25-48.;
    float pocket=smoothstep(.8,12.,shoulder-surface.y-10.*towardSun.y)*envelope;
    // Crossfade outside the moving 64m shadow frustum. Use hardware
    // depth comparisons on the static map, with a metre-scale bias.
    vec3 light=(terrainLight*vec4(surface,1.)).xyz*.5+.5;
    float reach=smoothstep(23.,50.,dist);
    float shade=0.;
    if(reach>0. && max(abs(light.x-.5),abs(light.y-.5))<.498){
      light.z-=.00061;
      vec2 delta=vec2(.00022,.00044);
      float sun=.25*(texture(terrainShadow,light+vec3(delta,0.))+
                     texture(terrainShadow,light-vec3(delta,0.))+
                     texture(terrainShadow,light+vec3(delta.x,-delta.y,0.))+
                     texture(terrainShadow,light+vec3(-delta.x,delta.y,0.)));
      shade=reach*(1.-sun);
    }
    vec3 direct=mix(vec3(1.09,1.056,1.018),vec3(.39,.51,.665),shade);
    vec3 sky=mix(vec3(1.04,1.015,.995),vec3(.72,.82,.94),pocket);
    vec3 bounce=vec3(.167,.103,.061)*pocket*valley;
    return (sky*direct+bounce)*(1.-occlusion*vec3(1.,.93,.83));
 }
 vec3 aerial(vec3 col,vec3 pos,float litAir){
    float distanceToCamera=length(pos);
    if(distanceToCamera>3800.)return col;
    // The air between the ridges is painted with them. Beyond the valley the
    // frame adds less and less of its own.
    if(distanceToCamera>420.)distanceToCamera=420.+469.*(1.-420./distanceToCamera);
    vec3 dir=mat3(cameraWorld)*normalize(pos);
    vec3 surface=cameraWorld[3].xyz+dir*distanceToCamera;
    if(!volumeLight && terrainStrength>0. && distanceToCamera<355.){
      float factor=terrainStrength*(1.-smoothstep(140.,355.,distanceToCamera));
      factor*=1.-smoothstep(.76,1.64,max(col.r,max(col.g,col.b)));
      col*=mix(vec3(1.),terrainVisibility(surface,distanceToCamera),factor);
    }
    // Intersect the sunlight ray with a moving cloud deck. Adjacent hills,
    // bodywork and road share one shadow even as the camera turns.
    float opening;
    #ifndef TABLET
    if(hasDeck)opening=.19+.81*sunOpening(surface,towardSun,time);
    else
    #endif
    {
    vec2 q=surface.xz+(94.-surface.y)*towardSun.xz/max(.14,towardSun.y);
    q=(q+time*vec2(1.36,.56))*.0037;
    float density=.75*textureLod(clouds,q,0.).r+.25*textureLod(clouds,q*3.65,0.).r;

    opening=1.-smoothstep(.408,.61,density);
    }
    float strength=(1.-smoothstep(125.,430.,distanceToCamera))*coverStrength;
    strength*=1.-smoothstep(.65,1.4,max(col.r,max(col.g,col.b)));
    vec3 direct=mix(vec3(.396,.516,.686),vec3(1.38,1.29,1.175),opening);
    col*=mix(vec3(1.),direct,strength);
    if(distanceToCamera<18.)return col;
    vec3 posWorld=cameraWorld[3].xyz+dir*min(distanceToCamera,205.)*.72;
    float low=exp(-max(.0,dir.y*min(distanceToCamera,164.)+1.)*.059);
    vec2 drift=posWorld.xz*vec2(.047,.073)+vec2(time*.047,time*.036);
    float mist=.41+1.11*textureLod(clouds,drift*.074,0.).r;
    float facing=max(.0,dot(towardSun,dir));
    float shafts=pow(facing,11.);
    // Thin, shaded air stays clear. The forward lobe scatters sunlight
    // through openings over the valley, leaving ridges in distinct layers.
    float path=1.-exp(-(distanceToCamera-18.)*.009);
    // Direct scattering depends on the illuminated path through a cut.
    float weight=low*mist*hazeStrength*path*(.26+.68*opening)*(.42+.58*litAir);
    // Cool distant ridges recede even where a valley opens below them.
    float skyline=smoothstep(56.,295.,distanceToCamera)*(1.-smoothstep(430.,765.,distanceToCamera));
    float veil=skyline*hazeStrength*(.17+.35*mist)*(.57+.43*litAir);
    vec3 skyAir=airTint*vec3(.59,.83,1.17);
    col=mix(col,skyAir,veil*(1.-shafts));
    vec3 light=mix(skyAir,vec3(.98,.73,.47),shafts*.89);
    col=mix(col,light,weight*(1.-smoothstep(390.,720.,distanceToCamera)));
    // Less air above the road on exposed ridges. In a low cutting
    // only illuminated pockets of mist scatter the warm key light.
    float forward=shafts*weight*(.13+2.41*opening*litAir);
    float rim=pow(facing,37.)*min(.34,weight*2.35)*litAir;
    return col+light*forward+vec3(1.,.786,.57)*rim;
 }
`;
// Use 1/3 linear resolution on desktop and 1/5 on tablets. March only
// the near, shadow-mapped part of the ray, stopping at the first opaque surface.
export function sunlight(depth, compact = false) {
  const target = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const mat = new T.ShaderMaterial({
    defines: { VALLEY_SHADOWS: compact ? 0 : 1 },
    uniforms: {
      depth: { value: depth },
      atlas: { value: null },
      valleySun: { value: null },
      valleyMatrix: { value: null },
      heightField: { value: null },
      clouds: { value: null },
      valleyLayer: { value: null },
      time: { value: 0 },
      hasField: { value: false },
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
   #if VALLEY_SHADOWS
   uniform highp sampler2DShadow valleySun;
   uniform mat4 valleyMatrix;
   #endif
   uniform sampler2D clouds,heightField;
   uniform vec3 valleyLayer;
   uniform float time;
   uniform bool hasField;
   const int steps=${compact ? 10 : 18};
   uniform mat4 worldToLight,inverseLens,cameraWorld;
   void main(){
     float d=texture2D(depth,coord).r;
     vec4 point=inverseLens*vec4(coord*2.-1.,d*2.-1.,1.);
     vec3 ray=mat3(cameraWorld)*(point.xyz/point.w);
     float distanceToEye=length(ray);
     float dist=min(43.,distanceToEye);
     vec3 start=(worldToLight*cameraWorld[3]).xyz;
     vec3 stepLight=mat3(worldToLight)*normalize(ray)*(dist/float(steps));
     float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
     float flux=0.;
     for(int i=0;i<steps;i++){
       vec3 p=start+stepLight*(phase+float(i));
       float margin=max(abs(p.x-.5),abs(p.y-.5));
       flux+=textureLod(atlas,p,0.)*(1.-smoothstep(.416,.498,margin));
     }
     // Store the valley layer in the spare channel. The march, wind
     // and height lookup share a single downsampled depth reconstruction.
     float density=0.;
     if(hasField && distanceToEye>18. && distanceToEye<520.){
       vec3 p=cameraWorld[3].xyz+normalize(ray)*min(87.,distanceToEye*.62);
       vec2 q=(p.xz+vec2(time*valleyLayer.x,.32*time))*.0062;
       float bank=textureLod(clouds,q,0.).r;
       vec2 uv=(p.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5;
       float h=textureLod(heightField,uv,2.6).r*191.25-48.;
       float dy=p.y-h;
       density=smoothstep(.36,.71,bank+.13*textureLod(clouds,q*3.71+p.y*.024,0.).r);
       density*=smoothstep(-6.,.9,dy)*(1.-smoothstep(1.,valleyLayer.y+8.*bank,dy));
     }
     float incoming=1.;
     #if VALLEY_SHADOWS
     // Continue past the live shadow frustum in the static circuit map.
     // Weight near segments more heavily, where the suspended particles
     // still show sharp shadows. The atlas is already resident.
     if(hasField && distanceToEye>12. && distanceToEye<3800.){
       vec3 origin=(valleyMatrix*cameraWorld[3]).xyz*.5+.5;
       float extent=min(distanceToEye,168.);
       vec3 span=mat3(valleyMatrix)*normalize(ray)*(.5*extent);
       float lightSum=0.,weights=0.;
       for(int i=0;i<10;i++){
         float t=(float(i)+phase)*.1;
         vec3 q=origin+span*t;
         float edge=max(abs(q.x-.5),abs(q.y-.5));
         float w=1.-t*.66;
         float lit=textureLod(valleySun,q-vec3(0.,0.,.00019),0.);
         lightSum+=w*mix(lit,1.,smoothstep(.472,.498,edge));
         weights+=w;
       }
       incoming=mix(1.,lightSum/weights,smoothstep(12.,28.,extent));
     }
     #endif
     gl_FragColor=vec4(flux*dist/(43.*float(steps)),dist/43.,density,incoming);
   }`,
  });
  const scene = new T.Scene();
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  return {
    texture: target.texture,
    draw(gl, quad, cam, sun, w, h, field, air) {
      const uniforms = mat.uniforms;
      // Static field is in clip space, live shadow matrix is already
      // in texture coordinates. Only the tablet uses the static light.
      if (compact) {
        if (!uniforms.worldToLight.value)
          uniforms.worldToLight.value = new T.Matrix4();
        uniforms.worldToLight.value
          .makeScale(0.5, 0.5, 0.5)
          .setPosition(0.5, 0.5, 0.5)
          .multiply(field.matrix);
      } else uniforms.worldToLight.value = sun.shadow.matrix;
      uniforms.valleyLayer.value = air.valleyLayer.value;
      uniforms.time.value = air.time.value;
      uniforms.clouds.value = air.clouds.value;
      uniforms.hasField.value = !!field;
      uniforms.heightField.value = field?.height ?? null;
      uniforms.inverseLens.value = cam.projectionMatrixInverse;
      uniforms.cameraWorld.value = cam.matrixWorld;
      uniforms.atlas.value = compact
        ? field.shadow
        : sun.shadow.map.depthTexture;
      if (!compact) {
        uniforms.valleySun.value = field?.shadow ?? uniforms.atlas.value;
        uniforms.valleyMatrix.value = field?.matrix ?? sun.shadow.matrix;
      }
      const scale = compact ? 5 : 3;
      target.setSize(
        Math.max(1, (w / scale) | 0),
        Math.max(1, (h / scale) | 0),
      );
      gl.setRenderTarget(target);
      gl.render(scene, quad);
    },
  };
}
