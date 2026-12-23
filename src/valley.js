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

// Fair-weather cumulus around the jump. The atlas is integrated from a 3D
// density field by scripts/bake-clouds.py: light from the left, light from
// the right, open sky and coverage. The shader mixes them for the actual sun.
export function skywayClouds(track, sun, atlas) {
  const { sky } = track;
  const rand = (n) => abs(sin(n * 91.7 + track.id * 13.1) * 43758.5) % 1;
  const count = tablet ? 14 : 34;
  // Deal the sixteen pictures like cards, so no shape returns nearby. The
  // species decides how large it grows and how high it floats: broad banks
  // low in the basin, towers around the jump, torn shreds above the road.
  const species = [0, 1, 2, 3, 0, 4, 1, 0, 3, 2, 0, 1, 4, 0, 3, 2];
  const deck = species
    .map((_, i) => i)
    .sort((a, b) => rand(a + 51) - rand(b + 51));
  const banks = [];
  for (let i = 0; i < count; i++) {
    const s =
      sky.jump.start -
      420 +
      ((sky.jump.end - sky.jump.start + 640) * i) / count;
    const f = sky.frames[Math.round(clamp(s, 0, sky.length - 1))];
    const tile = deck[i % 16],
      kind = species[tile];
    const [least, most, low, high] = [
      [38, 92, -86, 6],
      [58, 124, -104, -34],
      [44, 88, -78, 4],
      [24, 52, -50, 34],
      [30, 64, -18, 58],
    ][kind];
    const half = least + (most - least) * rand(i + 11) ** 1.4;
    const off = (i % 2 ? 1 : -1) * (46 + half * 1.1 + 230 * rand(i + 3) ** 1.2);
    banks.push([
      f.p
        .clone()
        .addScaledVector(f.r, off)
        .add(
          new T.Vector3(0, low + (high - low) * rand(i + 7) + half * 0.3, 0),
        ),
      half,
      tile,
      // The sign mirrors the picture, the amount stretches it upright.
      (rand(i + 29) > 0.5 ? 1 : -1) * (0.78 + 0.44 * rand(i + 41)),
    ]);
  }
  const root = new Float32Array(count * 12),
    corner = new Float32Array(count * 8),
    size = new Float32Array(count * 12);
  const index = [];
  for (let i = 0; i < count; i++) {
    const k = i * 4;
    index.push(k, k + 1, k + 2, k, k + 2, k + 3);
  }
  const g = new T.BufferGeometry();
  const at = new T.BufferAttribute(root, 3).setUsage(T.DynamicDrawUsage),
    to = new T.BufferAttribute(corner, 2),
    of = new T.BufferAttribute(size, 3).setUsage(T.DynamicDrawUsage);
  g.setAttribute("position", at);
  g.setAttribute("corner", to);
  g.setAttribute("size", of);
  g.setIndex(index);
  for (let i = 0; i < count; i++) corner.set([-1, 0, 1, 0, 1, 1, -1, 1], i * 8);
  const [bright, shade] = [
    [0xfff0dc, 0x8d8794],
    [0xffe6cc, 0x7f7a86],
    [0xaab3ba, 0x4d5862],
    [0xfafdff, 0x7f97b4],
    [0xfaf9f0, 0x76878f],
    [0xffffff, 0x84a1c2],
  ][track.id];
  atlas.colorSpace = T.NoColorSpace;
  atlas.generateMipmaps = true;
  atlas.minFilter = T.LinearMipmapLinearFilter;
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    forceSinglePass: true,
    uniforms: {
      atlas: { value: atlas },
      bright: { value: new T.Color(bright) },
      shade: { value: new T.Color(shade) },
      sun: { value: sun },
    },
    vertexShader: `attribute vec2 corner;attribute vec3 size;uniform vec3 sun;
    varying vec2 page;varying float fade;varying vec3 beam;varying float high;
    void main(){
      vec3 away=position-cameraPosition;
      float d=length(away);
      fade=smoothstep(26.,96.,d)*(1.-smoothstep(640.,960.,d));
      // Stand upright in the world; the horizon may roll, the cloud does not.
      vec3 right=normalize(cross(away,vec3(0.,1.,0.)));
      vec3 up=normalize(mix(vec3(0.,1.,0.),cross(right,away/d),.55));
      vec3 p=position+right*corner.x*size.x+up*(corner.y-.48)*size.x*1.25*abs(size.z);
      float turn=sign(size.z);
      vec2 uv=vec2(corner.x*turn*.5+.5,corner.y);
      page=(vec2(mod(size.y,4.),3.-floor(size.y*.25))+mix(vec2(.004),vec2(.996),uv))/4.;
      beam=vec3(dot(sun,right)*turn,sun.y,dot(sun,away/d));
      high=corner.y;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `varying vec2 page;varying float fade;varying vec3 beam;varying float high;
    uniform sampler2D atlas;uniform vec3 bright,shade;
    void main(){
      vec4 field=texture2D(atlas,page);
      float a=field.a*fade;
      if(a<.004)discard;
      float side=smoothstep(-.7,.7,beam.x);
      float key=mix(field.r,field.g,side);
      // Looking into the sun, the body falls into shade and the rim lights up.
      float back=max(0.,beam.z);
      key=mix(key,key*.8+.2,back);
      float light=clamp((key-.3)*1.35+.22*(field.b-.5),0.,1.);
      vec3 tone=mix(shade,bright,light*light*(3.-2.*light));
      tone+=bright*pow(back,4.)*(1.-field.a)*.7;
      gl_FragColor=vec4(tone,a*.96);
      #include <colorspace_fragment>
    }`,
  });
  const mesh = new T.Mesh(g, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = 13;
  mesh.name = "skyway-clouds";
  mesh.userData.skipProbe = true;
  mesh.userData.movingScenery = true;
  // Far banks first. A few dozen quads are cheap enough to sort as they pass.
  let clock = 1;
  mesh.userData.sort = (camera, dt = 0) => {
    clock += dt;
    if (clock < 0.12) return;
    clock = 0;
    for (const b of banks) b[4] = b[0].distanceToSquared(camera);
    banks.sort((a, b) => b[4] - a[4]);
    banks.forEach(([p, half, tile, turn], i) => {
      for (let j = 0; j < 4; j++) {
        p.toArray(root, (i * 4 + j) * 3);
        size[(i * 4 + j) * 3] = half;
        size[(i * 4 + j) * 3 + 1] = tile;
        size[(i * 4 + j) * 3 + 2] = turn;
      }
    });
    at.needsUpdate = of.needsUpdate = true;
  };
  mesh.userData.sort(sky.frames[0].p);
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
