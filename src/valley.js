import * as T from "three";
import { textures } from "./scenery.js";
import { tablet } from "./device.js";
import { erodedRidge } from "./landscape.js";
import { canopy } from "./vistas.js";

// The floor of the basin under the suspended course. It fills the open
// ground between the road embankments, the foothills and the distant range,
// which the ground circuit never sees from above.
const { sin, cos, abs, max, min, sqrt, hypot, PI } = Math;
const clamp = (x, a = 0, b = 1) => max(a, min(b, x));
const ease = (t) => t * t * (3 - 2 * t);
export const centre = [298, -123];
const rivers = {
  0: [
    [-330, -330],
    [-170, -262],
    [8, -262],
    [110, -210],
    [215, -120],
    [300, -40],
    [330, 60],
    [250, 60],
  ],
  2: [
    [-330, -230],
    [-150, -190],
    [22, -196],
    [120, -190],
    [230, -250],
    [330, -300],
    [340, -380],
  ],
  4: [
    [120, -30],
    [190, -90],
    [300, -60],
    [380, -20],
    [430, -60],
  ],
};
export const waterLevel = { 0: -45, 2: -44, 4: -43 };

function distanceTo(line, x, z) {
  let best = Infinity;
  for (let i = 1; i < line.length; i++) {
    const [ax, az] = line[i - 1],
      [bx, bz] = line[i];
    const dx = bx - ax,
      dz = bz - az;
    const t = clamp(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz));
    best = min(best, hypot(x - ax - t * dx, z - az - t * dz));
  }
  return best;
}
export function valleyFloor(track, ridge) {
  const river = rivers[track.id];
  if (!river) return null;
  const steps = tablet ? 92 : 190,
    radius = 676;
  const roads = track.frames.filter((_, i) => i % 6 === 0).map((f) => f.p);
  const pos = [],
    tint = [],
    index = [],
    wood = [];
  const heel = new T.Color([0x5b3a26, 0, 0x26332a, 0, 0x2a3827][track.id]),
    crest = new T.Color([0xa06a4b, 0, 0x4b5a48, 0, 0x4d6140][track.id]),
    wash = new T.Color([0xb98c66, 0, 0x5f665f, 0, 0x6a6a52][track.id]);
  const color = new T.Color();
  const cell = (2 * radius) / steps;
  for (let k = 0; k <= steps; k++)
    for (let i = 0; i <= steps; i++) {
      const x = centre[0] - radius + i * cell,
        z = centre[1] - radius + k * cell;
      let near = Infinity,
        road = 0;
      for (const p of roads) {
        const d = (p.x - x) ** 2 + (p.z - z) ** 2;
        if (d < near) {
          near = d;
          road = p.y;
        }
      }
      near = sqrt(near);
      const r = hypot(x - centre[0], z - centre[1]);
      const relief = ridge(x * 0.8 + 41, z * 0.8 - 17),
        swell = ridge(x * 0.23 + 300, z * 0.23 + 90);
      // Open basin, rising in benches to the first slopes of the range.
      let y = -40 + 20 * swell + 25 * relief * relief;
      const rim = ease(clamp((r - 400) / 230));
      y += rim * (24 + 26 * relief) - 90 * ease(clamp((r - 640) / 40));
      // Stay under the shoulders of every road, and lean against them.
      const shelf = road - 23 - 9 * relief;
      const hold = 1 - ease(clamp((near - 34) / 74));
      y += (min(shelf, max(y, shelf - 16)) - y) * hold;
      if (near < 40) y = min(y, road - 27);
      const flow =
        distanceTo(river, x, z) + 9 * sin(x * 0.043) + 7 * cos(z * 0.051);
      const bed = 1 - ease(clamp((flow - 15) / 46));
      y += (min(y, waterLevel[track.id] - 5) - y) * bed;
      pos.push(x, y, z);
      const beach = bed * (1 - bed) * 4;
      color
        .copy(heel)
        .lerp(crest, clamp(relief * 1.1 + 0.25 * swell))
        .lerp(wash, clamp(beach * 0.85));
      const light = 0.62 + 0.6 * relief;
      tint.push(color.r * light, color.g * light, color.b * light);
      if (i && k) {
        const a = pos.length / 3 - 1,
          b = a - 1,
          c = a - steps - 1,
          d = c - 1;
        const inside =
          hypot(x - cell / 2 - centre[0], z - cell / 2 - centre[1]) < radius;
        if (!inside) continue;
        // Follow the fold of the ground with the shorter diagonal.
        const faces =
          abs(pos[a * 3 + 1] - pos[d * 3 + 1]) <
          abs(pos[b * 3 + 1] - pos[c * 3 + 1])
            ? [d, b, a, d, a, c]
            : [d, b, c, c, b, a];
        index.push(...faces);
        if (track.id && bed < 0.05 && near > 47 && r < 600) wood.push(...faces);
      }
    }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(tint, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return { geometry: g, pos, wood };
}

// Still reaches between the gravel bars mirror the sky and the structure.
export function riverWater(track, clock) {
  const level = waterLevel[track.id];
  if (level === undefined) return null;
  const mat = new T.MeshStandardMaterial({
    color: [0x5d6a50, 0, 0x3c4f52, 0, 0x3a5143][track.id],
    roughness: 0.07,
    metalness: 0,
    envMapIntensity: 2.6,
  });
  mat.customProgramCacheKey = () => "valley-river";
  mat.onBeforeCompile = (s) => {
    s.uniforms.seconds = clock;
    s.uniforms.ripple = { value: textures.gravel.normalMap };
    s.vertexShader =
      "varying vec3 place;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nplace=(modelMatrix*vec4(position,1.)).xyz;",
      );
    s.fragmentShader =
      "varying vec3 place;uniform sampler2D ripple;uniform float seconds;\n" +
      s.fragmentShader.replace(
        "#include <normal_fragment_maps>",
        `
      vec2 wave=texture2D(ripple,place.xz*.021+vec2(.013,.009)*seconds).rg
        +texture2D(ripple,place.zx*.067-vec2(.021,.012)*seconds).rg-1.;
      normal=normalize(mat3(viewMatrix)*vec3(wave.x*.16,1.,wave.y*.16));
      float foam=smoothstep(.46,.72,wave.x+wave.y+.35*texture2D(ripple,place.xz*.005).b);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.6,.58),foam*.35);`,
      );
  };
  const mesh = new T.Mesh(new T.PlaneGeometry(1240, 1240), mat);
  mesh.rotation.x = -PI / 2;
  mesh.position.set(centre[0], level, centre[1]);
  mesh.renderOrder = 4;
  mesh.name = "valley-river";
  mesh.layers.enable(2);
  mesh.updateMatrix();
  mesh.matrixAutoUpdate = false;
  return mesh;
}

