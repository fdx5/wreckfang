import * as T from "three";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
const textures = {},
  scans = {};
export const environment = {};
const base = "/surface/";
export async function scenery() {
  const loader = new T.TextureLoader();
  await Promise.all([
    new HDRLoader().loadAsync(base + "speedway.hdr").then((hdr) => {
      hdr.mapping = T.EquirectangularReflectionMapping;
      environment.hdr = hdr;
    }),
    ...["crag", "bluff", "granite", "race", "rally"].map(async (key, index) => {
      const scan = index < 3;
      const [map, normalMap, aoMap] = await Promise.all(
        ["albedo", "normal", "arm"].map(async (suffix) => {
          const t = await loader.loadAsync(base + key + "-" + suffix + ".webp");
          if (suffix === "albedo") t.colorSpace = T.SRGBColorSpace;
          t.flipY = !scan;
          t.anisotropy = scan ? 2 : 6;
          t.wrapS = t.wrapT = T.RepeatWrapping;
          return t;
        }),
      );
      textures[key] = { map, normalMap, aoMap };
      if (scan) {
        const data = await (await fetch(base + key + ".bin")).arrayBuffer();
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
      }
    }),
  ]);
}
export const isSurface = (t) =>
  Object.values(textures).some((s) => s.map === t);
export function stoneMaterial(key, color, roughness, normal) {
  const props = textures[key];
  const mat = new T.MeshStandardMaterial({
    ...props,
    color,
    roughness,
    normalScale: new T.Vector2(normal, normal),
    roughnessMap: key === "rally" ? null : props.aoMap,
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
      [0xffb89e, 0xbaa78d, 0x9c9394][track.id],
      1,
      1.25,
    ));
    m.color.multiplyScalar(1.42);
  }
  return (group) => {
    const placements = {};
    function add(key, s, x, base, rotation, sx, sy, sz) {
      const dummy = new T.Object3D();
      dummy.position.copy(track.point(s, x, base));
      dummy.quaternion.copy(track.at(s).q);
      dummy.rotateY(rotation);
      dummy.scale.set(sx, sy, sz);
      dummy.updateMatrix();
      (placements[key] ??= []).push(dummy.matrix);
    }
    function finish() {
      for (const [key, list] of Object.entries(placements)) {
        const mesh = new T.InstancedMesh(scans[key], mats[key], list.length);
        list.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
        mesh.receiveShadow = true;
        mesh.castShadow = true;
        group.add(mesh);
      }
    }
    return { add, finish };
  };
}
