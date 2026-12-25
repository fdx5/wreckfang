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
   float balance=clamp((.405-region)*.31,-.125,.15);
   // Keep the silhouettes of cables, cars and branches free of halos.
   float textureContrast=clamp((fine-region)*1.73+(stop-fine)*.78,-.28,.24);
   float matchLight=rangeWeight(stop-fine);
   return exp2((balance+textureContrast*matchLight)*smoothstep(.009,.062,l)
             *(1.-smoothstep(1.25,3.,l)));
 }
`;

// AgX display transform (Troy Sobotka, fitted by Benjamin Wrensch). Dye-like
// crosstalk lets saturated light travel towards white the way film does,
// instead of clipping one channel. A mild look restores mid-tone density.
export const displayCurve = `
 const mat3 rec2020=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956);
 const mat3 rec709=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);
 const mat3 inset=mat3(.856627153,.137318973,.11189821,.0951212405,.761241991,.0767994187,.0482516061,.101439037,.811302369);
 const mat3 outset=mat3(1.1271005818,-.1413297635,-.1413297635,-.1106066431,1.157823702,-.1106066431,-.0164939387,-.0164939387,1.2519364066);
 vec3 x=inset*(rec2020*max(rgb*1.62,vec3(0.)));
 x=clamp((log2(max(x,vec3(1e-10)))+12.47393)/16.5,0.,1.);
 vec3 x2=x*x,x4=x2*x2;
 x=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;
 // Print contrast around middle grey.
 x=pow(max(x,vec3(0.)),vec3(1.24));
 float density=dot(x,vec3(.2126,.7152,.0722));
 // Shape midtones in log-display space. Hold detail in the bottom
 // stops and taper chroma at the shoulder so clouds don't clip to dye.
 float mid=smoothstep(.035,.28,density)*(1.-smoothstep(.55,.94,density));
 // Increase separation around middle grey without burying dark rubber.
 float contrast=1.+.49*mid*(density-.46);
 vec3 balance=mix(vec3(.945,1.,1.057),vec3(1.022,1.006,.982),smoothstep(.18,.68,density));
 x=(density+(x-density)*mix(1.14,1.01,smoothstep(.52,.91,density)))*contrast;
 x*=mix(vec3(1.),balance,mid);
 x=outset*x;
 return clamp(rec709*pow(max(x,vec3(0.)),vec3(2.2)),vec3(0.),vec3(1.));
`;
