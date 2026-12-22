import * as T from "three";

// Wind moves an entire volume through the world. Bake the extinction of
// sunlight from the top down, reusing the slice immediately above. The
// ground, distant ridges and reflected sky share this transmission field.
const span = 2350,
  base = 456,
  thickness = 122,
  layers = 20;
const smooth = (v) => {
  v = Math.max(0, Math.min(1, v));
  return v * v * (3 - 2 * v);
};
export function cloudDeck(noise, sun, course) {
  const { data: n, width: size } = noise.image;
  const mask = size - 1;
  const area = size * size;
  const voxels = new Uint8Array(2 * area * layers);
  const limit = [0.528, 0.518, 0.427, 0.504, 0.512, 0.557][course];
  const stride = thickness / layers;
  const up = Math.max(0.14, sun.y);
  const dx = (sun.x * stride * size) / (span * up),
    dy = (sun.z * stride * size) / (span * up);
  const tx = Math.floor(dx),
    ty = Math.floor(dy),
    fx = dx - tx,
    fy = dy - ty;
  const extinction = stride / (up * 47);
  const attenuation = Float32Array.from({ length: 256 }, (_, i) =>
    Math.exp((-extinction * i) / 255),
  );
  // A periodic stack of advected noise at three scales. Carve channels
  // near the base, build rounded crowns, and shear them downwind.
  for (let k = layers - 1; k >= 0; k--) {
    const h = (k + 0.5) / layers;
    const profile =
      0.108 * (h - 0.3) ** 2 + 0.15 * h ** 4 + 0.067 * (1 - smooth(h * 5));
    const fade = smooth(8 * h) * smooth((1 - h) * 7);
    const wind = Math.round(h * 5);
    for (let y = 0; y < size; y++) {
      const row = y * size;
      const coarse = ((y - wind) & mask) * size;
      const upper = ((y + ty) & mask) * size,
        lower = ((y + ty + 1) & mask) * size;
      const lightBase = 2 * (k + 1) * area + 1;
      for (let x = 0; x < size; x++) {
        const i = 2 * (k * area + row + x);
        const mass = n[coarse + ((x + wind) & mask)];
        const fold =
          n[((x * 3 + y + k) & mask) + ((y * 3 - x + 47) & mask) * size];
        const chip =
          n[
            ((x * 9 + y * 2 + 117 - k) & mask) +
              ((y * 9 - x * 2 + k * 2) & mask) * size
          ];
        const v = (0.78 * mass + 0.22 * fold + 0.19 * (chip - 125)) / 255;
        const density = Math.round(
          255 * fade * smooth((v - limit - profile) / 0.14),
        );
        let previous = 255;
        if (k < layers - 1) {
          const a = lightBase + 2 * ((x + tx) & mask),
            b = lightBase + 2 * ((x + tx + 1) & mask);
          previous =
            (voxels[a + 2 * upper] * (1 - fx) + voxels[b + 2 * upper] * fx) *
              (1 - fy) +
            (voxels[a + 2 * lower] * (1 - fx) + voxels[b + 2 * lower] * fx) *
              fy;
        }
        voxels[i] = density;
        voxels[i + 1] = Math.round(previous * attenuation[density]);
      }
    }
  }
  const t = new T.Data3DTexture(voxels, size, size, layers);
  t.format = T.RGFormat;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.minFilter = t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  return t;
}

export const skyField = `
 uniform highp sampler3D skyVolume;
 const float skyBase=${base}.;
 const float skyThickness=${thickness}.;
 const float skySpan=${span}.;
 vec2 windUV(vec2 p,float t){return (p+vec2(6.2,2.3)*t)/skySpan;}
 float sunOpening(vec3 p,vec3 sunDir,float t){
    float h=clamp((p.y-skyBase)/skyThickness,0.,1.);
    vec2 hit=p.xz+max(0.,skyBase-p.y)*sunDir.xz/max(.14,sunDir.y);
    return textureLod(skyVolume,vec3(windUV(hit,t),h),0.).g;
 }
`;

export const cloudSky =
  skyField +
  `
 uniform float cloudTime;
 uniform sampler2D turbulence;
 vec3 atmosphere(vec3 clear,vec3 d){
   if(d.y<=.016)return clear;
   float cosine=max(dot(axis,d),0.);
   float phase=1./(1.+17.*(1.-cosine));
   float dusk=1.-smoothstep(.5,1.5,band);
   vec3 sunColor=mix(vec3(1.,.949,.861),vec3(1.28,.723,.365),dusk);
   // Distant cloud detail vanishes into the photographic horizon.
   // Fade the forward halo separately so the sun has no horizontal seam.
   vec3 halo=sunColor*.096*phase*smoothstep(.016,.055,d.y);
   if(d.y<=.055)return clear+halo;
   float forward=pow(cosine,7.);
   float overcast=band==2.?1.:0.;
   vec3 ambient=mix(vec3(.179,.252,.367),vec3(.215,.153,.149),dusk);
   float dy=max(.078,d.y);
   vec2 march=d.xz/dy;
   vec2 start=windUV(cameraPosition.xz+march*(skyBase-cameraPosition.y),cloudTime);
   vec2 travel=march*skyThickness/skySpan;
   float absorption=skyThickness/(16.*dy*47.);
   float tr=1.;
   vec3 radiant=vec3(0.);
   // Stagger the sample origins across pixels to break up flat bands
   // on grazing rays. Keep the phase fixed in the reflection captures.
   float j=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   for(int i=0;i<16;i++){
      float h=(float(i)+j)/16.;
      vec2 q=start+h*travel;
      vec2 field=textureLod(skyVolume,vec3(q,h),0.).rg;
      if(field.r<.002)continue;
      float curl=textureLod(turbulence,q*22.+vec2(h*.12,cloudTime*.004),0.).r;
      float mass=max(0.,field.r+(curl-.48)*min(.89,3.*field.r));
      float alpha=1.-exp(-mass*absorption);
      // Sunlight passes through the thin windward fringe. Shade the
      // dense base with cool diffuse light from the surrounding sky.
      float scatter=.31*sqrt(field.g)+.69*field.g;
      float fringe=max(0.,1.-mass)*field.g;
      float rim=phase*(.41+2.76*scatter)*(1.-.67*mass)+fringe*(.16+.42*forward);
      vec3 light=ambient*(.68+.92*h+.19*fringe)+sunColor*(scatter*(.57+.54*forward)+rim);
      radiant+=tr*alpha*light;
      tr*=1.-alpha;
      if(tr<.015)break;
   }
   float horizon=smoothstep(.055,.19,d.y);
   vec3 air=mix(haze,clear,.62)+sunColor*(.28*phase+.044*forward);
   float weight=mix(.74,.66,dusk)*horizon;
   vec3 cumulus=mix(air,radiant/max(.001,1.-tr),horizon)*(1.-.46*overcast);
   // Preserve the panorama in gaps and soften the low horizon. Keep the
   // solar disc bright enough to drive the existing lens glare.
   vec3 color=mix(clear,cumulus,(1.-tr)*weight);
   return color+halo*(1.-.84*(1.-tr)*horizon);
 }
`;
