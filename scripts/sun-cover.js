import { roadWidth, stripWidth } from "../src/shoulder.js";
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
    track = new Circuit(id, true),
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
  const cuts = [];
  const casters = new T.Scene(),
    materials = new Map();
  for (const { group } of chunks) {
    group.traverseVisible((o) => {
      if (!o.isMesh) return;
      if (
        o.userData.movingScenery ||
        o.material.transparent ||
        o.material.isShaderMaterial ||
        o.geometry.attributes.surface ||
        o.name === "suspension-span" ||
        o.name === "grass"
      ) {
        o.visible = false;
        return;
      }
      if (o.name === "cut-bank") cuts.push(o.geometry);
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
  const width = roadWidth,
    total = 8 * rows;

  const output = new Uint8Array(stripWidth * total);
  // The receivers are the exact bank triangles, including the foot of a
  // retaining wall. Keep both sides of an overpass in separate UV charts.
  const banks = new T.Scene();
  const windowUV = new T.Vector2();
  const bankPass = pass.clone();
  bankPass.uniforms = { ...pass.uniforms, windowUV: { value: windowUV } };
  bankPass.vertexShader = `
    uniform mat4 sunVP;
    uniform vec2 windowUV;
    varying vec3 shade;
    void main(){
      shade=(sunVP*vec4(position,1.)).xyz*.5+.5;
      gl_Position=vec4(uv.x*2./${stripWidth}.,2.*(uv.y-windowUV.x)*windowUV.y-1.,0.,1.);
    }`;
  bankPass.fragmentShader = pass.fragmentShader.replace(
    "vec3 q=shade",
    "if(max(abs(shade.x-.5),abs(shade.y-.5))>.499)discard;vec3 q=shade",
  );
  for (const g of cuts) {
    const receiver = new T.Mesh(g, bankPass);
    receiver.frustumCulled = false;
    banks.add(receiver);
  }
  const directions = [
    sun,
    ...[0, 1, 2].map((j) =>
      new T.Vector3(Math.sin(j * 2.094), 0.84, Math.cos(j * 2.094)).normalize(),
    ),
  ];

  for (let part = 0; part < 16; part++) {
    const first = Math.floor((total * part) / 16),
      end = Math.floor((total * (part + 1)) / 16);
    const center = track.point(((first + end) * 0.5 * track.length) / total);
    const bankPixels = new Uint8Array(stripWidth * (end - first) * 4);
    const targetBank = new T.WebGLRenderTarget(stripWidth, end - first);
    windowUV.set(
      (first * track.length) / total,
      total / (track.length * (end - first)),
    );
    // Offline sky exposure and the key light share a single byte. Keep
    // the sun last so the unchanged road pass reuses its depth texture.
    for (const d of [directions[1], directions[2], directions[3], sun]) {
      cam.position.copy(center).addScaledVector(d, 155);
      cam.lookAt(center);
      gl.setRenderTarget(shadow);
      gl.render(casters, cam);
      matrix.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
      pass.uniforms.bias.value = (d === sun ? 0.117 : 0.16) / d.y / 299;
      gl.setRenderTarget(targetBank);
      gl.render(banks, clip);
      gl.readRenderTargetPixels(
        targetBank,
        0,
        0,
        stripWidth,
        end - first,
        bankPixels,
      );
      for (let i = 0; i < bankPixels.length; i += 4) {
        const x = (i / 4) % stripWidth;
        if (x >= 32 && x < stripWidth - 32) continue;
        const idx = first * stripWidth + i / 4;
        const combined =
          output[idx] + Math.round(bankPixels[i] * (d === sun ? 0.64 : 0.12));
        output[idx] =
          d === sun ? Math.min(255, Math.round(combined / 16) * 16) : combined;
      }
    }
    pass.uniforms.bias.value = 0.26 / sun.y / 299;
    targetBank.dispose();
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
      output[
        (first + Math.floor(i / 4 / width)) * stripWidth +
          (stripWidth - width) / 2 +
          ((i / 4) % width)
      ] = bytes[i];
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
