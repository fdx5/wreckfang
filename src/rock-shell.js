import * as T from "three";
import { tablet } from "./device.js";

// Weld only for topology. Keep the artist's split UVs and normals on the scan.
// Oppositely wound pairs cancel, including interior non-manifold seams.
export function openEdges(positions, indices) {
  const table = new Map(),
    index = [];
  for (let i = 0; i < positions.count; i++) {
    const key = [positions.getX(i), positions.getY(i), positions.getZ(i)]
      .map((x) => Math.round(x * 10000))
      .join(",");
    if (!table.has(key)) table.set(key, i);
    index.push(table.get(key));
  }
  const edges = new Map();
  const n = positions.count;
  function add(a, b) {
    const key = Math.min(a, b) * n + Math.max(a, b);
    const count = (edges.get(key) || 0) + (a < b ? 1 : -1);
    if (!count) edges.delete(key);
    else edges.set(key, count);
  }
  for (let i = 0; i < indices.length; i += 3) {
    const a = index[indices[i]],
      b = index[indices[i + 1]],
      c = index[indices[i + 2]];
    if (a === b || a === c || b === c) continue;
    add(a, b);
    add(b, c);
    add(c, a);
  }
  return Array.from(edges, ([key, count]) => {
    const a = Math.floor(key / n),
      b = key % n;
    return count > 0 ? [a, b] : [b, a];
  });
}

// All three source scans face +Z and have one irregular boundary. Extend
// the lip away from the road, roll it into a weathered shoulder and close
// under the foot. Near and far have DIFFERENT rims; each uses its own
// triangle indices but the complete vertex buffers are shared.
const courses = tablet ? 2 : 6;
export function closeRock(near, far = null) {
  const levels = far ? [near, far] : [near];
  const { position, normal, uv } = near.attributes;
  const dims = new T.Box3()
    .setFromBufferAttribute(position)
    .getSize(new T.Vector3());
  const back = new T.Vector3(0, dims.y * 0.13, -dims.z * 1.14);
  const pos = [],
    norm = [],
    tex = [],
    start = position.count;
  for (let i = 0; i < start; i++) {
    pos.push(position.getX(i), position.getY(i), position.getZ(i));
    norm.push(normal.getX(i), normal.getY(i), normal.getZ(i));
    tex.push(uv.getX(i), uv.getY(i));
  }
  function vertex(p) {
    pos.push(p.x, p.y, p.z);
    norm.push(0, 0, 0);
    // The reverse uses a metre-scale material rather than stretched atlas pixels.
    tex.push(0.5, 0.5);
    return pos.length / 3 - 1;
  }
  for (const g of levels) {
    const original = g.index.array;
    const rim = openEdges(position, original);
    if (!rim.length) continue;
    const rear = vertex(back),
      rail = new Map(),
      triangles = Array.from(original);
    function path(i) {
      if (rail.has(i)) return rail.get(i);
      const v = new T.Vector3().fromBufferAttribute(position, i);
      const fold =
        Math.sin(v.x * 1.69 + v.y * 0.67) +
        0.45 * Math.sin(v.y * 3.41 - v.z * 2.36);
      const y = v.y / dims.y;
      const apron = new T.Vector3(
        v.x * (0.97 + 0.036 * fold),
        v.y - dims.y * (0.14 - 0.095 * y + 0.034 * fold),
        v.z * 0.29 - dims.z * (0.59 + 0.046 * fold),
      );
      const root = new T.Vector3(
        v.x * (0.78 + 0.061 * fold),
        v.y * 0.94 - dims.y * (0.43 - 0.21 * y + 0.074 * fold),
        -dims.z * (0.88 + 0.06 * fold),
      );
      // Round the shoulder over several courses. Knuckles of differing size
      // break the outline that three straight planks used to leave.
      const ring = [vertex(v)];
      const size = Math.min(dims.x, dims.y, dims.z);
      for (let k = 1; k <= courses; k++) {
        const t = k / courses;
        const p =
          t < 0.5
            ? v.clone().lerp(apron, 2 * t)
            : apron.clone().lerp(root, 2 * t - 1);
        const crown = Math.sin(Math.PI * t);
        const lump =
          Math.sin(p.x * 2.3 + p.z * 1.7 + 4 * t) *
            Math.sin(p.y * 2.9 - p.z * 1.1) +
          0.5 * Math.sin(p.x * 5.1 - p.y * 4.3 + p.z * 3.7);
        const swell = size * crown * (0.055 + 0.045 * lump);
        p.x += swell * Math.sign(v.x) * Math.min(1, Math.abs(v.x) / dims.x);
        p.y += swell * (y - 0.25);
        p.z -= 0.35 * size * crown * 0.09 * lump;
        ring.push(vertex(p));
      }
      rail.set(i, ring);
      return rail.get(i);
    }
    for (const [i, j] of rim) {
      const a = path(i),
        b = path(j);
      for (let k = 0; k < courses; k++)
        triangles.push(b[k], a[k], a[k + 1], b[k], a[k + 1], b[k + 1]);
      triangles.push(b[courses], a[courses], rear);
    }
    const a = new T.Vector3(),
      b = new T.Vector3(),
      c = new T.Vector3();
    for (let i = original.length; i < triangles.length; i += 3) {
      const u = triangles[i] * 3,
        v = triangles[i + 1] * 3,
        w = triangles[i + 2] * 3;
      a.fromArray(pos, u);
      b.fromArray(pos, v);
      c.fromArray(pos, w);
      b.sub(a).cross(c.sub(a));
      for (const j of [u, v, w]) {
        norm[j] += b.x;
        norm[j + 1] += b.y;
        norm[j + 2] += b.z;
      }
    }
    g.setIndex(triangles);
  }
  const reverse = new Uint8Array(pos.length / 3);
  reverse.fill(1, start);
  const attributes = {
    position: new T.Float32BufferAttribute(pos, 3),
    normal: new T.Float32BufferAttribute(norm, 3),
    uv: new T.Float32BufferAttribute(tex, 2),
    rockReturn: new T.BufferAttribute(reverse, 1),
  };
  const n = new T.Vector3();
  for (let i = start; i < reverse.length; i++) {
    n.fromBufferAttribute(attributes.normal, i);
    if (n.lengthSq() < 1e-10) n.set(0, 0, -1);
    n.normalize();
    attributes.normal.setXYZ(i, n.x, n.y, n.z);
  }
  for (const g of levels) {
    for (const [name, attr] of Object.entries(attributes))
      g.setAttribute(name, attr);
    g.computeBoundingBox();
    g.computeBoundingSphere();
  }
}

