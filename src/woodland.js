import { softFoliage } from "./crisp.js";
import * as T from "three";
import { sunlight } from "./range-layout.js";
import { spans } from "./regions.js";
import { arbor, hasGrove, leafTint } from "./arbor.js";
const { sin, cos, PI } = Math;
const rand = (n) => Math.abs(Math.sin(n * 41.51 + 1.787) * 65342.212) % 1;

// One mesh shared by all trees in a stand. Trunks taper around a bent
// centreline. Each whorl supports drooping primary and secondary boughs.
export function firGeometry(variant = 0) {
  const lean = [0, 0.95, -0.63][variant];
  const skirt = [4.6, 6.7, 2.68][variant];
  const wood = [],
    barkUV = [],
    woodColors = [],
    woodIndex = [],
    needles = [],
    uv = [],
    color = [],
    index = [];
  const axis = (y) =>
    new T.Vector3(
      0.19 * sin(y * 0.29) + lean * (y / 20) ** 2,
      y,
      0.27 * sin(y * 0.18 + variant),
    );
  function pole(start, end, r0, r1, sides, luma) {
    const forward = end.clone().sub(start).normalize();
    const left = new T.Vector3(0, 0, 1).cross(forward).normalize();
    const out = forward.clone().cross(left);
    for (let j = 0; j <= sides; j++) {
      const angle = (2 * PI * j) / sides;
      for (const f of [0, 1]) {
        const p = f ? end : start,
          r = f ? r1 : r0;
        wood.push(
          ...p
            .clone()
            .addScaledVector(left, r * cos(angle))
            .addScaledVector(out, r * sin(angle))
            .toArray(),
        );
        barkUV.push(j / sides, p.y * 0.35);
        woodColors.push(luma * 0.95, luma, luma * 0.78);
      }
      const k = wood.length / 3 - 4;
      if (j) woodIndex.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
    }
  }
  for (let k = 0; k < 10; k++) {
    const radius = (j) => 0.042 + 0.41 * (1 - j / 10) + 0.39 * Math.exp(-j * 3);
    pole(
      axis(k * 2),
      axis(k * 2 + 2),
      radius(k),
      radius(k + 1),
      9,
      1.18 + 0.43 * rand(k),
    );
  }
  for (let j = 0; j < 6; j++) {
    const a = j * 2.4;
    pole(
      axis(1.94),
      new T.Vector3(cos(a) * 1.7, 0, sin(a) * 1.7),
      0.24,
      0.1,
      5,
      1.06,
    );
  }
  // UV windows isolate single needle sprays, not whole tree silhouettes.
  const sprays = [
    [0.64, 0.014, 0.99, 0.37],
    [0.3, 0.414, 0.646, 0.782],
    [0.64, 0.41, 0.98, 0.837],
  ];
  function branch(base, angle, length, width, rise, pitch, n, lit) {
    const [x0, y0, x1, y1] = sprays[n % 3];
    const k = needles.length / 3;
    for (let j = 0; j < 3; j++) {
      const t = j * 0.5;
      for (const sign of [-1, 1]) {
        const b = sign * width;
        needles.push(
          base.x + cos(angle) * t * length - sin(angle) * b * cos(pitch),
          base.y + t * rise - 0.13 * length * sin(t * PI) + b * sin(pitch),
          base.z + sin(angle) * t * length + cos(angle) * b * cos(pitch),
        );
        uv.push(sign < 0 ? x0 : x1, 1 - y1 + t * (y1 - y0));
        const shade = lit * (0.48 + 0.68 * t);
        color.push(1.14 * shade, shade, 0.82 * shade);
      }
      const o = k + 2 * j;
      if (j) index.push(o - 2, o - 1, o, o, o - 1, o + 1);
    }
  }
  for (let tier = 0; tier < 15; tier++) {
    const ratio = tier / 15;
    const y = skirt + (19.8 - skirt) * ratio;
    const arms = tier < 11 ? 7 : 5;
    for (let i = 0; i < arms; i++) {
      const n = 17 * tier + i + variant * 301,
        a = tier * 2.39996 + (i * 2 * PI) / arms + rand(n) * 0.45;
      const length =
        (0.68 + 4.19 * (1 - ratio) ** 0.76) *
        (0.75 + 0.42 * rand(n + 102)) *
        (1 - lean * 0.2 * cos(a)) *
        (variant === 2 ? 0.82 : 1);
      const base = axis(y + rand(n + 71) * 0.78);
      const rise =
        length * (0.49 * ratio - 0.29 + 0.07 * lean + 0.31 * rand(n + 22));
      const lit =
        (0.62 + 1.07 * ratio) *
        (0.62 + 0.88 * rand(n + 88)) *
        (1.05 + 0.32 * cos(a));
      const stem = base
        .clone()
        .add(
          new T.Vector3(
            cos(a) * length * 0.56,
            rise * 0.48 - 0.24,
            sin(a) * length * 0.56,
          ),
        );
      if (i % 2 === 0 && tier < 10) pole(base, stem, 0.094, 0.024, 4, 0.74);
      branch(
        base,
        a,
        length,
        length * 0.43,
        rise,
        rand(n) * 0.64 - 0.32,
        n,
        lit,
      );
      for (const side of [-1, 1]) {
        const r = base.clone().lerp(stem, 0.7);
        branch(
          r,
          a + side * (0.39 + 0.28 * rand(n + 12)),
          length * 0.71,
          length * 0.3,
          rise * 0.57 + 0.21,
          side * (0.52 + 0.63 * rand(n + 5)),
          n + 1,
          lit,
        );
      }
    }
  }
  const make = (xyz, pairs, colors, indices) => {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(pairs, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  };
  return [
    make(wood, barkUV, woodColors, woodIndex),
    make(needles, uv, color, index),
  ];
}

// Poly Haven fern_02_d. Positions, normals, UVs and indices from glTF.
export function fernGeometry(buffer) {
  if (buffer.byteLength !== 22976) throw Error("Unexpected fern geometry size");
  const g = new T.BufferGeometry();
  for (const [key, offset, length, size] of [
    ["position", 0, 1695, 3],
    ["normal", 6780, 1695, 3],
    ["uv", 13560, 1130, 2],
  ])
    g.setAttribute(
      key,
      new T.BufferAttribute(new Float32Array(buffer, offset, length), size),
    );
  g.setIndex(new T.BufferAttribute(new Uint16Array(buffer, 18080, 2448), 1));
  return g;
}
export function woodland(track, pack, clock, source) {
  if (!pack) return null;

  const scanned = source?.key === "bole";
  // Beyond the near chunks, retain the full silhouette but drop the small side sprays.
  function reduced(geo, index) {
    const g = new T.BufferGeometry();
    for (const [name, attr] of Object.entries(geo.attributes))
      g.setAttribute(name, attr);
    g.setIndex(new T.BufferAttribute(index, 1));
    return g;
  }
  // Each stand uses one instanced pair for both close and distant trees.
  const variants = [0, 1, 2].map((variant) => {
    const [wood, needles] = firGeometry(variant);
    const distant = reduced(
      needles,
      needles.index.array.filter((_, i) => i % 36 < 12),
    );
    // The first ten nine-sided sections form the trunk. Twigs and roots disappear first.
    const trunk = reduced(wood, wood.index.array.slice(0, 10 * 9 * 6));
    // Retain every branch and its alpha-tested tip in the shadow map.
    // Only the bent midpoint of each six-vertex spray is expendable.
    const flat = new Uint16Array(needles.attributes.position.count);
    for (let i = 0; i < flat.length; i += 6)
      flat.set([i, i + 1, i + 4, i + 4, i + 1, i + 5], i);
    return {
      wood,
      needles,
      distant,
      trunk,
      shadow: reduced(needles, flat),
      ...(scanned ? scannedBole(source, variant) : {}),
    };
  });
  const compact = !pack.data;
  const fern = compact ? null : fernGeometry(pack.data);
  const bark = scanned
    ? new T.MeshStandardMaterial({
        map: source.map,
        normalMap: source.normalMap,
        roughness: 0.84,
        color: 0xeed9c2,
      })
    : new T.MeshLambertMaterial({
        map: pack.bark,
        vertexColors: true,
      });
  function foliage(map, small) {
    const m = new T.MeshLambertMaterial({
      map,
      side: T.DoubleSide,
      alphaTest: small ? 0.38 : 0.21,
      vertexColors: !small,
      alphaToCoverage: true,
    });
    if (small) m.userData.leaf = true;
    m.customProgramCacheKey = () => (small ? "fern" : "fir");
    m.onBeforeCompile = (s) => {
      s.uniforms.windTime = clock;
      s.uniforms.sunAxis = {
        value: new T.Vector3(...sunlight[track.id]).normalize(),
      };
      s.vertexShader =
        "uniform vec3 sunAxis; varying float exposureToSun; varying float sunGap;uniform float windTime;varying vec2 growth;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          `
       #include <begin_vertex>
       // Round the crown using its radial distance from the trunk.
       vec3 branch=mat3(instanceMatrix)*vec3(position.x,0.,position.z);
       float sunSide=dot(branch,sunAxis)*inversesqrt(dot(branch,branch)+.32);
       exposureToSun=smoothstep(-.7,1.,sunSide+clamp(position.y*.057,0.,1.)*.68-.27);
       vec3 crown=(instanceMatrix*vec4(position,1.)).xyz;
       vec2 key=crown.xz-crown.y*sunAxis.xz/max(.22,sunAxis.y);
       // Project broken patches of sun across adjacent branches. A
       // vertex field preserves the spray atlas and the alpha-test budget.
       sunGap=smoothstep(-.85,.91,sin(key.x*.76+key.y*.49)+.59*sin(key.y*1.37-key.x*.31)+.27*sin(key.x*2.67));
       growth=vec2(fract(dot(instanceMatrix[3].xz,vec2(.193,.337))),clamp(position.y*.057,0.,1.));
       float wave=windTime*1.45+instanceMatrix[3].x*.29+instanceMatrix[3].z*.099;
       transformed.x+=sin(wave+position.z*.38)*position.y*${small ? ".097" : ".0039"};
       transformed.y+=sin(wave*1.57+position.x*.63)*length(position.xz)*.024;
     `,
        );
      s.fragmentShader =
        "varying float exposureToSun;varying float sunGap;varying vec2 growth;\n" +
        s.fragmentShader
          .replace(
            "#include <normal_fragment_begin>",
            `
       #include <normal_fragment_begin>
       normal=normalize(normal*.46+mat3(viewMatrix)*vec3(0.,.8,0.));
     `,
          )
          .replace(
            "#include <opaque_fragment>",
            `
       vec3 palette=mix(vec3(.56,.78,.96),vec3(1.34,1.03,.63),growth.x);
       outgoingLight*=palette*mix(${small ? ".83" : ".42"},1.32,growth.y);
       outgoingLight+=diffuseColor.rgb*vec3(.09,.14,.17);
       outgoingLight*=mix(vec3(.59,.68,.82),vec3(1.44,1.30,1.04),exposureToSun);
       outgoingLight*=mix(vec3(.48,.62,.78),vec3(1.59,1.33,1.09),sunGap);
       float transmission=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),4.);
       outgoingLight+=diffuseColor.rgb*vec3(3.42,2.12,.64)*transmission*(.34+growth.y)*(.41+.96*sunGap);
       float rim=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);
       outgoingLight+=diffuseColor.rgb*rim*vec3(.54,.47,.23);
       #include <opaque_fragment>
     `,
          );
    };
    return softFoliage(m);
  }
  const branches = foliage(pack.sprays, false),
    bracken = fern && foliage(pack.fern, true);
  const dummy = new T.Object3D();
  const scannedFirs = hasGrove(track.id) ? arbor(track.id, clock) : null;
  return (group, first, end, shoulders) => {
    const {
      wood,
      needles,
      distant,
      trunk,
      shadow: flatSprays,
    } = variants[Math.floor(rand(first + track.id) * variants.length)];
    const trees = [],
      plants = [];
    const dense = track.id === 4;
    const spacing = compact ? (dense ? 12 : 17) : dense ? 6 : 10;
    for (let i = first; i < end; i++) {
      if (track.at(i).cave || spans[track.id].some(([a, b]) => i >= a && i < b))
        continue;
      const pits = i < 88 || i > track.length - 87;
      for (const side of [-1, 1]) {
        const n = side * 373 + i + track.id * 997;
        function place(batch, x, base, width, height) {
          // Use the two built bank rows at either end of the metre.
          // The road datum can be several metres below a wooded cutting.
          const t = rand(n + 12) * 0.77;
          if (shoulders) {
            const { ground } = shoulders[side > 0 ? 1 : 0];
            base =
              T.MathUtils.lerp(ground(i, x), ground(i + 1, x), t) -
              (batch === plants ? 0.09 : 0.47);
          }
          dummy.position.copy(track.roadside(i + t, side * x, base));
          dummy.rotation.set(
            (rand(n + 7) - 0.5) * 0.085,
            rand(n + 34) * 6.28,
            (rand(n + 8) - 0.5) * 0.144,
          );
          dummy.scale.set(width, height, width * (0.86 + 0.28 * rand(n + 6)));
          dummy.updateMatrix();
          batch.push([
            dummy.matrix.clone(),
            new T.Color().setHSL(
              0.176 + 0.188 * rand(n + 10),
              0.15 + rand(n + 19) * 0.21,
              0.43 + 0.41 * rand(n + 33),
            ),
          ]);
        }
        const plot = Math.floor(n / spacing);
        const growth = 0.5 + 0.5 * sin(i * 0.056 + side * 1.96);
        if (
          !pits &&
          n - plot * spacing === Math.floor(spacing * rand(plot + 384))
        ) {
          const h = 0.49 + 0.38 * growth + 0.82 * rand(n + 31);
          place(
            trees,
            12.81 + rand(n) * 5,
            -1.16,
            0.63 + rand(n + 4) * 0.49,
            h,
          );
        }
        if (
          !compact &&
          dense &&
          n % 7 === 0 &&
          Math.sin(i * 0.031 + side * 1.7) > -0.59
        ) {
          place(
            trees,
            21 + rand(n + 2) * 3,
            -2,
            0.97 + 0.86 * rand(n + 6),
            1.18 + rand(n + 3) * 0.72,
          );
        }
        if (
          fern &&
          !pits &&
          rand(n + 63) < (0.08 + 0.46 * growth) * (dense ? 1 : 0.5)
        ) {
          const size = (2.08 + rand(n + 9) * 5.1) * (0.68 + 0.49 * growth);
          place(plants, 10.76 + rand(n + 5) * 2.47, -0.23, size, size);
        }
      }
    }
    function batch(list, geo, material, name, shadow) {
      if (!list.length) return;
      const mesh = new T.InstancedMesh(geo, material, list.length);
      mesh.name = name;
      mesh.userData.skipProbe = compact || name === "fern";
      if (name === "timber") mesh.userData.lod = { near: wood, far: trunk };
      if (name === "evergreen")
        mesh.userData.lod = { near: needles, far: distant, shadow: flatSprays };
      list.forEach(([matrix, tint], i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, tint);
      });
      mesh.castShadow = shadow;
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    if (scannedFirs)
      scannedFirs(
        group,
        "firb",
        19.8,
        trees.map(([matrix], i) => [
          matrix,
          leafTint((n) => rand(first + i * 7 + n * 31)),
        ]),
      );
    else {
      batch(trees, wood, bark, "timber", true);
      batch(trees, needles, branches, "evergreen", true);
    }
    batch(plants, fern, bracken, "fern", false);
  };
}

// Both index buffers use one set of vertices. Fit the scanned fir to
// each stand's original curved axis so that the boughs stay attached.
export function scannedBole(source, variant) {
  const { geometry, far } = source;
  const g = geometry.clone();
  const p = g.attributes.position;
  const lean = [0, 0.95, -0.63][variant];
  const xs = [0, 0.02, 0.04, 0.06, 0.105, 0.15, 0.15, 0.24, 0.29, 0.33],
    zs = [0, -0.02, -0.01, -0.01, -0.03, -0.05, -0.15, -0.235, -0.35, -0.42];
  for (let i = 0; i < p.count; i++) {
    const u = Math.max(0, p.getY(i) * 0.5),
      j = Math.floor(u);
    const y = p.getY(i) * 1.155;
    const centre = (v) => T.MathUtils.lerp(v[j], v[j + 1], u - j);
    p.setXYZ(
      i,
      2.12 * (p.getX(i) - centre(xs)) +
        0.19 * sin(y * 0.29) +
        lean * (y / 20) ** 2,
      y,
      2.12 * (p.getZ(i) - centre(zs)) + 0.27 * sin(y * 0.18 + variant),
    );
  }
  g.computeBoundingBox();
  g.computeBoundingSphere();
  const low = new T.BufferGeometry();
  for (const [key, attr] of Object.entries(g.attributes))
    low.setAttribute(key, attr);
  low.setIndex(far.index);
  return { wood: g, trunk: low };
}

// The leaf and twig geometry was rasterised in eight depth slices per
// axis. Adjacent slices occupy separate cells of the 4x4 atlas.
export function crownGeometry() {
  const xyz = [],
    uv = [],
    index = [];
  for (let i = 0; i < 16; i++) {
    const k = xyz.length / 3,
      depth = 5.4 * (((i % 8) + 0.5) / 8 - 0.5);
    const a = i % 4,
      b = Math.floor(i / 4);
    for (const y of [0, 1])
      for (const x of [0, 1]) {
        const w = (x - 0.5) * 5.4;
        xyz.push(...(i < 8 ? [w, y * 5.4, depth] : [depth, y * 5.4, w]));
        uv.push((a + x) * 0.25, (b + 1 - y) * 0.25);
      }
    index.push(k, k + 1, k + 2, k + 2, k + 1, k + 3);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
export function coastalStand(track, clock, source) {
  if (track.id !== 5 || source?.key !== "strand") return null;
  const { geometry, far, map, normalMap, leaves } = source;
  const bark = new T.MeshStandardMaterial({ map, normalMap, roughness: 0.87 });
  const canopy = crownGeometry();
  const foliage = new T.MeshLambertMaterial({
    map: leaves,
    side: T.DoubleSide,
    alphaTest: 0.24,
    alphaToCoverage: true,
  });
  foliage.onBeforeCompile = (shader) => {
    shader.uniforms.breeze = clock;
    shader.vertexShader =
      "uniform float breeze; varying vec3 crown;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
     #include <begin_vertex>
     crown=mat3(instanceMatrix)*position/length(instanceMatrix[1].xyz);
     float phase=instanceMatrix[3].x*.43+instanceMatrix[3].z*.11+1.7*breeze;
     transformed.x+=.004*position.y*position.y*sin(phase+position.z*.51);
     transformed.y+=.013*position.y*sin(phase*1.71+position.x*1.4);
   `,
      );
    shader.fragmentShader =
      "varying vec3 crown;\n" +
      shader.fragmentShader
        .replace(
          "#include <normal_fragment_begin>",
          `
     #include <normal_fragment_begin>
     vec3 radial=normalize(vec3(crown.x,.75+crown.y*.29,crown.z));
     normal=normalize(mat3(viewMatrix)*radial);
   `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
     float lightThrough=pow(max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction)),3.);
     outgoingLight*=mix(vec3(.51,.63,.61),vec3(1.18,1.14,.9),smoothstep(.8,4.5,crown.y));
     outgoingLight+=diffuseColor.rgb*vec3(1.7,1.32,.52)*lightThrough;
     #include <opaque_fragment>
   `,
        );
  };
  softFoliage(foliage);
  const obj = new T.Object3D();
  const scannedStand = hasGrove(track.id) ? arbor(track.id, clock) : null;
  return (group, first, end, shoulders) => {
    const list = [];
    for (let i = first; i < end; i++) {
      if (
        i < 88 ||
        i > track.length - 90 ||
        track.at(i).cave ||
        track.at(i).deck ||
        track.at(i).gap ||
        spans[5].some(([l, r]) => i >= l && i < r)
      )
        continue;
      for (const side of [-1, 1]) {
        const n = i + side * 483;
        if (n % 13 !== 0 || rand(n + 5) < (side > 0 ? 0.16 : 0.63)) continue;
        const x = 13.6 + 2.53 * rand(n + 4),
          y = shoulders[side > 0 ? 1 : 0].ground(i, x);
        obj.position.copy(track.roadside(i, side * x, y - 0.32));
        if (obj.position.y < -3.05) continue;
        obj.rotation.set(0, 6.28 * rand(n + 11), 0);
        const scale = 1.1 + rand(n) * 0.83;
        obj.scale.set(scale, scale * (0.85 + rand(n + 1) * 0.43), scale);
        obj.updateMatrix();
        list.push(obj.matrix.clone());
      }
    }
    if (!list.length) return;
    if (scannedStand) {
      const rows = list.map((matrix, i) => [
        matrix,
        leafTint((n) => rand(first + i * 5 + n * 23)),
      ]);
      scannedStand(group, "island", 5.6, rows);
      return;
    }
    for (const [geo, mat, name] of [
      [geometry, bark, "timber"],
      [canopy, foliage, "evergreen"],
    ]) {
      const m = new T.InstancedMesh(geo, mat, list.length);
      list.forEach((x, i) => m.setMatrixAt(i, x));
      m.name = name;
      m.userData.lod = {
        near: geo,
        far: geo === geometry ? far : geo,
        shadow: geo === geometry ? far : geo,
      };
      m.receiveShadow = true;
      group.add(m);
    }
  };
}