// Billowing noise that repeats seamlessly, for clouds seen at close range.
function billows(size = 128) {
  const data = new Uint8Array(size * size * 4);
  const hash = (x, y, o) => {
    const v = sin(x * 127.1 + y * 311.7 + o * 74.7) * 43758.5453;
    return v - Math.floor(v);
  };
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      let sum = 0,
        gain = 0.5;
      for (let o = 0, n = 4; o < 5; o++, n *= 2) {
        const u = (x / size) * n,
          v = (y / size) * n;
        const i = Math.floor(u),
          j = Math.floor(v),
          a = ease(u - i),
          b = ease(v - j);
        const p = (di, dj) => hash((i + di) % n, (j + dj) % n, o);
        const value =
          (p(0, 0) * (1 - a) + p(1, 0) * a) * (1 - b) +
          (p(0, 1) * (1 - a) + p(1, 1) * a) * b;
        sum += gain * (1 - abs(2 * value - 1));
        gain *= 0.52;
      }
      data.fill(
        Math.round(255 * clamp(sum)),
        4 * (y * size + x),
        4 * (y * size + x) + 4,
      );
    }
  const map = new T.DataTexture(data, size, size);
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.minFilter = T.LinearMipmapLinearFilter;
  map.magFilter = T.LinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

// Loose cumulus around the jump, built from overlapping lobes over a flat
// base. The car flies between them, which makes the speed readable.
export function skywayClouds(track, sun) {
  const { sky } = track;
  const root = [],
    corner = [],
    size = [],
    index = [];
  const rand = (n) => abs(sin(n * 91.7 + track.id * 13.1) * 43758.5) % 1;
  const count = tablet ? 14 : 34;
  for (let i = 0; i < count; i++) {
    const s =
      sky.jump.start -
      520 +
      ((sky.jump.end - sky.jump.start + 700) * i) / count;
    const f = sky.frames[Math.round(clamp(s, 0, sky.length - 1))];
    const off = (i % 2 ? 1 : -1) * (40 + 170 * rand(i + 3) ** 1.3);
    const middle = f.p
      .clone()
      .addScaledVector(f.r, off)
      .add(new T.Vector3(0, -40 + 62 * rand(i + 7), 0));
    const span = 12 + 17 * rand(i + 11),
      lobes = tablet ? 6 : 11;
    for (let j = 0; j < lobes; j++) {
      const n = i * 31 + j * 7.3;
      const a = 2 * PI * rand(n),
        d = sqrt(rand(n + 1)) * span;
      const crown = 1 - d / span;
      const w = (0.34 + 0.4 * crown + 0.16 * rand(n + 2)) * span;
      const rise = crown * span * 0.5 * rand(n + 4) + w * 0.35;
      const k = root.length / 3;
      for (const [x, y] of [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ]) {
        root.push(
          middle.x + cos(a) * d * 1.5,
          middle.y + rise,
          middle.z + sin(a) * d * 1.5,
        );
        corner.push(x, y);
        // Brightness from the height in the cloud and the side it is on.
        const lit =
          0.5 +
          (0.32 * rise) / span +
          0.28 * (cos(a) * sun.x + sin(a) * sun.z) * (d / span);
        size.push(w, rand(n + 9), lit);
      }
      index.push(k, k + 1, k + 2, k, k + 2, k + 3);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(root, 3));
  g.setAttribute("corner", new T.Float32BufferAttribute(corner, 2));
  g.setAttribute("size", new T.Float32BufferAttribute(size, 3));
  g.setIndex(index);
  const [bright, shade] = [
    [0xfff0dd, 0xb99f92],
    [0xf2dcc4, 0x94867f],
    [0xa9b0b5, 0x5d666d],
    [0xf6fbff, 0x9db3c9],
    [0xf1f0e4, 0x8d9a97],
    [0xffffff, 0xa9c0d6],
  ][track.id];
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      noise: { value: billows() },
      bright: { value: new T.Color(bright) },
      shade: { value: new T.Color(shade) },
    },
    vertexShader: `attribute vec2 corner;attribute vec3 size;varying vec2 c;varying vec2 id;varying float fade;
    void main(){
      vec4 eye=viewMatrix*vec4(position,1.);
      float d=-eye.z;
      fade=smoothstep(5.,34.,d)*(1.-smoothstep(420.,760.,d));
      eye.xy+=corner*size.x;c=corner;id=size.yz;
      gl_Position=projectionMatrix*eye;
    }`,
    fragmentShader: `varying vec2 c;varying vec2 id;varying float fade;uniform sampler2D noise;uniform vec3 bright,shade;
    void main(){
      vec2 uv=c*.29+vec2(id.x*7.3,id.x*3.1);
      float n=texture2D(noise,uv).r*.68+texture2D(noise,uv*2.9+.3).r*.32;
      float r=length(c);
      float body=1.-r-(1.-n)*.85*(.3+r);
      float a=smoothstep(.0,.62,body);
      float light=clamp(id.y+.3*c.y+.5*(n-.5),0.,1.);
      gl_FragColor=vec4(mix(shade,bright,light),a*fade*.6);
      #include <colorspace_fragment>
    }`,
  });
  const mesh = new T.Mesh(g, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 13;
  mesh.name = "skyway-clouds";
  mesh.userData.skipProbe = true;
  mesh.userData.movingScenery = true;
  return mesh;
}
export function layBasin(scene, track, hills, clock, flora) {
  const floor = valleyFloor(track, erodedRidge);
  if (!floor) return;
  const slope = hills.children.find((o) => o.userData.hillside);
  if (!slope) return;
  const ground = new T.Mesh(floor.geometry, slope.material);
  ground.name = "valley-floor";
  ground.renderOrder = 4;
  ground.layers.enable(2);
  scene.add(ground);
  const water = riverWater(track, clock);
  if (water) scene.add(water);
  if (track.id !== 0)
    canopy(hills, track, floor.pos, floor.wood, flora, waterLevel[track.id]);
}
