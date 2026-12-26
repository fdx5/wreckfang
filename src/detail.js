import { tablet } from "./device.js";
import { streamSite } from "./sites.js";
import * as T from "three";
import { largeCharts } from "./rocks.js";
import { denseScenery, largeSurfaces, textures } from "./scenery.js";
import { readRange } from "./ranges.js";
import { loadGrove, loadCrowns } from "./arbor.js";

// Only retain the chosen region on the GPU. The small atlas in the course
// picker doubles as a fallback if the full-size panorama cannot load.
const zones = [
  ["table_mountain_1_puresky", "snow_02"],
  ["kloofendal_48d_partly_cloudy_puresky", "leaves_forest_ground"],
  ["kloofendal_48d_partly_cloudy_puresky", "coast_sand_01"],
];
// Leave unused panoramas out of the 50 MB static texture package.
function path(key) {
  const files = import.meta.glob(
    [
      "./terrain/*.webp",
      "!./terrain/{industrial_sunset_02_puresky,lago_disola,qwantani_sunset_puresky}.webp",
    ],
    { eager: true, query: "?url", import: "default" },
  );
  return files[`./terrain/${key}.webp`];
}
const nature = import.meta.env
  ? import.meta.glob("./nature/*.{avif,bin}", {
      eager: true,
      query: "?url",
      import: "default",
    })
  : {};
