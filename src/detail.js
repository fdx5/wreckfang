import { streamSite } from "./sites.js";
import * as T from "three";
import { textures } from "./scenery.js";

// Only retain the chosen region on the GPU. The small atlas in the course
// picker doubles as a fallback if the full-size panorama cannot load.
const zones = [
  ["lago_disola", "snow_02"],
  [null, "leaves_forest_ground"],
  ["kloofendal_48d_partly_cloudy_puresky", "coast_sand_01"],
];
const path = (key) => new URL(`./terrain/${key}.webp`, import.meta.url).href;
let active;
export let horizon, grove;
export async function loadDetail(id, renderer) {
  if (active === id) return;
  const stream = streamSite(id);
  const region = zones[id - 3];
  const loader = new T.TextureLoader();
  const owned = [];
  const anisotropy = Math.min(12, renderer.capabilities.getMaxAnisotropy());
  async function read(name, sky = false) {
    const url = path(name);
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
    owned.push(t);
    t.wrapS = T.RepeatWrapping;
    if (!sky) t.wrapT = T.RepeatWrapping;
    if (name === "fern") t.flipY = false;
    if (!name.endsWith("-nor_gl")) t.colorSpace = T.SRGBColorSpace;
    t.anisotropy = sky ? 2 : anisotropy;
    return t;
  }
  const pair = async (key) => {
    const [map, normalMap] = await Promise.all([
      read(key + "-Diffuse"),
      read(key + "-nor_gl"),
    ]);
    return { map, normalMap };
  };
  async function loadFern(uri) {
    const response = await fetch(uri);
    if (!response.ok) throw Error("Fern download failed");
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength !== 22976) throw Error("Incomplete fern geometry");
    return buffer;
  }
  const forest = async () => {
    const uri = new URL("./fern.bin", import.meta.url).href;
    const [bark, sprays, fern, data] = await Promise.all([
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
  let next = [];
  try {
    next = await Promise.all([
      region?.[0] ? read(region[0], true) : null,
      region ? pair(region[1]) : null,
      id === 4 ? pair("rock_face_03") : null,
      id === 2 || id === 4 ? forest() : null,
    ]);
    active = id;
  } catch (error) {
    active = undefined;
    console.warn(
      "Using standard terrain after a detail download failed",
      error,
    );
    for (const t of owned) t.dispose();
  }
  for (const t of [
    horizon,
    grove?.bark,
    grove?.sprays,
    grove?.fern,
    ...Object.values(textures.local || {}),
    ...Object.values(textures.vault || {}),
  ])
    t?.dispose();
  [horizon, textures.local, textures.vault, grove] = next;
  await stream;
}

// The tunnel uses a continuous chart in metres, with warm pools of light
// anchored to the actual lamps and a cooler reflection from the road.
export function caveStone() {
  const mat = new T.MeshStandardMaterial({
    ...(textures.vault || textures.rocks_ground_05),
    color: 0xcbc7bd,
    roughness: 0.72,
    side: T.DoubleSide,
    normalScale: new T.Vector2(1.16, 1.16),
  });
  mat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader
      .replace(
        "#include <map_fragment>",
        `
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
        `
     float relief=clamp(.53+dot(normal,normalize(vec3(.35,-.68,.23)))*.44,.08,1.);
     outgoingLight+=diffuseColor.rgb*relief*(vec3(3.4,1.64,.47)*light+vec3(.16,.29,.52)*skylight);
     #include <opaque_fragment>
   `,
      );
  };
  return mat;
}