// Geometric returns have no scan UVs. Sample the regional stone at a
// consistent physical scale, with a different origin for every instance.
export function rockMaterial(mat, stone, id) {
  const before = mat.onBeforeCompile,
    key = mat.customProgramCacheKey();
  mat.customProgramCacheKey = () => key + "-solid-" + id;
  mat.onBeforeCompile = (s, gl) => {
    before(s, gl);
    s.uniforms.returnMap = { value: stone.map };
    s.uniforms.returnBump = { value: stone.normalMap };
    s.vertexShader =
      "attribute float rockReturn; varying vec4 rockChart;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
    #include <begin_vertex>
    vec3 origin=instanceMatrix[3].xyz;
    vec3 samplePoint=(instanceMatrix*vec4(position,1.)).xyz;
    rockChart=vec4(samplePoint*.182+origin*.016,rockReturn);
   `,
      );
    s.fragmentShader =
      "varying vec4 rockChart; uniform sampler2D returnMap,returnBump;\n" +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
    #include <map_fragment>
    vec3 outward=inverseTransformDirection(normalize(vNormal),viewMatrix);
    vec3 axisWeight=outward*outward;
    vec2 returnUV=vec2(dot(rockChart.xyz,vec3(.71,.14,.81)),rockChart.y+rockChart.z*.22);
    vec3 coarse=texture2D(returnMap,returnUV).rgb;
    diffuseColor.rgb*=clamp(.78+1.24*coarse.g,.73,1.42);
    if(rockChart.w>.5){
      vec3 slopes=axisWeight.x*texture2D(returnMap,rockChart.zy).rgb+
        axisWeight.y*texture2D(returnMap,rockChart.xz).rgb+
        axisWeight.z*texture2D(returnMap,rockChart.xy).rgb;
      diffuseColor.rgb=slopes*mix(vec3(.52,.51,.48),vec3(1.37,1.21,1.08),smoothstep(.04,.34,coarse.g));
      ${
        id === 3 && !tablet
          ? `// Drifts pack the lee side of a glacier wall; only steep, wind-scoured
      // patches keep their bare slate.
      float drift=texture2D(returnMap,rockChart.xz*.31+rockChart.y*.12).g;
      float pack=smoothstep(-.32,.3,outward.y+1.5*(drift-.2)+.6*(coarse.g-.2));
      diffuseColor.rgb=mix(slopes*vec3(.62,.68,.75),vec3(.74,.82,.89)*(.86+.5*drift),pack);`
          : ""
      }
    }
   `,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `
    #include <normal_fragment_maps>
    if(rockChart.w>.5){
      vec2 ribs=texture2D(returnBump,returnUV).rg*2.-1.;
      normal=normalize(normalize(vNormal)*faceDirection+mat3(viewMatrix)*vec3(ribs.x*.71,ribs.y,ribs.x*.81));
      roughnessFactor=.84;
    }
   `,
        );
  };
}