export const natureFile = (name) => nature[`./nature/${name}`];
const surfaces = [
  "cliff_side",
  "rusty_metal_sheet",
  "mossy_rock",
  "marble_cliff_05",
  "mossy_rock",
  "marble_cliff_03",
];
function release(t) {
  t.dispose();
  t.image?.close?.();
}
let active;
const skies = [
  "evening_road_01_puresky",
  "belfast_sunset_puresky",
  "kloofendal_overcast_puresky",
];
export function loadSunlight(id) {
  return new T.TextureLoader()
    .loadAsync(new URL(`./sun-${id}.png`, import.meta.url).href)
    .catch(() => null);
}
export let horizon, grove;
export async function loadDetail(id, renderer, terrain) {
  if (active === id) return;
  const large = largeSurfaces(renderer);
  // Decode only the largest scans in the background while the circuit
  // is assembled. Each course has at most two 4K charts. Avoid holding
  // decoded copies of the smaller maps or tying up the mobile GPU.
  const uploads = [];
  function prime(map) {
    const image = map.image;
    if (
      !large ||
      image.width < 4096 ||
      !image.decode ||
      !renderer.initTexture ||
      typeof createImageBitmap !== "function"
    )
      return map;
    const upload = async () => {
      let bitmap;
      try {
        bitmap = await createImageBitmap(image, {
          imageOrientation: map.flipY ? "flipY" : "none",
          colorSpaceConversion: "none",
          premultiplyAlpha: "none",
        });
      } catch {
        return;
      }
      try {
        map.image = bitmap;
        renderer.initTexture(map);
      } finally {
        map.image = image;
        bitmap.close();
      }
    };
    // A failed pre-upload must not prevent the regular draw-time upload.
    uploads.push(
      upload().catch(() => {
        map.needsUpdate = true;
      }),
    );
    return map;
  }
  const stream = streamSite(id, large, tablet, large && largeCharts(renderer));
  const region = zones[id - 3];
  const loader = new T.TextureLoader();
  const anisotropy = Math.min(
    large ? 12 : 4,
    renderer.capabilities.getMaxAnisotropy(),
  );
  async function read(name, sky = false) {
    // Compact textures are resampled offline, avoiding an 8K image decode
    // and a second temporary pixel buffer on mobile Safari.
    const url =
      tablet && !name.startsWith("fir-")
        ? new URL(`./scenic/${name}.jpg`, import.meta.url).href
        : path(name);
    const t = await loader
      .loadAsync(url)
      .catch(() =>
        loader.loadAsync(
          url.replace(
            "https://cdn.jsdelivr.net/gh/",
            "https://fastly.jsdelivr.net/gh/",
          ),
        ),
      );
    t.wrapS = T.RepeatWrapping;
    if (!sky) t.wrapT = T.RepeatWrapping;
    if (name === "fern") t.flipY = false;
    if (!name.endsWith("-nor_gl")) t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = sky ? 2 : anisotropy;
    if (
      !large &&
      !sky &&
      t.image.width === 2048 &&
      t.image.height === 2048 &&
      typeof createImageBitmap === "function"
    ) {
      try {
        t.image = await createImageBitmap(t.image, {
          resizeWidth: 1024,
          resizeHeight: 1024,
          resizeQuality: "high",
          imageOrientation: "flipY",
        });
        t.flipY = false;
        t.needsUpdate = true;
      } catch {
        // Bitmap resizing is optional on older WebGL devices.
      }
    }
    if (sky && id < 3) {
      // The lower half is mirrored sky. Only upload the visible hemisphere
      // and a narrow margin for atmospheric blending at the horizon.
      const image = t.image;
      if (
        typeof createImageBitmap === "function" &&
        image.width === 8192 &&
        image.height === 4096
      ) {
        try {
          t.image = await createImageBitmap(image, 0, 0, 8192, 2304, {
            imageOrientation: "flipY",
          });
          t.flipY = false;
          t.needsUpdate = true;
        } catch {
          // Some mobile browsers can upload an image but cannot crop it.
        }
      }
      t.generateMipmaps = false;
      t.minFilter = T.LinearFilter;
    }
    return t;
  }
  // A missing normal map must not discard the sky or leak its colour map.
  async function bundle(tasks) {
    const results = await Promise.allSettled(tasks);
    const failure = results.find((r) => r.status === "rejected");
    if (failure) {
      for (const r of results) if (r.value?.isTexture) release(r.value);
      throw failure.reason;
    }
    return results.map((r) => r.value);
  }
  const pair = async (key) => {
    const [map, normalMap] = await bundle([
      read(key + "-Diffuse"),
      read(key + "-nor_gl"),
    ]);
    return { map, normalMap };
  };
  // Keep the PBR components atomic. Never combine a high-resolution
  // colour image with a normal or roughness chart from another scan.
  async function scanned(key, layer) {
    const url = new URL(`./scans/${key}-${layer}.avif`, import.meta.url).href;
    const t = await loader.loadAsync(url).catch((error) => {
      if (!url.includes("cdn.jsdelivr.net")) throw error;
      return loader.loadAsync(
        url.replace("cdn.jsdelivr.net", "fastly.jsdelivr.net"),
      );
    });
    t.wrapS = t.wrapT = T.RepeatWrapping;
    if (layer === "color") t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = anisotropy;
    return t;
  }
  async function material(key, fallback) {
    if (!large || !key) return pair(fallback);
    try {
      const [map, normalMap, properties] = await bundle([
        scanned(key, "color"),
        scanned(key, "normal"),
        key === "tarmac" || key === "sandstone"
          ? scanned(key, "surface")
          : null,
      ]);
      prime(map);
      map.userData.surface = key;
      return properties
        ? { map, normalMap, aoMap: properties }
        : { map, normalMap };
    } catch (error) {
      console.warn("Using fallback scan", key, error);
      return pair(fallback);
    }
  }
  async function loadFern(uri) {
    const response = await fetch(uri);
    if (!response.ok) throw Error("Fern download failed");
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength !== 22976) throw Error("Incomplete fern geometry");
    return buffer;
  }
  const forest = async () => {
    if (tablet) {
      const [bark, sprays] = await bundle([
        read("fir-bark"),
        read("fir-spray"),
      ]);
      return { bark, sprays };
    }
    const uri = new URL("./fern.bin", import.meta.url).href;
    const [bark, sprays, fern, data] = await bundle([
      read("fir-bark"),
      read("fir-spray"),
      read("fern"),
      loadFern(uri).catch(() =>
        loadFern(
          uri.replace(
            "https://cdn.jsdelivr.net/gh/",
            "https://fastly.jsdelivr.net/gh/",
          ),
        ),
      ),
    ]);
    return { bark, sprays, fern, data };
  };
  const panorama = region?.[0] || (large || tablet ? skies[id] : null);
  // Desktop skies are photographed radiance rather than display colours.
  async function radiance() {
    const t = await loader.loadAsync(natureFile(`sky-${id}.avif`));
    t.wrapS = T.RepeatWrapping;
    t.generateMipmaps = false;
    t.minFilter = T.LinearFilter;
    // Strength of the visible disc. Zero hides it behind the cloud layer.
    t.userData.hdr = [1, 0.001, 0.001, 1, 0.3, 1][id];
    return t;
  }
  const dome = () => (panorama ? read(panorama, true) : null);
  const shared = async (slot, key) => {
    if (textures[slot]) return;
    try {
      textures[slot] = await material(slot === "paving" ? "tarmac" : null, key);
    } catch (e) {
      console.warn("Using standard material", key, e);
    }
  };
  async function understory() {
    if (!large || id === 3 || textures.understory) return;
    const url = new URL("./understory.avif", import.meta.url).href;
    try {
      const map = await loader.loadAsync(url);
      map.flipY = false;
      map.colorSpace = T.SRGBColorSpace;
      map.anisotropy = 4;
      textures.understory = { map };
    } catch {
      console.warn("Falling back to blade geometry");
    }
  }
  async function relief(key, url) {
    if (!large || textures[key]) return;
    try {
      const map = await loader.loadAsync(url);
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.anisotropy = 8;
      textures[key] = { map };
    } catch {
      console.warn("Using base surface relief", key);
    }
  }
  const common = tablet
    ? shared("concrete", "concrete_wall_004")
    : Promise.all([
        understory(),
        relief("chips", new URL("./chip-bed.png", import.meta.url).href),
        relief("formed", new URL("./formed-steel.avif", import.meta.url).href),
        relief("castWall", new URL("./cast-wall.avif", import.meta.url).href),
        relief("splice", new URL("./steel-splice.avif", import.meta.url).href),
        shared("paving", "asphalt_02"),
        shared("concrete", "concrete_wall_004"),
      ]);
  const wear = id === 3 ? "asphalt_snow" : "worn_asphalt";
  const next = await Promise.allSettled([
    large ? radiance().catch(dome) : dome(),
    region ? material(["powder", "leafbed", "beach"][id - 3], region[1]) : null,
    id === 2 || id === 4 ? forest() : null,
    material(
      id === 0 ? "sandstone" : id === 5 || id === 2 ? "schist" : null,
      surfaces[id],
    ).catch((e) => {
      if (tablet || id === 1) throw e;
      return pair("rock_face_03");
    }),
    large
      ? scanned(id === 3 ? "crust" : "patchwork", "color").catch(() =>
          read(wear + "-Diffuse"),
        )
      : read(wear + "-Diffuse"),
    readRange(id, large),
    !tablet && id !== 1 && id !== 4 ? pair("rusty_metal_sheet") : null,
    large && id === 3 ? scanned("firn", "fracture").catch(() => null) : null,
    large && id === 5 ? scanned("palm", "bark").catch(() => null) : null,
    large && id === 4 ? material("schist", "rock_face_03") : null,
  ]);
  for (const result of next)
    if (result.status === "rejected")
      console.warn("Using standard terrain", result.reason);
  // Detailing reuses the base rock origins. Keep downloads concurrent but
  // never commit a region before its base meshes have successfully loaded.
  await terrain;
  active = next.every((r) => r.status === "fulfilled") ? id : undefined;
  for (const t of [
    horizon,
    grove?.bark,
    grove?.sprays,
    grove?.fern,
    ...Object.values(textures.local || {}),
    ...Object.values(textures.vault || {}),
    ...Object.values(textures.steel || {}),
    ...Object.values(textures.bridgeSteel || {}),
    textures.wear,
    textures.range?.field,
    textures.firn,
    textures.palm,
    ...Object.values(textures.cave || {}),
  ])
    if (t) release(t);
  const [
    sky,
    local,
    trees,
    surface,
    wearMap,
    range,
    bridgeSteel,
    firn,
    palm,
    cave,
  ] = next.map((r) => r.value);
  textures.firn = firn;
  textures.palm = palm;
  textures.cave = cave;
  textures.bridgeSteel = bridgeSteel;
  textures.range = range;
  horizon = sky;
  textures.local = local;
  grove = trees;
  textures.vault = id === 1 ? null : surface;
  textures.steel = id === 1 ? surface : null;
  textures.wear = wearMap;
  await Promise.all([
    common,
    stream,
    large ? denseScenery(renderer) : null,
    large ? loadGrove(id, 6) : null,
    large ? loadCrowns(id) : null,
  ]);
  return { uploads: Promise.all(uploads) };
}

