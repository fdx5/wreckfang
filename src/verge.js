import { softFoliage } from "./crisp.js";
import * as T from "three";
import { spans } from "./regions.js";
const { sin, cos, abs, PI } = Math;
const hash = (i) => abs(sin(i * 13.73 + 23.67) * 43857.343) % 1;
// Safe rectangles in the foliage atlas. Branch tips do not all stop
// at regular grid boundaries, so give adjacent crowns their own gutters.
const cells = [
  [23, 0, 419, 418],
  [439, 0, 792, 417],
  [823, 0, 1253, 418],
  [3, 430, 408, 789],
  [428, 432, 811, 789],
  [840, 430, 1253, 789],
  [1, 800, 408, 1253],
  [424, 830, 822, 1235],
  [835, 804, 1253, 1248],
];
export function vegetation(map, clock) {
  const mat = new T.MeshLambertMaterial({
    map,
    alphaTest: 0.41,
    side: T.DoubleSide,
    vertexColors: true,
    alphaToCoverage: true,
  });
  mat.userData.leaf = true;
  mat.onBeforeCompile = (s) => {
    s.uniforms.breeze = clock;
    s.vertexShader =
      "uniform float breeze;varying float leafHeight;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
   #include <begin_vertex>
   leafHeight=uv.y>.661 ? smoothstep(.666,1.,uv.y) : uv.y>.366 ? smoothstep(.371,.657,uv.y) : smoothstep(0.,.362,uv.y);
   transformed.x+=.072*leafHeight*sin(position.x*.17+position.z*.264+breeze*1.83);
  `,
      );
    s.fragmentShader =
      "varying float leafHeight;\n" +
      s.fragmentShader
        .replace(
          "#include <normal_fragment_begin>",
          `
   #include <normal_fragment_begin>
   // Give both sides of thin foliage some light from above.
   normal=normalize(normal*.43+mat3(viewMatrix)*vec3(0.,.9,0.));
  `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
   outgoingLight*=.72+.36*leafHeight;
   outgoingLight+=.116*diffuseColor.rgb;
   #include <opaque_fragment>
  `,
        );
  };
  return softFoliage(mat);
}
export function verge(
  track,
  group,
  first,
  end,
  leaves,
  quad,
  slab,
  modeled = false,
  solid,
) {
  const pine = track.id === 2 || track.id === 4;
  const seed = track.id * 9871;
  // Cross curved sections through the trunk so branches fill out the
  // silhouette from the front, sides and rear. The root stays on the bank.
  function plant(i, x, base, width, h, tile, col, sections = 2) {
    const origin = track.roadside(i, x, base);
    const [l, t, r, b] = cells[tile];
    const axis = track.at(i).r;
    const angle = Math.atan2(axis.z, axis.x) + (hash(i * 2 + x) - 0.5) * 0.94;
    const tint = new T.Color(col).multiplyScalar(0.8 + 0.33 * hash(i * 5 + x));
    const pivot = tile === 0 ? 0.411 : tile === 6 ? 0.355 : 0.5;
    for (let j = 0; j < sections; j++) {
      const a = angle + (j * Math.PI) / sections;
      const east = new T.Vector3(cos(a), 0, sin(a));
      const point = (u, v) =>
        origin
          .clone()
          .addScaledVector(east, (u - pivot) * width)
          .add(
            new T.Vector3(
              -sin(a) * abs(u - pivot) * width * 0.26,
              h * v,
              cos(a) * abs(u - pivot) * width * 0.26,
            ),
          );
      const uv = (u) => (l + (r - l) * u) / 1254;
      const cuts = h > 4 ? 2 : 1;
      for (let n = 0; n < cuts; n++) {
        const u = n / cuts,
          v = (n + 1) / cuts;
        quad(
          leaves,
          point(u, 0),
          point(v, 0),
          point(v, 1),
          point(u, 1),
          [uv(u), 1 - b / 1254, uv(v), 1 - t / 1254],
          tint,
        );
      }
    }
  }
  // Succulent rosettes use folded leaves with a pale waxy lip and an
  // irregular ring of ochre outer blades. Share the roadside solid batch.
  function agave(i, x, n, size) {
    const root = track.roadside(i, x, -0.18);
    for (let j = 0; j < 17; j++) {
      const angle = 2.39996 * j + n;
      const radial = new T.Vector3(cos(angle), 0, sin(angle));
      const lateral = new T.Vector3(-radial.z, 0, radial.x);
      const age = j / 16;
      const len = size * (0.87 + 0.35 * hash(n + j));
      const point = (t, edge) => {
        const spread = t * (0.28 + 0.81 * age) * len;
        const w = 0.011 + 0.118 * len * sin(0.39 + t * 2.72);
        const p = root
          .clone()
          .addScaledVector(radial, spread)
          .addScaledVector(lateral, w * edge);
        p.y +=
          len * t * (1.53 - 0.68 * age - 0.66 * age * t) + abs(edge) * w * 0.36;
        return p;
      };
      for (const sign of [-1, 1]) {
        const c = j > 13 ? 0x977244 : sign === 1 ? 0x567052 : 0x718363;
        for (let k = 0; k < 3; k++) {
          const t = k / 3,
            u = (k + 1) / 3;
          quad(
            solid,
            point(t, 0),
            point(u, 0),
            point(u, sign),
            point(t, sign),
            undefined,
            c,
          );
        }
      }
    }
  }
  for (let i = first; i < end; i++) {
    if (
      i < 87 ||
      i > track.length - 88 ||
      track.at(i).cave ||
      track.at(i).deck ||
      track.at(i).gap ||
      spans[track.id].some(([a, b]) => i >= a && i < b)
    )
      continue;
    for (const side of [-1, 1]) {
      const n = seed + i + side * 1291;
      const forest = track.id === 4,
        coast = track.id === 5;
      const clump = sin(n * 0.13) + cos(n * 0.049);
      if (hash(n + 67) < (pine ? 0.7 : coast ? 0.11 : 0.25) + clump * 0.16) {
        const w = 0.87 + hash(n) * 1.35;
        const tile = pine
          ? hash(n + 5) > 0.63
            ? 3
            : 4
          : coast
            ? 8
            : [5, 7, 7, 8][Math.floor(hash(n + 3) * 4)];
        plant(
          i,
          side * (10.17 + hash(n + 7) * 2.23),
          -0.26,
          w,
          w * (0.58 + hash(n + 31) * 0.46),
          tile,
          pine ? 0x9eb593 : 0xcebea3,
        );
      }
      if (solid && (track.id === 0 || coast) && hash(n + 918) < 0.078) {
        const scale = 0.7 + 0.85 * hash(n + 24);
        agave(i, side * (10.83 + scale), n, scale);
        if (hash(n + 61) > 0.46)
          agave(i + 1.24, side * 10.77, n + 41, 0.62 * scale);
      }
      if (coast) continue;
      if (!pine) {
        if (n % 17 === 0 && hash(n + 29) > 0.3)
          plant(
            i,
            side * (13 + hash(n) * 2),
            -0.79,
            4,
            2 + hash(n) * 1.8,
            7,
            0xb39577,
          );
        continue;
      }
      if (forest && modeled) continue;
      if (n % 4 === 0 && hash(n + 49) > 0.12) {
        const h = 12 + hash(n + 78) * 13;
        const tile =
          forest && hash(n + 45) > 0.49 ? 2 : hash(n + 29) > 0.56 ? 0 : 1;
        plant(
          i + hash(n + 14) * 2,
          side * (20 + hash(n + 3) * 5),
          -3,
          h * (tile === 2 ? 0.85 : 0.54),
          h,
          tile,
          0x9eafa3,
          1,
        );
      }
      if (modeled || n % 5 !== 0 || hash(n + 212) < (forest ? 0.13 : 0.27))
        continue;
      const x = side * (14.2 + hash(n + 132) * 4.9);
      const h = 7 + hash(n + 176) * 12;
      const tile =
        forest && hash(n + 17) > 0.64 ? 2 : hash(n + 653) > 0.63 ? 0 : 1;
      const width = h * (tile === 2 ? 0.85 : tile === 1 ? 0.425 : 0.63);
      plant(i, x, -1.49, width, h, tile, forest ? 0xe5ead1 : 0xc3d1c4, 3);
      if (tile !== 1) slab(i, x, -2, 0.25, h * 0.28, 0.25, 0x37291a);
      if (hash(n + 29) > 0.34)
        plant(i + 0.7, x * 0.91, -1.2, 4.7, 3.7, 3, 0x97ab89);
    }
  }
  // Scatter gravel at the outer tyre line. A single instanced draw per chunk.
  const matrices = [],
    tints = [],
    dummy = new T.Object3D();
  for (let i = first; i < end; i++) {
    if (track.at(i).deck || track.at(i).gap) continue;
    const dirt = track.at(i).dirt;
    if (!dirt && i % 3 !== 0) continue;
    for (let j = 0; j < (dirt ? 11 : 2); j++) {
      const n = i * 62 + j * 9.854;
      const x =
        (j % 2 ? 1 : -1) *
        (dirt ? 5.68 + 3.52 * hash(n) : 7.43 + 0.66 * hash(n));
      const size = dirt ? 0.023 + hash(n + 13) ** 4 * 0.088 : 0.028;
      const y = dirt ? 0.087 * T.MathUtils.smoothstep(abs(x), 6.55, 9.45) : 0;
      dummy.position.copy(track.roadside(i + hash(n + 39), x, y));
      dummy.rotation.set(0.21, hash(n + 9) * 6, 0.14);
      dummy.scale.set(size, 0.67 * size, size * 0.79);
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());
      tints.push(
        new T.Color(
          pine
            ? 0x979186
            : ([0xa8866a, 0x96897a, , 0xb4bcc2, , 0xb3a68e][track.id] ??
                0x979186),
        ).multiplyScalar(0.36 + hash(n + 8)),
      );
    }
  }
  const gravel = new T.InstancedMesh(
    new T.IcosahedronGeometry(1, 0),
    new T.MeshLambertMaterial(),
    matrices.length,
  );
  // Store the end of the road section first. As the car advances the
  // near end can leave the instance range without any buffer copies.
  matrices.forEach((m, i) => {
    const dest = matrices.length - i - 1;
    gravel.setMatrixAt(dest, m);
    gravel.setColorAt(dest, tints[i]);
  });
  gravel.userData.skipProbe = true;
  gravel.name = "loose-gravel";
  gravel.receiveShadow = true;
  group.add(gravel);
}

