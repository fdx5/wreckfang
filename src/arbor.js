import * as T from "three";
import { natureFile } from "./detail.js";
import { softFoliage } from "./crisp.js";

// Bough cards baked from photoscanned trees (scripts/blender/bake_tree.py).
// Boles and leaves share one vertex buffer, one atlas and one draw call.
const groves = [
  ["karee", "lucida"],
  ["maple", "karee", "lucida"],
  ["firb", "maple", "lucida"],
  [],
  ["firb", "maple", "jacaranda", "lucida"],
  ["island", "jacaranda", "lucida"],
];
const species = {};
let active;

export function treeGeometry(data) {
  const length = new DataView(data).getUint32(0, true);
  const head = JSON.parse(
    new TextDecoder().decode(new Uint8Array(data, 4, length)),
  );
  const start = 4 + length;
  const packed = new Float32Array(data, start, head.vertices * 9);
  const attributes = [
    ["position", 3, 0],
    ["normal", 3, 3],
    ["uv", 2, 6],
    ["shade", 1, 8],
  ].map(([name, size, offset]) => {
    const values = new Float32Array(head.vertices * size);
    for (let i = 0; i < head.vertices; i++)
      for (let k = 0; k < size; k++)
        values[i * size + k] = packed[i * 9 + offset + k];
    return [name, new T.BufferAttribute(values, size)];
  });
  const make = (first, count) => {
    const g = new T.BufferGeometry();
    for (const [name, attribute] of attributes) g.setAttribute(name, attribute);
    const indices = start + head.vertices * 36 + first * 2;
    g.setIndex(new T.BufferAttribute(new Uint16Array(data, indices, count), 1));
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  };
  return {
    near: make(0, head.near),
    far: make(head.near, head.far),
    height: head.height,
  };
}

async function loadSpecies(name, anisotropy) {
  const loader = new T.TextureLoader();
  const [map, normalMap, data] = await Promise.all([
    loader.loadAsync(natureFile(`tree-${name}.avif`)),
    loader.loadAsync(natureFile(`tree-${name}-n.avif`)),
    fetch(natureFile(`tree-${name}.bin`)).then((r) => {
      if (!r.ok) throw Error("Tree mesh " + name + " " + r.status);
      return r.arrayBuffer();
    }),
  ]);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = anisotropy;
  return { map, normalMap, ...treeGeometry(data) };
}

// Keep the species shared with the next course on the GPU. Any failure
// leaves the generated trees of that course in place.
export async function loadGrove(id, anisotropy = 4) {
  active = undefined;
  const wanted = groves[id];
  for (const name of Object.keys(species))
    if (!wanted.includes(name)) {
      const { map, normalMap, near, far } = species[name];
      for (const item of [map, normalMap, near, far]) item.dispose();
      delete species[name];
    }
  try {
    await Promise.all(
      wanted.map(async (name) => {
        species[name] ??= await loadSpecies(name, anisotropy);
      }),
    );
    active = id;
  } catch (error) {
    console.warn("Using generated trees", error);
  }
}
export const hasGrove = (id) => active === id && groves[id].length > 0;

// One chart of whole trees for slopes beyond the reach of modelled boughs.
let crowns;
export async function loadCrowns(id) {
  if (id < 2 || crowns) return;
  try {
    crowns = await new T.TextureLoader().loadAsync(natureFile("tree-far.avif"));
    crowns.colorSpace = T.SRGBColorSpace;
    crowns.anisotropy = 4;
  } catch (error) {
    console.warn("Using generated crowns", error);
  }
}
export const distantCrowns = () => crowns;
// Tile column and width over height: fir, maple, jacaranda, broadleaf.
export const crownTiles = [
  [0, 0.4],
  [1, 0.64],
  [2, 1.27],
  [3, 0.93],
];

// Leaves scatter the key light through the blade. Light arriving from
// behind is tinted by the pigment it crosses twice.
const leafLight = `
 #undef RE_Direct
 #define RE_Direct RE_Direct_Leaf
 float leafBody=1.;
 void RE_Direct_Leaf(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in LambertMaterial material,inout ReflectedLight reflectedLight){
   float facing=dot(geometryNormal,directLight.direction);
   float front=clamp(facing*.82+.18,0.,1.);
   float back=clamp(.35-facing*.65,0.,1.)*(1.-leafBody);
   float halo=pow(clamp(-dot(geometryViewDir,directLight.direction),0.,1.),5.)*(1.-leafBody);
   vec3 pigment=material.diffuseColor;
   vec3 through=pigment*vec3(1.15,1.2,.62)*(.62*back+1.15*halo);
   reflectedLight.directDiffuse+=directLight.color*(front*BRDF_Lambert(pigment)+through*RECIPROCAL_PI);
 }
`;

