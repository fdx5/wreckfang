import { escarpment } from "./escarpment.js";
import { valleyFog } from "./valley-fog.js";
import { textureAsset, binaryAsset } from "./assets.js";
import { closeRock, rockMaterial } from "./rock-shell.js";
import { dense, denseRock, largeCharts, rockCharts } from "./rocks.js";
import { tablet, safeMode } from "./device.js";
import indices from "./rock-indices.js";
import * as T from "three";
import { caves } from "./race.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
export const textures = {},
  scans = {};
export const environment = {};
const distant = {};
// The sun sees layer 0 plus this layer. Keep the full surface in the
// main view and reuse the reduced indices for the depth-only pass.
export const shadowLayer = 3;
export function setSceneryDetail(mesh, near, shadows, close = false) {
  const { lod } = mesh.userData;
  mesh.geometry = near ? (close && lod.dense) || lod.near : lod.far;
  mesh.castShadow = false;
  let caster = mesh.userData.caster;
  if (near && shadows && !caster) {
    caster = new T.InstancedMesh(
      lod.shadow || lod.far,
      mesh.material,
      mesh.instanceMatrix.count,
    );
    caster.instanceMatrix = mesh.instanceMatrix;
    if (mesh.boundingSphere)
      caster.boundingSphere = mesh.boundingSphere.clone();
    caster.layers.set(shadowLayer);
    caster.userData.skipProbe = true;
    caster.castShadow = true;
    mesh.add(caster);
    mesh.userData.caster = caster;
  }
  if (caster) caster.visible = near && shadows;
}

export function reducedRock(key, geometry) {
  const bytes = Uint8Array.from(atob(indices[key]), (c) => c.charCodeAt(0));
  const low = new T.BufferGeometry();
  for (const [name, attr] of Object.entries(geometry.attributes))
    low.setAttribute(name, attr);
  low.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer), 1));
  return low;
}
const base = "surface/";
export function largeSurfaces(renderer) {
  return (
    !tablet &&
    !safeMode &&
    renderer.capabilities.maxTextureSize >= 8192 &&
    !matchMedia("(pointer:coarse)").matches
  );
}

// Runs beside the course downloads. A failure keeps the compact mesh or the
// 2K charts of that rock, never a mixed colour and normal pair.
let upgrade;
export function denseScenery(renderer) {
  return (upgrade ??= Promise.all([
    ...["crag", "bluff", "granite"].map((key) =>
      denseRock(key, scans[key].userData.origin),
    ),
    ...(largeCharts(renderer) ? ["crag", "bluff"] : []).map(async (key) => {
      try {
        const charts = await rockCharts(key);
        textures[key].map.dispose();
        textures[key].normalMap.dispose();
        Object.assign(textures[key], charts);
      } catch (error) {
        console.warn("Using 2K rock charts", key, error);
      }
    }),
  ]));
}

// Garage lighting must be ready for its one-shot reflection capture.
// The rock meshes and asphalt maps can load independently of this HDR.
export async function loadEnvironment() {
  if (environment.hdr) return;
  const hdr = await textureAsset(new HDRLoader(), base + "speedway.hdr");
  hdr.mapping = T.EquirectangularReflectionMapping;
  environment.hdr = hdr;
}
export async function scenery(large) {
  const loader = new T.TextureLoader();
  // Keep the 1K scans as a low-memory and network fallback. New scans
  // share the UVs and orientation of their matching mesh, including ARM.
  function surface(file, key, normal) {
    const fallback = () => textureAsset(loader, base + file);
    if (!large || !key) return fallback();
    const name = key + (normal ? "-nor_gl" : "-diff");
    const url = new URL(`./scans/${name}.webp`, import.meta.url).href;
    return loader.loadAsync(url).catch(fallback);
  }
  await Promise.all([
    loadEnvironment(),
    ...(tablet
      ? ["rocks_ground_05", "gravel"]
      : ["muddy_tracks", "rocks_ground_05", "gravel"]
    ).map(async (key) => {
      const [map, normalMap] = await Promise.all(
        ["Diffuse", "nor_gl"].map(async (part) => {
          const t = await surface(
            key + "_" + part + ".webp",
            key === "rocks_ground_05" ? "ground" : null,
            part === "nor_gl",
          );
          if (part === "Diffuse") t.colorSpace = T.SRGBColorSpace;
          t.wrapS = t.wrapT = T.RepeatWrapping;
          t.anisotropy = tablet ? 2 : 8;
          return t;
        }),
      );
      textures[key] = { map, normalMap };
    }),
    ...["crag", "bluff", "granite", "race", "rally"].map(async (key, index) => {
      const scan = index < 3;
      const [map, normalMap, aoMap] = await Promise.all(
        (tablet && !scan
          ? key === "race"
            ? ["albedo", "normal"]
            : ["albedo"]
          : ["albedo", "normal", "arm"]
        ).map(async (suffix) => {
          const t = await surface(
            key + "-" + suffix + ".webp",
            scan && suffix !== "arm" ? key : null,
            suffix === "normal",
          );
          if (suffix === "albedo") t.colorSpace = T.SRGBColorSpace;
          t.flipY = !scan;
          t.anisotropy = tablet ? (scan ? 2 : 4) : scan ? 6 : 8;
          t.wrapS = t.wrapT = T.RepeatWrapping;
          return t;
        }),
      );
      textures[key] = { map, normalMap, aoMap };
      if (scan) {
        const data = await binaryAsset(base + key + ".bin");
        const n = new Uint32Array(data, 0, 1)[0];
        const buffer = new T.InterleavedBuffer(
          new Float32Array(data, 4, n * 8),
          8,
        );
        const geo = new T.BufferGeometry();
        geo.setAttribute(
          "position",
          new T.InterleavedBufferAttribute(buffer, 3, 0),
        );
        geo.setAttribute(
          "normal",
          new T.InterleavedBufferAttribute(buffer, 3, 3),
        );
        geo.setAttribute("uv", new T.InterleavedBufferAttribute(buffer, 2, 6));
        geo.setIndex(
          new T.BufferAttribute(new Uint16Array(data, 4 + n * 32), 1),
        );
        geo.computeBoundingBox();
        const b = geo.boundingBox,
          center = b.getCenter(new T.Vector3());
        geo.userData.origin = new T.Vector3(center.x, b.min.y, center.z);
        geo.translate(-center.x, -b.min.y, -center.z);
        scans[key] = geo;
        distant[key] = reducedRock(key, geo);
        if (key === "crag" || key === "bluff") {
          geo.userData.faceBounds = geo.boundingBox.clone();
          closeRock(geo, distant[key]);
        }
      }
    }),
  ]);
}
export const isSurface = (t) =>
  Object.values(textures).some((s) => s?.map === t);
