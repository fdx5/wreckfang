import { textureAsset, binaryAsset } from "./assets.js";
import indices from "./rock-indices.js";
import * as T from "three";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
export const textures = {},
  scans = {};
export const environment = {};
const distant = {};
// The sun sees layer 0 plus this layer. Keep the full surface in the
// main view and reuse the reduced indices for the depth-only pass.
export const shadowLayer = 3;
export function setSceneryDetail(mesh, near, shadows) {
  const { lod } = mesh.userData;
  mesh.geometry = near ? lod.near : lod.far;
  mesh.castShadow = false;
  let caster = mesh.userData.caster;
  if (near && shadows && !caster) {
    caster = new T.InstancedMesh(lod.far, mesh.material, mesh.count);
    caster.instanceMatrix = mesh.instanceMatrix;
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
        value: (textures.vault || textures.rocks_ground_05).map,
      };
      shader.uniforms.forestRock = {
        value: track.id === 2 || track.id === 4 ? 1 : 0,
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
        "uniform sampler2D cliffMap;uniform float strata,polarRock,forestRock;varying vec3 rockCoord;varying float bankHeight;\n" +
        shader.fragmentShader.replace(
          "#include <map_fragment>",
          `
         #include <map_fragment>
         float h=rockCoord.y+.127*sin(rockCoord.z*.8)+.2*sin(rockCoord.x*.39);
         vec2 p=vec2(rockCoord.x*.25+rockCoord.z*.19,h*.33);
         vec3 weights=pow(abs(inverseTransformDirection(normalize(vNormal),viewMatrix)),vec3(4.));
         weights/=max(.001,weights.x+weights.y+weights.z);
         vec3 chart=vec3(rockCoord.x,h,rockCoord.z)*mix(.198,.112,strata);
         vec3 noise=texture2D(cliffMap,chart.zy).rgb*weights.x+
         texture2D(cliffMap,chart.xz).rgb*weights.y+
         texture2D(cliffMap,chart.xy).rgb*weights.z;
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
            float slope=inverseTransformDirection(normalize(vNormal),viewMatrix).y;
            float moss=smoothstep(.39,.93,.67*slope+noise.g+fractured.r*1.55+.34*grain);
            diffuseColor.rgb=mix(diffuseColor.rgb,noise*vec3(.37,.56,.26),.23+.58*moss);
         }
         diffuseColor.rgb*=mix(vec3(1.),vec3(layer,layer*.89,layer*.84),strata);
         if(strata>.9){
            float iron=smoothstep(.07,.32,sediment+.44*fractured.r);
            diffuseColor.rgb=mix(diffuseColor.rgb,noise*vec3(1.,.72,.57),.49)*(.69+.52*iron)*(1.-.19*fissure);
         }
         diffuseColor.rgb*=.62+.33*smoothstep(.06,1.58,bankHeight);
         diffuseColor.rgb*=clamp(.57+1.55*noise.g+.48*grain-.08*ridge,.45,1.46);
         if(polarRock>0.){
           float ledge=inverseTransformDirection(normalize(vNormal),viewMatrix).y;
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
           diffuseColor.rgb*=.57+.44*smoothstep(.01,.85,bankHeight);
         }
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
        float fineHeight=(grain*.021+noise.g*.045+fractured.r*.074-.016*strata*fissure)*(1.-smoothstep(20.,77.,length(vViewPosition)));
        vec3 gradient=dFdx(fineHeight)*ax+dFdy(fineHeight)*ay;
        normal=normalize(normal-sign(det)*gradient/max(1e-5,abs(det)));
        if(polarRock>.5){
          float drift=smoothstep(.17,.72,inverseTransformDirection(normal,viewMatrix).y+grain*.3);
          roughnessFactor=mix(.41+.18*noise.r,.85,drift);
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
