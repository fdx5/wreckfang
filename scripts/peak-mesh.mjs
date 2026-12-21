import { MeshoptSimplifier } from "meshoptimizer";
import { radiusAt } from "../src/range-layout.js";

// Pack a fine elevation mesh into the same 8 x 8 culling cells as the
// compact range. Lock every shared border during offline reduction. A
// vertex is two local chart bytes, signed height and two visibility bytes.
export async function bakePeaks(samplePoint) {
  await MeshoptSimplifier.ready;
  const blocks = [];
  const width = 128,
    depth = 32;
  for (let slice = 0; slice < 8; slice++)
    for (let band = 0; band < 8; band++) {
      const count = (width + 1) * (depth + 1);
      const xyz = new Float32Array(count * 3);
      const records = Buffer.alloc(count * 6);
      const faces = [];
      for (let j = 0; j <= depth; j++)
        for (let i = 0; i <= width; i++) {
          const u = ((slice * width + i) % 1024) / 1024,
            v = (band * depth + j) / 256;
          const r = radiusAt(v),
            a = u * 2 * Math.PI;
          const [height, sky, visibility] = samplePoint(a, v);
          const p = j * (width + 1) + i;
          xyz.set([Math.sin(a) * r, height, -Math.cos(a) * r], p * 3);
          records[p * 6] = i;
          records[p * 6 + 1] = j;
          records.writeInt16LE(Math.round(height * 16), p * 6 + 2);
          records[p * 6 + 4] = Math.round(255 * sky);
          records[p * 6 + 5] = Math.round(255 * visibility);
          if (i && j) {
            const l = p - 1,
              b = p - width - 1,
              c = b - 1;
            if (
              Math.abs(xyz[3 * c + 1] - height) <
              Math.abs(xyz[3 * b + 1] - xyz[3 * l + 1])
            )
              faces.push(c, l, p, c, p, b);
            else faces.push(c, l, b, l, p, b);
          }
        }
      // The absolute tolerance increases with distance. Let the algorithm
      // keep extra faces in tall crags even when a flat cell is very cheap.
      const [triangles] = MeshoptSimplifier.simplify(
        new Uint32Array(faces),
        xyz,
        3,
        360 * 3,
        0.78 + 0.35 * band,
        ["LockBorder", "ErrorAbsolute"],
      );
      const [map, n] = MeshoptSimplifier.compactMesh(triangles);
      const data = Buffer.alloc(4 + 6 * n + 2 * triangles.length);
      data.writeUInt16LE(n, 0);
      data.writeUInt16LE(triangles.length, 2);
      for (let i = 0; i < count; i++)
        if (map[i] < n) records.copy(data, 4 + 6 * map[i], 6 * i, 6 * i + 6);
      for (let i = 0; i < triangles.length; i++)
        data.writeUInt16LE(triangles[i], 4 + 6 * n + i * 2);
      blocks.push(data);
    }
  return Buffer.concat(blocks);
}
