import { softFoliage } from "./crisp.js";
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
export function groundCover(track, clock, compact = false, atlas = null) {
  if (track.id === 3) return null;
  const geo = tuftGeometry(compact ? 14 : atlas ? 35 : 47);
  const brush = atlas && understoryGeometry(),
    leaves = atlas && brushMaterial(atlas, clock);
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
  return (group, start, end, shoulders) => {
    const placements = [],
      items = [];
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
        const ground = shoulders?.[side > 0 ? 1 : 0].ground;
        if (brush && ground)
          scatterBrush(track, side, i, key, ground, items, temp);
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
          const y = ground
            ? T.MathUtils.lerp(ground(i, x), ground(i + 1, x), u) - 0.06
            : -0.14;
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
    function addClumps(placements, geo, mat) {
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
    }
    addClumps(placements, geo, mat);
    if (items.length) addClumps(items, brush, leaves);
  };
}

// Keep one draw per verge section. Each clump uses three folded planes,
// with a different view of the plant on each. The green and blue channels
// carry light and tint; the red channel selects a cell in the atlas.
export function understoryGeometry() {
  const xyz = [],
    uv = [],
    indices = [];
  for (let plane = 0; plane < 3; plane++) {
    const angle = (plane * Math.PI) / 3;
    for (let j = 0; j < 3; j++) {
      const s = j * 0.5 - 0.5;
      for (const y of [0, 1]) {
        const w = s * (0.82 + 0.18 * y),
          bow = 0.21 * Math.abs(s) + 0.05 * y;
        xyz.push(
          w * cos(angle) - bow * sin(angle),
          y,
          bow * cos(angle) + w * sin(angle),
        );
        uv.push(j * 0.5 + 2 * plane, y);
      }
      const p = xyz.length / 3 - 2;
      if (j) indices.push(p - 2, p, p + 1, p - 2, p + 1, p - 1);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function brushMaterial(map, clock) {
  const mat = new T.MeshLambertMaterial({
    map,
    side: T.DoubleSide,
    alphaTest: 0.26,
    alphaToCoverage: true,
  });
  mat.userData.leaf = true;
  mat.onBeforeCompile = (s) => {
    s.uniforms.windClock = clock;
    s.vertexShader =
      "uniform float windClock;varying float tipHeight;\n" +
      s.vertexShader
        .replace(
          "#include <uv_vertex>",
          `
    #include <uv_vertex>
    float viewIndex=floor(uv.x*.5);
    vec2 cell=vec2(mod(instanceColor.r+viewIndex,4.),floor(instanceColor.r*.25));
    vMapUv=(cell+vec2(uv.x-2.*viewIndex,1.-uv.y))*.25;
   `,
        )
        .replace(
          "#include <color_vertex>",
          `
    #include <color_vertex>
    vColor.rgb=instanceColor.g*mix(vec3(.73,.96,.84),vec3(1.22,1.,.66),instanceColor.b);
   `,
        )
        .replace(
          "#include <begin_vertex>",
          `
    #include <begin_vertex>
    tipHeight=position.y;
    float gust=windClock*1.87+dot(instanceMatrix[3].xz,vec2(.29,.47));
    transformed.xz+=tipHeight*vec2(.065*sin(gust),.041*cos(gust*1.74));
    transformed.y*=1.-smoothstep(55.,81.,length(cameraPosition-instanceMatrix[3].xyz));
   `,
        );
    s.fragmentShader =
      "varying float tipHeight;\n" +
      s.fragmentShader
        .replace(
          "#include <normal_fragment_begin>",
          `
     #include <normal_fragment_begin>
     normal=normalize(normal*.37+mat3(viewMatrix)*vec3(0.,.81,0.));
   `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
     float backLight=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),3.);
     outgoingLight*=mix(vec3(.47,.56,.64),vec3(1.31,1.24,1.09),tipHeight);
     outgoingLight+=diffuseColor.rgb*vec3(1.2,1.24,.66)*backLight*tipHeight;
     #include <opaque_fragment>
   `,
        );
  };
  return softFoliage(mat);
}

function scatterBrush(track, side, i, key, ground, items, temp) {
  const forest = track.id === 2 || track.id === 4;
  const dry = track.id <= 1;
  const growth = sin(0.068 * i + side * 1.31) + 0.67 * cos(i * 0.229 + side);
  const n = key * 37;
  if (
    growth < -0.96 ||
    hash(n + 6) > (forest ? 0.77 : dry ? 0.42 : 0.56) + 0.2 * growth
  )
    return;
  const bloom = hash(Math.floor(i / 13) + side * 467) > (forest ? 0.86 : 0.67);
  const density = 2 + Math.floor(2.6 * hash(n + 2) + Math.max(0, growth));
  for (let j = 0; j < density; j++) {
    const k = n + j * 141;
    const pick = hash(k + 26);
    const species =
      pick < 0.28 && bloom
        ? 3
        : pick < 0.59
          ? 0
          : dry
            ? 2
            : pick < 0.94
              ? 1
              : 2;
    const u = hash(k + 51),
      x =
        10.23 +
        hash(k + 73) * (species === 3 ? 1.1 : species === 0 ? 2.4 : 4.3);
    const h = T.MathUtils.lerp(ground(i, x), ground(i + 1, x), u);
    const scale = (0.74 + 0.82 * hash(k + 92)) * (1 + growth * 0.14);
    const height = [0.84, 1.43, 1.39, 0.54][species] * scale;
    const width = [1.21, 1.24, 1.68, 0.68][species] * scale;
    temp.position.copy(
      track.roadside(i + u, side * x, h - 0.08 * height - 0.025),
    );
    if (track.id === 5 && temp.position.y < -2.93) continue;
    temp.rotation.y = hash(k + 101) * 6.283;
    temp.scale.set(width, height, width);
    temp.updateMatrix();
    items.push([
      temp.matrix.clone(),
      new T.Color(
        4 * species + Math.floor(4 * hash(k + 33)),
        0.81 + hash(k + 47) * 0.67,
        dry ? 0.66 + hash(k) * 0.34 : 0.45 * hash(k),
      ),
    ]);
  }
}
