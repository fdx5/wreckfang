import { trafficEmission } from "./traffic-lamps.js";
import * as T from "three";
import { handheld, webkit } from "./device.js";
import { fracturePattern } from "./glazing.js";

// Modelled road vehicles with cabins, lamp units and separate wheels. The
// tools in scripts/motors merge each source model into one mesh, one colour
// chart and one finish chart (normal in RG, roughness and metal in B), with
// ambient occlusion baked in Blender. Sources are listed in ART.md.
const extent = 7;
const magic = 0x54454c46;

// Fetch the remaining bodies one at a time while the menu is open.
// Phones and tablets fetch only the traffic of the chosen race: all of it is
// about 22 MB to download and far more once decoded.
export async function warmMotors(compact) {
  if (handheld || compact) return;
  for (const key of new Set(Object.values(garage).map(([key]) => key)))
    await parkMotor(key);
}

// Traffic model -> body and coat. "paint" is linear-friendly sRGB hex.
export const garage = {
  Metro: ["ace", 0xf0b41c],
  Linea: ["kiri", 0x9fb0bd],
  Crest: ["negotiator", 0x18222f],
  Comet: ["sigil", 0x6f1a20],
  Parcel: ["riverside", 0x3d6469],
  "City Cab": ["fairhaven", 0xf0a005],
  Kite: ["placeholder", 0x1c5a9c],
  Volt: ["kiri86", 0xd9d9d4],
  Veloce: ["goblin", 0xc41d12],
  Aria: ["goblin", 0xe0a516],
  Sprint: ["doutrive", 0x1d5248],
  Meteor: ["goblin", 0x2c2b52],
  Atlas: ["urban", 0xd5d1c4],
  Nomad: ["urban", 0x9c3f18],
  Ranger: ["bokaroo", 0x5d6238],
  Summit: ["bokaroo", 0x1f2f33],
  Trail: ["lightbody", 0x7d1a20],
  Field: ["conquer", 0xa9b1b4],
  Voyager: ["shvan", 0x2b4762],
  Transit: ["shvan", 0xdcdad0],
  Shuttle: ["van", 0xffffff],
  "City 32": ["town", 0xffffff],
  Horizon: ["ecoline", 0x2a4f86],
  Aggregate: ["dump", 0xc9700c],
  Batch: ["mixer", 0xd8d5c8],
  Freight: ["lct95", 0x24508a],
  Fuel: ["tanker", 0xffffff],
  Recovery: ["lct07", 0xc98d14],
  Rescue: ["ambulance", 0xffffff],
  Lift: ["armored", 0x3a444c],
};

