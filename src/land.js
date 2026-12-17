import * as T from "three";
import { texture } from "./car.js";
import { tracks } from "./race.js";
const { sin, cos, abs, floor } = Math;
const noise = (n) => abs(sin(n * 123.49 + 54) * 4724.11) % 1;
export const assets = {};
export async function preload() {
  const loader = new T.TextureLoader();
  await Promise.all(
    [
      "panorama",
      "tar",
      "gravel",
      "stone",
      "vista",
      "refinery",
      "storm",
      "wearplate",
      "prop4",
    ].map(async (key) => {
      const map = await loader.loadAsync("/" + key + ".webp");
      map.colorSpace = T.SRGBColorSpace;
      if (["tar", "gravel", "stone"].includes(key)) {
        map.wrapS = map.wrapT = T.RepeatWrapping;
        map.anisotropy = 8;
      }
      assets[key] = map;
    }),
  );
  assets.wearplate.wrapS = assets.wearplate.wrapT = T.RepeatWrapping;
  assets.soft = texture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "white");
    g.addColorStop(0.26, "#ffffff96");
    g.addColorStop(1, "#ffffff00");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  assets.shadow = texture(256, 256, (c) => {
    c.shadowBlur = 17;
    c.shadowColor = "#000";
    c.fillStyle = "#000";
    for (let i = 0; i < 3; i++) c.fillRect(45, 37, 166, 182);
  });
}
export function signMap(text, theme = 0) {
  return texture(1024, 128, (c, w, h) => {
    c.fillStyle = theme ? "#f94c12" : "#10151b";
    c.fillRect(0, 0, w, h);
    c.fillStyle = theme ? "#15191b" : "#fff2d7";
    c.font = "italic 100px Anton,Impact";
    c.textAlign = "center";
    c.fillText(text, w / 2, 108, 702);
    for (let i = 0; i < 8; i++)
      for (let j = 0; j < 4; j++) {
        if ((i + j) % 2 === 0)
          c.fillRect(i * 32 + (i > 3 ? 768 : 0), j * 32, 32, 32);
      }
  });
}
function skyBox(map) {
  const m = new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { sky: { value: map } },
    vertexShader: `varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader: `varying vec3 v;uniform sampler2D sky;
 void main(){vec3 d=normalize(v);float u=atan(d.x,-d.z)*.15915494+.538;
 float t=.195+asin(d.y)*.78;
 vec3 c=texture2D(sky,vec2(fract(u),clamp(t,.005,.995))).rgb;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
  });
  let sphere = new T.Mesh(new T.SphereGeometry(690, 48, 24), m);
  sphere.renderOrder = -10;
  return sphere;
}
export function buildCircuit(scene, track) {
  const id = track.id,
    map = assets[["panorama", "refinery", "storm"][id]];
  map.wrapS = T.RepeatWrapping;
  map.needsUpdate = true;
  const sky = skyBox(map);
  scene.add(sky);
  scene.fog = new T.FogExp2([0xf4b97f, 0xd99252, 0xb05136][id], 0.0036);
  const surface = (map, color, roughness = 0.9) =>
    new T.MeshStandardMaterial({ map, color, roughness, side: T.DoubleSide });
  const asphalt = surface(assets.tar, 0xd5cfc9, 0.66),
    earth = surface(assets.gravel, 0xe4bd97),
    stone = surface(assets.stone, 0xcdab94);
  for (const mat of [asphalt, earth]) {
    mat.onBeforeCompile = (s) => {
      s.fragmentShader = s.fragmentShader.replace(
        "#include <map_fragment>",
        `
 #include <map_fragment>
 vec2 road=vMapUv*8.;
 float tx=abs(road.x+0.26*sin(road.y*.066));
 float groove=abs(mod(tx,4.4)-2.2);
 float rubber=1.-smoothstep(.11,.57,abs(groove-1.02));
 float wear=texture2D(map,vMapUv*vec2(2.5,.14)).r;
 diffuseColor.rgb*=.79+1.82*wear-rubber*.28;
 diffuseColor.rgb*=.68+.32*(1.-smoothstep(7.75,9.6,tx));
 `,
      );
    };
  }
  const plain = new T.MeshStandardMaterial({
    vertexColors: true,
    side: T.DoubleSide,
    roughness: 0.8,
  });
  const soft = new T.MeshBasicMaterial({
    map: assets.prop4,
    alphaTest: 0.39,
    side: T.DoubleSide,
  });
  const panels = [
    "WRECKFANG",
    "OVERDRIVE",
    tracks[id][1],
    "FINISH",
    "START",
  ].map(
    (v, i) =>
      new T.MeshStandardMaterial({
        map: signMap(v, i % 2),
        side: T.DoubleSide,
      }),
  );
  const arrow = texture(256, 128, (c) => {
    c.fillStyle = "#191612";
    c.fillRect(0, 0, 256, 128);
    c.fillStyle = "#ff9617";
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      for (const [x, y] of [
        [0, 5],
        [36, 5],
        [84, 64],
        [36, 123],
        [0, 123],
        [48, 64],
      ])
        c.lineTo(x + i * 85, y);
      c.fill();
    }
  });
  const arrows = new T.MeshBasicMaterial({ map: arrow, side: T.DoubleSide });
  const chunks = [];
  // Wider ribbons enclose the banked course. Chunk culling keeps distant cliffs off the GPU.
  for (let first = 0; first < track.length; first += 84) {
    const end = Math.min(first + 84, track.length),
      meshes = new Map(),
      group = new T.Group();
    chunks.push({ first, group });
    scene.add(group);
    function quad(mat, a, b, c, d, uv = [0, 0, 1, 1], col = 0xffffff) {
      if (!meshes.has(mat))
        meshes.set(mat, { pos: [], uv: [], colors: [], index: [] });
      const data = meshes.get(mat),
        k = data.pos.length / 3;
      const color = new T.Color(col);
      for (const v of [a, b, c, d]) {
        data.pos.push(v.x, v.y, v.z);
        if (mat.vertexColors) data.colors.push(color.r, color.g, color.b);
      }
      const [l, t, r, f] = uv;
      data.uv.push(l, t, r, t, r, f, l, f);
      data.index.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
    const p = (z, x, y) => track.point(z, x, y);
    function slab(s, x, y, w, h, d, col) {
      const a = s - d / 2,
        b = s + d / 2,
        l = x - w / 2,
        r = x + w / 2;
      const corners = [p(a, l, y), p(a, r, y), p(b, r, y), p(b, l, y)],
        top = [p(a, l, y + h), p(a, r, y + h), p(b, r, y + h), p(b, l, y + h)];
      for (let j = 0; j < 4; j++) {
        const k = (j + 1) % 4;
        quad(plain, corners[j], corners[k], top[k], top[j], undefined, col);
      }
      quad(plain, ...top, undefined, col);
    }
    function rock(s, x, rad, height, seed) {
      const center = p(s, x, -2),
        n = height > 5 ? 17 : 8,
        levels = height > 5 ? 14 : 3;
      let prev;
      const facing = track.at(s);
      for (let j = 0; j <= levels; j++) {
        let ring = [],
          v = j / levels;
        for (let k = 0; k < n; k++) {
          const angle = ((k + noise(seed)) * Math.PI * 2) / n;
          const r =
            rad *
            (0.83 -
              v * 0.44 +
              noise(k + seed) * 0.33 -
              (j === levels ? 0.19 : 0) +
              noise(j + seed) * 0.092 +
              noise(j * k + seed) * 0.086);
          ring.push(
            center
              .clone()
              .addScaledVector(facing.r, cos(angle) * r)
              .addScaledVector(facing.f, sin(angle) * r * 1.3)
              .add(
                new T.Vector3(
                  0,
                  (height + 2) * v * (0.78 + noise(seed + k) * 0.29),
                  0,
                ),
              ),
          );
        }
        if (prev)
          for (let k = 0; k < n; k++) {
            const u = (k + 1) % n;
            quad(stone, prev[k], prev[u], ring[u], ring[k], [
              (k * rad) / 9,
              ((j - 1) * height) / levels / 7,
              ((k + 1) * rad) / 9,
              (j * height) / levels / 7,
            ]);
          }
        prev = ring;
      }
      for (let k = 1; k < n - 1; k++)
        quad(stone, prev[0], prev[k], prev[k + 1], prev[0]);
    }
    for (let i = first; i < end; i++) {
      const { dirt, k } = track.at(i),
        surface = dirt ? earth : asphalt;
      const strip = (mat, l, r, y = 0, color = 0xffffff, scale = 8) =>
        quad(
          mat,
          p(i, l, y),
          p(i, r, y),
          p(i + 1, r, y),
          p(i + 1, l, y),
          [l / scale, i / scale, r / scale, (i + 1) / scale],
          color,
        );
      strip(surface, -9.45, 9.45);
      if (i >= track.length - 40 && i % 4 === 0) {
        for (let side of [-1, 1]) {
          const x = 2.35 * side;
          strip(plain, x - 1.43, x - 1.33, 0.027, 0xe9e3cc);
          strip(plain, x + 1.33, x + 1.43, 0.027, 0xe9e3cc);
          quad(
            plain,
            p(i, x - 1.43, 0.029),
            p(i, x + 1.43, 0.029),
            p(i + 0.135, x + 1.43, 0.029),
            p(i + 0.135, x - 1.43, 0.029),
            undefined,
            0xe9e3cc,
          );
        }
      }
      if (id === 2 && i > 110 && i % 610 < 72 && track.length - i > 90) {
        if (i % 4 === 0) {
          for (const side of [-1, 1]) {
            slab(i, side * 9.72, 0, 1.15, 9.6, 4.05, 0x393235);
            slab(i, side * 9.09, 2, 0.24, 1, 1, 0xfe5612);
            slab(i, side * 9.09, 0.2, 0.24, 0.16, 3.98, 0xe7b782);
          }
          slab(i, 0, 9.1, 21.1, 1.5, 4.02, 0x2f2621);
          slab(i, 0, 8.95, 18.9, 0.25, 0.37, 0x534640);
          slab(i, 0, 8.86, 4.5, 0.12, 0.31, 0xffdf87);
        }
      }
      if (i < 2)
        for (let a = -9; a < 9; a++)
          strip(plain, a, a + 1, 0.019, (a + i) % 2 ? 0xe8e0c9 : 0x15191e);
      if (!dirt && i > 2 && i % 9 < 4)
        strip(plain, -0.075, 0.075, 0.016, 0xe5ddd0);
      for (const side of [-1, 1]) {
        const x = side * 9.3;
        if (!dirt) {
          strip(plain, side * 8.13, side * 8.29, 0.018, 0xfff0ce);
          strip(plain, side * 8.35, x, 0.036, i % 6 < 3 ? 0xe83113 : 0xeee2d8);
        }
        const h = (z) => 0.88 * sin(z * 0.048) + 0.44 * sin(z * 0.149) - 0.64;
        quad(
          earth,
          p(i, x, -0.07),
          p(i, side * 24, h(i)),
          p(i + 1, side * 24, h(i + 1)),
          p(i + 1, x, -0.07),
          [0, i / 8, 1.9, (i + 1) / 8],
        );
        quad(
          earth,
          p(i, side * 24, h(i)),
          p(i, side * 46, -35),
          p(i + 1, side * 46, -35),
          p(i + 1, side * 24, h(i + 1)),
          [0, i / 9, 4, (i + 1) / 9],
        );
        const wallColor = i % 16 < 8 ? (dirt ? 0xff8b0a : 0xc42810) : 0xdfd4bc;
        const wall = (bottom, top, offset, col) =>
          quad(
            plain,
            p(i, x + offset * side, bottom),
            p(i + 1, x + offset * side, bottom),
            p(i + 1, x + offset * side, top),
            p(i, x + offset * side, top),
            undefined,
            col,
          );
        wall(-0.21, 0.81, 0, wallColor);
        wall(0.025, 0.22, -0.02, 0x272526);
        wall(0.78, 0.9, -0.012, 0x8c8579);
        strip(plain, x, x + 0.42 * side, 0.88, 0x685d59);
        if (i % 5 === 0) {
          slab(i, x, 0.78, 0.17, 0.44, 0.17, 0x24272a);
          slab(i, x, 1.09, 0.19, 0.12, 0.19, 0xffba34);
        }
        if (i % 12 === 0 && Math.abs(k) > 0.006 && k * side < 0) {
          const dir = Math.sign(k);
          quad(
            arrows,
            p(i, x - 1.51 * dir, 1.34),
            p(i, x + 1.51 * dir, 1.34),
            p(i, x + 1.51 * dir, 2.88),
            p(i, x - 1.51 * dir, 2.88),
          );
          slab(i, x, 0.76, 0.13, 2, 0.13, 0x242224);
        }
        if (i % 48 === 0) {
          const z = i + 1;
          const a = x - 0.05 * side;
          quad(
            panels[(i / 48) % 3],
            p(z + (side < 0 ? 0 : 7), a, 0.09),
            p(z + (side < 0 ? 7 : 0), a, 0.09),
            p(z + (side < 0 ? 7 : 0), a, 0.83),
            p(z + (side < 0 ? 0 : 7), a, 0.83),
          );
        }
        const j = i + (side < 0 ? 371 : 0);
        if (i % 4 === 0) {
          const a = side * (10.8 + noise(j) * 9),
            w = 0.64 + noise(j + 3) * 1.5;
          quad(
            soft,
            p(i, a - w, -0.39),
            p(i, a + w, -0.39),
            p(i, a + w, w * 1.55),
            p(i, a - w, w * 1.55),
          );
        }
        if (j % 9 === 0)
          rock(
            i,
            side * (13 + noise(j) * 6),
            1.35 + noise(j - 2) * 1.28,
            noise(j + 4) * 2.5 + 0.55,
            j,
          );
        if (id !== 1 && j % 23 === 0 && k * side < 0.006 && noise(j) > 0.49) {
          const rad = 6 + noise(j + 5) * 10;
          rock(
            i,
            side * (14 + rad + noise(j + 2) * 9),
            rad,
            4 + noise(j + 20) * 18,
            j,
          );
        }
        if (id === 1 && j % 67 === 0) {
          const mid = side * 21,
            rad = 6 + noise(j),
            high = 11 + noise(j + 1) * 7;
          for (let m = 0; m < 24; m++) {
            const ring = (k, y) =>
              p(
                i + rad * Math.sin((k * Math.PI) / 12),
                mid + rad * Math.cos((k * Math.PI) / 12),
                y,
              );
            for (const [a, b, shade] of [
              [-3, 1, 0x422927],
              [1, high - 3, 0x876457],
              [high - 3, high - 1.5, 0x9c381c],
              [high - 1.5, high, 0x967966],
              [high, high + 0.3, 0x332524],
            ]) {
              quad(
                plain,
                ring(m, a),
                ring(m + 1, a),
                ring(m + 1, b),
                ring(m, b),
                undefined,
                shade,
              );
            }
            quad(
              plain,
              ring(m, high),
              ring(m + 1, high),
              p(i, mid, high),
              p(i, mid, high),
              undefined,
              0x433630,
            );
          }
        }
        if (id === 1 && i % 180 === 0 && i > 0) {
          slab(i, side * 10, -0.4, 0.61, 11.8, 0.62, 0x47362d);
          for (let a = 0; a < 4; a++)
            slab(
              i + a * 0.84,
              side * 5.5,
              8 + side * 0.35,
              11,
              0.68,
              0.68,
              a % 2 ? 0xb1451f : 0x624738,
            );
        }
        if (id === 1 && j % 87 === 0) {
          const x = side * 17;
          for (let y = 0; y < 23; y += 3) {
            slab(i, x, y, 2.4, 3, 2.4, y % 2 ? 0x963711 : 0xaba494);
            slab(i, x, y, 2.7, 0.2, 2.7, 0x30271e);
          }
          slab(i, x, 23.96, 2.68, 0.33, 2.68, 0xff6a13);
        }
        if (
          !dirt &&
          i % 8 === 0 &&
          (i < 144 || track.length - i < 170 || id === 1)
        ) {
          slab(i, side * 9.68, 0.82, 0.101, 2.55, 0.101, 0x1d2024);
          for (let k = 0; k < 5; k++) wallLine(k);
          function wallLine(k) {
            const y = 1.12 + k * 0.55;
            quad(
              plain,
              p(i, side * 9.65, y),
              p(i + 8, side * 9.65, y),
              p(i + 8, side * 9.65, y + 0.036),
              p(i, side * 9.65, y + 0.036),
              undefined,
              0x343637,
            );
          }
        }
        if (
          j % 32 === 0 ||
          (i % 9 === 0 && (i < 65 || track.length - i < 76))
        ) {
          const a = side * 10.4;
          slab(i, a, -0.3, 0.081, 5.1, 0.081, 0x292b2c);
          for (let step = 0; step < 4; step++) {
            let t = step / 4,
              b = t + 0.25;
            const edge = (v) => a + side * (0.75 + 0.19 * sin(v * 4 + i));
            quad(
              plain,
              p(i, a, 2 + 2.8 * t),
              p(i - 0.44, edge(t), 2 + 2.8 * t),
              p(i - 0.44, edge(b), 2 + 2.8 * b),
              p(i, a, 2 + 2.8 * b),
              undefined,
              step % 2 ? 0x101218 : 0xee4521,
            );
          }
        }
      }
      if (i === 0 || (i % 560 === 0 && track.length - i > 160)) {
        for (const s of [-1, 1]) {
          slab(i, s * 9.47, 0, 0.59, 7.7, 0.95, 0x262a2e);
          slab(i, s * 9.47, 2.1, 0.63, 2.35, 0.98, 0xe7470e);
        }
        slab(i, 0, 5.62, 19.8, 2, 1, 0x15191e);
        quad(
          panels[i === 0 ? 4 : i % 3],
          p(i - 0.54, -8, 5.69),
          p(i - 0.54, 8, 5.69),
          p(i - 0.54, 8, 7.55),
          p(i - 0.54, -8, 7.55),
        );
        for (let j = -3; j <= 3; j++)
          slab(i - 0.42, j * 2.5, 5.38, 1.7, 0.19, 0.25, 0xffeb9d);
      }
    }
    for (const [material, data] of meshes) {
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(data.pos, 3));
      geo.setAttribute("uv", new T.Float32BufferAttribute(data.uv, 2));
      if (data.colors.length)
        geo.setAttribute("color", new T.Float32BufferAttribute(data.colors, 3));
      geo.setIndex(data.index);
      geo.computeVertexNormals();
      const mesh = new T.Mesh(geo, material);
      mesh.receiveShadow = true;
      mesh.castShadow = material === stone || material === plain;
      group.add(mesh);
    }
  }
  const floorPlane = new T.Mesh(
    new T.PlaneGeometry(2900, 2900),
    new T.MeshBasicMaterial({ color: 0x9c5b3f }),
  );
  floorPlane.rotation.x = -Math.PI / 2;
  floorPlane.position.y = -58;
  scene.add(floorPlane);
  return { sky, chunks, panels };
}
