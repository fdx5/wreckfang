import * as T from "three";

// Course trim, fascia, roof, canopy pitch, rear opening, row count.
export const circuits = [
  [0xe55620, 0x702815, 0xc6b49c, 1.02, 0.48, 9],
  [0xffb02d, 0x384453, 0x7b848c, -0.38, 0.19, 10],
  [0x43aec6, 0x17404d, 0x949f9d, 0.18, 0.31, 8],
  [0x3489c3, 0x1c3549, 0xe2eff9, 1.1, 0.26, 9],
  [0xe1aa3a, 0x19483a, 0x919a7f, 0.45, 0.6, 8],
  [0x21b5b4, 0x0f4359, 0xe9e5d3, 1.52, 0.84, 7],
];

// Both halves meet on a shared boundary regardless of the lap length.
export function gridBay(i, length) {
  const s = i < length / 2 ? i : i - length;
  return Math.abs(s) <= 84 && s % 12 === 0 ? 7 + s / 12 : -1;
}

function noise(i) {
  let n = Math.imul(i ^ 0x9e3779b9, 0x7feb352d);
  n = Math.imul(n ^ (n >>> 15), 0x846ca68b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

// Each spectator is stationary at one place in the raked stand. The
// colour atlas has two rows of eight independent full body cutouts.
// Pixel rectangles exclude neighbouring sleeves and include toe room.
const bounds = [
  [76, 10, 250, 440],
  [275, 2, 469, 435],
  [488, 7, 670, 441],
  [689, 28, 874, 440],
  [890, 4, 1070, 440],
  [1091, 20, 1270, 440],
  [1287, 3, 1489, 440],
  [1508, 16, 1669, 439],
  [83, 467, 247, 889],
  [273, 436, 453, 889],
  [484, 470, 656, 889],
  [684, 461, 850, 889],
  [889, 477, 1062, 889],
  [1103, 449, 1267, 889],
  [1300, 466, 1468, 889],
  [1492, 443, 1681, 889],
];

export function spectators(atlas, clock, zone) {
  return new T.ShaderMaterial({
    uniforms: {
      fanAtlas: { value: atlas },
      seconds: clock,
      gain: { value: [0.85, 0.76, 0.7, 0.9, 0.71, 0.92][zone] },
    },
    side: T.DoubleSide,
    vertexShader: `
   attribute vec4 place,chart,variation;
   uniform float seconds,gain;
   varying vec2 coord;
   varying vec3 tint;
   void main(){
     vec3 v=cameraPosition-place.xyz;
     vec2 right=vec2(v.z,-v.x)/max(.1,length(v.xz));
     float h=position.y;
     float wave=sin(seconds*variation.z+variation.x*5.);
     vec3 pos=place.xyz;
     pos.xz+=right*(position.x*variation.w+wave*.029*h*h);
     pos.y+=h*(place.w+.023*sin(seconds*3.91+variation.x*48.));
     vec2 st=vec2(.5+position.x*sign(variation.x),h);
     coord=mix(chart.xy,chart.zw,st);
     float shade=mix(.29,1.,smoothstep(.07,.93,h));
     float bounce=variation.y*shade*gain;
     tint=mix(vec3(.86,.94,1.07),vec3(1.15,1.,.86),abs(variation.x))*bounce;
     gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
   }`,
    fragmentShader: `
   uniform sampler2D fanAtlas;
   varying vec3 tint;
   varying vec2 coord;
   void main(){
      vec4 fan=texture2D(fanAtlas,coord);
      if(fan.a<.48)discard;
      vec3 jacket=fan.rgb;
      // Mix wardrobe hues between neighbours. Preserve exposed skin.
      float skin=smoothstep(.006,.09,jacket.r-jacket.b)*smoothstep(.09,.23,jacket.g);
      float rotate=smoothstep(.07,.32,tint.b-tint.r)*(1.-skin);
      jacket=mix(jacket,jacket.bgr,.82*rotate);
      float haze=smoothstep(32.,175.,gl_FragCoord.z/gl_FragCoord.w);
      gl_FragColor=vec4(mix(jacket*tint+vec3(.008,.009,.013),vec3(.18,.201,.228),haze*.51),1.);
      #include <colorspace_fragment>
   }`,
  });
}

export function crowdBatch(group, material) {
  const places = [],
    charts = [],
    variants = [];
  const box = new T.Box3();
  function add(p, seed, row, light) {
    const index = Math.floor(noise(seed + 21) * 16);
    const [l, t, r, b] = bounds[index];
    const height =
      (1.58 + 0.3 * noise(seed + 35)) *
      (index === 1 || index === 9 || index === 15 ? 1.08 : 1);
    const width =
      ((height * (r - l)) / (b - t)) * (0.93 + 0.13 * noise(seed - 13));
    places.push(p.x, p.y, p.z, height);
    variants.push(
      (noise(seed + 36) < 0.5 ? -1 : 1) * (0.01 + 0.98 * noise(seed + 39)),
      light * (1.09 - 0.041 * row) * (0.83 + 0.47 * noise(seed - 37)),
      1.23 + noise(seed - 53) * 2.1,
      width,
    );
    charts.push(l / 1756, 1 - b / 896, r / 1756, 1 - t / 896);
    box.expandByPoint(p);
  }
  function finish() {
    if (!places.length || !material) return;
    const g = new T.InstancedBufferGeometry();
    g.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [-0.5, 0, 0, 0.5, 0, 0, -0.5, 1, 0, 0.5, 1, 0],
        3,
      ),
    );
    g.setIndex([0, 1, 2, 2, 1, 3]);
    for (const [key, data] of [
      ["place", places],
      ["chart", charts],
      ["variation", variants],
    ])
      g.setAttribute(
        key,
        new T.InstancedBufferAttribute(new Float32Array(data), 4),
      );
    g.instanceCount = places.length / 4;
    box.expandByVector(new T.Vector3(0.61, 2.18, 0.61));
    g.boundingBox = box;
    g.boundingSphere = box.getBoundingSphere(new T.Sphere());
    const mesh = new T.Mesh(g, material);
    mesh.name = "spectators";
    mesh.userData.movingScenery = true;
    mesh.renderOrder = 2;
    group.add(mesh);
  }
  return { add, finish };
}

