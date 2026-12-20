// Offline only. Draw the actual static cutouts and silhouettes from the sun,
// then unwrap their depth onto the banked track. No extra pass during racing.
import * as T from "three";
import { Circuit } from "../src/race.js";
import { buildCircuit, preload, courseMaps } from "../src/land.js";
import { scenery, textures } from "../src/scenery.js";
import { loadDetail, grove } from "../src/detail.js";
import { sunlight } from "../src/range-layout.js";

export async function castCover(id, rows) {
  const gl = new T.WebGLRenderer({ antialias: false });
  const scene = new T.Scene(),
    track = new Circuit(id),
    sun = new T.Vector3(...sunlight[id]).normalize();
  await Promise.all([
    preload(),
    courseMaps(),
    scenery(false),
    loadDetail(id, gl),
  ]);
  if (!textures.range || ([2, 4].includes(id) && !grove))
    throw Error("Incomplete course");
  const { chunks } = await buildCircuit(
    scene,
    track,
    sun,
    gl.capabilities.maxTextureSize,
  );
  const casters = new T.Scene(),
    materials = new Map();
  for (const { group } of chunks) {
    group.traverseVisible((o) => {
      if (!o.isMesh) return;
      if (
        o.material.transparent ||
        o.material.isShaderMaterial ||
        o.geometry.attributes.surface ||
        o.name === "suspension-span" ||
        o.name === "grass"
      ) {
        o.visible = false;
        return;
      }
      const mat = o.material;
      if (!materials.has(mat))
        materials.set(
          mat,
          new T.MeshBasicMaterial({
            side: T.DoubleSide,
            colorWrite: false,
            map: mat.alphaTest ? mat.map : null,
            alphaTest: mat.alphaTest,
          }),
        );
      o.material = materials.get(mat);
      if (o.userData.lod) o.geometry = o.userData.lod.near;
      o.visible = true;
    });

    casters.add(group);
  }
  const size = 2048;
  const texture = new T.DepthTexture(size, size, T.UnsignedIntType);
  texture.compareFunction = T.LessEqualCompare;
  texture.minFilter = texture.magFilter = T.LinearFilter;
  const shadow = new T.WebGLRenderTarget(size, size, {
    depthTexture: texture,
    format: T.RedFormat,
  });
  const cam = new T.OrthographicCamera(-104, 104, 104, -104, 1, 300);
  const strip = new T.Scene(),
    clip = new T.Camera();
  const matrix = new T.Matrix4();
  const pass = new T.ShaderMaterial({
    uniforms: {
      depthMap: { value: texture },
      sunVP: { value: matrix },
      bias: { value: 0.26 / sun.y / 299 },
    },
    side: T.DoubleSide,
    vertexShader: `
   uniform mat4 sunVP;
   varying vec3 shade;
   void main(){
    shade=(sunVP*vec4(position,1.)).xyz*.5+.5;
    gl_Position=vec4(uv*2.-1.,0.,1.);
   }`,
    fragmentShader: `
   uniform highp sampler2DShadow depthMap;
   uniform float bias;
   varying vec3 shade;
   void main(){
     vec3 q=shade-vec3(0.,0.,bias);
     vec3 dx=vec3(.00068,0.,0.);
     vec3 dy=dx.yxz;
     float open=.24*texture(depthMap,q);
     open+=.19*(texture(depthMap,q+dx)+texture(depthMap,q-dx)+texture(depthMap,q+dy)+texture(depthMap,q-dy));
     gl_FragColor=vec4(1.-open,0.,0.,1.);
   }`,
  });
  const width = 192,
    total = 8 * rows;
  const output = new Uint8Array(width * total);
  for (let part = 0; part < 16; part++) {
    const first = Math.floor((total * part) / 16),
      end = Math.floor((total * (part + 1)) / 16);
    const center = track.point(((first + end) * 0.5 * track.length) / total);
    cam.position.copy(center).addScaledVector(sun, 155);
    cam.lookAt(center);
    gl.setRenderTarget(shadow);
    gl.render(casters, cam);
    matrix.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    const geo = new T.BufferGeometry(),
      pos = [],
      uv = [],
      index = [];
    for (let row = first; row <= end; row++) {
      const s = (row * track.length) / total;
      for (let j = 0; j <= 4; j++) {
        pos.push(...track.roadside(s, ((j - 2) * width) / 36, 0.03).toArray());
        uv.push(j / 4, (row - first) / (end - first));
        const p = pos.length / 3 - 1;
        if (j && row > first) index.push(p - 6, p - 5, p, p - 6, p, p - 1);
      }
    }
    geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(index);
    const mesh = new T.Mesh(geo, pass);
    mesh.frustumCulled = false;
    strip.add(mesh);
    const target = new T.WebGLRenderTarget(width, end - first);
    gl.setRenderTarget(target);
    gl.render(strip, clip);
    const bytes = new Uint8Array(width * (end - first) * 4);
    gl.readRenderTargetPixels(target, 0, 0, width, end - first, bytes);
    for (let i = 0; i < bytes.length; i += 4)
      output[first * width + i / 4] = bytes[i];
    strip.remove(mesh);
    geo.dispose();
    target.dispose();
  }
  if (gl.getContext().getError() || gl.getContext().isContextLost())
    throw Error("Cover mask render failed");
  gl.dispose();
  let result = "";
  for (let i = 0; i < output.length; i += 16384)
    result += String.fromCharCode(...output.subarray(i, i + 16384));
  return btoa(result);
}
