import { ShaderChunk } from "three";
import { tablet } from "./device.js";

// Temporal accumulation resolves several subpixel samples per pixel. Read
// textures at the detail of that finer grid instead of the raster's own.
export const crisp = (glsl) =>
  glsl
    .replace(
      /texture2D\(\s*(map|worn|earth)\s*,([^;()]+)\)/g,
      "texture2D($1,$2,-.6)",
    )
    .replace(
      /texture2D\(\s*(normalMap|earthN)\s*,([^;()]+)\)/g,
      "texture2D($1,$2,-.45)",
    );
let done = false;
export function crispMaps() {
  if (done) return;
  done = true;
  for (const key of ["map_fragment", "normal_fragment_maps"])
    ShaderChunk[key] = crisp(ShaderChunk[key]);
}
export function farHaze() {
  // Ridges a mile away keep their shape in the haze. A far stretch of deck or
  // woodland in front of them must not turn into a flat cut-out.
  const fog = "gl_FragColor.rgb = mix(";
  if (ShaderChunk.fog_fragment.includes("320., 800.")) return;
  ShaderChunk.fog_fragment = ShaderChunk.fog_fragment.replace(
    fog,
    "fogFactor *= 1. - .3 * smoothstep( 320., 800., vFogDepth );\n\t" + fog,
  );
}

// Frame counter for the coverage grain, or zero without accumulation.
export const grain = { value: 0 };
// The HDR target holds one sample, so a leaf edge is either drawn or not.
// Compare its opacity with a threshold that changes per pixel and frame.
// Temporal accumulation turns the share of frames drawn into coverage.
export function softFoliage(material) {
  if (tablet) return material;
  const before = material.onBeforeCompile,
    key = material.customProgramCacheKey();
  material.alphaToCoverage = false;
  material.customProgramCacheKey = () => key + "-soft";
  material.onBeforeCompile = (s, gl) => {
    before.call(material, s, gl);
    s.uniforms.grain = grain;
    s.fragmentShader =
      "uniform float grain;\n" +
      s.fragmentShader.replace(
        "#include <alphatest_fragment>",
        `
     {
       float limit=alphaTest;
       #ifdef USE_MAP
       if(grain>0.){
         vec2 px=vMapUv*vec2(textureSize(map,0));
         float footprint=.5*log2(max(1e-8,max(dot(dFdx(px),dFdx(px)),dot(dFdy(px),dFdy(px)))));
         vec2 q=gl_FragCoord.xy+5.588238*mod(grain,64.);
         float dither=fract(52.9829189*fract(dot(q,vec2(.06711056,.00583715))));
         limit=mix(limit,.07+.8*dither,smoothstep(-1.,1.,footprint));
       }
       #endif
       if(diffuseColor.a<limit)discard;
     }
    `,
      );
  };
  return material;
}
