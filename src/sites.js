import * as T from "three";
import { spans } from "./regions.js";
import { textures } from "./scenery.js";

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
export async function streamSite(id) {
  const loader = new T.TextureLoader();
  const maps = new Map();
  const pack = regional[id];
  async function texture(key) {
    const path = new URL(`./sites/${key}.webp`, import.meta.url).href;
    const t = await loader
      .loadAsync(path)
      .catch(() => loader.loadAsync(fallback(path)));
    t.flipY = false;
    t.anisotropy = 6;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    if (key.endsWith("-diff")) t.colorSpace = T.SRGBColorSpace;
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
      return unpackSite(await res.arrayBuffer());
    }
    return read(uri).catch(() => read(fallback(uri)));
  }
  const [block, forms, ...results] = await Promise.allSettled([
    mesh("block"),
    mesh(pack),
    ...Array.from(
      new Set(["block", "cast", ...(pack === "works" ? tiles : [pack])]),
    ).map(material),
  ]);
  for (const m of active?.maps.values() || []) {
    m.map.dispose();
    m.normalMap.dispose();
  }
  if ([block, forms, ...results].some((r) => r.status === "rejected"))
    console.warn("Some roadside assets unavailable");
  active = {
    id,
    maps,
    components: [...(block.value || []), ...(forms.value || [])],
  };
}
export function roadworks(track) {
  if (active?.id !== track.id) return null;
  const { maps, components } = active;
  const batches = [];
  for (const { geometry, far, key, material: slot } of components) {
    const isBlock = key === "block0";
    const factory = track.id === 1 && !isBlock;
    const name = isBlock ? "block" : factory ? tiles[slot] : regional[track.id];
    if (!maps.has(name)) continue;
    const glass = factory && slot === 2;
    const mat = new T.MeshStandardMaterial({
      ...maps.get(name),
      side: T.DoubleSide,
      color: glass
        ? 0x657584
        : name === "mesa"
          ? 0xe49a72
          : track.id === 3 && !isBlock
            ? 0xb4e0ff
            : 0xffffff,
      metalness: glass ? 0.72 : factory && slot === 3 ? 0.44 : 0.018,
      roughness: glass ? 0.14 : name === "moss" ? 0.77 : 0.85,
    });
    if (!factory && !isBlock && textures.vault)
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
  function chunk(group, start, end, quad) {
    for (let i = start; i < end; i++) {
      if (track.at(i).deck || track.at(i).gap) continue;
      const f = track.at(i);
      if (f.cave || spans[track.id].some(([l, r]) => i >= l && i < r)) continue;
      if (f.works && i % 2 === 0) {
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
        if (track.id === 1 && j % 67 === 27 && Math.abs(f.k) < 0.014) {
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
        if (track.id === 0 && j % 11 === 0)
          place(
            "mesa0",
            i,
            side * (11.93 + noise(j) * 2),
            -0.54,
            j * 4,
            0.87 + noise(j),
            1.31 + noise(j + 4) * 1.64,
            1.16,
          );
        if ((track.id === 4 || track.id === 2) && j % 8 === 1) {
          place(
            "moss" + (j % 3),
            i,
            side * (11.92 + noise(j) * 2.74),
            -0.33,
            j * 7,
            0.85,
            1.1 + 1.25 * noise(j + 87),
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
            (track.id === 3 ? (textures.range ? 0.57 : 1.28) : 0.63) +
              noise(j + 2) * 0.84,
            1.31,
          );
        }
      }
    }
    for (const batch of batches) {
      const list = batch.placements;
      if (!list.length) continue;
      const mesh = new T.InstancedMesh(batch.geometry, batch.mat, list.length);
      mesh.name = "site-" + batch.key;
      if (batch.far) {
        mesh.userData.lod = { near: batch.geometry, far: batch.far };
        mesh.userData.skipProbe = /^(block|mesa|moss)/.test(batch.key);
      }
      mesh.receiveShadow = mesh.castShadow = true;
      list.forEach((m, i) => mesh.setMatrixAt(i, m));
      group.add(mesh);
      list.length = 0;
    }
  }
  return { chunk, concrete };
}
