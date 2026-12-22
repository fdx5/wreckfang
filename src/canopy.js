import { tablet } from "./device.js";
import * as T from "three";
import { sunlight } from "./range-layout.js";
import { arbor, hasGrove, leafTint } from "./arbor.js";
const { sin, cos, PI } = Math;
const hash = (n) => Math.abs(sin(n * 81.79 + 47.31) * 43527.5) % 1;
const palettes = [
  [0x93854a, 0xc7aa56],
  [0xbd6431, 0xd6a247],
  [0x405335, 0xb0ac5f],
  [0x658182, 0xe6f4ff],
  [0x526637, 0xc68d43],
  [0x386824, 0x88a732],
];

// One alpha cutout per biome. The right strip carries the bark, so the
// entire stand shares one material in both the colour and depth passes.
function spray(id) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const c = canvas.getContext("2d");
  let n = 53;
  const rand = () => hash(++n);
  c.fillStyle = "#fff";
  c.fillRect(448, 0, 64, 512);
  for (let j = 0; j < 340; j++) {
    c.fillStyle = "rgba(45,30,21," + rand() * 0.47 + ")";
    c.fillRect(448 + rand() * 64, rand() * 512, rand() * 4, rand() * 149);
  }
  for (let i = 0; i < 23; i++) {
    const a = (i % 2 ? 1 : -1) * (0.12 + rand() * 1.23);
    const root = 475 - i * 10;
    const reach =
      Math.min(root - 24, 183 / Math.abs(sin(a))) * (0.56 + 0.44 * rand());
    const x = 218 + sin(a) * reach,
      y = root - cos(a) * reach;
    c.strokeStyle = "#654f38";
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(218, 505);
    c.quadraticCurveTo(218, root, x, y);
    c.stroke();
    // Cluster fine leaves on second-order shoots. Retain patches of sky
    // through the sprays instead of filling each whole card with green.
    for (let k = 1; k <= 12; k++) {
      const t = 0.16 + (0.83 * k) / 12;
      const sx = 218 + (x - 218) * t,
        sy = root + (y - root) * t;
      const dir = a + (k % 2 ? 1 : -1) * (0.54 + rand() * 0.9);
      const span = (17 + rand() * 43) * (1.24 - 0.59 * t);
      const dx = sin(dir) * span,
        dy = -cos(dir) * span;
      c.strokeStyle = "#756454";
      c.lineWidth = 1.8;
      c.beginPath();
      c.moveTo(sx, sy);
      c.lineTo(sx + dx, sy + dy);
      c.stroke();
      for (let j = 0; j < 10; j++) {
        const u = rand(),
          b = dir + (j % 2 ? 1 : -1) * rand() * 1.79;
        const len = (6 + rand() * 18) * (id === 5 ? 1.32 : 1);
        const w = len * (id === 0 ? 0.155 : 0.302);
        const lum = Math.round(111 + rand() * 94 + u * 47);
        c.save();
        c.translate(sx + u * dx, sy + u * dy);
        c.rotate(b);
        c.fillStyle =
          "rgb(" + lum + "," + lum + "," + Math.round(lum * 0.93) + ")";
        c.beginPath();
        c.moveTo(0, 0);
        c.quadraticCurveTo(w, -len * 0.32, 2, -len);
        c.quadraticCurveTo(-w, -len * 0.49, 0, 0);
        c.fill();
        c.fillStyle = "#fff4";
        c.fillRect(0, -len * 0.84, 1.2, len * 0.81);
        c.restore();
      }
    }
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}