export function unpackMotor(data) {
  const [tag, count, near, glass, far, axles, wide] = new Uint32Array(
    data,
    0,
    7,
  );
  if (tag !== magic) throw Error("Unknown vehicle mesh");
  const radius = new Float32Array(data, 28, 1)[0];
  let at = 32;
  const pivots = new Float32Array(data, at, axles * 3);
  at += axles * 12;
  const packed = new Int16Array(data, at, count * 4);
  at += count * 8;
  const misc = new Int8Array(data, at, count * 4);
  at += count * 4;
  const uv = new Uint16Array(data, at, count * 2);
  at += count * 4;
  const indices = new (wide ? Uint32Array : Uint16Array)(
    data,
    at,
    near + glass + far,
  );
  const position = new Float32Array(count * 3);
  const axle = new Float32Array(count * 3);
  const finish = new Uint8Array(count * 2);
  for (let i = 0; i < count; i++) {
    for (let c = 0; c < 3; c++) {
      position[3 * i + c] = (packed[4 * i + c] / 32767) * extent;
      axle[3 * i + c] = pivots[3 * misc[4 * i + 3] + c];
    }
    finish[2 * i] = packed[4 * i + 3] >> 8;
    finish[2 * i + 1] = packed[4 * i + 3] & 255;
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.BufferAttribute(position, 3));
  geo.setAttribute("skin", geo.attributes.position);
  const facing = new T.InterleavedBuffer(misc, 4);
  geo.setAttribute(
    "normal",
    new T.InterleavedBufferAttribute(facing, 3, 0, true),
  );
  geo.setAttribute("uv", new T.BufferAttribute(uv, 2, true));
  geo.setAttribute("axle", new T.BufferAttribute(axle, 3));
  geo.setAttribute("motor", new T.BufferAttribute(finish, 2));
  geo.setIndex(new T.BufferAttribute(indices, 1));
  geo.userData = { near, glass, distant: far, radius };
  geo.setDrawRange(0, near);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

const mirror = (url) => url.replace("cdn.jsdelivr.net", "fastly.jsdelivr.net");
const file = (name) => new URL(`./motors/${name}`, import.meta.url).href;

// Road traffic covers few pixels on a hand-held screen, so its charts are
// halved there to a quarter of the memory. The eight race cars keep the full
// charts on every device, and a desktop never reduces anything.
const sharp = new Set();
export const keepSharp = (keys) => keys.forEach((key) => sharp.add(key));
function halved(image) {
  if (image.width < 2048) return image;
  const canvas = document.createElement("canvas");
  canvas.width = image.width / 2;
  canvas.height = image.height / 2;
  const c = canvas.getContext("2d");
  c.imageSmoothingQuality = "high";
  c.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close?.();
  return canvas;
}

async function chart(name, colour, full) {
  const loader = new T.ImageBitmapLoader();
  loader.setOptions({ premultiplyAlpha: "none", colorSpaceConversion: "none" });
  const url = file(name);
  // Safari can refuse to turn an AVIF into a bitmap that it shows happily as
  // an ordinary picture.
  const picture = () => new T.ImageLoader().loadAsync(url);
  const image = await (webkit
    ? picture()
    : loader
        .loadAsync(url)
        .catch(() => loader.loadAsync(mirror(url)))
        .catch(picture));
  const map = new T.Texture(handheld && !full ? halved(image) : image);
  map.flipY = false;
  map.anisotropy = handheld && !full ? 4 : 8;
  if (colour) map.colorSpace = T.SRGBColorSpace;
  map.needsUpdate = true;
  return map;
}

const parked = new Map();
export function parkMotor(key) {
  if (!parked.has(key))
    parked.set(
      key,
      Promise.all([
        fetch(file(`fleet-${key}.bin`))
          .then((r) => (r.ok ? r : Promise.reject(Error("" + r.status))))
          .catch(() => fetch(mirror(file(`fleet-${key}.bin`))))
          .then((r) => {
            if (!r.ok) throw Error("Vehicle " + key + " " + r.status);
            return r.arrayBuffer();
          }),
        chart(`fleet-${key}-color.avif`, true, sharp.has(key)),
        chart(`fleet-${key}-finish.avif`, false, sharp.has(key)),
      ])
        .then(([data, map, finishMap]) => ({
          geo: unpackMotor(data),
          map,
          finishMap,
        }))
        .catch((error) => {
          parked.delete(key);
          console.warn("Using compact vehicle", key, error);
          return null;
        }),
    );
  return parked.get(key);
}

// Resolve every body used by a race. A slow connection keeps the built-in
// coachwork rather than holding the grid.
export async function collectMotors(specs, compact = false, patience = 9000) {
  if (compact) return new Map();
  const bodies = new Map();
  const wait = new Promise((done) => setTimeout(done, patience));
  await Promise.race([
    wait,
    Promise.all(
      specs.map(async ({ name }) => {
        const [key, coat] = garage[name];
        const body = await parkMotor(key);
        if (body) bodies.set(name, { ...body, coat });
      }),
    ),
  ]);
  return new Map(bodies);
}

const motion = `
  attribute vec3 axle;
  attribute vec2 motor;
  uniform vec4 dynamic;
  varying float kind;
  varying float cavity;
  vec3 animatePart(vec3 v,float point){
    if(axle.x<.5)return v;
    vec3 center=vec3(0.,axle.yz)*point;
    bool drum=axle.x>1.5;
    float angle=drum?dynamic.y:-dynamic.x;
    // The mixer barrel leans back eleven degrees; wheels spin about x.
    vec3 dir=drum?vec3(0.,.1889,.982):vec3(1.,0.,0.);
    vec3 q=v-center;
    return center+q*cos(angle)+cross(dir,q)*sin(angle)+dir*dot(dir,q)*(1.-cos(angle));
  }
`;

function animate(s, state) {
  s.uniforms.dynamic = { value: state };
  s.vertexShader =
    motion +
    s.vertexShader
      .replace(
        "#include <beginnormal_vertex>",
        `#include <beginnormal_vertex>
        objectNormal=animatePart(objectNormal,0.);`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        kind=motor.x;cavity=motor.y/255.;
        transformed=animatePart(transformed,1.);`,
      );
}

const dither = `
  if(opacity<.999 && fract(dot(floor(gl_FragCoord.xy),vec2(.75487766,.56984029)))>opacity)discard;
`;

// One opaque material covers lacquer, moulded trim, rubber, bright metal and
// lamp units; surface ids choose how the two charts are read.
export function lacquer(
  { map, finishMap, coat },
  probe,
  state,
  race = false,
  traffic,
) {
  const mat = new T.MeshPhysicalMaterial({
    map,
    side: T.DoubleSide,
    clearcoat: 1,
    clearcoatRoughness: 0.035,
    metalness: 0.12,
    roughness: 0.34,
    vertexColors: race,
  });
  mat.onBeforeCompile = (s) => {
    animate(s, state);
    if (traffic) {
      s.uniforms.frontHousing = { value: traffic.lenses[0] };
      s.uniforms.rearHousing = { value: traffic.lenses[1] };
      s.uniforms.lampVoltage = { value: traffic.power };
    }
    s.uniforms.finishMap = { value: finishMap };
    s.uniforms.localMap = { value: probe.texture };
    s.uniforms.localMix = probe.weight;
    s.uniforms.coat = { value: new T.Color(coat) };
    s.fragmentShader =
      `
      varying float kind;
      varying float cavity;
      uniform vec4 dynamic;
      uniform vec3 coat;
      ${traffic ? "uniform vec4 frontHousing,rearHousing,lampVoltage;" : ""}
      uniform sampler2D finishMap;
      uniform samplerCube localMap;
      uniform float localMix;
      float roadFilm=0.;
      vec3 finishTexel;
      // Screen-space cotangent frame. The charts carry no vertex tangents.
      vec3 chartNormal(vec3 n,vec3 eye,vec2 uv,vec2 slope){
        vec3 dx=dFdx(eye),dy=dFdy(eye);
        vec2 ux=dFdx(uv),uy=dFdy(uv);
        vec3 px=cross(dy,n),py=cross(n,dx);
        vec3 t=px*ux.x+py*uy.x,b=px*ux.y+py*uy.y;
        float size=max(dot(t,t),dot(b,b));
        if(size<1e-14)return n;
        return normalize(n+(t*slope.x+b*slope.y)/sqrt(size));
      }
    ` +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
          ${dither}
          #include <map_fragment>
          bool coated=kind<.5||abs(kind-10.)<.5;
          bool pane=abs(kind-2.)<.5, lamp=kind>4.5&&kind<6.5;
          finishTexel=texture2D(finishMap,vMapUv).rgb;
          bool alloy=finishTexel.b>.5,carbon=kind>11.5;
          float weave=0.;
          if(kind<.5)diffuseColor.rgb=coat;
          else if(kind>11.5){
            // Twill carbon under satin lacquer. The tows run diagonally and
            // each crossing turns the fibres a quarter turn to the light.
            vec2 cloth=vec2(panel.x+.64*panel.z,panel.y-.58*panel.z);
            vec2 tow=vec2(cloth.x+cloth.y,cloth.x-cloth.y)*58.;
            float near=1.-smoothstep(.3,1.1,length(fwidth(tow)));
            float over=step(2.,mod(floor(tow.x)+floor(tow.y),4.));
            vec2 thread=fract(tow);
            float strand=mix(thread.x,thread.y,over);
            float round=4.*strand*(1.-strand);
            weave=mix(.5,mix(.18,1.,over)*(.45+.55*round),near);
            diffuseColor.rgb=vec3(.021,.023,.026)*(.45+1.25*weave);
            finishTexel=vec3(.502,.502,.17+.06*(1.-weave));
          }
          else if(kind>10.5){diffuseColor.rgb=vec3(.56,.57,.58);finishTexel=vec3(.502,.502,.62);alloy=true;}
          else if(kind>9.5){
            // Painted bodies drawn into a chart: tint only the pale base coat.
            float low=min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
            float high=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
            diffuseColor.rgb=mix(diffuseColor.rgb,coat*high*1.35,smoothstep(.32,.5,low)*(1.-smoothstep(.08,.2,high-low)));
          }
          if(coated){
            // Keep the automotive colour below any race graphics.
          }
          if(coated){
            // Light crosses the binder twice, so saturated pigments read
            // deeper than their swatch while whites and greys stay put.
            vec3 swatch=sqrt(max(diffuseColor.rgb,vec3(0.)));
            float chroma=max(swatch.r,max(swatch.g,swatch.b))-min(swatch.r,min(swatch.g,swatch.b));
            diffuseColor.rgb*=mix(vec3(1.),.12+.68*swatch*swatch,smoothstep(.06,.4,chroma));
          }
          if(pane)diffuseColor.rgb=vec3(.012,.016,.017);
          if(kind>5.5&&kind<6.5){
            // Unpainted tail lenses in the source charts become red plastic.
            float low=min(diffuseColor.g,diffuseColor.b);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.012,.01),smoothstep(.55,.75,low));
          }
        `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
          float roughnessFactor=max(.05,alloy?finishTexel.b*2.-1.:finishTexel.b*2.);
          if(coated){
            // Road film gathers behind the wheels and along the sills.
            float streak=.55+.45*sin(panel.z*2.3+panel.y*5.+1.7*sin(panel.z*5.1));
            roadFilm=clamp((1.-smoothstep(.22,.92,panel.y))*streak,0.,1.);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.13,.118,.1),.42*roadFilm);
            roughnessFactor=roughness+.4*roadFilm;
          }
          if(abs(kind-4.)<.5)roughnessFactor=max(.74,roughnessFactor);
          if(pane)roughnessFactor=.05;
        `,
        )
        .replace(
          "#include <metalnessmap_fragment>",
          `float metalnessFactor=coated?metalness:alloy&&!pane?.86:0.;`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
          #include <normal_fragment_maps>
          if(!coated&&!pane)normal=chartNormal(normal,-vViewPosition,vMapUv,(finishTexel.rg-.502)*vec2(2.,-2.));
        `,
        )
        .replace(
          "#include <lights_physical_fragment>",
          `
          #include <lights_physical_fragment>
          // Pigment sits under lacquer of a similar index, so only the top
          // surface keeps a dielectric highlight.
          if(coated){material.specularColor*=.3;material.specularF90*=.18;}
          material.clearcoat=coated?1.-.8*roadFilm:lamp||pane?1.:carbon?.8:0.;
        `,
        )
        .replace(
          "#include <aomap_fragment>",
          `
          // Baked contact shading: panel gaps, arches, grille and cabin.
          float shade=mix(cavity,1.,.12);
          reflectedLight.indirectDiffuse*=shade;
          reflectedLight.directDiffuse*=mix(smoothstep(0.,.45,cavity),1.,.35);
          float specShade=smoothstep(.02,.62,cavity);
          reflectedLight.indirectSpecular*=specShade;
          // The live probe below replaces most of the static sky reflection.
          clearcoatSpecularIndirect*=specShade*(1.-.8*localMix);
        `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
          if(coated||pane||lamp||alloy||carbon){
            vec3 eye=normalize(vViewPosition);
            vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
            float facing=min(1.,abs(dot(eye,normal)));
            float edge=pow(1.-facing,5.);
            float blur=carbon?1.3:coated?.1+2.4*roadFilm:pane||lamp?.2:1.4+3.*roughnessFactor;
            vec3 env=min(textureLod(localMap,ray,blur).rgb,vec3(6.));
            if(coated){
              // Lacquer shows the bright sky and the dark ground as separate
              // shapes. Without that contrast it turns to milk over the pigment.
              float glow=max(env.r,max(env.g,env.b));
              env*=mix(.42,1.12,smoothstep(.3,1.5,glow));
              // Light scattered inside a saturated base coat keeps its hue.
              float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
              vec3 hue=diffuseColor.rgb/max(.02,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));
              float vivid=1.-min(hue.r,min(hue.g,hue.b));
              float shine=smoothstep(.75,2.2,grey);
              outgoingLight=mix(outgoingLight,outgoingLight*mix(vec3(1.),hue,.72)*1.1,vivid*(1.-shine));
            }
            float amount=coated?.05+.72*edge:alloy&&!lamp?.0:.05+.75*edge;
            amount*=smoothstep(.04,.6,cavity)*(1.-.85*roadFilm);
            outgoingLight=mix(outgoingLight,env,amount*localMix);
          }
          if(coated)outgoingLight*=mix(1.,.62,1.-smoothstep(.16,.7,panel.y));
          ${
            traffic
              ? trafficEmission
              : `          if(lamp){
            float lit=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b));
            // Filament and LED zones are the bright texels of the lens chart.
            vec3 glow=kind<5.5
              ?mix(vec3(1.,.93,.82),diffuseColor.rgb,.4)*smoothstep(.12,.55,lit)*3.1
              :diffuseColor.rgb*vec3(1.35,.8,.8)*dynamic.w*1.5;
            outgoingLight+=glow*dynamic.z;
          }
`
          }
          outgoingLight*=.22+.78*dynamic.z;
          #include <opaque_fragment>
        `,
        );
  };
  mat.userData.motor = true;
  mat.customProgramCacheKey = () =>
    traffic ? "traffic-lacquer" : "motor-lacquer";
  return mat;
}

// Tinted safety glass over the modelled cabin.
export function glazing(probe, state) {
  const mat = new T.MeshPhysicalMaterial({
    color: 0x0b100f,
    side: T.DoubleSide,
    roughness: 0.04,
    metalness: 0,
    transparent: true,
    depthWrite: false,
  });
  mat.onBeforeCompile = (s) => {
    animate(s, state);
    s.uniforms.localMap = { value: probe.texture };
    s.uniforms.localMix = probe.weight;
    s.fragmentShader =
      `
      varying float kind;
      varying float cavity;
      uniform vec4 dynamic;
      uniform samplerCube localMap;
      uniform float localMix;
      ${fracturePattern}
    ` +
      s.fragmentShader.replace("#include <map_fragment>", dither).replace(
        "#include <opaque_fragment>",
        `
          vec3 eye=normalize(vViewPosition);
          vec3 ray=inverseTransformDirection(reflect(-eye,normal),viewMatrix);
          float edge=pow(1.-min(1.,abs(dot(eye,normal))),5.);
          float mirrorShare=.07+.86*edge;
          vec3 env=min(textureLod(localMap,ray,.2).rgb,vec3(6.));
          outgoingLight=mix(outgoingLight,env*mirrorShare,localMix);
          diffuseColor.a=clamp(.42+mirrorShare,0.,1.);
          outgoingLight*=.22+.78*dynamic.z;
          #include <opaque_fragment>
          gl_FragColor.a=diffuseColor.a;
        `,
      );
  };
  mat.userData.motor = true;
  mat.customProgramCacheKey = () => "motor-glazing";
  return mat;
}