// One 12 m module. Form the terraces from continuous risers and treads;
// the supports, stairs and handrails use the circuit's existing batches.
export function grandstand(
  i,
  bay,
  id,
  { p, quad, slab, plain, pitWall, light, crowd, compact },
) {
  const [paint, base, roof, pitch, opening, rows] = circuits[id];
  const post = 0x38414a,
    steel = 0x879299,
    concrete = 0x888782;
  const metal = [-10, 0, -10, 1];
  const point = (z, x, h) => p(i + z, -x, h);
  const beam = (z, x, h, w, v, d, color) => slab(i + z, -x, h, w, v, d, color);
  function strip(
    x0,
    y0,
    x1,
    y1,
    tone,
    from = -6,
    to = 6,
    mat = plain,
    chart = metal,
  ) {
    quad(
      mat,
      point(from, x0, y0),
      point(to, x0, y0),
      point(to, x1, y1),
      point(from, x1, y1),
      chart,
      tone,
    );
  }
  function brace(z, x, y, u, v, width, tone) {
    const a = point(z, x, y),
      b = point(z, u, v);
    const along = new T.Vector3().subVectors(b, a).normalize();
    const across = new T.Vector3()
      .subVectors(point(z + 0.23, x, y), a)
      .normalize();
    const axis = new T.Vector3().crossVectors(along, across).normalize();
    for (const dir of [axis, across]) {
      const l = dir.multiplyScalar(width * 0.5);
      quad(
        plain,
        a.clone().sub(l),
        b.clone().sub(l),
        b.clone().add(l),
        a.clone().add(l),
        metal,
        tone,
      );
    }
  }
  const front = 12.14,
    level = 2.25,
    depth = 0.884,
    rise = 0.456;
  const rear = front + rows * depth,
    top = level + rise * (rows - 1);
  strip(11.56, -2.3, 11.56, 2.12, concrete, -6, 6, plain, [0, 0, 4, 1]);
  strip(11.5, 2.11, front, level, steel);
  const u = (bay % 4) * 0.25,
    v = 1 - Math.floor(bay / 4) * 0.125;
  strip(11.49, 0.91, 11.49, 2.08, 0xffffff, -5.97, 5.97, pitWall, [
    u + 0.002,
    v - 0.121,
    u + 0.248,
    v - 0.004,
  ]);
  beam(0, 11.47, 2.07, 0.12, 0.098, 12, base);
  // A clear aisle between blocks, with two half-height steps per row.
  for (let j = 0; j < rows; j++) {
    const x = front + j * depth,
      y = level + j * rise;
    strip(x, y, x + depth, y, 0x787a77, -6, 6, plain, [0, 0, 5, 0.31]);
    strip(x + depth, y, x + depth, y + rise, 0x485059);
    strip(
      x + depth * 0.5,
      y,
      x + depth * 0.5,
      y + rise * 0.5,
      0x99988c,
      4.53,
      5.91,
    );
    strip(
      x + depth * 0.5,
      y + rise * 0.5,
      x + depth,
      y + rise * 0.5,
      0xaaa99a,
      4.53,
      5.91,
    );
    strip(
      x + depth * 0.5,
      y + rise * 0.5 + 0.012,
      x + depth * 0.5 + 0.086,
      y + rise * 0.5 + 0.012,
      paint,
      4.53,
      5.91,
    );
    const tone = (bay + j) % 6 === 0 ? paint : base;
    strip(
      x + depth - 0.23,
      y + 0.23,
      x + depth - 0.06,
      y + 0.65,
      tone,
      -5.63,
      4.29,
    );
    strip(
      x + depth - 0.55,
      y + 0.23,
      x + depth - 0.23,
      y + 0.23,
      tone,
      -5.63,
      4.29,
    );
    const cols = compact ? 12 : 15;
    for (let k = 0; k < cols; k++) {
      const seed = id * 50027 + bay * 7291 + j * 181 + k * 313;
      const z = -5.58 + ((k + 0.5) * 9.82) / cols;
      const gap = j > rows - 3 && bay % 4 === 2 && Math.abs(z) < 1.39;
      if (gap || noise(seed) < 0.081 + 0.19 * noise(501 * bay + j * 347))
        continue;
      const foot = point(
        z + (noise(seed + 82) - 0.5) * 0.08,
        x + 0.28 + 0.18 * noise(seed + 3),
        y + 0.014,
      );
      crowd.add(foot, seed, j, 0.87 + 0.21 * noise(bay + id));
    }
  }
  // Sloped aisle handrails and railings at the edge of the concrete apron.
  for (const z of [4.45, 5.92]) {
    brace(z, front, level + 0.84, rear, top + 1.34, 0.063, steel);
    for (let j = 0; j < rows; j += 3)
      beam(z, front + j * depth, level + j * rise, 0.066, 0.89, 0.068, steel);
  }
  for (let j = 0; j < 6; j++)
    beam(-5.94 + j * 2, 11.74, 2.1, 0.088, 1.28, 0.077, post);
  for (const h of [2.63, 3.36]) beam(0, 11.74, h, 0.071, 0.063, 12, steel);
  // Rear clerestory and steel roof truss. Adjacent bays meet at the
  // banking sample on the same edge, including the wrap at the start.
  const yRoof = top + 3.48;
  const lip = 10.89;
  const frontY = yRoof + pitch,
    back = rear + 1.21;
  strip(back, -1.6, back, top + 1.27, base);
  strip(back, top + 1.27 + opening * 1.84, back, yRoof, post);
  strip(rear, top + 0.454, back, top + 0.454, concrete);
  for (const z of [-5.91, 0, 5.91]) {
    beam(z, back - 0.25, top + 0.28, 0.23, 3.25, 0.19, post);
    const mast = rear - 0.43;
    beam(z, mast, top + 0.18, 0.177, 3.57, 0.192, steel);
    brace(z, lip, frontY - 0.14, back, yRoof - 0.14, 0.21, post);
    brace(z, lip, frontY - 0.26, mast, yRoof - 1.23, 0.124, steel);
    brace(z, mast, yRoof - 1.23, back, yRoof - 0.27, 0.147, post);
    if (!compact)
      for (let a = 0; a < 6; a++) {
        const u = a / 6,
          v = (a + 1) / 6;
        const h = (t) => frontY - 0.27 - (0.96 + pitch) * t;
        brace(
          z,
          lip + (mast - lip) * u,
          h(u),
          lip + (mast - lip) * v,
          frontY - 0.19 - (pitch * v * (mast - lip)) / (back - lip),
          0.067,
          steel,
        );
      }
  }
  strip(lip, frontY, back, yRoof, roof);
  strip(lip, frontY - 0.38, lip, frontY + 0.034, paint);
  strip(lip - 0.023, frontY - 0.36, lip - 0.023, frontY - 0.258, base);
  for (let j = 0; j <= 4; j++) {
    const x = lip + ((back - lip) * j) / 4;
    beam(0, x, frontY - 0.15 - (pitch * j) / 4, 0.115, 0.137, 12, post);
  }
  for (const z of [-3, 3]) {
    const h = frontY - pitch * 0.154 - 0.31;
    beam(z, lip + 1.46, h, 0.46, 0.16, 3.57, post);
    strip(
      lip + 1.29,
      h - 0.019,
      lip + 1.66,
      h - 0.019,
      0xfff3ce,
      z - 1.64,
      z + 1.64,
      light,
    );
  }
  // Stepped end walls leave the upper deck open against the skyline.
  if (!bay || bay === 14) {
    const z = bay ? 5.99 : -5.99;
    for (let j = 0; j < rows; j++) {
      const x = front + depth * j,
        y = level + rise * j;
      quad(
        plain,
        point(z, x, -2.2),
        point(z, x + depth, -2.2),
        point(z, x + depth, y + 0.15),
        point(z, x, y + 0.15),
        [0, 0, 1, 2],
        concrete,
      );
    }
  }
}
