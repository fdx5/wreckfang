import * as T from "three";
import { closeRock } from "./rock-shell.js";

// Dense near meshes and 4K charts of the rock scans. They share the frame and
// the UV layout of the compact meshes, which stay as the middle distance.
export const dense = {};
const file = (name) => new URL(`./rocks/${name}`, import.meta.url).href;
const closed = ["crag", "bluff", "headland"];

export function rockGeometry(data, origin) {
  const count = new Uint32Array(data, 0, 1)[0];
  const buffer = new T.InterleavedBuffer(
    new Float32Array(data, 4, count * 8),
    8,
  );
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.InterleavedBufferAttribute(buffer, 3, 0));
  geo.setAttribute("normal", new T.InterleavedBufferAttribute(buffer, 3, 3));
  geo.setAttribute("uv", new T.InterleavedBufferAttribute(buffer, 2, 6));
  geo.setIndex(new T.BufferAttribute(new Uint16Array(data, 4 + count * 32), 1));
  // Use the pivot of the compact mesh, not the slightly larger scan bounds.
  geo.translate(-origin.x, -origin.y, -origin.z);
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return geo;
}

async function read(name) {
  const url = file(name);
  const get = async (path) => {
    const response = await fetch(path);
    if (!response.ok) throw Error("Rock mesh " + name + " " + response.status);
    return response.arrayBuffer();
  };
  return get(url).catch((error) => {
    if (!url.includes("cdn.jsdelivr.net")) throw error;
    return get(url.replace("cdn.jsdelivr.net", "fastly.jsdelivr.net"));
  });
}

const pending = {};
export function denseRock(key, origin) {
  return (pending[key] ??= read(`rock-${key}.bin`)
    .then((data) => {
      const geo = rockGeometry(data, origin);
      if (closed.includes(key)) closeRock(geo);
      return (dense[key] = geo);
    })
    .catch((error) => {
      pending[key] = null;
      console.warn("Using compact rock", key, error);
    }));
}

// 4096 px charts take about 85 MB each once mipmapped, so reserve them for
// machines with a large texture limit and plenty of memory.
export const largeCharts = (renderer) =>
  renderer.capabilities.maxTextureSize >= 16384 &&
  (globalThis.navigator?.deviceMemory ?? 8) >= 8;

export async function rockCharts(key, anisotropy = 8) {
  const loader = new T.TextureLoader();
  const [map, normalMap] = await Promise.all(
    ["diff", "nor_gl"].map(async (part) => {
      const t = await loader.loadAsync(file(`rock-${key}-${part}.avif`));
      if (part === "diff") t.colorSpace = T.SRGBColorSpace;
      t.flipY = false;
      t.anisotropy = anisotropy;
      t.wrapS = t.wrapT = T.RepeatWrapping;
      return t;
    }),
  );
  return { map, normalMap };
}
