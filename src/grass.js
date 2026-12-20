import * as T from "three";
import { spans } from "./regions.js";
const { sin, cos, abs } = Math;
const hash = (i) => abs(sin(i * 1.421 + 3.62) * 31977.312) % 1;

// Generate one tuft with tapered, arching blades and a few seed heads.
// Near chunks share the geometry and the material across all biomes.
export function tuftGeometry(blades = 47) {
  const g = new T.BufferGeometry();
  const positions = [],
    colors = [],
    indices = [];
  for (let i = 0; i < blades; i++) {
    const a = i * 2.4;
    const x = Math.sqrt(hash(i + 12)) * 0.43;
    const h = (0.58 + 0.53 * hash(i + 91)) * (1 - x * 0.81);
    const bend = 0.21 + 0.51 * hash(i + 29);
    const flower = i % 9 === 0;
    const c = 0.59 + 0.49 * hash(i + 13);
    const width = flower ? 0.009 : 0.009 + 0.014 * hash(i + 17);
    const base = positions.length / 3;
    const levels = flower ? [0, 0.51, 0.81, 0.92, 1] : [0, 0.55, 1];
    for (let j = 0; j < levels.length; j++) {
      const t = levels[j];
      const r = x + t * t * bend;
      const y = (flower ? h * 1.45 : h) * t - 0.08;
      const w = flower && j === 3 ? 0.023 : width * (1 - t * t);
      for (const side of [-1, 1]) {
        positions.push(
          cos(a) * r - sin(a) * side * w,
          y,
          sin(a) * r + cos(a) * side * w,
        );
        const shade = c * (0.14 + t * 0.96) * (side === 1 ? 0.93 : 1.06);
        if (flower && j >= 2) colors.push(1.43, 1.09, 0.71);
        else colors.push(shade * (0.77 + 0.46 * t), shade, shade * 0.81);
      }
      const v = base + j * 2;
      if (j) {
        indices.push(v - 2, v - 1, v);
        if (t < 1) indices.push(v - 1, v + 1, v);
      }
    }
  }
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
export function groundCover(track, clock, compact = false) {
  if (track.id === 3) return null;
  const geo = tuftGeometry(compact ? 14 : 47);
  const mat = new T.MeshLambertMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  mat.onBeforeCompile = (s) => {
    s.uniforms.tick = clock;
    s.vertexShader =
      "uniform float tick;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
     #include <begin_vertex>
     float gust=tick*1.87+dot(instanceMatrix[3].xz,vec2(.29,.47));
     transformed.xz+=position.y*position.y*vec2(.095*sin(gust),.062*cos(gust*1.74));
   `,
      );
    s.fragmentShader = s.fragmentShader.replace(
      "#include <normal_fragment_begin>",
      `
     #include <normal_fragment_begin>
     normal=normalize(normal*.62+mat3(viewMatrix)*vec3(0.,.72,0.));
   `,
    );
  };
  const temp = new T.Object3D();
  const color = new T.Color(
    [0xccaa67, 0xb29855, 0x62954c, 0, 0x759944, 0xb5b862][track.id],
  );
  return (group, start, end) => {
    const placements = [];
    for (let i = start; i < end; i++) {
      if (track.at(i).deck || track.at(i).gap) continue;
      if (
        i < 89 ||
        i > track.length - 90 ||
        track.at(i).cave ||
        spans[track.id].some(([a, b]) => i >= a && i < b)
      )
        continue;
      for (const side of [-1, 1]) {
        const key = i + side * 1277;
        if (hash(key) > 0.53 + sin(i * 0.126 + side) * 0.24) continue;
        for (let j = 0; j < (compact ? 2 : 3); j++) {
          const n = key * 7 + j;
          const u = hash(n + 21);
          const z = i + u;
          const v = 0.04 + 0.164 * hash(n + 81);
          const coast = track.id === 5;
          const x =
            9.29 +
            v * (coast ? 18 + 5 * sin(z * 0.033) + 3 * cos(z * 0.071) : 14.71);
          const height =
            1.34 * sin(z * 0.048) +
            0.86 * sin(z * 0.149) +
            0.59 +
            (track.id === 2
              ? 1.55
              : track.id === 4
                ? 2.65 + 1.65 * sin(z * 0.037)
                : 0);
          const y = coast
            ? -0.16 + sin(v * Math.PI) * 0.65 * sin(z * 0.12)
            : -0.13 +
              height * v +
              sin(v * Math.PI) * 0.88 * sin(z * 0.083 + v * 8);
          temp.position.copy(track.roadside(z, x * side, y));
          temp.rotation.y = hash(n + 1) * 6.28;
          const w = 0.54 + 0.59 * hash(n + 3);
          temp.scale.set(w, 0.52 + 0.79 * hash(n + 49), w);
          temp.updateMatrix();
          placements.push([
            temp.matrix.clone(),
            color.clone().multiplyScalar(0.42 + hash(n + 31) * 0.76),
          ]);
        }
      }
    }
    if (!placements.length) return;
    const mesh = new T.InstancedMesh(geo, mat, placements.length);
    mesh.receiveShadow = true;
    mesh.name = "grass";
    mesh.userData.skipProbe = true;
    placements.forEach(([m, c], i) => {
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, c);
    });
    group.add(mesh);
  };
}
