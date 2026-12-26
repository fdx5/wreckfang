import { projectHeat } from "./exhaust.js";
import { eyeAdaptation, localExposure } from "./adaptation.js";
import { tablet } from "./device.js";
import { viewRange } from "./range-layout.js";
import { rivalHistory, rivalShader, temporalResolve } from "./temporal.js";
import {
  highlights,
  metering,
  optics,
  air,
  sunlight,
  cloudMap,
} from "./optics.js";

import * as T from "three";

// Wind speed, layer depth and scattering for dust, steam, mist, spindrift and sea spray.
const valleyLayers = [
  [1.42, 8, 0.136],
  [0.91, 16, 0.17],
  [0.64, 12, 0.203],
  [2.41, 6, 0.185],
  [0.53, 8, 0.143],
  [1.65, 7, 0.116],
];

// Compiling doesn't issue a draw. Let the driver see each vertex layout
// and upload its textures before the first volley or bridge enters view.
// Render one example per material/instance layout into a tiny viewport.
export function primeDraws(gl, world, camera, target, selective = false) {
  const saved = gl.getRenderTarget(),
    viewport = target.viewport.clone();
  const shadows = gl.shadowMap.autoUpdate;
  const seen = new Set(),
    restore = [];
  try {
    world.traverseVisible((mesh) => {
      if (!mesh.isMesh || Array.isArray(mesh.material)) return;
      const key =
        mesh.material.id * 4 +
        (mesh.isInstancedMesh ? 1 : 0) +
        (mesh.instanceColor ? 2 : 0);
      restore.push([mesh, mesh.frustumCulled, mesh.count, mesh.boundingSphere]);
      // Only prime objects that enter after launch on desktop. The
      // countdown already covers the road, grid and main scenery.
      const late =
        mesh.name === "grass" ||
        mesh.name === "loose-gravel" ||
        mesh.userData.launchDraw;
      if ((selective && !late) || seen.has(key)) {
        mesh.visible = false;
        return;
      }
      seen.add(key);
      mesh.frustumCulled = false;
      if (mesh.isInstancedMesh && mesh.count === 0) mesh.count = 1;
    });
    gl.shadowMap.autoUpdate = false;
    target.viewport.set(0, 0, 8, 8);
    gl.setRenderTarget(target);
    gl.render(world, camera);
  } finally {
    for (const [mesh, cull, count, bounds] of restore) {
      mesh.visible = true;
      mesh.frustumCulled = cull;
      if (mesh.isInstancedMesh) {
        mesh.count = count;
        mesh.boundingSphere = bounds;
      }
    }
    gl.shadowMap.autoUpdate = shadows;
    target.viewport.copy(viewport);
    gl.setRenderTarget(saved);
  }
}

// Foliage and cables have their own depth programs, which used to compile
// when the first of them crossed the shadow frustum in mid-race. Cast one
// stand-in per layout before the countdown, including models still hidden by
// their level of detail, then ask for a proper shadow frame.
export function primeShadows(gl, world, camera, target) {
  const saved = gl.getRenderTarget(),
    viewport = target.viewport.clone();
  const cast = new T.Group();
  const seen = new Set();
  world.traverse((mesh) => {
    if (!mesh.isMesh || mesh.isSkinnedMesh || mesh.customDepthMaterial) return;
    const m = [mesh.material].flat()[0];
    if (!mesh.castShadow && !(m.alphaTest > 0)) return;
    if (m.transparent || m.isShaderMaterial) return;
    const key = [
      m.alphaTest,
      !!m.map,
      !!m.alphaMap,
      m.side,
      !!mesh.isInstancedMesh,
      !!mesh.instanceColor,
      Object.keys(mesh.geometry.attributes),
    ].join();
    if (seen.has(key)) return;
    seen.add(key);
    const copy = mesh.isInstancedMesh
      ? new T.InstancedMesh(mesh.geometry, mesh.material, 1)
      : new T.Mesh(mesh.geometry, mesh.material);
    if (mesh.instanceColor) copy.setColorAt(0, new T.Color(1, 1, 1));
    copy.castShadow = true;
    copy.frustumCulled = false;
    cast.add(copy);
  });
  const wake = () =>
    world.traverse((o) => {
      if (o.isLight && o.shadow) o.shadow.needsUpdate = true;
    });
  try {
    world.add(cast);
    wake();
    gl.shadowMap.needsUpdate = true;
    target.viewport.set(0, 0, 8, 8);
    gl.setRenderTarget(target);
    gl.render(world, camera);
  } finally {
    world.remove(cast);
    for (const o of cast.children) if (o.isInstancedMesh) o.dispose();
    wake();
    gl.shadowMap.needsUpdate = true;
    target.viewport.copy(viewport);
    gl.setRenderTarget(saved);
  }
}

