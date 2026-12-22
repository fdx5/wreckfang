// Dense near meshes for the desktop view, from the complete Poly Haven scans.
// node scripts/bake-rocks.mjs <folder with glTF downloads>
// Same frame, scale and UV charts as the compact meshes they replace.
import { MeshoptSimplifier, MeshoptEncoder } from "meshoptimizer";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
await Promise.all([MeshoptSimplifier.ready, MeshoptEncoder.ready]);
const [folder] = process.argv.slice(2);
mkdirSync("src/rocks", { recursive: true });
const sources = {
  crag: ["namaqualand_cliff_01", 22000],
  bluff: ["namaqualand_cliff_02", 30000],
  granite: ["namaqualand_boulder_04", 7000],
  mesa: ["namaqualand_boulder_03", 12000],
  headland: ["coastal_cliff_02", 40000],
};
for (const [key, [name, budget]] of Object.entries(sources)) {
  const base = `${folder}/${name}/`;
  const gltf = JSON.parse(readFileSync(`${base}${name}.gltf`));
  const bin = readFileSync(base + gltf.buffers[0].uri);
  const read = (i) => {
    const a = gltf.accessors[i],
      view = gltf.bufferViews[a.bufferView];
    const size = { SCALAR: 1, VEC2: 2, VEC3: 3 }[a.type];
    const start = (view.byteOffset || 0) + (a.byteOffset || 0);
    const Type = { 5126: Float32Array, 5125: Uint32Array, 5123: Uint16Array }[
      a.componentType
    ];
    const bytes = bin.buffer.slice(
      bin.byteOffset + start,
      bin.byteOffset + start + a.count * size * Type.BYTES_PER_ELEMENT,
    );
    return new Type(bytes);
  };
  const prim = gltf.meshes[0].primitives[0];
  const p = read(prim.attributes.POSITION),
    n = read(prim.attributes.NORMAL),
    uv = read(prim.attributes.TEXCOORD_0);
  const index = Uint32Array.from(read(prim.indices));
  // Relief and normals steer the collapse, so ledges keep their edges.
  const [simple, error] = MeshoptSimplifier.simplifyWithAttributes(
    index,
    p,
    3,
    Float32Array.from({ length: (n.length / 3) * 5 }, (_, i) =>
      i % 5 < 3
        ? n[Math.floor(i / 5) * 3 + (i % 5)]
        : uv[Math.floor(i / 5) * 2 + (i % 5) - 3],
    ),
    5,
    [0.35, 0.35, 0.35, 0.2, 0.2],
    null,
    budget * 3,
    0.05,
    ["Prune"],
  );
  const [remap, count] = MeshoptEncoder.reorderMesh(simple, true, true);
  if (count > 65535) throw Error(key + " exceeds 16-bit indices");
  const out = new Float32Array(count * 8);
  for (let v = 0; v < remap.length; v++) {
    const to = remap[v];
    if (to === 0xffffffff) continue;
    out.set(p.subarray(v * 3, v * 3 + 3), to * 8);
    out.set(n.subarray(v * 3, v * 3 + 3), to * 8 + 3);
    out.set(uv.subarray(v * 2, v * 2 + 2), to * 8 + 6);
  }
  const header = Buffer.alloc(4);
  header.writeUInt32LE(count);
  const small = Uint16Array.from(simple);
  const bytes = Buffer.concat([
    header,
    Buffer.from(out.buffer),
    Buffer.from(small.buffer),
  ]);
  writeFileSync(`src/rocks/rock-${key}.bin`, bytes);
  console.log(
    key,
    index.length / 3,
    "->",
    small.length / 3,
    "triangles",
    count,
    "vertices, error",
    error.toFixed(5),
    bytes.length >> 10,
    "KB",
  );
}
