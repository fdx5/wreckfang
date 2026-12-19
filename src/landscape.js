import * as T from "three";
import { canopy, valleyFog } from "./vistas.js";
import { textures } from "./scenery.js";

const { sin, cos, PI } = Math;
const random = (n) => Math.abs(sin(n * 47.271 + 2.017) * 27123.456) % 1;

// Fill the gaps between road cuttings and the skyline with geometry fixed in
// world space. Measure clearance to every leg, including the other side of a hairpin.
export function foothills(track, flora) {
  const group = new T.Group();
  if (track.id === 1) return group;
  const coast = track.id === 5,
    desert = track.id === 0,
    snow = track.id === 3;
  const pos = [],
    index = [],
    tint = [];
  const bands = desert
    ? [1, 0.91, 0.77, 0.68, 0.53, 0.42, 0.393, 0.39, 0.358, 0.34, 0.336, 0]
    : [1, 0.95, 0.87, 0.81, 0.69, 0.61, 0.53, 0.47, 0.37, 0.29, 0.14, 0];
  const colors = desert
    ? [0x5c2a18, 0xbe7042]
    : snow
      ? [0x293e56, 0x95b9d6]
      : coast
        ? [0x544c3f, 0x306347]
        : [0x202d30, 0x345139];
  for (let i = 0; i < track.length; i += 36) {
    const side = random(i + 34) > 0.47 ? 1 : -1;
    if (coast && side < 0 && random(i + 5) < 0.6) continue;
    const center = track.roadside(i, side * (78 + random(i) * 108));
    let clear = Infinity;
    for (let j = 0; j < track.length; j += 6) {
      const p = track.frames[j].p;
      clear = Math.min(clear, (center.x - p.x) ** 2 + (center.z - p.z) ** 2);
    }
    const radius = Math.min(53 + random(i + 2) * 56, Math.sqrt(clear) - 27);
    if (radius < 27) continue;
    const base = coast ? -6 : snow ? -13 : -49;
    const height = coast
      ? 7 + radius * (0.13 + random(i + 31) * 0.41)
      : center.y -
        base +
        radius * (0.21 + random(i + 21) * (desert ? 0.81 : snow ? 1.17 : 0.82));
    const sides = 80;
    const skew = random(i + 18) * PI;
    for (let j = 0; j < bands.length; j++) {
      const f = j / (bands.length - 1);
      for (let k = 0; k < sides; k++) {
        const a = (k * 2 * PI) / sides;
        const cut =
          sin(5 * a + i * 0.27) +
          0.58 * sin(11 * a + skew) +
          0.31 * cos(16 * a);
        const gully = Math.abs(
          sin(13 * a + skew + 0.21 * f) +
            0.48 * cos(23 * a + i) +
            0.24 * sin(39 * a),
        );
        const relief =
          0.78 +
          0.121 * sin(3 * a + i) +
          0.097 * cut +
          0.042 * random(i * 9 + k + 17 * j) -
          0.068 * gully;
        const r = radius * bands[j] * Math.min(1, relief);
        const warp =
          0.056 * cut + 0.083 * cos(2 * a + i) + 0.046 * random(i + j + k);
        const y =
          base +
          height *
            (f + warp * (desert ? 0.51 : 1) * Math.min(1, f * 3, (1 - f) * 7));
        const luma =
          (0.56 + 0.47 * f) * (0.84 + 0.22 * cut + 0.26 * random(i + j));
        const color = new T.Color(colors[0])
          .lerp(new T.Color(colors[1]), T.MathUtils.smoothstep(f, 0.25, 0.86))
          .multiplyScalar(luma);
        pos.push(
          center.x + r * cos(a) + radius * 0.19 * f * sin(skew),
          y,
          center.z + r * sin(a) + radius * 0.18 * f * cos(skew),
        );
        tint.push(...color.toArray());
        const p = pos.length / 3 - 1,
          q = k === sides - 1 ? p - k : p + 1;
        if (j) {
          index.push(p - sides, p, q - sides);
          if (j !== bands.length - 1) index.push(q - sides, p, q);
        }
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(tint, 3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.91,
  });
  mat.customProgramCacheKey = () => "foothills-" + track.id;
  mat.onBeforeCompile = (s) => {
    s.uniforms.stone = { value: (textures.vault || textures.crag).map };
    s.uniforms.reliefMap = {
      value: (textures.vault || textures.crag).normalMap,
    };
    s.uniforms.cliff = {
      value: (snow ? textures.granite : desert ? textures.bluff : textures.crag)
        .map,
    };
    s.vertexShader =
      "varying vec3 place;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nplace=position;",
      );
    s.fragmentShader =
      "uniform sampler2D stone,cliff,reliefMap; varying vec3 place;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      vec3 w=abs(inverseTransformDirection(normalize(vNormal),viewMatrix));
      w*=w;w*=w;
      w/=max(.001,w.x+w.y+w.z);
      vec3 p=place*.048;
      vec3 erosion=texture2D(stone,vec2(dot(place.xz,vec2(.007,.009)),place.y*.017)).rgb;
      p+=erosion.gbr*.106;
      float stoneValue=dot(w,vec3(texture2D(stone,p.zy).r,texture2D(stone,p.xz).r,texture2D(stone,p.xy).r));
      float face=texture2D(stone,place.xz*.039+place.y*.042).r;
      float shelf=smoothstep(.28,.72,w.y+.41*stoneValue);
      vec2 fault=place.xz*.031+place.y*vec2(.0014,.0031);
      vec2 detail=texture2D(cliff,fault+stoneValue*.047).rg;
      float vein=texture2D(cliff,vec2(dot(place.xz,vec2(.046,.033)),place.y*.01+detail.g*.095)).r;
      float relief=smoothstep(.065,.45,detail.r*.5+vein*.71+face*.34);
      diffuseColor.rgb*=(.53+stoneValue*1.69+.66*face)*(.49+relief*1.06);
      diffuseColor.rgb+=vec3(.019,.018,.017)*shelf*relief;
      ${
        snow
          ? `diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.72,.84,.96),smoothstep(.18,.52,w.y+.46*face+.15*stoneValue+.13*relief+.061*sin(place.y*.49+vein*7.)));`
          : desert
            ? `float shale=place.y+.6*sin(place.x*.14)+1.4*sin(place.z*.077)+face*.72;
      float mineral=texture2D(stone,vec2(place.x*.013+place.z*.016,shale*.047+erosion.r*.18)).g;
      float layer=smoothstep(.04,.31,mineral+.37*stoneValue);
      diffuseColor.rgb*=mix(vec3(.53,.49,.47),vec3(1.12,1.06,.98),layer)+.13*shelf;
      diffuseColor.rgb+=shelf*vec3(.039,.026,.016);`
            : `diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.029,.095,.038)*(.24+2.3*stoneValue),shelf);
      diffuseColor.rgb*=.69+.77*smoothstep(.09,.31,face);`
      }
      ${coast ? `diffuseColor.rgb=mix(vec3(.34,.315,.224),diffuseColor.rgb,smoothstep(-3.,-.19,place.y+stoneValue));` : ""}
    `,
      );
    s.fragmentShader = s.fragmentShader.replace(
      "#include <normal_fragment_maps>",
      `
      #include <normal_fragment_maps>
      vec2 a=texture2D(reliefMap,p.zy).rg*2.-1.;
      vec2 b=texture2D(reliefMap,p.xz).rg*2.-1.;
      vec2 c=texture2D(reliefMap,p.xy).rg*2.-1.;
      vec3 crags=w.x*vec3(0.,a.y,a.x)+w.y*vec3(b.x,0.,b.y)+w.z*vec3(c,0.);
      normal=normalize(normal+mat3(viewMatrix)*crags*1.28);
      diffuseColor.rgb*=.63+.54*smoothstep(.036,.24,erosion.r+stoneValue*.24);
    `,
    );
    valleyFog(s);
  };
  group.add(new T.Mesh(geo, mat));
  canopy(group, track, pos, index, flora);
  return group;
}

// One GPU particle batch for all chimney plumes. The seed, rise and wind are in
// world space, so the exhaust stays attached when the camera looks backwards.
export function steam(scene, chimneys, clock, noise) {
  if (!chimneys.length) return;
  const quads = new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(2, 2));
  const seeds = [];
  for (const [i, origin] of chimneys.entries())
    for (let n = 0; n < 16; n++)
      seeds.push(...origin.toArray(), n / 16 + random(i));
  quads.setAttribute(
    "source",
    new T.InstancedBufferAttribute(new Float32Array(seeds), 4),
  );
  quads.instanceCount = seeds.length / 4;
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { seconds: clock, noiseMap: { value: noise } },
    vertexShader: `
      uniform float seconds;
      attribute vec4 source;
      varying vec2 coord;
      varying float alpha,phase;
      void main(){
        float t=fract(seconds*.095+source.w);
        float id=source.w*54.;
        vec3 center=source.xyz+vec3(t*t*37.+t*sin(id)*3.,t*29.,t*cos(id)*4.);
        vec4 mv=viewMatrix*vec4(center,1.);
        coord=position.xy;
        phase=t+source.w;
        float radius=1.65+t*10.;
        mv.xy+=coord*radius;
        alpha=(1.-smoothstep(135.,275.,-mv.z))*smoothstep(0.,.074,t)*(1.-t)*.33;
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader: `
      varying vec2 coord;
      varying float alpha,phase;
      uniform sampler2D noiseMap;
      void main(){
        float f=texture2D(noiseMap,.17*coord+vec2(phase*.13,-phase*.31)).r;
        float cloud=1.-smoothstep(.12,.89,dot(coord,coord)+.23-f*1.5);
        gl_FragColor=vec4(mix(vec3(.087,.064,.059),vec3(.62,.47,.35),clamp(.45+.41*coord.y+f,0.,1.)),cloud*alpha);
        #include <colorspace_fragment>
      }`,
  });
  const plumes = new T.Mesh(quads, material);
  plumes.frustumCulled = false;
  scene.add(plumes);
}