export function treeShape(id) {
  const position = [],
    uv = [],
    rgb = [],
    indices = [],
    reduced = [];
  const vertex = (p, u, v, c) => {
    position.push(p.x, p.y, p.z);
    uv.push(u, v);
    rgb.push(c.r, c.g, c.b);
  };
  const quad = (i, far) => {
    const q = [i, i + 1, i + 2, i + 1, i + 3, i + 2];
    indices.push(...q);
    if (far) reduced.push(...q);
  };
  const trunk = new T.Color(id === 4 ? 0xada390 : 0x66503e);
  function fork(a, b, r, s, n, far) {
    const axis = b.clone().sub(a).normalize();
    const x = new T.Vector3()
      .crossVectors(axis, new T.Vector3(0, 0, 1))
      .normalize();
    const y = new T.Vector3().crossVectors(axis, x);
    for (let j = 0; j <= n; j++) {
      const angle = (2 * PI * j) / n;
      const d = x
        .clone()
        .multiplyScalar(cos(angle))
        .addScaledVector(y, sin(angle));
      vertex(a.clone().addScaledVector(d, r), 0.89 + (0.1 * j) / n, 0, trunk);
      vertex(b.clone().addScaledVector(d, s), 0.89 + (0.1 * j) / n, 1, trunk);
      if (j) quad(position.length / 3 - 4, far);
    }
  }
  const V = T.Vector3;
  const knee = new V(0.038, 0.32, -0.024),
    top = new V(-0.013, 0.79, 0.021);
  fork(new V(0, -0.12, 0), knee, 0.041, 0.021, 7, true);
  // Trade one hidden facet on each twig for four tapered buttress roots.
  for (let j = 0; j < 4; j++) {
    const a = j * 1.57 + 0.37,
      len = 0.093 + 0.051 * hash(j + 66);
    fork(
      new V(0.009, 0.088, -0.004),
      new V(len * sin(a), -0.049, len * cos(a)),
      0.027,
      0.011,
      3,
      false,
    );
  }
  fork(knee, top, 0.021, 0.008, 6, true);
  const green = new T.Color(palettes[id][0]),
    tip = new T.Color(palettes[id][1]);
  for (let j = 0; j < 13; j++) {
    const t = j / 13,
      a = j * 2.4;
    const root = knee.clone().lerp(top, t);
    const reach = (0.167 + 0.241 * hash(j)) * (1 - t * t);
    const edge = root
      .clone()
      .add(new V(sin(a) * reach, 0.129 + 0.058 * hash(j + 14), cos(a) * reach));
    fork(root, edge, 0.012, 0.003, 3, false);
    for (let layer = 0; layer < 3; layer++) {
      const b = a + (layer - 1) * 1.85;
      const dir = new V(sin(b), 0, cos(b));
      const left = new V(cos(b), 0, -sin(b));
      const extent = (0.124 + 0.14 * hash(j + layer * 10)) * (1 - 0.24 * t);
      const base = edge.clone().lerp(root, 0.32);
      base.y -= 0.112;
      const out = base.clone().addScaledVector(dir, extent * 0.68);
      out.y += extent * (0.81 + layer * 0.31 + 0.298 * hash(j * 34 + layer));
      const shade = green
        .clone()
        .lerp(tip, 0.46 * hash(j * 3 + layer) + 0.38 * t);
      for (let k = -1; k <= 1; k++) {
        const p = base.clone().addScaledVector(left, k * extent);
        const q = out.clone().addScaledVector(left, k * extent);
        if (k === 0) {
          q.y += 0.069;
          p.y += 0.036;
        }
        vertex(p, 0.42 * (1 + k), 0, shade.clone().multiplyScalar(0.39));
        vertex(
          q,
          0.42 * (1 + k),
          1,
          shade.clone().multiplyScalar(0.82 + t * 0.74),
        );
        if (k > -1) quad(position.length / 3 - 4, layer === 1);
      }
    }
  }
  const near = new T.BufferGeometry(),
    far = new T.BufferGeometry();
  near.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  near.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  near.setAttribute("color", new T.Float32BufferAttribute(rgb, 3));
  near.setIndex(indices);
  near.computeVertexNormals();
  for (const [name, attribute] of Object.entries(near.attributes))
    far.setAttribute(name, attribute);
  far.setIndex(reduced);
  return { near, far };
}

