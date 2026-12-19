import * as T from "three";
const { sin, cos, PI } = Math;
const hash = (n) => Math.abs(sin(n * 81.79 + 47.31) * 43527.5) % 1;
const palettes = [
  [0x93854a, 0xc7aa56],
  [0xbd6431, 0xd6a247],
  [0x63832e, 0x9ea243],
  [0x658182, 0xe6f4ff],
  [0x739930, 0xd18b26],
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
  for (let i = 0; i < 29; i++) {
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
    for (let k = 0; k < 41; k++) {
      const t = 0.12 + 0.88 * rand(),
        b = a + (k % 2 ? 1 : -1) * rand() * 1.52;
      c.save();
      c.translate(218 + (x - 218) * t, root + (y - root) * t);
      c.rotate(b);
      const len = (16 + rand() * 41) * (id === 5 ? 1.31 : 1),
        w = len * (id === 0 ? 0.17 : 0.34);
      const lum = Math.round((0.5 + 0.5 * rand()) * 255);
      c.fillStyle = "rgb(" + lum + "," + lum + "," + lum + ")";
      c.beginPath();
      c.moveTo(0, 0);
      c.quadraticCurveTo(w, -len * 0.32, 2, -len);
      c.quadraticCurveTo(-w, -len * 0.49, 0, 0);
      c.fill();
      c.fillStyle = "#fff5";
      c.fillRect(0, -len * 0.85, 1.25, len * 0.81);
      c.restore();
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
  fork(new V(0, -0.12, 0), knee, 0.035, 0.021, 7, true);
  fork(knee, top, 0.021, 0.008, 6, true);
  const green = new T.Color(palettes[id][0]),
    tip = new T.Color(palettes[id][1]);
  for (let j = 0; j < 13; j++) {
    const t = j / 13,
      a = j * 2.4;
    const root = knee.clone().lerp(top, t);
    const reach = (0.19 + 0.112 * hash(j)) * (1 - t * t);
    const edge = root
      .clone()
      .add(new V(sin(a) * reach, 0.129 + 0.058 * hash(j + 14), cos(a) * reach));
    fork(root, edge, 0.012, 0.003, 4, false);
    for (let layer = 0; layer < 3; layer++) {
      const b = a + (layer - 1) * 1.85;
      const dir = new V(sin(b), 0, cos(b));
      const left = new V(cos(b), 0, -sin(b));
      const extent = 0.205 + 0.075 * hash(j + layer * 10);
      const base = edge.clone().lerp(root, 0.32);
      base.y -= 0.112;
      const out = base.clone().addScaledVector(dir, extent * 0.68);
      out.y += extent * (0.92 + layer * 0.33);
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

export function canopy(track, clock) {
  const id = track.id,
    lod = treeShape(id),
    items = [];
  const material = new T.MeshLambertMaterial({
    map: spray(id),
    alphaTest: 0.34,
    vertexColors: true,
    side: T.DoubleSide,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.breeze = clock;
    shader.vertexShader =
      "uniform float breeze;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      if(uv.x<.86) transformed.x+=uv.y*.011*sin(breeze*1.83+instanceMatrix[3].x+position.y*6.);
    `,
      );
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
      float sunward=max(0.,dot(normalize(-vViewPosition),directionalLights[0].direction));
      outgoingLight+=diffuseColor.rgb*(.23+sunward*sunward*1.2);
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
    const tree =
      id !== 3 &&
      key % (forest ? 7 : coast ? 9 : 17) === 0 &&
      patch > -0.75 &&
      (!coast || side > 0);
    if (!tree && (key % 4 || patch < -0.36 || hash(key) > 0.81)) return;
    const root = bank(
      i,
      tree ? 2 + (hash(key) > 0.55 ? 1 : 0) : id === 3 ? 3 : 1,
    );
    if (coast && root.y < -2.77) return;
    const h = tree
      ? (forest ? 6.2 : 3.38) * (1 + 0.63 * hash(key + 7))
      : 0.59 + 1.18 * hash(key + 12);
    const w = h * (tree ? (forest ? 0.79 : 1.32) : 1.65);
    dummy.position.copy(root);
    dummy.rotation.set(0, hash(key + 5) * PI * 2, (hash(key + 4) - 0.5) * 0.16);
    dummy.scale.set(w, h, w * (0.78 + hash(key + 6) * 0.38));
    dummy.updateMatrix();
    const amber = forest && hash(key + 10) > 0.76;
    const tint = new T.Color(amber ? 0xff932c : 0xf8ffeb).multiplyScalar(
      0.61 + hash(key + 2) * 0.75,
    );
    items.push([dummy.matrix.clone(), tint]);
  }
  function finish(group) {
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