export function stoneMaterial(key, color, roughness, normal) {
  const props = textures[key];
  const mat = new T.MeshStandardMaterial({
    ...props,
    color,
    roughness,
    normalScale: new T.Vector2(normal, normal),
    roughnessMap: key === "rally" ? null : (props.aoMap ?? null),
    side: T.DoubleSide,
  });
  mat.aoMapIntensity = 1;
  return mat;
}
// The road cut has no scan UVs. Project a tiling rock face in metres, with
// loose sediment settling on shelves. The same blend drives colour and relief.
export function cutting(id, steep, mask = null, lap = 1) {
  const ground = textures.local || textures.rocks_ground_05;
  const cliff = textures.vault || textures.rocks_ground_05;
  const m = new T.MeshStandardMaterial({
    side: T.DoubleSide,
    roughness: 0.88,
    color: [0xf6c199, 0xccb99f, 0x999d85, 0xecf3f8, 0xb5b98c, 0xfff3da][id],
  });
  if (mask) m.defines = { ...m.defines, BANK_LIGHT: 1 };
  m.customProgramCacheKey = () => "cut-" + id + "-" + steep + "-" + !!mask;
  m.onBeforeCompile = (s) => {
    if (mask) {
      s.uniforms.bankSun = { value: mask };
      s.uniforms.lapMetres = { value: lap };
    }
    s.uniforms.soilMap = { value: ground.map };
    s.uniforms.soilBump = { value: ground.normalMap };
    s.uniforms.bedMap = { value: cliff.map };
    s.uniforms.bedBump = { value: cliff.normalMap };
    s.vertexShader =
      "varying vec3 bank; varying vec2 bankUV;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nbank=position;bankUV=uv;",
      );
    s.fragmentShader =
      `
      varying vec3 bank;
      varying vec2 bankUV;
      uniform sampler2D soilMap,soilBump,bedMap,bedBump;
      #ifdef BANK_LIGHT
      uniform sampler2D bankSun;
      uniform float lapMetres;
      float shelter(){
        vec2 size=vec2(textureSize(bankSun,0));
        float strip=bankUV.y*8./lapMetres;
        vec2 grad=vec2(bankUV.x,strip*(size.y-16.))/size;
        vec2 coord=vec2((floor(strip)+.5)*size.x*.125+bankUV.x,8.+fract(strip)*(size.y-16.))/size;
        float shadow=textureGrad(bankSun,coord,dFdx(grad),dFdy(grad)).r;
        return shadow*step(98.,abs(bankUV.x))*(1.-smoothstep(44.,142.,distance(bank,cameraPosition)));
      }
      #endif
    ` +
      s.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
      vec3 upN=inverseTransformDirection(normalize(vNormal),viewMatrix);
      vec2 weight=upN.xz*upN.xz;
      float side=weight.x/max(.0001,weight.x+weight.y);
      // Bend both albedo and normals in metres, so the grain follows
      // rock folds and keeps its scale at grazing angles.
      vec2 fold=sin(mat2(.146,.083,-.104,.129)*bank.xz+bank.y*.13);
      vec2 dirtUV=mat2(.187,-.119,.119,.187)*bank.xz+.21*fold;
      ${
        tablet
          ? ""
          : `// Advance the chart with height as well, or it smears down slopes.
      dirtUV+=bank.y*vec2(.137,.171);`
      }
      float deposit=texture2D(soilMap,bank.xz*.026+bank.y*.009).g;
      vec3 soil=texture2D(soilMap,dirtUV).rgb;
      ${
        tablet
          ? ""
          : `// A chart from above collapses to a line on an upright face. Hang a
      // second one on the wall itself and blend by slope.
      float upright=1.-smoothstep(.3,.66,abs(upN.y));
      vec3 hang=bank*.217+vec3(.11,.07,.11)*fold.xyx;
      vec3 bankDx=dFdx(bank),bankDy=dFdy(bank),hangDx=dFdx(hang),hangDy=dFdy(hang);
      if(upright>0.){
        deposit=mix(deposit,mix(textureGrad(soilMap,bank.xy*.027,bankDx.xy*.027,bankDy.xy*.027).g,textureGrad(soilMap,bank.zy*.027,bankDx.zy*.027,bankDy.zy*.027).g,side),upright);
        soil=mix(soil,mix(textureGrad(soilMap,hang.xy,hangDx.xy,hangDy.xy).rgb,textureGrad(soilMap,hang.zy,hangDx.zy,hangDy.zy).rgb,side),upright);
      }`
      }
      vec3 p=bank*${steep ? ".072" : ".147"};
      p.xz+=.103*fold;
      p.y+=.054*fold.x-.09*fold.y;
      vec3 rock=mix(texture2D(bedMap,p.xy).rgb,texture2D(bedMap,p.zy).rgb,side);
      ${
        tablet
          ? ""
          : `// The side charts smear across a crown in the same way.
      float crown=smoothstep(.5,.86,abs(upN.y));
      vec3 bedDx=dFdx(p),bedDy=dFdy(p);
      if(crown>0.)rock=mix(rock,textureGrad(bedMap,p.xz,bedDx.xz,bedDy.xz).rgb,crown);`
      }
      ${
        steep && !tablet
          ? `// Clefts and fallen slabs at tens of metres keep a buttress from
      // turning into one smooth surface once the fine grain has filtered out.
      vec3 mass=bank*.0193+vec3(.05,.02,.05)*fold.yxy;
      float bulk=mix(texture2D(bedMap,mass.xy).g,texture2D(bedMap,mass.zy).g,side);
      float cleft=smoothstep(.05,.3,bulk+.35*(rock.g-.2));
      rock*=mix(.46,1.3,cleft);`
          : ""
      }
      float pockets=smoothstep(.08,.4,deposit+.26*rock.g+.12*soil.r);
      float scar=smoothstep(.04,.24,soil.g+.43*rock.r-.23*deposit);
      float silt=pockets*(1.-scar);
      float shade=0.;
      #ifdef BANK_LIGHT
       shade=shelter();
      #endif
      float level=abs(upN.y)+.72*(deposit-.18)+.5*(soil.g-rock.g);
      float cover=smoothstep(${steep ? ".59,.98" : ".44,.87"},level);
      vec3 stone=rock*(.56+1.86*deposit);
      vec3 loose=soil*(.67+1.65*deposit);
      // Mix gravel and soil at two scales along the slope. Preserve the
      // fine scanned normals while the larger bands break up repetition.
      float wash=smoothstep(.048,.35,deposit+.39*rock.g-.17*soil.g);
      float ledge=smoothstep(.49,.93,abs(upN.y));
      ${
        id === 3
          ? `
        float drift=smoothstep(.04,.4,ledge+.65*deposit+.23*soil.g);
        loose=mix(loose,vec3(.65,.74,.83)*(.72+soil.g*.69),drift);
        stone*=vec3(.49,.59,.64);
        ${
          steep
            ? `
        // Snow collects on ledges and in the sheltered side of folds.
        // Dirty slate shows through vertical fractures in the ice.
        float cap=smoothstep(.24,.66,abs(upN.y)+.38*soil.r+.43*deposit-.13*rock.g);
        float stress=bank.y*.096+dot(bank.xz,vec2(.031,.013))+.26*deposit;
        float vein=smoothstep(.13,.36,rock.g+.41*soil.g+.06*sin(stress*7.));
        vec3 ice=mix(vec3(.034,.106,.131),vec3(.37,.59,.69),vein);
        float till=smoothstep(.14,.32,deposit+.16*rock.r+.07*sin(stress*3.));
        // Compressed blue bands follow the folded strata. Snow bridges
        // the shallow cracks but leaves deep vertical fractures open.
        float shear=stress*3.71+sin(stress*2.49+fold.x)*.41+.093*rock.r;
        float line=abs(fract(shear)-.5);
        float seam=(1.-smoothstep(.009,.052,line))*(1.-smoothstep(.046,.24,fwidth(shear)));
        float core=smoothstep(.14,.61,.29+fold.y+.31*sin(stress*4.6)-deposit*.62);
        ice=mix(ice,vec3(.012,.245,.29)*(.48+1.72*rock.g),core);
        stone=mix(ice,rock*vec3(.26,.33,.44),till*(.92-.65*core));
        stone+=vec3(.17,.23,.28)*seam*(.42+.58*core);
        cap*=.57+.43*ledge;
        loose=vec3(.77,.86,.92)*(.69+.61*soil.g+.37*rock.g);
        cover=cap;
        `
            : ""
        }
      `
          : id === 2 || id === 4
            ? `
        vec3 loam=mix(vec3(.085,.051,.024),vec3(.037,.081,.019),wash);
        loose=mix(loose,loam*(.47+2.38*soil.g+.71*rock.g),.47+.22*ledge);
        float patchMask=smoothstep(.14,.52,deposit+.67*soil.r+.45*fold.x);
        float litter=smoothstep(.12,.46,rock.r+soil.r-.21*deposit);
        loose=mix(loose,vec3(.172,.077,.026)*(.48+soil.g*2.46),patchMask*litter*.79);
        stone=mix(stone*vec3(.68,.74,.78),vec3(.07,.119,.027)*(.41+2.12*soil.g),(1.-patchMask)*.65);
      `
            : id === 0
              ? `
        loose*=mix(vec3(.94,.67,.49),vec3(1.28,1.1,.93),wash);
        stone*=mix(vec3(.71,.53,.48),vec3(1.03,.96,.87),wash);
        ${
          steep
            ? `
        // Sedimentary beds continue around the buttress. Vary the
        // thickness of each seam and fade subpixel layers in the distance.
        float bed=bank.y*.41+.53*fold.x+.32*fold.y+.28*deposit+.17*rock.g;
        float stripe=bed+.3*sin(bed*.81+deposit);
        float aa=min(.5,fwidth(stripe));
        float joint=(1.-smoothstep(.015,.091+aa,abs(fract(stripe)-.5)))*(1.-smoothstep(.08,.48,aa));
        float rust=smoothstep(.13,.53,deposit+.55*rock.r+.09*sin(bed*1.6));
        stone*=mix(vec3(.58,.43,.38),vec3(1.41,1.04,.86),rust)*(1.-joint*.49);
        float band=smoothstep(.17,.69,.39+.33*sin(bed*1.54)+.57*deposit-.16*rock.r);
        stone*=mix(vec3(.63,.44,.38),vec3(1.34,1.28,1.22),band);
        float varnish=smoothstep(.085,.35,fold.y+deposit*.66-.31*rock.r+.064*sin(bed));
        float pale=smoothstep(.58,.84,.31*rock.g+.59*deposit+.3+.27*sin(bed*.57));
        stone*=mix(vec3(1.22,1.12,.97),vec3(.29,.37,.48),varnish*(1.-ledge));
        stone=mix(stone,vec3(.58,.31,.17)*(.49+2.*rock.g),pale*.72);
        loose*=vec3(1.26,.91,.69);
        `
            : ""
        }
      `
              : id === 5
                ? `
        loose*=mix(vec3(.92,.77,.54),vec3(1.39,1.42,1.31),wash);
      `
                : `
        loose*=mix(vec3(.49,.45,.43),vec3(1.04,.92,.81),wash);
      `
      }
      cover=clamp(cover+.27*silt-.13*scar*(1.-ledge),0.,1.);
      // Grain follows the fall line of each cutting. Expose the bed below
      // runoff channels and retain sediment at the foot of the slope.
      float rangeFade=1.-smoothstep(17.,68.,length(vViewPosition));
      float runoff=smoothstep(.14,.45,rock.g+.52*soil.r+.31*deposit);
      float toe=smoothstep(.26,.84,abs(upN.y))*(1.-ledge);
      float grit=(soil.r+.64*soil.g)*cover;
      float eroded=(1.-cover)*(.43*deposit+rock.r);
      float bankHeight=rangeFade*(.032*grit+.058*eroded-.021*runoff*toe);
      float channels=smoothstep(.14,.59,deposit+.33*soil.r+.21*rock.g);
      float drainage=(1.-channels)*rangeFade*(1.-.7*toe);
      bankHeight-=.048*drainage;
      vec3 base=mix(stone,loose,cover);
      base*=mix(vec3(1.09,1.06,1.02),vec3(.58,.62,.64),drainage);
      base*=1.+rangeFade*(clamp(.81*grit+.51*eroded,.0,.47)-.16-.29*toe*runoff);
      base*=mix(vec3(.71,.67,.61),vec3(1.19,1.14,1.07),scar);
      ${
        (id === 2 || id === 4) && !tablet
          ? `// From the air the cuttings close over with undergrowth.
      float growth=smoothstep(45.,120.,length(vViewPosition))*smoothstep(.3,.62,abs(upN.y)+.5*(deposit-.2));
      vec3 brush=mix(vec3(.022,.041,.014),vec3(.085,.098,.034),smoothstep(.1,.4,deposit+.4*soil.g))*(.3+2.6*soil.g);
      base=mix(base,brush,growth*(.72+.28*wash));`
          : ""
      }
      diffuseColor.rgb*=base*mix(vec3(1.07,1.045,1.015),vec3(.41,.49,.63),shade);
      diffuseColor.rgb*=1.-.25*shade*silt;
      ${
        !tablet
          ? `float mineral=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      diffuseColor.rgb=mix(vec3(mineral)*vec3(1.05,1.,.91),diffuseColor.rgb,${[".66", ".5", ".7", ".8", ".72", ".72"][id]});`
          : ""
      }
      ${id === 2 || id === 4 ? "float wetBed=smoothstep(.19,.77,deposit+shade*.27+silt*.39+soil.r*.17);diffuseColor.rgb*=mix(vec3(1.),vec3(.63,.74,.73),wetBed);" : ""}
      ${
        id === 5
          ? `
        float soaked=1.-smoothstep(-2.94,-1.57,bank.y+.52*deposit);
        diffuseColor.rgb*=mix(vec3(1.),vec3(.4,.49,.53),soaked);
      `
          : ""
      }
    `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
      vec2 soilN=texture2D(soilBump,dirtUV).rg*2.-1.;
      vec2 nx=texture2D(bedBump,p.zy).rg*2.-1.;
      vec2 nz=texture2D(bedBump,p.xy).rg*2.-1.;
      vec3 bump=mix(vec3(nz,0.),vec3(0.,nx.yx),side);
      vec2 localN=mat2(.842,.538,-.538,.842)*soilN;
      ${
        tablet
          ? ""
          : `if(crown>0.){
        vec2 ny=textureGrad(bedBump,p.xz,bedDx.xz,bedDy.xz).rg*2.-1.;
        bump=mix(bump,vec3(ny.x,0.,ny.y),crown);
      }`
      }
      bump=mix(bump,vec3(localN.x,0.,localN.y),cover${tablet ? "" : "*(1.-.75*upright)"});
      roughnessFactor=clamp(.94-.12*scar-.14*silt,.46,1.);
      ${
        mask && id === 4
          ? `// The rubble at the foot of the vault stands right behind the lamps
      // that light the wall above it. It cannot stay black.
      float inCave=${caves
        .map(
          ([a, b]) =>
            `smoothstep(${a - 4}.,${a + 6}.,bankUV.y)*(1.-smoothstep(${b - 6}.,${b + 4}.,bankUV.y))`,
        )
        .join("+")};
      if(inCave>0.){
        float gap=mod(bankUV.y,9.),out_=.3*max(0.,abs(bankUV.x)-100.)+1.1,lamps=0.;
        for(int i=0;i<3;i++){float d=float(i)*9.-gap;lamps+=1./(1.+.13*(d*d+out_*out_*2.));}
        vec3 rubble=vec3(dot(mix(stone,loose,.4),vec3(.3,.55,.15)))*vec3(1.08,1.,.88)*(.45+1.1*rock.g);
        totalEmissiveRadiance+=rubble*(.35+.65*abs(upN.y))*(vec3(3.2,1.9,.9)*lamps*.55+vec3(.05,.06,.07))*inCave;
      }`
          : ""
      }
      ${id === 2 || id === 4 ? "roughnessFactor=mix(roughnessFactor,.37,wetBed);" : ""}
      ${
        steep && !tablet
          ? `// Broken stone keeps its planes. Welded normals alone round it off.
      vec3 plane=normalize(cross(dFdx(-vViewPosition),dFdy(-vViewPosition)));
      normal=normalize(mix(normal,plane*(dot(plane,normal)<0.?-1.:1.),.45));`
          : ""
      }
      normal=normalize(normal+mat3(viewMatrix)*bump*${id === 3 ? ".51" : "1.18"});
      vec3 bankX=dFdx(-vViewPosition),bankY=dFdy(-vViewPosition);
      vec3 horiz=cross(bankY,normal),vert=cross(normal,bankX);
      float handed=dot(bankX,horiz);
      vec3 localSlope=sign(handed)*(horiz*dFdx(bankHeight)+vert*dFdy(bankHeight))/max(1e-6,abs(handed));
      ${id === 3 ? "localSlope*=.25*inversesqrt(1.+dot(localSlope,localSlope));" : ""}
      normal=normalize(normal-localSlope);
      ${id === 5 ? "roughnessFactor=mix(.88,.29,soaked);" : ""}
    `,
        );
    if (steep) valleyFog(s, "bank");
  };
  return m;
}

