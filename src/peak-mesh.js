import * as T from "three";
import { radiusAt } from "./range-layout.js";

// One draw per wedge. Eight independent radial ranges allow the main
// camera and the cube camera to submit different parts of the same mesh.
export function decodePeaks(data) {
  const raw = new DataView(data);
  const slices = [];
  let ptr = 0;
  const sin = new Float64Array(1025),
    cos = new Float64Array(1025);
  for (let i = 0; i <= 1024; i++) {
    const a = ((i % 1024) * Math.PI) / 512;
    sin[i] = Math.sin(a);
    cos[i] = Math.cos(a);
  }
  for (let slice = 0; slice < 8; slice++) {
    const blocks = [],
      cells = [],
      bandStarts = [0];
    let count = 0,
      faces = 0;
    for (let b = 0; b < 8; b++) {
      const n = raw.getUint16(ptr, true),
        k = raw.getUint16(ptr + 2, true);
      ptr += 4;
      if (n < 3 || n > 129 * 33 || k < 3 || k % 3 || k > 128 * 32 * 6)
        throw Error("Invalid terrain cell");
      blocks.push({ n, k, offset: ptr });
      ptr += n * 6 + k * 2;
      count += n;
      faces += k;
      bandStarts.push(faces);
    }
    const xyz = new Float32Array(count * 3),
      chart = new Float32Array(count * 2),
      exposure = new Uint8Array(count * 2),
      indices = new Uint16Array(faces);
    let start = 0;
    const point = new T.Vector3();
    for (let b = 0; b < 8; b++) {
      const { n, k, offset } = blocks[b];
      const box = new T.Box3();
      for (let j = 0; j < n; j++) {
        const p = offset + j * 6,
          q = j + start;
        const x = raw.getUint8(p),
          y = raw.getUint8(p + 1);
        if (x > 128 || y > 32) throw Error("Invalid terrain coordinate");
        const i = slice * 128 + x,
          t = (b * 32 + y) / 256,
          r = radiusAt(t);
        point.set(
          298 + sin[i] * r,
          raw.getInt16(p + 2, true) / 16,
          -123 - cos[i] * r,
        );
        point.toArray(xyz, 3 * q);
        box.expandByPoint(point);
        chart[2 * q] = i / 1024;
        chart[2 * q + 1] = t;
        exposure[2 * q] = raw.getUint8(p + 4);
        exposure[2 * q + 1] = raw.getUint8(p + 5);
      }
      cells.push(box);
      for (let j = 0; j < k; j++) {
        const index = raw.getUint16(offset + 6 * n + 2 * j, true);
        if (index >= n) throw Error("Invalid terrain triangle");
        indices[bandStarts[b] + j] = start + index;
      }
      start += n;
    }
    const geometry = new T.BufferGeometry();
    geometry.setAttribute("position", new T.BufferAttribute(xyz, 3));
    geometry.setAttribute("uv", new T.BufferAttribute(chart, 2));
    geometry.setAttribute(
      "skyAccess",
      new T.BufferAttribute(exposure, 2, true),
    );
    geometry.setIndex(new T.BufferAttribute(indices, 1));
    slices.push({ geometry, cells, bandStarts });
  }
  if (ptr !== data.byteLength) throw Error("Unexpected terrain bytes");
  return slices;
}
