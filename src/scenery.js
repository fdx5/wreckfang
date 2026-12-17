import { textureAsset, binaryAsset } from "./assets.js";
import indices from "./rock-indices.js";
import * as T from "three";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
export const textures = {},
  scans = {};
export const environment = {};
const distant = {};
export function reducedRock(key, geometry) {
  const bytes = Uint8Array.from(atob(indices[key]), (c) => c.charCodeAt(0));
  const low = new T.BufferGeometry();
  for (const [name, attr] of Object.entries(geometry.attributes))
    low.setAttribute(name, attr);
  low.setIndex(new T.BufferAttribute(new Uint16Array(bytes.buffer), 1));
  return low;
}
const base = "surface/";
export async function scenery() {
  const loader = new T.TextureLoader();
  await Promise.all([
    textureAsset(new HDRLoader(), base + "speedway.hdr").then((hdr) => {
      hdr.mapping = T.EquirectangularReflectionMapping;
      environment.hdr = hdr;
    }),
    ...["muddy_tracks", "rocks_ground_05", "gravel"].map(async (key) => {
      const [map, normalMap] = await Promise.all(
        ["Diffuse", "nor_gl"].map(async (part) => {
          const t = await textureAsset(
            loader,
            base + key + "_" + part + ".webp",
          );
          if (part === "Diffuse") t.colorSpace = T.SRGBColorSpace;
          t.wrapS = t.wrapT = T.RepeatWrapping;
          t.anisotropy = 8;
          return t;
        }),
      );
      textures[key] = { map, normalMap };
    }),
    ...["crag", "bluff", "granite", "race", "rally"].map(async (key, index) => {
      const scan = index < 3;
      const [map, normalMap, aoMap] = await Promise.all(
        ["albedo", "normal", "arm"].map(async (suffix) => {
          const t = await textureAsset(
            loader,
            base + key + "-" + suffix + ".webp",
          );
          if (suffix === "albedo") t.colorSpace = T.SRGBColorSpace;
          t.flipY = !scan;
          t.anisotropy = scan ? 6 : 8;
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
        geo.translate(-center.x, -b.min.y, -center.z);
        scans[key] = geo;
        distant[key] = reducedRock(key, geo);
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
export function terrainBatch(track) {
  const mats = {};
  for (const k of Object.keys(scans)) {
    const m = (mats[k] = stoneMaterial(
      k,
      [0xffb89e, 0xbaa78d, 0x9c9394, 0x8dc8ff, 0x727e68, 0xd0b697][track.id],
      1,
      1.25,
    ));
    m.color.multiplyScalar(track.id === 2 ? 0.83 : 1.12);
    m.onBeforeCompile = (shader) => {
      shader.uniforms.cliffMap = {
        value:
          track.id === 3 && textures.local
            ? textures.local.map
            : textures.rocks_ground_05.map,
      };
      shader.uniforms.strata = { value: track.id === 0 ? 1 : 0.36 };
      shader.uniforms.polarRock = { value: track.id === 3 ? 1 : 0 };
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
        "uniform sampler2D cliffMap;uniform float strata,polarRock;varying vec3 rockCoord;varying float bankHeight;\n" +
        shader.fragmentShader.replace(
          "#include <map_fragment>",
          `
         #include <map_fragment>
         float h=rockCoord.y+.127*sin(rockCoord.z*.8)+.2*sin(rockCoord.x*.39);
         vec2 p=vec2(rockCoord.x*.25+rockCoord.z*.19,h*.33);
         vec3 weights=pow(abs(inverseTransformDirection(normalize(vNormal),viewMatrix)),vec3(4.));
         weights/=max(.001,weights.x+weights.y+weights.z);
         vec3 noise=texture2D(cliffMap,vec2(rockCoord.z*.26,h*.31)).rgb*weights.x+
         texture2D(cliffMap,rockCoord.xz*.24).rgb*weights.y+
         texture2D(cliffMap,vec2(rockCoord.x*.26,h*.31)).rgb*weights.z;
         if(polarRock>.5)noise*=.52;
         float ridge=smoothstep(.65,1.,sin(h*4.+sin(h*1.6)+noise.g*2.));
         float grain=texture2D(cliffMap,p*2.31).r*(polarRock>.5?.52:1.);
         float layer=.73+.41*smoothstep(-1.,.72,sin(h*1.44+noise.r));
         diffuseColor.rgb*=mix(vec3(1.),vec3(layer,layer*.89,layer*.84),strata);
         diffuseColor.rgb*=.62+.33*smoothstep(.06,1.58,bankHeight);
         diffuseColor.rgb*=clamp(.54+1.39*noise.r+.49*grain-.16*ridge,.42,1.92);
         if(polarRock>0.){
           float ledge=inverseTransformDirection(normalize(vNormal),viewMatrix).y;
           float cap=smoothstep(.26,.69,ledge+grain*.58+ridge*.08);
           float depth=clamp(.19+diffuseColor.g*2.+.52*noise.b-.16*ridge,.0,1.);
           vec3 ice=mix(vec3(.013,.073,.148),vec3(.22,.6,.76),depth);
           // Irregular deep inclusions along the stress direction of the ice.
           float stress=rockCoord.x*.813+rockCoord.z*.67+h*.29+sin(h*.83+grain)*.81+noise.r*.94;
           float crack=abs(sin(stress*1.24));
           float seam=1.-smoothstep(.012,.055+fwidth(stress),crack);
           float blue=exp(-2.7*crack)*(.3+.7*ridge);
           ice=mix(ice,vec3(.016,.126,.212),blue*.81);
           ice+=vec3(.09,.19,.24)*seam;
           float snow=smoothstep(.12,.59,ledge+noise.g*.89+grain*.42-.16*blue);
           diffuseColor.rgb=mix(ice,vec3(.61,.83,.95),max(cap,snow))*(.57+.52*grain+.28*noise.g-.079*ridge);
           diffuseColor.rgb*=.67+.36*smoothstep(.01,.85,bankHeight);
         }
       `,
        );
    };
  }
  return (group) => {
    const placements = {};
    function add(key, s, x, base, rotation, sx, sy, sz) {
      const dummy = new T.Object3D();
      dummy.position.copy(track.roadside(s, x, base));
      dummy.quaternion.copy(track.at(s).q);
      dummy.rotateY(rotation);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      (placements[key] ??= []).push(dummy.matrix);
    }
    function finish() {
      for (const [key, list] of Object.entries(placements)) {
        const mesh = new T.InstancedMesh(scans[key], mats[key], list.length);
        mesh.name = "outcrop";
        mesh.userData.lod = { near: scans[key], far: distant[key] };
        list.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
        mesh.receiveShadow = true;
        mesh.castShadow = true;
        group.add(mesh);
      }
    }
    return { add, finish };
  };
}