// Resolve the HDR frame once, keeping depth and the road reflection mask.
// Cliffs, trees and boards first seen halfway round the lap used to upload
// their maps in that frame, up to a quarter of a second for a 4K normal map.
function residentTextures(gl, world) {
  const seen = new Set();
  const keep = (t) => {
    if (!t?.isTexture || t.isRenderTargetTexture || seen.has(t)) return;
    seen.add(t);
    const image = Array.isArray(t.image) ? t.image[0] : t.image;
    if (image?.width && image.complete !== false) gl.initTexture(t);
  };
  world.traverse((o) => {
    if (!o.material) return;
    for (const m of [o.material].flat()) {
      Object.values(m).forEach(keep);
      const { uniforms } = gl.properties.get(m);
      for (const u of Object.values(uniforms ?? {})) keep(u?.value);
    }
  });
}
export function finishPass(gl) {
  // Both HDR paths now rasterize a single sample. Float MSAA support
  // is independent of the ability to render to the temporal buffers.
  const hdr = gl.extensions.has("EXT_color_buffer_float");
  const target = new T.WebGLRenderTarget(1, 1, {
    type: hdr ? T.HalfFloatType : T.UnsignedByteType,
    colorSpace: hdr ? T.LinearSRGBColorSpace : T.SRGBColorSpace,
    samples: tablet || hdr ? 0 : 2,
    depthTexture: new T.DepthTexture(1, 1),
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const glare = highlights(target.texture, hdr);
  const rivals = !tablet && hdr ? rivalHistory() : null;
  const temporal = rivals ? temporalResolve(target, rivals) : null;
  const adapt = temporal ? eyeAdaptation(glare.texture) : null;
  const rays = sunlight(target.depthTexture, tablet);
  const previous = new T.Matrix4();
  let lastWorld;
  const mat = new T.ShaderMaterial({
    defines: tablet ? { TABLET: 1 } : adapt ? { ADAPT_EYE: 1 } : {},
    uniforms: {
      cameraWorld: { value: null },
      ...rivals?.uniforms,
      localScene: { value: null },
      probeWeight: { value: 0 },
      towardSun: { value: null },
      airTint: { value: null },
      hazeStrength: { value: 0 },
      clearAir: { value: 0 },
      valleyLayer: { value: new T.Vector3() },
      clouds: { value: cloudMap() },
      skyVolume: { value: null },
      hasDeck: { value: false },
      coverStrength: { value: 0 },
      terrainHeight: { value: null },
      terrainShadow: { value: null },
      terrainLight: { value: new T.Matrix4() },
      terrainStrength: { value: 0 },
      volumeLight: { value: false },
      time: { value: 0 },
      lensRain: { value: 0 },
      lean: { value: false },
      focus: { value: new T.Vector2() },
      shaftMap: { value: rays.texture },
      rayDensity: { value: 0 },
      eyeState: { value: null },
      brightMap: { value: glare.texture },
      lens: { value: null },
      invLens: { value: null },
      motion: { value: new T.Matrix4() },
      toChassis: { value: new T.Matrix4() },
      shutter: { value: 0 },
      screen: { value: target.texture },
      rawScene: { value: target.texture },
      accumulated: { value: false },
      depthTex: { value: target.depthTexture },
      concussion: { value: new T.Vector4(0, 0, 0, 1) },
      heatPower: { value: 0 },
      plumeEnds: { value: Array.from({ length: 4 }, () => new T.Vector4()) },
      sunUv: { value: new T.Vector3() },
      rush: { value: 0 },
      damage: { value: 0 },
      stepUV: { value: new T.Vector2() },
    },
    vertexShader: metering,
    fragmentShader: `varying vec2 v;
 uniform sampler2D screen,depthTex;
 uniform sampler2D rawScene;
 uniform bool accumulated;
 float distanceAt(vec2 uv){
 float z=textureLod(depthTex,uv,0.).r;
 return ${0.15 * viewRange}.0/(${viewRange}.-z*${viewRange - 0.15});
 }
 #ifndef TABLET
 uniform float heatPower;
 uniform vec4 plumeEnds[4];
 #endif
 uniform float clearAir; uniform vec4 concussion; uniform vec3 sunUv; uniform float rush,damage;uniform vec2 stepUV;
 ${rivals ? rivalShader : ""}
 ${optics}
 ${air}
 uniform sampler2D shaftMap;
 uniform float rayDensity;
 uniform vec3 valleyLayer;
 uniform bool lean;
 uniform vec2 focus;
 #ifndef TABLET
 ${localExposure}
 // Fit a plane over several pixels of water. Reject samples beyond a
 // silhouette using the plane's residual in reciprocal depth. A symmetric
 // difference is exact on a slope and softens adjacent road triangles.
 vec3 poolAxis(vec2 delta,vec3 p){
   float za=distanceAt(v+delta),zb=distanceAt(v-delta);
   vec3 a=viewAt(v+delta,za)-p,b=p-viewAt(v-delta,zb);
   float discontinuity=abs(2.+p.z*(1./za+1./zb));
   vec3 safe=abs(a.z)<abs(b.z)?a:b;
   return mix(a+b,safe,smoothstep(.003,.016,discontinuity));
 }
 // Project the depth samples onto the visible hemisphere. A flat,
 // tilted surface contributes zero even near the side of a bend.
 float contactAt(vec3 p,vec3 n,vec2 duv,float reach){
   float z=distanceAt(v+duv);
   vec3 delta=vec3((p.xy+duv*vec2(invLens[0][0],invLens[1][1])*(-2.*p.z))*(z/-p.z)-p.xy,-z-p.z);
   float r2=dot(delta,delta);
   float cosine=dot(delta,n)*inversesqrt(max(r2,.000001));
   return max(0.,cosine-.105)*max(0.,1.-r2/(reach*reach));
 }
 float shelter(vec3 p,vec3 n){
   float z=-p.z;
   float reach=min(3.6,.39+.037*z);
   float scale=clamp(reach/(2.*z*invLens[1][1]*stepUV.y),4.,46.);
   // Two interleaved rings, stable under camera motion. Short radii
   // resolve panel seams. The wider ring grounds stone, trees and cars.
   vec2 dir=vec2(.961,.276);
   float sum=0.;
   for(int i=0;i<5;i++){
     float f=float(i);
     vec2 tap=dir*stepUV*(1.35+scale*(.041+.041*f*f));
     float r=reach*(.33+.192*f);
     sum+=contactAt(p,n,tap,r)+contactAt(p,n,-tap,r);
     dir=mat2(-.309017,.951057,-.951057,-.309017)*dir;
   }
   return min(.61,sum*.206)*(1.-smoothstep(69.,122.,z));
 }
 #endif
 // Aperture in pixels scales with render height. Only blur behind the
 // subject. Depth rejection prevents dark bodywork bleeding into the sky.
 vec3 rackFocus(vec3 crisp,float z){
   float radius=focus.y*clamp(1.-(focus.x+2.7)/z,0.,1.);
   if(radius<.7)return crisp;
   vec3 total=crisp;
   float weight=1.;
   vec2 offset=vec2(.91,.413);
   for(int i=0;i<8;i++){
     vec2 uv=v+stepUV*offset*radius*(1.-.083*float(i));
     float w=smoothstep(focus.x+1.35,focus.x+3.8,distanceAt(uv));
     vec3 sampleColor=textureLod(screen,uv,0.).rgb;
     w*=1.+1.2*smoothstep(.56,1.5,sampleColor.g);
     total+=sampleColor*w;
     weight+=w;
     offset=mat2(-.7374,.6755,-.6755,-.7374)*offset;
   }
   return mix(crisp,total/weight,smoothstep(.7,2.1,radius));
 }
 // Resolve stair steps along the local edge tangent. Work in relative
 // luminance so thin dark cables and bright lane paint get equal treatment.
 vec3 resolveEdge(vec3 center){
   const vec3 luma=vec3(.2126,.7152,.0722);
   vec2 dx=vec2(stepUV.x,0.),dy=vec2(0.,stepUV.y);
   vec3 a=texture2D(screen,v+dx).rgb,b=texture2D(screen,v-dx).rgb;
   vec3 c=texture2D(screen,v+dy).rgb,e=texture2D(screen,v-dy).rgb;
   vec3 hi=max(max(a,b),max(c,e)),lo=min(min(a,b),min(c,e));
   vec3 avg=.25*(a+b+c+e);
   float edge=dot(hi-lo,luma)/(.045+dot(hi,luma));
   float blend=accumulated?0.:smoothstep(.34,.88,edge);
   vec2 slope=vec2(dot(c-e,luma),dot(b-a,luma));
   // Bound sharpening by the neighbourhood to avoid light rims on dark trim.
   vec3 detail=clamp((center-avg)*(accumulated?.78:.24),min(lo-center,vec3(0.)),max(hi-center,vec3(0.)));
   if(blend<.01) return center+detail;
   vec2 along=slope*stepUV/max(.001,max(abs(slope.x),abs(slope.y)));
   vec3 aa=.5*(textureLod(screen,v+.72*along,0.).rgb+textureLod(screen,v-.72*along,0.).rgb);
   return mix(center+detail,mix(center,aa,.72),blend);
 }
 void main(){
 vec2 d=v-vec2(.5,.57);
 float radius=length(d);
 float sides=smoothstep(.145,.48,abs(d.x));
 float power=sides*(1.-smoothstep(.61,.94,v.y))+.23*smoothstep(.38,.72,radius);
 power=clamp(power,0.,1.);
 vec4 pixel=texture2D(screen,v);
 vec3 col=resolveEdge(pixel.rgb);
 float z=distanceAt(v);
 vec3 point=viewAt(v,z);
 #ifndef TABLET
 // Restrict refraction to the expanding projection of each exhaust.
 // Compare eye depths before sampling so foreground occluders stay solid.
 if(heatPower>.05 && z<60.){
   vec2 metric=vec2(stepUV.y/stepUV.x,1.);
   float haze=0.;
   for(int j=0;j<4;j+=2){
     vec4 a=plumeEnds[j],b=plumeEnds[j+1];
     vec2 delta=(v-a.xy)*metric;
     vec2 span=(b.xy-a.xy)*metric;
     float phase=clamp(dot(delta,span)/max(1.e-6,dot(span,span)),0.,1.);
     vec2 miss=delta-span*phase;
     float size=mix(a.w,b.w,phase);
     float attenuation=1.-smoothstep(.0,size*size,dot(miss,miss));
     float plane=1./mix(1./a.z,1./b.z,phase);
     haze+=attenuation*smoothstep(plane-.09,plane+.19,z)*
       smoothstep(.02,.28,phase)*(1.-smoothstep(.73,1.,phase));
   }
   if(haze>.006){
     vec2 bend=sin(v.yx*vec2(315.,202.)+time*vec2(17.,-12.)+
       2.1*cos(v*vec2(127.,82.)+time*9.));
     vec2 shift=stepUV*bend*min(2.4,heatPower*haze*3.);
     col=mix(col,textureLod(screen,v+shift,0.).rgb,.72*min(1.,haze));
   }
 }
 vec4 airSample=vec4(0.,0.,0.,1.);
 if(rayDensity>0. && z>6. && z<430.){
   // Reject the sky behind thin geometry when upsampling the volume.
   float localPath=min(1.,length(point)/43.);
   vec4 sum=vec4(0.);
   float weightSum=0.;
   for(int i=0;i<4;i++){
     vec2 offset=vec2(i<2?-1.:1.,i%2==0?-1.:1.);
     vec4 sampleAir=textureLod(shaftMap,v+offset*stepUV*1.6,0.);
     float diff=sampleAir.y-localPath;
     float w=1./(1.+diff*diff*230.);
     sum+=sampleAir*w;
     weightSum+=w;
   }
   airSample=sum/weightSum;
   airSample.a=mix(airSample.a,1.,smoothstep(245.,430.,z));
 }
 #endif
 if(focus.y>0.)col=rackFocus(col,z);
 #ifdef TABLET
 // The road writes water coverage to alpha. Resolve only the deep
 // pools in screen space, and reuse the paint probe for damp patches.
 vec3 slopeN=cross(dFdx(point),dFdy(point));
 float film=clamp(1.-pixel.a,0.,1.);
 if(!lean && film>.66 && z<42.){
   col=reflectionAt(col,point,normalize(slopeN),film,mat3(cameraWorld));
 }else if(probeWeight>0. && film>.09 && z<74.){
   vec3 ray=mat3(cameraWorld)*reflect(normalize(point),normalize(slopeN));
   float gloss=film*probeWeight*(1.-smoothstep(40.,74.,z));
   vec3 env=textureLod(localScene,ray,1.8+2.1*(1.-film)).rgb;
   col=mix(col,min(env,vec3(1.6)),gloss*(.31+.18*film)*smoothstep(-.02,.14,ray.y));
 }
 // Reuse the once-per-course sun atlas even when live shadows are off.
 // One hardware-filtered comparison replaces a second geometry pass.
 if(z<320. && terrainStrength>0.){
   vec3 worldPos=(cameraWorld*vec4(point,1.)).xyz;
   vec3 light=(terrainLight*vec4(worldPos,1.)).xyz*.5+.5;
   if(max(abs(light.x-.5),abs(light.y-.5))<.498){
     // A smaller receiver offset anchors posts and rock toes. Keep
     // the full offset at grazing angles to avoid striping on slopes.
     vec3 wn=mat3(cameraWorld)*(slopeN*inversesqrt(max(dot(slopeN,slopeN),1e-16)));
     float bias=mix(.00112,.00047,smoothstep(.27,.94,abs(dot(wn,towardSun))));
     float shade=1.-texture(terrainShadow,light-vec3(0.,0.,bias));
     float intensity=terrainStrength*(1.-smoothstep(170.,320.,z));
     col*=1.-shade*intensity*vec3(.56,.432,.281);
   }
   if(!lean){
     float height=textureLod(terrainHeight,(worldPos.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5,3.).r*191.25-48.;
     // Compare two existing filtered footprints. This darkens crevices
     // under overhangs without placing flat shadows over the entire valley.
     float ledge=textureLod(terrainHeight,(worldPos.xz-vec2(298.,-123.))*vec2(1.,-1.)/1024.+.5,1.2).r*191.25-48.;
     float broad=smoothstep(.8,12.,height-worldPos.y);
     float nearby=smoothstep(.51,4.3,ledge-worldPos.y);
     col*=1.-vec3(.205,.164,.118)*broad-vec3(.146,.117,.098)*nearby*(1.-.49*broad);
     // A single world-space density read ties sun patches on the pavement
     // to the same cloud crossing the cars and valley sides.
     vec2 sky=worldPos.xz+(94.-worldPos.y)*towardSun.xz/max(.14,towardSun.y);
     float cover=textureLod(clouds,(sky+time*vec2(1.36,.56))*.0037,0.).r;
     float falloff=1.-smoothstep(155.,320.,z);
     float lit=1.-smoothstep(.397,.621,cover);
     vec3 radiance=mix(vec3(.57,.689,.843),vec3(1.33,1.23,1.11),lit);
     col*=mix(vec3(1.),radiance,coverStrength*falloff*(1.-smoothstep(.54,1.35,col.g)));
     vec3 dir=mat3(cameraWorld)*normalize(point);
     float forward=pow(max(dot(dir,towardSun),0.),10.);
     float elevation=dir.y*min(128.,z);
     float lowAir=1.-smoothstep(2.,39.,elevation);
     float mist=hazeStrength*smoothstep(13.,135.,z)*falloff*(.37+.87*lowAir)*(.79+.61*cover);
     col=mix(col,airTint*vec3(.69,.84,1.06),mist*(.55-.5*forward));
     col+=mist*forward*vec3(1.,.68,.38)*(.51+.89*lit);
   }
 }
 // Reconstruct short contact shadows from opposing depth pairs.
 // Signed differences cancel first-order slopes on banked roads.
 if(!lean && z<38.){
   vec2 reach=stepUV*clamp(.092/(z*stepUV.y),2.,13.);
   vec2 u=reach*vec2(.92,.39), w=reach*vec2(-.39,.92);
   vec4 gap=z-vec4(distanceAt(v+u),distanceAt(v-u),distanceAt(v+w),distanceAt(v-w));
   vec2 seam=smoothstep(vec2(.009),vec2(.132),gap.xz+gap.yw);
   vec2 reject=1.-smoothstep(vec2(.21),vec2(.59),max(abs(gap.xz),abs(gap.yw)));
   float contact=dot(seam,reject)*(1.-smoothstep(17.,38.,z));
   // The second footprint is confined to the near field. It picks
   // up thin hardware and recesses the wide radius would miss.
   if(z<10.){
     vec2 r=reach*.39;
     vec4 fine=z-vec4(distanceAt(v+vec2(r.x,0.)),distanceAt(v-vec2(r.x,0.)),
                      distanceAt(v+vec2(0.,r.y)),distanceAt(v-vec2(0.,r.y)));
     vec2 close=smoothstep(vec2(.004),vec2(.066),fine.xz+fine.yw);
     vec2 edge=1.-smoothstep(vec2(.09),vec2(.28),max(abs(fine.xz),abs(fine.yw)));
     contact+=dot(close,edge)*.59*(1.-smoothstep(7.,10.,z));
   }
   col*=1.-vec3(.205,.186,.161)*min(contact,2.74);
 }
 // Lift the shaded side of the car without clipping the sky.
 col*=1.+.18*(1.-smoothstep(.05,.58,max(col.r,max(col.g,col.b))));
 if(!lean){
   col+=textureLod(brightMap,v,1.1).rgb*.112+textureLod(brightMap,v,3.1).rgb*.066;
 }
 #else
 // The automatic desktop fallback keeps the same linear scene target.
 // Only AA, the film curve and damage feedback are needed on this path.
 if(!lean){
 vec3 surface=cross(dFdx(point),dFdy(point));
 vec3 n=surface*inversesqrt(max(dot(surface,surface),1e-18));
 if(!accumulated && z<122.){
    float contact=shelter(point,n);
    col*=1.-contact*vec3(1.,.937,.833);
 }
 float filmAlpha=accumulated?texture2D(rawScene,v).a:pixel.a;
 float wetness=clamp((1.-filmAlpha)*1.12,0.,1.);
 // The road supplies a continuous coverage field including ripple rings
 // and tyre cuts. Tilt the reflection at the pool rim, never at silhouettes.
 // Central differences over a few pixels. Quad derivatives are constant in
 // 2x2 blocks, which showed as stair steps in puddles beside the car.
 vec2 slope=vec2(0.);
 if(filmAlpha>=0. && wetness>.07 && z<32.){
   vec2 wide=stepUV*2.5;
   slope=.4*vec2(textureLod(rawScene,v-vec2(wide.x,0.),0.).a-textureLod(rawScene,v+vec2(wide.x,0.),0.).a,
                 textureLod(rawScene,v-vec2(0.,wide.y),0.).a-textureLod(rawScene,v+vec2(0.,wide.y),0.).a);
   slope=clamp(slope,vec2(-.1),vec2(.1));
 }
 if(filmAlpha<0. && z<184.){
   float code=round(-filmAlpha*1024.)-1.;
   vec2 tilt=(vec2(mod(code,32.),floor(code/32.))-15.5)/78.;
   vec3 coastNormal=transpose(mat3(cameraWorld))*normalize(vec3(tilt.x*.49,1.,tilt.y*.49));
   col=reflectionAt(col,point,coastNormal,-1.,mat3(cameraWorld));
 }else if(filmAlpha>=0. && wetness>.07&&z<83.){
   if(z<48. && wetness>.2){
     // Depth uses NEAREST. A fractional lookup moves the reconstructed
     // endpoint away from its actual texel centre and bands the reflection.
     float reach=clamp(58./z,2.,13.);
     vec2 stride=stepUV*floor(reach);
     vec3 dx=poolAxis(vec2(stride.x,0.),point);
     vec3 dy=poolAxis(vec2(0.,stride.y),point);
     // Interpolate metric tangents, never the discontinuous depth itself.
     dx=mix(dx,poolAxis(vec2(stride.x+stepUV.x,0.),point),fract(reach));
     dy=mix(dy,poolAxis(vec2(0.,stride.y+stepUV.y),point),fract(reach));
     vec3 plane=cross(dx,dy);
     plane*=inversesqrt(max(dot(plane,plane),1e-16));
     n=mix(n,plane,smoothstep(.84,.985,dot(plane,n))*(1.-smoothstep(31.,48.,z)));
   }
   n.xy-=slope*vec2(.192,.109)*(1.-smoothstep(10.,32.,z));
   col=reflectionAt(col,point,normalize(n),wetness,mat3(cameraWorld));
 }
 if(accumulated)col*=sceneGain(v,pixel.rgb,clamp(log2(1./stepUV.y)-6.5,2.45,5.));
 col=exposeMotion(col,point,power,rush);
 col=aerial(col,point,airSample.a);
 // From the suspended course the basin lies under several hundred metres of
 // air. Take out the grey veil the low layers add up to, keep the blue
 // falloff that gives distance, and restore the colour underneath.
 if(clearAir>0.){
   float far=smoothstep(70.,330.,z)*(1.-smoothstep(3700.,4000.,z))*clearAir;
   // The valley floor still sits under humid air even above the cloud
   // layer. Clear high peaks more than low, sheltered hillsides.
   vec3 ray=mat3(cameraWorld)*point;
   float altitude=cameraWorld[3].y+ray.y;
   float valley=1.-smoothstep(2.,156.,altitude);
   float removeVeil=mix(.128,.059,valley)*far;
   vec3 veil=airTint*removeVeil;
   vec3 open=max(col-veil,col*.61)/(1.-removeVeil);
   float grey=dot(open,vec3(.2126,.7152,.0722));
   float path=far*smoothstep(130.,740.,z);
   col=mix(vec3(grey),open,1.-.16*path);
   float sunward=pow(max(0.,dot(normalize(ray),towardSun)),6.);
   vec3 scatter=mix(airTint*vec3(.56,.73,.97),airTint*vec3(1.,.87,.71),sunward);
   col=mix(max(col,vec3(0.)),scatter,path*(.046+.14*valley));
 }
 vec3 bloom=textureLod(brightMap,v,.62).rgb*.096+textureLod(brightMap,v,1.95).rgb*.062+textureLod(brightMap,v,3.37).rgb*.047;
 col+=bloom;
 // A short horizontal lens streak on bright lamps and sunlit metal.
 vec2 streak=vec2(stepUV.x*14.,0.);
 vec3 hot=textureLod(brightMap,v+streak,1.7).rgb+textureLod(brightMap,v-streak,1.7).rgb;
 col+=max(hot-vec3(.52),vec3(0.))*.036*vec3(.86,.96,1.08);
 if(lensRain>.001)col=behindGlass(col,v);
 }
 #endif
 // Clip the low-resolution shaft integral against full-resolution
 // geometry. Body panels cannot inherit the sky behind a silhouette.
 if(rayDensity>0. && z>6. && z<430.){
   #ifdef TABLET
     vec3 flux=texture2D(shaftMap,v).rgb;
   #else
     vec3 flux=airSample.rgb;
     flux.z*=.39+.61*airSample.a;
   #endif
   float path=clamp(length(point)/43.,0.,1.);
   float exposure=flux.x*min(1.,path/max(.001,flux.y));
   float phase=max(0.,dot(towardSun,mat3(cameraWorld)*normalize(point)));
   float glow=pow(phase,5.);
   float weight=smoothstep(6.,31.,z)*(1.-smoothstep(204.,430.,z));
   float veil=weight*flux.z*smoothstep(21.,108.,z)*valleyLayer.z*terrainStrength;
   vec3 tint=mix(vec3(1.,.651,.329),airTint,.33);
   col=mix(col,airTint*vec3(.74,.88,1.04)+tint*glow*.61,veil);
   col+=tint*exposure*weight*rayDensity*(.13+glow);
 }
 // March toward the projected light, with the resolved depth as sky visibility.
 // Ridges, overhead steel and the player's own roof cut off the amber shafts.
 if(sunUv.z>0. && !lean){
 vec2 delta=sunUv.xy-v;
 float r=length(vec2(delta.x*stepUV.y/stepUV.x,delta.y));
 float halo=0.;
 #ifdef TABLET
 // Four filtered depth taps near the solar disk. Only run inside the
 // shaft cone so the rest of the frame pays no scattering pass.
 if(r<.53){
    vec2 tap=delta*.187;
    vec4 shaft=vec4(texture2D(depthTex,v+tap).r,texture2D(depthTex,v+tap*2.).r,
      texture2D(depthTex,v+tap*3.).r,texture2D(depthTex,v+tap*4.).r);
    halo=dot(smoothstep(vec4(.99966),vec4(.99996),shaft),vec4(1.7,1.6,1.4,1.2))*
      (1.-smoothstep(.21,.53,r))*smoothstep(6.,48.,z);
 }
 #else
 if(r<.89 && z>4.){
    float phase=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    for(int i=0;i<8;i++){
      vec2 sampleUV=v+delta*(float(i)+phase)*.118;
      halo+=smoothstep(.99972,.99996,textureLod(depthTex,sampleUV,0.).r);
    }
    halo*=1.25*(1.-smoothstep(.53,.89,r))*smoothstep(4.,18.,z);
 }
 #endif
 #ifdef TABLET
 float visibility=smoothstep(.99972,.99996,texture2D(depthTex,sunUv.xy).r);
 #else
 // Approximate the solid angle of the solar disc. A wire crossing the
 // centre may shade a fraction of it, never switch off the entire halo.
 vec2 rim=vec2(.0042*lens[0][0],.0042*lens[1][1]);
 float visibility=0.;
 for(int i=0;i<8;i++){
   float a=2.399963*float(i);
   vec2 pos=sunUv.xy+rim*sqrt((float(i)+.5)/8.)*vec2(cos(a),sin(a));
   visibility+=.125*smoothstep(.99994,.999998,textureLod(depthTex,pos,0.).r);
 }
 #endif
 float glow=halo*.015*exp(-r*3.5)+visibility*(.22*exp(-r*7.)+1.73*exp(-r*44.));
 col+=vec3(1.,.565,.19)*sunUv.z*glow;
 }
 col*=exposure;
 col*=1.-.09*power;
 float lightness=dot(col,vec3(.2126,.7152,.0722));
 #ifdef TABLET
 col*=mix(vec3(.958,1.005,1.056),vec3(1.026,1.003,.982),smoothstep(.04,.72,lightness));
 #endif
 col=mix(col,col*vec3(1.05,.42,.36)+vec3(.035,.002,.001),damage*power);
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
 #ifndef TABLET
 // Sensor noise peaks in the shadows and hides eight-bit banding.
 float seed=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*mod(floor(time*60.),64.),vec2(.06711056,.00583715))));
 float shade=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
 gl_FragColor.rgb+=(seed-.5)*mix(.018,.006,smoothstep(.05,.7,shade));
 #endif
 #ifdef TABLET
 // Keep the centre clear and darken only behind the instruments and pad.
 // Protect control contrast at the edges without dimming the horizon
 // or the tyres in the open strip between the touch buttons.
 float corners=smoothstep(.12,.43,abs(v.x-.5));
 float hudShade=(.16+.63*corners)*(1.-smoothstep(-.03,.22,v.y))+
                (.23+.41*corners)*smoothstep(.85,1.03,v.y);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.015,.024,.046),hudShade);
 #endif
 }`,
  });
  scene.add(new T.Mesh(new T.PlaneGeometry(2, 2), mat));
  function resize(width, height) {
    target.setSize(width, height);
    mat.uniforms.stepUV.value.set(1 / width, 1 / height);
  }
  // The canvas can be larger than the frame drawn into its corner.
  const view = new T.Vector4();
  const frameSize = () => {
    gl.getViewport(view);
    return { width: view.z, height: view.w };
  };
  const render = (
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
    probe,
    lean = false,
    shot = null,
    player = null,
    rainfall = 0,
    models = null,
    fleet = null,
    reducedMotion = false,
  ) => {
    if (!tablet && !enabled) {
      temporal?.reset();
      lastWorld = null;
      gl.render(world, cam);
      return;
    }
    const { width, height } = frameSize();
    if (width !== target.width || height !== target.height)
      resize(width, height);
    mat.uniforms.heatPower.value =
      tablet || lean || reducedMotion
        ? 0
        : projectHeat(
            player?.userData?.exhaustHeat,
            cam,
            mat.uniforms.plumeEnds.value,
          );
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
    // Skip the tablet scatter pass when looking away from the sun.
    // Fade both light shafts and valley vapour before dropping the pass.
    const sunWeight = tablet
      ? T.MathUtils.smoothstep(-light.z, -0.24, 0.43)
      : 1;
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
    mat.uniforms.lean.value = lean;
    const wet = mat.uniforms.lensRain;
    const goal = course === 2 && player && temporal ? rainfall : 0;
    wet.value =
      lastWorld === world.id
        ? T.MathUtils.damp(wet.value, goal, goal > wet.value ? 3 : 1.4, dt)
        : goal;
    mat.uniforms.focus.value.set(
      shot?.focus ?? 0,
      lean || !shot ? 0 : Math.min(6, height * 0.0044) * shot.weight,
    );
    mat.uniforms.rush.value = rush;
    mat.uniforms.damage.value = damage;
    if (temporal && player && !lean) {
      mat.uniforms.screen.value = temporal(
        gl,
        world,
        cam,
        camera,
        player,
        dt,
        models,
        sun,
        keyLight?.intensity,
        fleet,
      );
      mat.uniforms.accumulated.value = true;
    } else {
      temporal?.reset();
      if (rivals) rivals.uniforms.movingCount.value = 0;
      mat.uniforms.screen.value = target.texture;
      mat.uniforms.accumulated.value = false;
      gl.setRenderTarget(target);
      gl.render(world, cam);
    }
    mat.uniforms.cameraWorld.value = cam.matrixWorld;
    mat.uniforms.localScene.value = probe?.texture ?? null;
    mat.uniforms.probeWeight.value = probe?.weight.value ?? 0;
    mat.uniforms.towardSun.value = sun;
    mat.uniforms.airTint.value = world.fog.color;
    mat.uniforms.terrainHeight.value = skylight?.height ?? null;
    mat.uniforms.terrainShadow.value = skylight?.shadow ?? null;
    if (skylight) mat.uniforms.terrainLight.value.copy(skylight.matrix);
    mat.uniforms.volumeLight.value = !!skylight?.volume;
    mat.uniforms.terrainStrength.value = skylight
      ? [1, 0.89, 0.55, 0.78, 1, 0.92][course] *
        Math.min(1, keyLight.intensity / 1.5)
      : 0;
    if (tablet && enabled) mat.uniforms.terrainStrength.value *= 0.56;
    mat.uniforms.hazeStrength.value = [0.112, 0.112, 0.11, 0.098, 0.116, 0.07][
      course
    ];
    const aloft = T.MathUtils.smoothstep(cam.matrixWorld.elements[13], 26, 110);
    mat.uniforms.clearAir.value =
      [0.66, 0.88, 0.72, 0.8, 0.86, 0.9][course] * aloft;
    mat.uniforms.hazeStrength.value *= 1 - 0.8 * aloft;
    mat.uniforms.valleyLayer.value.fromArray(valleyLayers[course]);
    mat.uniforms.valleyLayer.value.z *= sunWeight * (1 - 0.72 * aloft);
    mat.uniforms.hasDeck.value = !!mat.uniforms.skyVolume.value;
    mat.uniforms.time.value = seconds;
    mat.uniforms.coverStrength.value =
      [0.79, 0.68, 0.53, 0.69, 0.81, 0.92][course] *
      Math.min(1, keyLight.intensity / 1.5);
    if (course === 4)
      mat.uniforms.hazeStrength.value *= Math.min(1, keyLight.intensity / 2.9);
    const scatter = [0.134, 0.151, 0.062, 0.048, 0.211, 0.055][course];
    const shafts =
      !lean &&
      sunWeight > 0 &&
      (tablet
        ? !!skylight
        : keyLight.shadow.map?.depthTexture?.compareFunction != null);
    mat.uniforms.rayDensity.value = shafts
      ? scatter * sunWeight * Math.min(1, keyLight.intensity / 2.5)
      : 0;
    if (shafts)
      rays.draw(
        gl,
        camera,
        cam,
        keyLight,
        width,
        height,
        skylight,
        mat.uniforms,
      );
    mat.uniforms.lens.value = cam.projectionMatrix;
    mat.uniforms.invLens.value = cam.projectionMatrixInverse;
    mat.uniforms.motion.value.multiplyMatrices(previous, cam.matrixWorld);
    if (!tablet && player)
      mat.uniforms.toChassis.value
        .copy(player.matrixWorld)
        .invert()
        .multiply(cam.matrixWorld);
    mat.uniforms.shutter.value =
      player && lastWorld === world.id && dt > 0 && dt < 0.1
        ? Math.min(0.95, 0.009 / dt)
        : 0;
    previous.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    if (!lean) {
      glare.draw(gl, camera, width, height, mat.uniforms.screen.value);
      if (adapt)
        mat.uniforms.eyeState.value = adapt(
          gl,
          camera,
          lastWorld === world.id ? dt : 0,
        );
    }
    lastWorld = lean ? null : world.id;
    gl.setRenderTarget(null);
    gl.render(scene, camera);
  };
  // Shader variants depend on the output colour space. Compile hidden
  // scenery, traffic and effects against the same target as the first lap.
  render.prepare = (world, camera) => {
    const previousTarget = gl.getRenderTarget();
    try {
      // The first concrete barrier can be more than a kilometre from
      // the grid. Compiling its shader leaves both shared maps on the
      // CPU until that first bend. Upload once, including on low quality.
      // High-quality tablets also use the offscreen target. Warm their
      // projectile and damage layouts even when sun shadows are enabled.
      const prime = tablet || gl.shadowMap.enabled;
      const block = world.getObjectByName("site-block0")?.material;
      // All sites on one track share the same pair of maps. Presets
      // without a warm-up draw still need these resident at launch.
      const steel =
        !prime &&
        world.getObjectByName("track-landmark")?.children[0]?.material;
      for (const mat of [block, steel]) {
        if (mat?.map) gl.initTexture(mat.map);
        if (mat?.normalMap) gl.initTexture(mat.normalMap);
      }
      if (prime) {
        const { width, height } = frameSize();
        resize(width, height);
        gl.setRenderTarget(target);
      }
      // A driver that never reports a finished program must not hold the
      // start forever. The first frames compile whatever is left.
      let watchdog;
      const ready = Promise.race([
        gl.compileAsync(world, camera),
        new Promise((resolve) => (watchdog = setTimeout(resolve, 30000))),
      ]).finally(() => clearTimeout(watchdog));
      // A compiled program still needs its first texture uploads and vertex
      // bindings. Prime the racing layouts before the countdown on desktop.
      return prime
        ? ready.then(() => {
            if (!tablet) residentTextures(gl, world);
            primeDraws(gl, world, camera, target, !tablet);
            if (!tablet) primeShadows(gl, world, camera, target);
          })
        : ready;
    } finally {
      gl.setRenderTarget(previousTarget);
    }
  };
  render.weather = mat.uniforms.skyVolume;
  render.vapour = mat.uniforms.clouds.value;
  return render;
}