export function terrainBatch(track) {
  const mats = {};
  for (const k of Object.keys(scans)) {
    const m = (mats[k] = stoneMaterial(
      k,
      [0xf4b795, 0xb5a78f, 0x989590, 0xb9d3e6, 0x747d6c, 0xd0b697][track.id],
      1,
      1.25,
    ));
    m.color.multiplyScalar(track.id === 2 ? 0.83 : 1.12);
    m.defines = {
      ...m.defines,
      TRACK_ID: track.id,
      COMPACT_ROCK: Number(tablet),
    };
    m.onBeforeCompile = (shader) => {
      shader.uniforms.cliffMap = {
        value: (textures.vault || textures.rocks_ground_05).map,
      };
      shader.uniforms.cliffNormal = {
        value: (textures.vault || textures.rocks_ground_05).normalMap,
      };
      shader.vertexShader =
        "varying vec3 rockCoord;varying float bankHeight;\n" +
        shader.vertexShader.replace(
          "#include <begin_vertex>",
          `
         #include <begin_vertex>
         rockCoord=(instanceMatrix*vec4(position,1.)).xyz;
         bankHeight=position.y;
       `,
        );
      shader.fragmentShader =
        `uniform sampler2D cliffMap,cliffNormal;
        varying vec3 rockCoord;
        varying float bankHeight;
        const float strata=TRACK_ID==0?1.:.36;
        const float polarRock=TRACK_ID==3?1.:0.;
        const float forestRock=(TRACK_ID==2||TRACK_ID==4)?1.:0.;
        ` +
        shader.fragmentShader.replace(
          "#include <map_fragment>",
          `
         #include <map_fragment>
         float polarSnow=0.,polarIce=0.;
         float h=rockCoord.y+.127*sin(rockCoord.z*.8)+.2*sin(rockCoord.x*.39);
         vec2 p=vec2(rockCoord.x*.25+rockCoord.z*.19,h*.33);
         vec3 rockAxis=inverseTransformDirection(normalize(vNormal),viewMatrix);
         vec3 weights=rockAxis*rockAxis;
         weights*=weights;
         weights/=max(.001,weights.x+weights.y+weights.z);
         vec3 chart=vec3(rockCoord.x,h,rockCoord.z)*mix(.217,.142,strata);
         #if COMPACT_ROCK
         // The scanned normals already carry the small-scale relief.
         vec3 noise=texture2D(cliffMap,p).rgb;
         #else
         // Most faces lean on one axis. Drop charts that would add under
         // four percent, and their normal maps further down.
         weights=max(vec3(0.),weights-.04);
         weights/=weights.x+weights.y+weights.z;
         vec3 chartX=dFdx(chart),chartY=dFdy(chart);
         vec3 noise=vec3(0.);
         if(weights.x>0.)noise+=textureGrad(cliffMap,chart.zy,chartX.zy,chartY.zy).rgb*weights.x;
         if(weights.y>0.)noise+=textureGrad(cliffMap,chart.xz,chartX.xz,chartY.xz).rgb*weights.y;
         if(weights.z>0.)noise+=textureGrad(cliffMap,chart.xy,chartX.xy,chartY.xy).rgb*weights.z;
         #endif
         float ridge=smoothstep(.65,1.,sin(h*4.+sin(h*1.6)+noise.g*2.));
         float grain=texture2D(cliffMap,p*2.31).g;
         // Warp strata across adjacent scans instead of painting parallel lines on each rock.
         vec2 flow=rockCoord.xz*.034+vec2(h*.006,-h*.003);
         vec3 fractured=texture2D(cliffMap,flow+noise.rg*.094).rgb;
         float bed=h+sin(dot(rockCoord.xz,vec2(.32,.175)))+1.15*fractured.g+noise.r*.6;
         float sediment=texture2D(cliffMap,vec2(p.x*.17,bed*.119)).g;
         float layer=.78+.39*smoothstep(.026,.29,sediment+grain*.26);
         // Keep bedding continuous between neighbouring rock scans. Use
         // the same mineral samples to recess the fine seams below.
         float strataY=bed*1.36+.51*sediment+.086*grain;
         float gritWidth=min(.49,fwidth(strataY));
         float fissure=(1.-smoothstep(.013,.088+gritWidth,abs(fract(strataY)-.5)))*
            (1.-smoothstep(.17,.47,gritWidth))*smoothstep(.046,.28,fractured.g+.51*grain);
         float cavities=smoothstep(.016,.31,noise.g*.83+fractured.r*.49);
         diffuseColor.rgb*=mix(vec3(.43,.46,.55),vec3(1.26,1.17,1.12),cavities);
         if(forestRock>.5){
            float slope=rockAxis.y;
            float moss=smoothstep(.39,.93,.67*slope+noise.g+fractured.r*1.55+.34*grain);
            // Moist crevices stay dark and cool. Keep dry faces exposed
            // between the moss on the upward-facing shelves.
            float moisture=(1.-smoothstep(.12,.76,slope))*(1.-.58*cavities);
            diffuseColor.rgb=mix(diffuseColor.rgb,noise*vec3(.39,.51,.28),.13+.65*moss);
            diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.72,.79),moisture);
         }
         diffuseColor.rgb*=mix(vec3(1.),vec3(layer,layer*.89,layer*.84),strata);
         if(strata>.9){
            float iron=smoothstep(.07,.32,sediment+.44*fractured.r);
            // Pale sandstone on the exposed shelves and darker iron
            // deposits in recessed beds share the same continuous field.
            float sand=smoothstep(.18,.74,rockAxis.y+sediment*.64+.2*grain);
            vec3 mineral=mix(vec3(1.12,.99,.87),vec3(1.31,.82,.58),iron);
            diffuseColor.rgb=mix(diffuseColor.rgb,noise*mineral,.58)*(.86+.38*iron)*(1.-.24*fissure);
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.08,.83,.62)*(.082+.52*sediment+.42*grain),.49*sand);
         }
         diffuseColor.rgb*=.62+.33*smoothstep(.06,1.58,bankHeight);
         diffuseColor.rgb*=clamp(.57+1.55*noise.g+.48*grain-.08*ridge,.45,1.46);
         #if TRACK_ID==3 && !COMPACT_ROCK
         {
           // Bare rock on steep faces, snow on every ledge that can hold it
           // and refrozen meltwater down the wet gullies.
           float stoneTone=dot(texture2D(map,vMapUv).rgb,vec3(.3333));
           float rough=noise.g*.95+grain*.55+fractured.g*.5;
           vec3 bare=stoneTone*vec3(.4,.41,.43)*(.4+1.7*noise.g)*(.5+.72*cavities);
           // Frost fills a narrow crack. Only a wide face shows bare stone.
           bare=mix(vec3(.24,.28,.32),bare,.35+.4*smoothstep(.34,.6,fractured.g+.4*noise.g));
           float run=dot(rockCoord.xz,vec2(.71,.69));
           float flute=texture2D(cliffMap,vec2(run*.62+.09*noise.r,h*.045)).g;
           float gully=texture2D(cliffMap,vec2(run*.047,h*.013)).g;
           float melt=smoothstep(.13,.24,gully+.22*(flute-.2))*(1.-smoothstep(.35,.7,rockAxis.y));
           vec3 clearIce=mix(vec3(.09,.25,.34),vec3(.6,.75,.82),smoothstep(.06,.34,flute+.35*grain));
           diffuseColor.rgb=mix(bare,clearIce,melt*.86);
           float settle=rockAxis.y+.62*(rough-.42);
           float rime=smoothstep(-.1,.42,settle)*(.35+.65*smoothstep(.16,.4,grain+noise.b));
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.74,.78,.84),.27*rime);
           float packed=smoothstep(.16,.47,settle);
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.83,.86,.9)*(.9+.24*noise.g),packed);
           polarSnow=packed;polarIce=melt*(1.-packed);
         }
         #else
         if(polarRock>0.){
           float ledge=rockAxis.y;
           float cap=smoothstep(.26,.69,ledge+grain*.58+ridge*.08);
           float depth=clamp(.19+diffuseColor.g*2.+.52*noise.b-.16*ridge,.0,1.);
           vec3 ice=mix(vec3(.013,.073,.148),vec3(.22,.6,.76),depth);
           // Irregular deep inclusions along the stress direction of the ice.
           float stress=rockCoord.x*.813+rockCoord.z*.67+h*.29+sin(h*.83+grain)*.81+noise.r*.94+fractured.r*3.4;
           ice*=mix(vec3(.27,.52,.76),vec3(1.15,1.22,1.18),smoothstep(.13,.46,.66*fractured.g+.84*noise.g+grain));
           float crack=abs(sin(stress*1.24+fractured.g*6.2+sediment*3.1));
           float seam=1.-smoothstep(.012,.055+fwidth(stress),crack);
           float blue=exp(-2.7*crack)*(.3+.7*ridge);
           ice=mix(ice,vec3(.016,.126,.212),blue*.47);
           ice+=vec3(.09,.19,.24)*seam;
           float snow=smoothstep(.24,.72,ledge+noise.g*.71+grain*.32-.16*blue);
           float ribbon=smoothstep(.2,.45,fractured.g+.22*noise.b+.04*sin(strataY));
           ice*=mix(vec3(.45,.69,.82),vec3(1.06,1.16,1.17),ribbon);
           ice+=vec3(.12,.19,.22)*fissure;
           diffuseColor.rgb=mix(ice,vec3(.61,.83,.95),max(cap,snow))*(.57+.52*grain+.28*noise.g-.079*ridge);
           float moraine=smoothstep(.22,.61,fractured.g+noise.r*.45+grain*.41-.52*ledge);
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.132,.171)*(.53+1.9*noise.r),moraine*.78);
           // Thin caps expose grey moraine near the foot. Glacial
           // flour follows the compressed beds across adjacent scans.
           float firn=smoothstep(.23,.73,ledge+.56*noise.r+.32*fractured.g-.26*blue);
           float till=1.-smoothstep(.07,.92,bankHeight+.32*(grain-.22));
           vec3 slate=vec3(.095,.128,.163)*(.37+2.03*noise.r+1.21*sediment);
           diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.66,.91,.94),slate,.53*(1.-firn)+.23*till);
           diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.81,.88,.94)*(.68+grain*.54),firn*(.74-.49*till));
           diffuseColor.rgb*=.52+.48*smoothstep(.01,.94,bankHeight);
         }
         #endif
         #if !COMPACT_ROCK
         float mineralGrey=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
         const float chroma=TRACK_ID==0?.62:TRACK_ID==1?.45:.7;
         diffuseColor.rgb=mix(vec3(mineralGrey)*vec3(1.05,1.,.91),diffuseColor.rgb,max(chroma,max(polarSnow,polarIce)));
         #endif
       `,
        );
      shader.fragmentShader = shader.fragmentShader.replace(
        "#include <normal_fragment_maps>",
        `
        #include <normal_fragment_maps>
        // A secondary world-scale bump keeps detail on the larger cliff instances.
        vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition);
        vec3 ax=cross(sy,normal), ay=cross(normal,sx);
        float det=dot(sx,ax);
        float closeRock=1.-smoothstep(23.,105.,length(vViewPosition));
        float fineHeight=(grain*.019+fractured.r*.074-.016*strata*fissure)*closeRock;
        vec3 gradient=dFdx(fineHeight)*ax+dFdy(fineHeight)*ay;
        #if COMPACT_ROCK
        normal=normalize(normal-sign(det)*gradient/max(1e-5,abs(det)));
        #else
        // Fade unresolved microrelief before the three normal reads
        // disappear altogether. Preserve the original scan at distance.
        if(closeRock>0.){
          vec2 rx=vec2(0.),ry=vec2(0.),rz=vec2(0.);
          if(weights.x>0.)rx=textureGrad(cliffNormal,chart.zy,chartX.zy,chartY.zy).rg*2.-1.;
          if(weights.y>0.)ry=textureGrad(cliffNormal,chart.xz,chartX.xz,chartY.xz).rg*2.-1.;
          if(weights.z>0.)rz=textureGrad(cliffNormal,chart.xy,chartX.xy,chartY.xy).rg*2.-1.;
          vec3 relief=weights.x*vec3(0.,rx.yx)+weights.y*vec3(ry.x,0.,ry.y)+weights.z*vec3(rz,0.);
          normal=normalize(normal-sign(det)*gradient/max(1e-5,abs(det))+mat3(viewMatrix)*relief*(1.08*closeRock));
        }
        // Past that range read the same map three times larger, so a tall
        // crag keeps its ledges and joints instead of turning into flat slabs.
        float farRock=smoothstep(66.,112.,length(vViewPosition))*(1.-smoothstep(260.,420.,length(vViewPosition)));
        if(farRock>0.){
          vec3 broad=chart*.29;
          // Shapes this broad need no costly anisotropic reads.
          float level=max(0.,.5*log2(max(dot(chartX,chartX),dot(chartY,chartY))*.0841)+log2(float(textureSize(cliffMap,0).x))-.6);
          vec2 rx=vec2(0.),ry=vec2(0.),rz=vec2(0.);
          if(weights.x>0.)rx=textureLod(cliffNormal,broad.zy,level).rg*2.-1.;
          if(weights.y>0.)ry=textureLod(cliffNormal,broad.xz,level).rg*2.-1.;
          if(weights.z>0.)rz=textureLod(cliffNormal,broad.xy,level).rg*2.-1.;
          vec3 ledges=weights.x*vec3(0.,rx.yx)+weights.y*vec3(ry.x,0.,ry.y)+weights.z*vec3(rz,0.);
          normal=normalize(normal+mat3(viewMatrix)*ledges*(1.35*farRock));
          // Joints this deep also hold shade under an overcast sky.
          diffuseColor.rgb*=mix(1.,clamp(.62+1.1*dot(ledges,vec3(.4,.8,.4))+1.5*fractured.g,.45,1.35),farRock*.8);
          #if TRACK_ID>=2 && TRACK_ID<=4
          // Mist halves the contrast of a crag every hundred metres or so.
          // Read its blocks, open joints and seepage at a size that survives.
          vec3 mean=max(textureLod(cliffMap,vec2(.5),12.).rgb,vec3(.01));
          vec3 mass=vec3(0.);
          if(weights.x>0.)mass+=weights.x*textureLod(cliffMap,broad.zy,level).rgb;
          if(weights.y>0.)mass+=weights.y*textureLod(cliffMap,broad.xz,level).rgb;
          if(weights.z>0.)mass+=weights.z*textureLod(cliffMap,broad.xy,level).rgb;
          float block=mass.g/mean.g;
          float along=dot(rockCoord.xz,vec2(.71,.69));
          float seep=textureLod(cliffMap,vec2(along*.043+.05*block,h*.0061),max(0.,level-.6)).g/mean.g;
          float joint=1.-smoothstep(.42,.86,block);
          float steep=1.-smoothstep(.3,.7,rockAxis.y);
          vec3 weathered=vec3(clamp(block*block,.3,2.1))*(1.-.6*joint);
          weathered*=mix(1.,clamp(.35+.7*seep,.42,1.45),steep);
          // Tall cracks split a face into pillars; bedding steps cross them.
          vec2 warp=(fractured.rg/mean.rg-1.)*vec2(.05,.09);
          float pillar=textureLod(cliffMap,vec2(along*.021,h*.0032)+warp*.5,max(0.,level-1.6)).g/mean.g;
          float course=textureLod(cliffMap,vec2(along*.0043,h*.019)+warp,max(0.,level-1.8)).r/mean.r;
          float split=1.-smoothstep(.03,.17,abs(pillar-.95));
          float step=1.-smoothstep(.02,.12,abs(course-1.));
          weathered*=(1.-.72*split*steep)*(1.-.45*step)*mix(.72,1.38,smoothstep(.7,1.3,pillar));
          #if TRACK_ID==3
          // Snow lodges in the same joints and on the blocks' shoulders.
          diffuseColor.rgb*=mix(vec3(1.),weathered,farRock*.7*(1.-polarSnow));
          float lodged=smoothstep(.12,.5,rockAxis.y+.5*ledges.y+.35*(block-1.))*(1.-polarSnow);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.82,.88),lodged*farRock*.75);
          #else
          // Weathered faces are pale. Near-black stone would sink in the mist.
          vec3 paleFace=mix(vec3(.2,.195,.175),vec3(.3,.29,.26),smoothstep(.8,1.5,block));
          diffuseColor.rgb=mix(diffuseColor.rgb,paleFace*weathered,
            farRock*(TRACK_ID==2?1.:.75)*mix(.3,.85,smoothstep(95.,175.,length(vViewPosition))));
          // Moss and scrub hold on wherever a shelf catches soil.
          float shelf=smoothstep(.3,.72,rockAxis.y+.55*ledges.y+.3*(1.-block));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.034,.05,.018)*(.5+.7*block),shelf*farRock*.72);
          #endif
          #endif
        }
        #endif
        if(polarRock>.5){
          float drift=smoothstep(.17,.72,inverseTransformDirection(normal,viewMatrix).y+grain*.3);
          roughnessFactor=mix(.41+.18*noise.r,.85,drift);
          #if !COMPACT_ROCK
          // Drifted snow fills the fine relief it covers.
          roughnessFactor=mix(mix(.86,.2,polarIce),.93,polarSnow);
          normal=normalize(mix(normal,normalize(vNormal)*faceDirection,.62*polarSnow+.3*polarIce));
          #endif
        }
      `,
      );
    };
    if (scans[k].attributes.rockReturn)
      rockMaterial(m, textures.vault || textures.rocks_ground_05, track.id);
  }
  return (group, first = 0) => {
    const placements = new Map();
    function add(key, s, x, base, rotation, sx, sy, sz) {
      const dummy = new T.Object3D();
      dummy.position.copy(track.roadside(s, x, base));
      dummy.quaternion.copy(track.at(s).q);
      dummy.rotateY(rotation);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      // Keep the ordinary 84 m draw batches for pebbles and distant
      // scenery. Separate large tablet scans by thirds so a single close
      // cliff doesn't switch the full track section to the dense mesh.
      const split = tablet && scans[key].attributes.rockReturn;
      const cell = split
        ? Math.max(0, Math.min(2, Math.floor((s - first) / 28)))
        : 0;
      const bucket = key + cell;
      if (!placements.has(bucket))
        placements.set(bucket, {
          key,
          center: split ? cell * 28 + 14 : 42,
          matrices: [],
        });
      placements.get(bucket).matrices.push(dummy.matrix);
    }
    function finish(shoulder) {
      for (const { key, center, matrices } of placements.values()) {
        const list =
          (track.id === 0 || (track.id === 3 && tablet)) && key !== "granite"
            ? matrices.filter(
                (matrix) =>
                  !escarpment(
                    track,
                    matrix,
                    scans[key].userData.faceBounds,
                    shoulder,
                  ),
              )
            : matrices;
        if (!list.length) continue;
        const mesh = new T.InstancedMesh(scans[key], mats[key], list.length);
        mesh.name = "outcrop";
        mesh.userData.center = center;
        mesh.userData.lod = { near: scans[key], far: distant[key] };
        if (dense[key]) mesh.userData.lod.dense = dense[key];
        list.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
        mesh.receiveShadow = true;
        mesh.castShadow = true;
        group.add(mesh);
      }
    }
    return { add, finish, bounds: (key) => scans[key].boundingBox };
  };
}