// Bare schist, read at two scales so the scan never lines up with itself.
// Seepage darkens whole runs from crown to floor and polishes the stone.
const blasted = `
     vec2 st=vMapUv;
     float station=st.x*5.;
     float section=st.y*5.;
     vec3 fine=texture2D(map,st).rgb;
     // Only the blurred mass of the second read is used: two sharp beddings
     // at different angles would weave into a cross-hatch.
     float mass=dot(textureLod(map,st*.23+.37,5.).rgb,vec3(.3,.59,.11));
     vec3 bedrock=fine*(.5+2.2*mass);
     bedrock=mix(vec3(dot(bedrock,vec3(.3,.59,.11))),bedrock,.7);
     float run=textureLod(map,vec2(st.x*.31,st.y*.045),5.5).g;
     float seep=smoothstep(.12,.3,run+.25*(mass-.2));
     // Water follows joints down each wall. Use an elongated sample of
     // the existing rock, fading the thin runnels at a grazing angle.
     float rivulet=texture2D(map,st*vec2(2.38,.19)+.073*fine.rg).g;
     float film=(1.-smoothstep(.05,.24,rivulet+.17*fine.g))*(1.-.68*seep);
     film*=1.-smoothstep(.05,.23,length(fwidth(st)));
     diffuseColor.rgb*=bedrock*mix(vec3(.36,.38,.4),vec3(1.),seep)*(1.-.26*film);
     float skylight=pow(max(0.,sin(section*.087266)),2.);
   `;