export function leafMaterial(name, id, clock) {
  const { map, normalMap, height } = species[name];
  // The dry-country scans were taken in late summer. Bring them back to a
  // living green before the warm course light is added.
  const pigment = { karee: 0xb9ffd6, lucida: 0xcdffd4 }[name] ?? 0xffffff;
  const m = new T.MeshLambertMaterial({
    color: pigment,
    map,
    normalMap,
    normalScale: new T.Vector2(0.75, 0.75),
    side: T.DoubleSide,
    alphaTest: 0.4,
  });
  m.customProgramCacheKey = () => "arbor";
  m.onBeforeCompile = (s) => {
    s.uniforms.breeze = clock;
    s.uniforms.treeHeight = { value: height };
    // Broadleaf crowns only. Texels per leaflet, zero keeps the scan.
    s.uniforms.leaflet = {
      value: { maple: 34, jacaranda: 26, island: 30 }[name] ?? 0,
    };
    // Atlas v below this line holds bark, which neither glows nor flutters.
    s.uniforms.barkLine = {
      value:
        name === "karee" || name === "lucida" ? -1 : 1024 / map.image.height,
    };
    s.vertexShader =
      "attribute float shade;varying float canopyShade;uniform float breeze,treeHeight,barkLine;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
     #include <begin_vertex>
     canopyShade=shade;
     float phase=instanceMatrix[3].x*.29+instanceMatrix[3].z*.17;
     float lift=position.y/treeHeight;
     float sway=sin(breeze*1.1+phase)+.4*sin(breeze*2.3+phase*1.7);
     transformed.x+=treeHeight*.0045*lift*lift*sway;
     if(uv.y>barkLine)transformed+=normal*treeHeight*.0011*sin(breeze*4.1+phase+dot(position,vec3(2.1,1.3,1.7)));
   `,
      );
    s.fragmentShader =
      "varying float canopyShade;uniform float barkLine,leaflet;\n" +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
     // Coverage shrinks as mipmaps average thin twigs away. Restore it so
     // distant crowns keep the same density as near ones.
     vec2 texels=vMapUv*vec2(textureSize(map,0));
     float level=max(0.,.5*log2(max(dot(dFdx(texels),dFdx(texels)),dot(dFdy(texels),dFdy(texels)))));
     #include <map_fragment>
     diffuseColor.a*=1.+.12*level;
     leafBody=step(vMapUv.y,barkLine);
     if(leafBody<.5&&leaflet>0.){
       // Trees are planted larger than they were scanned. Split each
       // oversized blade into leaflets at the scale of the new crown.
       vec2 at=texels/leaflet,cell=floor(at);
       float cover=0.,tone=0.;
       for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
         vec2 id=cell+vec2(i,j);
         vec3 h=fract(vec3(id.xyx)*vec3(.1031,.103,.0973));h+=dot(h,h.yzx+33.33);h=fract((h.xxy+h.yzz)*h.zyx);
         vec2 q=at-id-.2-.6*h.xy;
         float turn=6.283*h.z;q=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*q;
         float blade=1.-length(q*vec2(1.25,2.5+1.3*abs(q.x)));
         if(blade>cover){cover=blade;tone=h.x-.22*exp(-26.*abs(q.y));}
       }
       float near=1.-smoothstep(1.6,3.6,level);
       diffuseColor.a*=mix(1.,smoothstep(.0,.13,cover),near*.92);
       diffuseColor.rgb*=mix(1.,.62+.8*tone,near);
     }
     diffuseColor.rgb*=mix(.5,1.14,canopyShade);
   `,
        )
        .replace(
          "#include <lights_lambert_pars_fragment>",
          "#include <lights_lambert_pars_fragment>\n" + leafLight,
        )
        // Cards are lit by the crown they belong to, seen from either side.
        .replace(
          "#include <normal_fragment_begin>",
          T.ShaderChunk.normal_fragment_begin.replace(
            /float faceDirection = [^;]*;/,
            "float faceDirection = 1.0;",
          ),
        )
        .replace(
          "#include <lights_fragment_end>",
          `
     #include <lights_fragment_end>
     reflectedLight.indirectDiffuse*=mix(.6,1.24,canopyShade);
   `,
        );
  };
  return softFoliage(m);
}

// One material and one normalised pair of meshes per species and course.
function prepare(name, id, clock, size) {
  const { near, far, height } = species[name];
  const k = size / height;
  const scaled = (g) => {
    const copy = g.clone();
    copy.scale(k, k, k);
    return copy;
  };
  const a = scaled(near);
  const b = new T.BufferGeometry();
  for (const [key, attribute] of Object.entries(a.attributes))
    b.setAttribute(key, attribute);
  b.setIndex(far.index.clone());
  b.boundingBox = a.boundingBox;
  b.boundingSphere = a.boundingSphere;
  const material = leafMaterial(name, id, clock);
  const compile = material.onBeforeCompile;
  material.onBeforeCompile = (s) => {
    compile(s);
    s.uniforms.treeHeight.value = size;
  };
  return { near: a, far: b, material };
}

// A replacement for the generated crowns. Placement stays with the caller:
// matrices expect a tree of the given height standing on the origin.
export function arbor(id, clock) {
  const kinds = new Map();
  const kind = (name, size) => {
    const key = name + size;
    if (!kinds.has(key)) kinds.set(key, prepare(name, id, clock, size));
    return kinds.get(key);
  };
  return function plant(group, name, size, list, shadow = true) {
    if (!list.length) return;
    const { near, far, material } = kind(name, size);
    const mesh = new T.InstancedMesh(near, material, list.length);
    mesh.name = "evergreen";
    mesh.userData = {
      lod: { near, far, ...(shadow ? { shadow: far } : {}) },
      center: 42,
      skipProbe: size < 3,
    };
    list.forEach(([matrix, tint], i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, tint);
    });
    mesh.receiveShadow = true;
    group.add(mesh);
  };
}
// Slight variation between neighbours. Broadleaf stands may turn in autumn.
export function leafTint(random, autumn = 0) {
  const tone = new T.Color().setRGB(
    0.92 + 0.22 * random(1),
    0.94 + 0.12 * random(2),
    0.84 + 0.2 * random(3),
  );
  if (random(4) < autumn) tone.setRGB(1.38, 0.98, 0.62);
  return tone.multiplyScalar(0.82 + 0.4 * random(5));
}