// Clusters rooted at real bank vertices, so shrubs follow road elevation,
// camber and snow drifts. Crossed cards use the existing cutout batch.
export function bankCover(id, i, side, bank, feature, leaves, quad, compact) {
  if (
    i < 98 ||
    feature.works ||
    feature.deck ||
    feature.gap ||
    feature.ramp ||
    feature.landing ||
    feature.cave
  )
    return;
  const k = i + side * 3743 + id * 637;
  const woods = id === 2 || id === 4,
    ice = id === 3,
    beach = id === 5;
  if (id === 1 && hash(k + 328) < 0.61) return;
  const wet = sin(0.078 * i + side * 1.98) + 0.65 * cos(i * 0.19 + id);
  const pine =
    (woods || ice) &&
    hash(k + 716) < (ice ? 0.27 : 0.24) &&
    wet > (ice ? 0.29 : -0.44);
  if (!pine && (!compact || ice || wet + hash(k + 1) < (woods ? 0.07 : 0.49)))
    return;
  if (id === 2 && i % 610 < 79) return;
  const row = pine
    ? ice
      ? 4
      : 6 + Math.floor(3 * hash(k + 113))
    : 1 + Math.floor((beach ? 2 : 4) * hash(k + 2));
  // Satellite shoots grow on adjacent bank vertices, in the same batch
  // as the parent shrub. Leave gaps through dry and shaded sections.
  const cluster = !pine && wet > 0.48 && hash(k + 375) < 0.6;
  plant(row, k, 1);
  if (cluster) {
    plant(row === 1 ? 2 : row - 1, k + 301, 0.54);
    if (!beach && row < 4 && wet > 1) plant(row + 1, k + 452, 0.72);
  }
  function plant(row, k, scale) {
    const root = bank(i, row).clone();
    if (beach && root.y < -2.71) return;
    const tile = pine
      ? ice || hash(k + 14) > 0.28
        ? 1
        : 0
      : woods
        ? hash(k + 14) > 0.42
          ? 4
          : 3
        : beach
          ? 8
          : hash(k + 13) > 0.37
            ? 7
            : 5;
    const [l, t, r, b] = cells[tile];
    const h = pine
      ? (ice ? 4 : 8.5) * (1 + 0.91 * hash(k + 27))
      : scale * (woods ? 1.52 : 1.08) * (0.62 + hash(k + 88));
    const w = h * (pine ? 0.38 + 0.25 * hash(k + 56) : 0.85 + hash(k + 961));
    root.y -= h * (pine ? 0.124 : 0.19);
    const base = ice
      ? 0xb9d4ee
      : pine
        ? 0x799987
        : woods
          ? 0x9ead77
          : beach
            ? 0xa9ba72
            : 0xd5be90;
    const tint = new T.Color(base).multiplyScalar(0.71 + 0.48 * hash(k + 95));
    const angle = hash(k + 37) * PI;
    const offset = new T.Vector3(),
      rise = new T.Vector3(0.073 * h * sin(k), h, 0.039 * h * cos(k));
    for (let j = 0; j < 2; j++) {
      const theta = angle + j * PI * 0.5;
      offset.set(cos(theta), 0, sin(theta)).multiplyScalar(w * 0.5);
      const a = root.clone().sub(offset),
        d = root.clone().add(offset);
      const mirror = hash(k + 4 + j) > 0.5;
      quad(
        leaves,
        a,
        d,
        d.clone().add(rise),
        a.clone().add(rise),
        [
          (mirror ? r : l) / 1254,
          1 - b / 1254,
          (mirror ? l : r) / 1254,
          1 - t / 1254,
        ],
        tint,
      );
    }
  }
}