// Lamps stand on both verges every nine metres. Light the wall from the two
// nearest ones, in the frame of the rock face, so that ledges throw shade.
const lampLight = `
     vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
     vec2 ux=dFdx(vMapUv),uy=dFdy(vMapUv);
     float turn=sign(ux.x*uy.y-ux.y*uy.x);
     vec3 along=normalize((px*uy.y-py*ux.y)*turn+1e-7),rise=normalize((py*ux.x-px*uy.x)*turn+1e-7);
     vec3 face=normalize(cross(px,py));
     float up=section<18.?section:36.-section;
     rise*=section<18.?1.:-1.;
     float gap=mod(station,9.);
     float lit=0.,shine=0.;
     vec3 view=normalize(vViewPosition);
     for(int i=0;i<3;i++){
       vec3 ray=(float(i)*9.-9.-gap+(gap>4.5?9.:0.))*along-(up-1.2)*1.11*rise+3.6*face;
       vec3 l=normalize(ray);
       float falloff=1./(1.+.105*dot(ray,ray));
       float cosine=max(0.,dot(normal,l));
       lit+=(cosine+.055)*falloff;
       vec3 halfRay=normalize(l+view+1.e-6);
       float lobe=clamp(dot(normal,halfRay),0.,1.);
       shine+=pow(lobe,30.)*falloff*cosine;
     }
     float open=.35+.65*clamp(dot(normal,face),0.,1.);
     float recess=mix(.48,1.,open)*smoothstep(.025,.17,.07+mass+.36*fine.g);
     outgoingLight*=1.-.36*film;
     outgoingLight+=diffuseColor.rgb*(vec3(3.25,2.02,1.12)*lit*recess+
       vec3(.14,.19,.26)*(.35+.65*skylight)*open);
     outgoingLight+=vec3(1.,.64,.32)*shine*film*1.84;
     #include <opaque_fragment>
   `;

// The tunnel uses a continuous chart in metres, with warm pools of light
// anchored to the actual lamps and a cooler reflection from the road.
export function caveStone() {
  const mat = new T.MeshStandardMaterial({
    ...(textures.cave || textures.vault || textures.rocks_ground_05),
    color: textures.cave ? 0xffffff : 0xcbc7bd,
    roughness: 0.72,
    side: T.DoubleSide,
    normalScale: new T.Vector2(1.16, 1.16),
  });
  const bare = !!textures.cave;
  mat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <map_fragment>",
        bare
          ? blasted
          : `
     vec2 st=vMapUv;
     float station=st.x*5.;
     float section=st.y*5.;
     vec3 layers=texture2D(map,st*vec2(.43,.67)).rgb;
     vec3 bedrock=texture2D(map,st+layers.rg*.11).rgb;
     float seep=smoothstep(.075,.32,texture2D(map,st*vec2(1.92,.27)).g);
     diffuseColor.rgb*=bedrock*(.82+layers*1.38)*mix(vec3(.59,.69,.75),vec3(1.),seep);
     float beam=length(vec2(mod(station+4.5,9.)-4.5,min(section,36.-section)-1.72));
     float light=1./(1.+.39*beam*beam);
     float skylight=pow(max(0.,sin(section*.087266)),2.);
   `,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `
     float roughnessFactor=.34+.49*seep;
   `,
      )
      .replace(
        "#include <opaque_fragment>",
        bare
          ? lampLight
          : `
     float relief=clamp(.53+dot(normal,normalize(vec3(.35,-.68,.23)))*.44,.08,1.);
     outgoingLight+=diffuseColor.rgb*relief*(vec3(3.4,1.64,.47)*light+vec3(.16,.29,.52)*skylight);
     #include <opaque_fragment>
   `,
      );
  };
  return mat;
}
