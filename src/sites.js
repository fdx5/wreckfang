import * as T from "three";
import { closeRock, rockMaterial } from "./rock-shell.js";
import { dense, denseRock, rockCharts } from "./rocks.js";
import { spans } from "./regions.js";
import { textures } from "./scenery.js";
import { steelwork } from "./steel.js";

// The original window has bevels on individual panes. The compact
// version retains the recess, lintel and mullions for 120 triangles.
export function millWindow() {
  const pos = [],
    normal = [],
    uv = [],
    indices = [];
  function beam(x, y, w, h, d) {
    const box = new T.BoxGeometry(w, h, d).translate(x, y, -0.121);
    const first = pos.length / 3;
    for (const i of box.index.array) indices.push(first + i);
    pos.push(...box.attributes.position.array);
    normal.push(...box.attributes.normal.array);
    uv.push(...box.attributes.uv.array);
  }
  for (const x of [-2.54, -0.46]) beam(x, 1.47, 0.16, 1.77, 0.205);
  for (const y of [0.673, 2.26]) beam(-1.5, y, 1.95, 0.184, 0.238);
  for (let j = 1; j < 5; j++) beam(-2.47 + j * 0.388, 1.47, 0.039, 1.44, 0.078);
  for (const y of [1.23, 1.71]) beam(-1.5, y, 1.96, 0.043, 0.092);
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new T.Float32BufferAttribute(normal, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  return geo;
}

// Factory fronts use the door kit's six-metre grid. The clerestories and
// service lines follow its anchor instead of bending with the road below.
function millRoof(at, steel, quad, cast, glass, seed) {
  const { bar, tube } = steel;
  const frame = 0x303939,
    zinc = 0x8a9089,
    enamel = 0xb8582a;
  const axis = at(0, 0, 1)
    .sub(at(0, 0, 0))
    .normalize();
  const beam = (a, b, w, h, col) =>
    bar(at(...a), at(...b), w, h, col, "bar", axis);
  for (const x of [-9, -3, 3, 9]) {
    beam([x, -0.4, 0.07], [x, 9.38, 0.07], 0.23, 0.31, frame);
    for (const h of [0.17, 2.94, 5.94, 8.93])
      beam([x, h - 0.09, 0.07], [x, h + 0.09, 0.07], 0.36, 0.42, zinc);
  }
  for (const h of [2.98, 6, 9.05])
    beam([-9.25, h, 0.19], [9.25, h, 0.19], 0.22, 0.33, frame);
  const slope = 1.36 + 0.76 * seed;
  for (let x = -9; x < 9; x += 6) {
    const roof = (u, z) => at(x + u, 9.09 + (slope * u) / 6, z);
    quad(
      cast,
      roof(0, 0.21),
      roof(6, 0.21),
      roof(6, -4.18),
      roof(0, -4.18),
      [0, 0, 2, 1],
    );
    for (const z of [0.14, -4.1]) {
      quad(
        cast,
        roof(0, z),
        at(x + 6, 9.09, z),
        roof(6, z),
        roof(0.19, z),
        [0, 0, 2, 0.7],
      );
      bar(roof(0, z), roof(6, z), 0.13, 0.26, zinc, "bar", axis);
    }
    for (let j = 0; j < 5; j++) {
      const z = -j;
      const top = roof(6, z);
      bar(at(x + 6, 9, z), top, 0.11, 0.12, frame);
      if (j < 4)
        quad(
          glass,
          at(x + 6, 9.09, z),
          top,
          roof(6, z - 1),
          at(x + 6, 9.09, z - 1),
        );
    }
    bar(roof(6, 0.22), roof(6, -4.21), 0.2, 0.19, frame);
  }
  // Insulated risers return over the roof through swept elbows. Exposed
  // flanges and collars cast narrow shadows on the walls.
  for (const side of [-1, 1]) {
    const edge = 9.31 * side;
    for (let j = 0; j < 2; j++) {
      const z = -0.83 - j * 0.64,
        h = 9.55 + 0.33 * j;
      const path = [at(edge, -0.56, z)];
      for (let k = 0; k <= 5; k++) {
        const angle = (k * Math.PI) / 10;
        path.push(
          at(
            edge + side * 0.55 * (Math.cos(angle) - 1),
            h - 0.55 + 0.55 * Math.sin(angle),
            z,
          ),
        );
      }
      path.push(at(7.63 * side, h, z), at(7.63 * side, 8.81, z));
      tube(path, 0.112 + 0.04 * j, j ? zinc : enamel);
      for (const y of [0.63, 3.17, 6.17, 8.74]) {
        tube([at(edge, y, z), at(edge, y + 0.13, z)], 0.17 + 0.045 * j, frame);
        beam([8.98 * side, y, z], [edge, y, z], 0.11, 0.13, frame);
      }
    }
    // Louvered intake recessed behind a projecting lintel.
    const vent = (u, v) => at(9.075 * side, v, -3.72 + u);
    quad(glass, vent(0, 4), vent(1.56, 4), vent(1.56, 6.2), vent(0, 6.2));
    for (let k = 0; k <= 9; k++)
      bar(vent(0, 4 + 0.245 * k), vent(1.56, 4 + 0.245 * k), 0.23, 0.094, zinc);
  }
}

// Positions, normals and UVs retain glTF's metre scale and chart seams.
// Each submesh starts on a four-byte boundary after the JSON directory.
export function unpackSite(data) {
  const length = new DataView(data).getUint32(0, true);
  const entries = JSON.parse(
    new TextDecoder().decode(new Uint8Array(data, 4, length)),
  );
  let ptr = 4 + Math.ceil(length / 4) * 4;
  const components = entries.map(([key, material, count, indices, distant]) => {
    const geometry = new T.BufferGeometry();
    const block = new T.InterleavedBuffer(
      new Float32Array(data, ptr, count * 8).slice(),
      8,
    );
    ptr += count * 32;
    geometry.setAttribute(
      "position",
      new T.InterleavedBufferAttribute(block, 3, 0),
    );
    geometry.setAttribute(
      "normal",
      new T.InterleavedBufferAttribute(block, 3, 3),
    );
    geometry.setAttribute("uv", new T.InterleavedBufferAttribute(block, 2, 6));
    geometry.setIndex(
      new T.BufferAttribute(new Uint16Array(data, ptr, indices), 1),
    );
    ptr += 2 * (indices + (indices % 2));
    geometry.computeBoundingBox();
    if (/\d$/.test(key)) {
      const box = geometry.boundingBox,
        mid = box.getCenter(new T.Vector3());
      geometry.userData.origin = new T.Vector3(mid.x, box.min.y, mid.z);
      geometry.translate(-mid.x, -box.min.y, -mid.z);
    }
    let far;
    if (distant) {
      far = new T.BufferGeometry();
      for (const [name, attr] of Object.entries(geometry.attributes))
        far.setAttribute(name, attr);
      far.setIndex(
        new T.BufferAttribute(new Uint16Array(data, ptr, distant), 1),
      );
      ptr += 2 * (distant + (distant % 2));
    }
    return { key, material, geometry, far };
  });
  if (ptr !== data.byteLength) throw Error("Invalid scenery pack");
  return components;
}

const regional = ["mesa", "works", "moss", "headland", "moss", "headland"];
const tiles = ["lintel", "window", "window", "shutter", "brick"];
const fallback = (url) =>
  url.replace(
    "https://cdn.jsdelivr.net/gh/",
    "https://fastly.jsdelivr.net/gh/",
  );
let active;
export async function streamSite(id, large, compact = false, charts = false) {
  const loader = new T.TextureLoader();
  const maps = new Map();
  const pack = regional[id];
  async function texture(key, scan = false) {
    const path = scan
      ? new URL(`./sites/${key}.avif`, import.meta.url).href
      : compact
        ? new URL(`./scenic/${key}.jpg`, import.meta.url).href
        : new URL(`./sites/${key}.webp`, import.meta.url).href;
    const t = await loader
      .loadAsync(path)
      .catch(() => loader.loadAsync(fallback(path)));
    t.flipY = false;
    if (
      !large &&
      t.image.width === 2048 &&
      typeof createImageBitmap === "function"
    ) {
      try {
        t.image = await createImageBitmap(t.image, {
          resizeWidth: 1024,
          resizeHeight: 1024,
          resizeQuality: "high",
        });
        t.needsUpdate = true;
      } catch {
        // Retain the original image if the browser cannot resize it.
      }
    }
    t.anisotropy = compact ? 3 : 6;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    if (key.endsWith("-diff") || key.endsWith("-leaves"))
      t.colorSpace = T.SRGBColorSpace;
    return t;
  }
  async function material(name) {
    const [map, normalMap] = await Promise.all([
      texture(name + "-diff"),
      texture(name + "-nor_gl"),
    ]);
    maps.set(name, { map, normalMap });
  }
  async function mesh(name) {
    const uri = new URL(`./sites/${name}.bin`, import.meta.url).href;
    async function read(url) {
      const res = await fetch(url);
      if (!res.ok) throw Error("Missing " + name);
      const pieces = unpackSite(await res.arrayBuffer());
      if (name === "headland")
        for (const { geometry, far } of pieces) closeRock(geometry, far);
      return pieces;
    }
    return read(uri).catch(() => read(fallback(uri)));
  }
  // Load whole geometry/material sets together so the old scenery remains
  // usable even if an AVIF or the binary fails to decode.
  const extra =
    large && !compact
      ? ["ledge", null, "bole", null, "bole", "strand"][id]
      : null;
  async function natural(name) {
    const parts = await Promise.allSettled([
      mesh(name),
      texture(name + "-diff", true),
      texture(name + "-nor_gl", true),
      name === "strand" ? texture("strand-leaves", true) : null,
    ]);
    if (parts.some((p) => p.status === "rejected")) {
      for (const p of parts) p.value?.dispose?.();
      throw Error("Incomplete " + name);
    }
    const [[piece], map, normalMap, leaves] = parts.map((p) => p.value);
    maps.set(name, { map, normalMap });
    return { ...piece, map, normalMap, leaves };
  }
  const [block, forms, addition, ...results] = await Promise.allSettled([
    compact ? [] : mesh("block"),
    mesh(pack),
    extra ? natural(extra) : null,
    ...Array.from(
      new Set([
        ...(compact ? [] : ["block"]),
        "cast",
        ...(pack === "works" ? tiles : [pack]),
      ]),
    ).map(material),
  ]);
  active?.addition?.leaves?.dispose();
  for (const m of active?.maps.values() || []) {
    m.map.dispose();
    m.normalMap.dispose();
    m.map.image.close?.();
    m.normalMap.image.close?.();
  }
  if ([block, forms, addition, ...results].some((r) => r.status === "rejected"))
    console.warn("Some roadside assets unavailable");
  const rich =
    large && !compact && ["mesa", "headland"].includes(pack) && !!forms.value;
  if (rich)
    await Promise.all([
      denseRock(pack, forms.value[0].geometry.userData.origin),
      charts && pack === "headland"
        ? rockCharts(pack)
            .then((set) => {
              for (const map of Object.values(maps.get(pack) || {}))
                map.dispose();
              maps.set(pack, set);
            })
            .catch((error) => console.warn("Using 2K rock charts", error))
        : null,
    ]);
  active = {
    id,
    dense: rich,
    compact,
    maps,
    addition: addition.value,
    components: [
      ...(block.value || []),
      ...(forms.value || []),
      ...(addition.value?.key === "ledge0" ? [addition.value] : []),
    ],
  };
}
// Factory centres repeat every 67 metres. Tanks and stacks use the same
// grid as the facade so that they clear its doors, wall returns and pipes.
export function millStation(i, side) {
  return (i + (side === 1 ? 37 : 0) + 40) % 67;
}

// Brick and steel sash scans, shared with the mills beyond the fence.
export const millCharts = (id) =>
  active?.id === id
    ? { brick: active.maps.get("brick"), sash: active.maps.get("window") }
    : {};

export function roadworks(track) {
  if (active?.id !== track.id) return null;
  const { maps, components, compact } = active;
  const batches = [];
  for (const { geometry, far, key, material: slot } of components) {
    const isBlock = key === "block0";
    const factory = track.id === 1 && !isBlock;
    const name =
      key === "ledge0"
        ? "ledge"
        : isBlock
          ? "block"
          : factory
            ? tiles[slot]
            : regional[track.id];
    if (!maps.has(name)) continue;
    const glass = factory && slot === 2;
    if (compact && key === "casement" && slot === 1) {
      const frame = millWindow();
      batches.push({
        key,
        geometry: frame,
        far: frame,
        mat: new T.MeshStandardMaterial({
          color: 0x776e5c,
          metalness: 0.38,
          roughness: 0.47,
        }),
        placements: [],
      });
      continue;
    }
    const mat = new T.MeshStandardMaterial({
      ...maps.get(name),
      side: T.DoubleSide,
      color: glass
        ? 0x657584
        : name === "mesa" || name === "ledge"
          ? 0xe49a72
          : track.id === 3 && !isBlock
            ? 0xb4e0ff
            : 0xffffff,
      metalness: glass ? 0.72 : factory && slot === 3 ? 0.44 : 0.018,
      roughness: glass ? 0.14 : name === "moss" ? 0.77 : 0.85,
    });
    if (
      !factory &&
      !isBlock &&
      textures.vault &&
      (!compact || name === "headland")
    )
      mat.onBeforeCompile = (s) => {
        // Project one rock scan in world metres, independent of each prop's
        // scale and UV chart. This removes stretched texels on tall faces.
        s.uniforms.weathered = { value: textures.vault.map };
        s.uniforms.rockBump = { value: textures.vault.normalMap };
        s.uniforms.district = { value: track.id };
        s.vertexShader =
          "varying vec3 formation;\n" +
          s.vertexShader.replace(
            "#include <begin_vertex>",
            `
          #include <begin_vertex>
          formation=(instanceMatrix*vec4(position,1.)).xyz;
        `,
          );
        s.fragmentShader =
          "varying vec3 formation;uniform sampler2D weathered,rockBump;uniform float district;\n" +
          s.fragmentShader
            .replace(
              "#include <map_fragment>",
              `
        #include <map_fragment>
        vec3 slopeN=inverseTransformDirection(normalize(vNormal),viewMatrix);
        vec3 axis=slopeN*slopeN;
        axis*=axis;
        axis/=max(.001,axis.x+axis.y+axis.z);
        vec3 st=formation*(district==0.?.081:.129);
        vec3 sampleRock=axis.x*texture2D(weathered,st.zy).rgb+
          axis.y*texture2D(weathered,st.xz).rgb+axis.z*texture2D(weathered,st.xy).rgb;
        float grit=dot(sampleRock,vec3(.28,.58,.14));
        float line=formation.y+.37*sin(formation.x*.26+formation.z*.092)+.72*grit;
        float deposit=texture2D(weathered,vec2(dot(formation.xz,vec2(.037,.046)),line*.39)).r;
        float mineral=smoothstep(.065,.32,deposit*.82+grit*.65);
        float cap=smoothstep(.13,.63,slopeN.y+.56*(grit-.18)+.13*mineral);
        diffuseColor.rgb*=clamp(.45+1.73*grit+.42*mineral,.44,1.47);
        if(district==3.){
          vec3 blue=vec3(.041,.154,.24)*(.12+3.45*grit);
          diffuseColor.rgb=mix(mix(diffuseColor.rgb,blue,.68),vec3(.74,.84,.94)*(.46+grit),cap);
        }else if(district==0.){
          diffuseColor.rgb=mix(diffuseColor.rgb,sampleRock*vec3(1.11,.84,.67),.53)*(.55+.68*mineral);
          // Match the dusty iron oxide of the neighbouring cliff scans.
          float rust=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
          diffuseColor.rgb=mix(vec3(rust)*vec3(1.16,.98,.82),diffuseColor.rgb,.5);
        }else if(district==5.){
          diffuseColor.rgb=mix(diffuseColor.rgb,sampleRock*vec3(.74,.81,.89),.56);
          float tide=1.-smoothstep(-2.8,-.34,formation.y+deposit);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.31,.45,.42),tide);
        }else{
          diffuseColor.rgb=mix(diffuseColor.rgb,sampleRock*vec3(.38,.51,.38),.33+.34*cap);
        }
      `,
            )
            .replace(
              "#include <normal_fragment_maps>",
              `
          #include <normal_fragment_maps>
          vec2 sx=texture2D(rockBump,st.zy).rg*2.-1.;
          vec2 sy=texture2D(rockBump,st.xz).rg*2.-1.;
          vec2 sz=texture2D(rockBump,st.xy).rg*2.-1.;
          vec3 detail=axis.x*vec3(0.,sx.y,sx.x)+axis.y*vec3(sy.x,0.,sy.y)+axis.z*vec3(sz,0.);
          float strength=(1.-smoothstep(32.,105.,length(vViewPosition)))*(1.-.54*cap);
          normal=normalize(normal+mat3(viewMatrix)*detail*strength);
          if(district==3.)roughnessFactor=mix(.4+.18*grit,.87,cap);
        `,
            );
      };
    if (geometry.attributes.rockReturn)
      rockMaterial(mat, textures.vault || textures.rocks_ground_05, track.id);
    batches.push({ key, geometry, far, mat, placements: [] });
  }
  const concrete = maps.has("cast")
    ? new T.MeshStandardMaterial({
        ...maps.get("cast"),
        roughness: 0.84,
        side: T.DoubleSide,
      })
    : null;
  const dummy = new T.Object3D();
  function place(key, s, x, y, angle, a = 1, b = 1, c = 1, offset = 0) {
    dummy.position.copy(track.roadside(s, x, y));
    dummy.quaternion.copy(track.at(s).q);
    if (key === "headland0") {
      // Anchor the base below the water line, independent of bridge elevation
      // or camber. Keep the original height of the rim beside the track.
      const level = track.id === 5 ? -6 : -11;
      b += Math.max(0, dummy.position.y - level) / 10;
      dummy.position.y = Math.min(level, dummy.position.y);
      const forward = track.at(s).f;
      dummy.rotation.set(0, Math.atan2(-forward.x, -forward.z), 0);
    }
    dummy.rotateY(angle);
    dummy.translateX(offset);
    dummy.scale.set(a, b, c);
    dummy.updateMatrix();
    for (const batch of batches)
      if (batch.key === key) batch.placements.push(dummy.matrix.clone());
  }
  const noise = (x) => Math.abs(Math.sin(x * 357.41) * 56114) % 1;
  function chunk(group, start, end, quad, glass, shoulders) {
    let mill;
    for (let i = start; i < end; i++) {
      if (track.at(i).deck || track.at(i).gap) continue;
      const f = track.at(i);
      if (f.cave || spans[track.id].some(([l, r]) => i >= l && i < r)) continue;
      if (!compact && f.works && i % 2 === 0) {
        const side = Math.sign(f.works);
        const slope = track.at(i + 1).works - f.works;
        place(
          "block0",
          i,
          side * 9.25 - f.works,
          -0.07,
          (-side * Math.PI) / 2 + Math.atan(slope),
          1.24,
          1.03,
          1.18,
        );
      }
      if (i < 95 || i > track.length - 95) continue;
      for (const side of [-1, 1]) {
        const j = i + (side === 1 ? 37 : 0);
        const a = (-side * Math.PI) / 2;
        if (
          track.id === 1 &&
          millStation(i, side) === 0 &&
          Math.abs(f.k) < 0.014
        ) {
          const x = side * 15.91;
          // Bays share an anchor so their mullions meet even on banked roads.
          for (let bay = 0; bay < 3; bay++) {
            const off = 9 - bay * 6;
            for (const key of ["door", "doorway"])
              place(key, i, x, -0.11, a, 1, 1, 1, off);
            for (let floor = 1; floor <= 2; floor++) {
              for (let n = 0; n < 2; n++) {
                for (const key of ["wall", "casement"])
                  place(key, i, x, floor * 3 - 0.11, a, 1, 1, 1, off - 3 * n);
                place(
                  "cornice",
                  i,
                  x,
                  (floor + 1) * 3 - 0.11,
                  a,
                  1,
                  1,
                  1,
                  off - 3 * n,
                );
              }
            }
          }
          if (concrete) {
            const origin = track.roadside(i, x, -0.13);
            const pt = (dx, h, z) =>
              new T.Vector3(dx, h, z)
                .applyQuaternion(dummy.quaternion)
                .add(origin);
            mill ??= steelwork();
            millRoof(pt, mill, quad, concrete, glass, noise(j + 28));
            for (const edge of [-9, 9])
              quad(
                concrete,
                pt(edge, 0, 0),
                pt(edge, 0, -4),
                pt(edge, 9, -4),
                pt(edge, 9, 0),
                [0, 0, 1, 2],
              );
            quad(
              concrete,
              pt(-9, 9, 0),
              pt(9, 9, 0),
              pt(9, 9, -4),
              pt(-9, 9, -4),
              [0, 0, 4, 1],
            );
            quad(
              concrete,
              pt(-9, 0, -4),
              pt(9, 0, -4),
              pt(9, 9, -4),
              pt(-9, 9, -4),
              [0, 0, 4, 2],
            );
          }
        }
        if (
          track.id === 0 &&
          maps.has("ledge") &&
          j % 11 === 0 &&
          noise(j + 40) < 0.62 &&
          Math.abs(f.k) < 0.031
        ) {
          // Keep the broken face towards the road. Bury the open back in
          // the bank and keep the lower lip clear of the crash barrier.
          const x = 14.85 + noise(j) * 1.8;
          const base = shoulders[side > 0 ? 1 : 0].ground(i, x);
          place(
            "ledge0",
            i,
            side * x,
            Math.min(0.55, base) - 0.84,
            a + (noise(j + 37) - 0.5) * 0.44,
            3.4 + 1.8 * noise(j + 7),
            2.7 + 2.7 * noise(j + 4),
            2.8,
          );
        } else if (track.id === 0 && j % (compact ? 15 : 11) === 0)
          place(
            "mesa0",
            i + noise(j + 781) * 5 - 2.5,
            side * (13.24 + noise(j) * 3.2),
            -0.54,
            j * 4,
            0.87 + noise(j),
            0.68 + noise(j + 4) * 1.21,
            1.16,
          );
        if (
          (track.id === 4 || track.id === 2) &&
          j % (compact ? 11 : 8) === 1
        ) {
          place(
            "moss" + (j % 3),
            i + noise(j + 471) * 4 - 2,
            side * (12.36 + noise(j) * 2.74),
            -0.33,
            j * 7,
            0.85,
            0.87 + 1.18 * noise(j + 87),
            1.11,
          );
        }
        if (
          (track.id === 3 || track.id === 5) &&
          j % 49 === 0 &&
          Math.abs(f.k) < 0.017 &&
          (track.id === 3 || side > 0 || j % 4 === 0)
        ) {
          place(
            "headland0",
            i,
            side * (track.id === 5 && side < 0 ? 65 : 30 + noise(j + 3) * 12),
            track.id === 5 ? -4 : -3,
            a + (noise(j + 22) - 0.5) * 0.82,
            0.76 + noise(j) * 0.37,
            track.id === 3 && textures.range
              ? 0.29 + 0.53 * noise(j + 2)
              : (track.id === 3 ? 1.28 : 0.63) + noise(j + 2) * 0.84,
            1.31,
          );
        }
      }
    }
    if (mill) {
      const pipes = mill.finish();
      pipes.name = "mill-services";
      pipes.userData.skipProbe = true;
      group.add(pipes);
    }
    for (const batch of batches) {
      const list = batch.placements;
      if (!list.length) continue;
      const mesh = new T.InstancedMesh(batch.geometry, batch.mat, list.length);
      mesh.name = "site-" + batch.key;
      if (batch.far) {
        mesh.userData.lod = { near: batch.geometry, far: batch.far };
        const rock = active.dense && dense[batch.key.slice(0, -1)];
        if (rock) mesh.userData.lod.dense = rock;
        mesh.userData.skipProbe = /^(block|mesa|moss)/.test(batch.key);
      }
      mesh.receiveShadow = mesh.castShadow = true;
      list.forEach((m, i) => mesh.setMatrixAt(i, m));
      group.add(mesh);
      list.length = 0;
    }
  }
  return {
    chunk,
    concrete,
    addition: active.addition,
    cast: maps.get("cast"),
  };
}