// Species for one planting point: a tree of unit height, or a shrub.
function specimen(id, tree, key) {
  const pick = hash(key + 61);
  if (!tree) return id === 0 && pick > 0.45 ? "karee" : "lucida";
  if (id === 0) return "karee";
  if (id === 1) return pick > 0.55 ? "karee" : "maple";
  if (id === 4) return pick > 0.8 ? "jacaranda" : "maple";
  return id === 5 ? (pick > 0.82 ? "jacaranda" : "island") : "maple";
}
export function canopy(track, clock) {
  const scanned = hasGrove(track.id) ? arbor(track.id, clock) : null;
  const beds = new Map();
  const id = track.id,
    lod = treeShape(id),
    items = [];
  const material = new T.MeshLambertMaterial({
    map: spray(id),
    alphaTest: 0.34,
    alphaToCoverage: true,
    vertexColors: true,
    side: T.DoubleSide,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.breeze = clock;
    shader.uniforms.sunAxis = {
      value: new T.Vector3(...sunlight[id]).normalize(),
    };
    shader.vertexShader =
      "uniform vec3 sunAxis; varying float exposureToSun;uniform float breeze;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      // Round the crown using its radial distance from the trunk.
       vec3 branch=mat3(instanceMatrix)*vec3(position.x,0.,position.z);
       float sunSide=dot(branch,sunAxis)*inversesqrt(dot(branch,branch)+.32);
       exposureToSun=smoothstep(-.7,1.,sunSide+position.y*.68-.27);
       float seed=dot(instanceMatrix[3].xz,vec2(.14,.31));
       vec3 crown=(instanceMatrix*vec4(position,1.)).xyz;
       float gap=sin(dot(crown.xz,vec2(.58,.82))+crown.y*.89)+.59*sin(crown.z*1.4-crown.y);
       exposureToSun=clamp(exposureToSun*.84+.31*gap+.24*position.y,0.,1.);
       if(uv.x<.86){
       transformed.xz*=1.+.36*sin(seed+position.y*5.91);
       transformed.y+=.058*sin(seed*.47+position.z*7.6);
       float phase=dot(instanceMatrix[3].xz,vec2(.371,.861));
       float fork=sin(phase+position.y*11.);
       transformed.xz*=1.+.154*fork;
       transformed.y+=uv.y*(.058*fork+.032*cos(phase+position.z*11.));
       transformed.x+=uv.y*.011*sin(breeze*1.83+phase+position.y*6.);
      }
    `,
      );
    shader.fragmentShader =
      "varying float exposureToSun;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
       outgoingLight*=mix(vec3(.37,.53,.72),vec3(1.83,1.61,1.18),exposureToSun);
       // Dark veins and tips around brighter transmitted leaf clusters.
       float tips=smoothstep(.24,.84,vMapUv.y)*step(vMapUv.x,.85);
       outgoingLight*=mix(vec3(.65,.77,.72),vec3(1.31,1.17,.92),tips);
       float sunward=max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction));
      float through=pow(sunward,4.);
      outgoingLight+=diffuseColor.rgb*(vec3(.13,.166,.21)+vec3(1.89,1.42,.73)*through);
      #include <opaque_fragment>
    `,
      );
  };
  const dummy = new T.Object3D();
  function place(i, side, bank, feature) {
    if (
      i < 110 ||
      i > track.length - 100 ||
      feature.cave ||
      feature.works ||
      feature.deck ||
      feature.ramp ||
      feature.landing ||
      (id === 2 && i % 610 < 78)
    )
      return;
    const key = i + side * 3751 + id * 8103;
    const patch = sin(i * 0.065 + side * 2) + 0.62 * sin(i * 0.148 + id);
    const forest = id === 2 || id === 4;
    const coast = id === 5;
    // Jitter one candidate inside each stand instead of lining the
    // verge with trees at exact multiples of the same spacing.
    const interval = forest ? 7 : coast ? 9 : 17;
    const cell = Math.floor(key / interval);
    const tree =
      id !== 3 &&
      key - cell * interval === Math.floor(interval * hash(cell + 144)) &&
      patch > -0.75 &&
      (!coast || side > 0);
    // Bare drifts look better than green shrubs on the glacier.
    if (id === 3 && !tablet) return;
    const water = T.MathUtils.smoothstep(patch, -0.82, 1.28);
    if (
      !tree &&
      (patch < -0.37 ||
        hash(key + 33) > (0.085 + 0.214 * water) * (id === 3 ? 0.36 : 1))
    )
      return;
    const root = bank(
      i,
      tree ? 2 + (hash(key) > 0.55 ? 1 : 0) : id === 3 ? 3 : 1,
    );
    if (coast && root.y < -2.77) return;
    const h = tree
      ? (forest ? 6.2 : 3.38) * (1 + 0.63 * hash(key + 7))
      : (0.38 + 1.26 * hash(key + 12)) *
        (0.65 + 0.57 * water) *
        (id === 3 ? 0.52 : 1);
    const w =
      h *
      (tree
        ? forest
          ? 0.64 + hash(key + 13) * 0.52
          : 0.81 + 0.64 * hash(key + 23)
        : 1.12 + 0.87 * hash(key + 81));
    dummy.position.copy(root);
    dummy.position.y -= tree ? 0.39 : 0.045;
    dummy.rotation.set(0, hash(key + 5) * PI * 2, (hash(key + 4) - 0.5) * 0.16);
    dummy.scale.set(w, h, w * (0.78 + hash(key + 6) * 0.38));
    if (scanned) {
      // Scans keep their own proportions. Only the height is varied.
      const name = specimen(id, tree, key);
      const broad = name === "jacaranda" ? 1.5 : 1;
      const size = h * broad * (tree ? 1.12 : 1.25);
      dummy.scale.set(size * (0.9 + 0.25 * hash(key + 13)), size, size);
      dummy.updateMatrix();
      if (!beds.has(name)) beds.set(name, []);
      beds
        .get(name)
        .push([
          dummy.matrix.clone(),
          leafTint(
            (n) => hash(key + n * 17),
            forest && name === "maple" ? 0.16 : 0,
          ),
        ]);
      return;
    }
    dummy.updateMatrix();
    const amber = forest && hash(key + 10) > 0.65 + 0.23 * water;
    const dry = forest ? 0xead69c : id === 3 ? 0xb9ceda : 0xf5c185;
    const fresh = coast ? 0xdef9b2 : id === 3 ? 0xdce6ee : 0xd6edcf;
    const tint = new T.Color(dry).lerp(new T.Color(fresh), water);
    if (amber) tint.set(id === 4 ? 0xff9135 : 0xd28e4c);
    else if (forest)
      tint.lerp(
        new T.Color(id === 4 ? 0xa0dba5 : 0x7cc3b1),
        hash(key + 184) * 0.67,
      );
    tint.multiplyScalar(0.62 + hash(key + 2) * 0.75);
    items.push([dummy.matrix.clone(), tint]);
  }
  function finish(group) {
    for (const [name, list] of beds)
      scanned(group, name, 1, list, name !== "lucida");
    beds.clear();
    if (!items.length) return;
    const mesh = new T.InstancedMesh(lod.far, material, items.length);
    mesh.name = "evergreen";
    mesh.userData = { lod, center: 42, skipProbe: true };
    mesh.receiveShadow = true;
    items.forEach(([matrix, tint], i) => {
      mesh.setMatrixAt(i, matrix);
      mesh.setColorAt(i, tint);
    });
    items.length = 0;
    group.add(mesh);
  }
  return { place, finish };
}
