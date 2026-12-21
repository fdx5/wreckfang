import * as T from "three";

// Retain two exposure references in stops, on the GPU. The slower one
// bounds the fast response, so neither a tunnel nor a flash changes the
// apparent time of day. The bloom pyramid already contains log light.
export function eyeAdaptation(pyramid) {
  const targets = Array.from(
    { length: 2 },
    () =>
      new T.WebGLRenderTarget(1, 1, {
        type: T.HalfFloatType,
        depthBuffer: false,
        minFilter: T.NearestFilter,
        magFilter: T.NearestFilter,
      }),
  );
  const uniforms = {
    light: { value: pyramid },
    prior: { value: null },
    elapsed: { value: 0 },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `
    uniform sampler2D light,prior;
    uniform float elapsed;
    void main(){
      float lod=max(0.,log2(float(textureSize(light,0).y))-3.3);
      // Average the approach to the next bend. Clamp each zone relative
      // to the surrounding frame before weighting the centre of the road.
      float wide=textureLod(light,vec2(.5),16.).a;
      float lane=0.;
      for(int j=-1;j<=1;j++)for(int i=-2;i<=2;i++){
        vec2 p=vec2(.5,.51)+vec2(float(i)*.119,float(j)*.113);
        float w=(3.-abs(float(i)))*(2.-abs(float(j)));
        float l=textureLod(light,p,lod).a;
        lane+=w*clamp(l,wide-.24,wide+.18);
      }
      float target=clamp((.394-mix(wide,lane/36.,.54))*2.76,-.51,.92);
      vec2 ev=vec2(target);
      if(elapsed>0.){
        vec2 old=texelFetch(prior,ivec2(0),0).rg;
        float slow=mix(old.g,target,1.-exp(-elapsed*.45));
        // Entering full sun is faster than adjusting to darkness.
        float fast=mix(old.r,target,1.-exp(-elapsed*(target<old.r?6.8:2.45)));
        ev=vec2(clamp(fast,slow-.48,slow+.39),slow);
      }
      gl_FragColor=vec4(ev,wide,1.);
    }`,
  });
  const layer = new T.Scene();
  layer.add(new T.Mesh(new T.PlaneGeometry(2, 2), material));
  let next = 0;
  return (gl, camera, dt) => {
    uniforms.prior.value = targets[1 - next].texture;
    uniforms.elapsed.value = dt > 0 && dt < 0.2 ? dt : 0;
    const output = targets[next];
    gl.setRenderTarget(output);
    gl.render(layer, camera);
    next = 1 - next;
    return output.texture;
  };
}

// Separate large illumination changes from fine texture. The coarse
// estimate uses four spatial taps with a range weight in log luminance.
// Sample the existing mip chain instead of building a full bilateral grid.
export const localExposure = `
 float rangeWeight(float x){return 1./(1.+x*x*78.);}
 float sceneGain(vec2 uv,vec3 color,float level){
   float l=dot(max(color,vec3(0.)),vec3(.2126,.7152,.0722));
   float stop=log2(1.+64.*min(l,1.5))/7.;
   float fine=textureLod(brightMap,uv,max(0.,level-2.45)).a;
   vec2 r=vec2(.016,.029);
   vec4 taps=vec4(textureLod(brightMap,uv+r,level).a,
                  textureLod(brightMap,uv-r,level).a,
                  textureLod(brightMap,uv+vec2(-r.x,r.y),level).a,
                  textureLod(brightMap,uv+vec2(r.x,-r.y),level).a);
   vec4 delta=taps-fine;
   vec4 weight=1./(1.+delta*delta*78.);
   float base=(dot(weight,taps)+fine*.58)/(.58+dot(weight,vec4(1.)));
   float region=mix(base,dot(taps,vec4(.25)),.34);
   float balance=clamp((.405-region)*.92,-.32,.32);
   // Keep the silhouettes of cables, cars and branches free of halos.
   float textureContrast=clamp((fine-region)*2.04+(stop-fine)*1.23,-.34,.33);
   float matchLight=rangeWeight(stop-fine);
   return exp2((balance+textureContrast*matchLight)*smoothstep(.009,.062,l)
             *(1.-smoothstep(1.25,3.,l)));
 }
`;

// Linear middle section with a power toe and a smooth highlight roll-off.
// Compress chroma along the line to equal-luminance grey, using one scale
// for all three channels to preserve hue as a colour approaches gamut.
export const displayCurve = `
 vec3 raw=max(rgb,vec3(0.));
 float lum=dot(raw,vec3(.2126,.7152,.0722));
 float peak=max(max(raw.r,raw.g),raw.b);
 float saturated=smoothstep(.33,.75,(peak-lum)/max(.001,peak));
 float x=1.63*mix(lum,peak,.21+.43*saturated);
 float toe=.198;
 float slope=1.31;
 float middle=toe+(x-toe)*slope;
 float t=max(0.,middle-.46);
 // Retain separation between black rubber and painted trim. Fade to
 // the midtone slope with a continuous tangent at the toe.
 float foot=clamp(x/toe,0.,1.);
 float mapped=x<toe?x*(1.-(slope-1.)*(1.-foot)):
                      min(middle,.46)+.54*t/(.54+t);
 vec3 film=raw*(mapped*1.63/max(.00001,x));
 float grey=dot(film,vec3(.2126,.7152,.0722));
 vec3 chroma=(film-grey)*(.98-.28*smoothstep(.83,3.65,peak));
 float span=max(max(chroma.r,chroma.g),chroma.b);
 float room=max(.00001,1.-grey);
 float over=max(0.,span-.77*room);
 float safe=.77*room+.23*room*over/(.23*room+over);
 return vec3(grey+.00036)+chroma*min(1.,safe/max(span,.00001));
`;
