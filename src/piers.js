import * as T from "three";
import { textures } from "./scenery.js";
import { tablet } from "./device.js";

const V = T.Vector3;
const { max, min, hypot } = Math;

// Slip-formed viaduct piers. Each is one closed loft of chamfered sections
// from the basin floor to a crosshead under the deck.
export function castwork(id, free) {
  const pos = [],
    normals = [],
    uv = [],
    tone = [],
    index = [];
  const corners = [
    [-1, -0.62],
    [-0.72, -1],
    [0.72, -1],
    [1, -0.62],
    [1, 0.62],
    [0.72, 1],
    [-0.72, 1],
    [-1, 0.62],
  ];
  function loft(rings, top) {
    const n = corners.length;
    let along = 0;
    for (let k = 0; k + 1 < rings.length; k++) {
      const [a, b] = [rings[k], rings[k + 1]];
      const rise = a[0].distanceTo(b[0]);
      let round = 0;
      for (let j = 0; j < n; j++) {
        const i = (j + 1) % n;
        const across = b[i].clone().sub(a[j]),
          over = b[j].clone().sub(a[i]);
        const face = across.cross(over).normalize();
        const mid = a[0].clone().lerp(a[4], 0.5);
        if (face.dot(a[j].clone().add(a[i]).multiplyScalar(0.5).sub(mid)) < 0)
          face.negate();
        const width = a[j].distanceTo(a[i]);
        const base = pos.length / 3;
        for (const [p, u, v] of [
          [a[j], round, along],
          [a[i], round + width, along],
          [b[j], round, along + rise],
          [b[i], round + width, along + rise],
        ]) {
          pos.push(p.x, p.y, p.z);
          normals.push(face.x, face.y, face.z);
          uv.push(u / 5, v / 5);
          // Metres below the crosshead, where the rain runs from.
          tone.push(top - p.y, k + 2 >= rings.length ? 1 : 0);
        }
        // Counter-clockwise seen from outside.
        const turn = b[j]
          .clone()
          .sub(a[j])
          .cross(a[i].clone().sub(a[j]))
          .dot(face);
        if (turn < 0)
          index.push(base, base + 1, base + 2, base + 2, base + 1, base + 3);
        else index.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
        round += width;
      }
      along += rise;
    }
  }
  // Returns false, and builds nothing, if any part would cross a road.
  function pier(head, floor, frame, wide, deep, deck) {
    const tall = head.y - floor;
    if (tall < 2) return true;
    const flat = hypot(frame.f.x, frame.f.z);
    if (flat < 0.05) return false;
    const z = new V(frame.f.x / flat, 0, frame.f.z / flat),
      x = new V(-z.z, 0, z.x);
    if (x.dot(frame.r) < 0) x.negate();
    const section = (y) => {
      const down = head.y - y;
      const w = (wide + down * 0.017 + 1.1 * (down / 110) ** 2) / 2,
        d = (deep + down * 0.011) / 2;
      return corners.map(([a, b]) =>
        new V(head.x, y, head.z)
          .addScaledVector(x, a * w)
          .addScaledVector(z, b * d),
      );
    };
    const rings = [];
    const steps = max(1, min(tablet ? 3 : 7, Math.ceil(tall / 24)));
    const neck = deck ? head.y - 3.2 : head.y;
    // A broad footing stands proud of the ground.
    if (tall > 24) {
      const plinth = section(floor + 1.5).map((p) =>
        p
          .sub(new V(head.x, p.y, head.z))
          .multiplyScalar(1.5)
          .add(new V(head.x, p.y, head.z)),
      );
      rings.push(
        plinth.map((p) => p.clone().setY(floor - 3)),
        plinth,
        section(floor + 1.6),
      );
    } else rings.push(section(floor - 3));
    const from = tall > 24 ? floor + 1.6 : floor - 3;
    for (let k = 1; k <= steps; k++)
      rings.push(section(from + ((neck - from) * k) / steps));
    if (deck) {
      rings.push(corners.map(([a, b]) => deck(a * 7.1, b * 1.25, -3)));
      rings.push(corners.map(([a, b]) => deck(a * 7.3, b * 1.35, -1.94)));
    }
    for (let k = 0; k + 1 < rings.length; k++)
      for (const j of [0, 2, 4, 6])
        if (!free(rings[k][j], rings[k + 1][j])) return false;
    loft(rings, head.y);
    return true;
  }
  function finish() {
    const g = new T.BufferGeometry();
    for (const [name, values, size] of [
      ["position", pos, 3],
      ["normal", normals, 3],
      ["uv", uv, 2],
      ["runoff", tone, 2],
    ])
      g.setAttribute(name, new T.Float32BufferAttribute(values, size));
    g.setIndex(index);
    return new T.Mesh(g, concrete(id));
  }
  return { pier, finish, count: () => index.length };
}

const materials = new Map();
function concrete(id) {
  const sheet = textures.concrete || textures.rocks_ground_05;
  const kept = materials.get(id);
  if (kept?.map === sheet.map) return kept;
  const wet = id === 2 ? 1 : 0,
    mossy = id === 2 || id === 4 || id === 5 ? 1 : 0;
  const m = new T.MeshStandardMaterial({
    map: sheet.map,
    normalMap: sheet.normalMap,
    normalScale: new T.Vector2(0.7, 0.7),
    // Local aggregate: red sand, limestone, dark basalt, clean grey.
    color: [0xa08672, 0x9a8a78, 0x7c7f80, 0x9aa0a6, 0x8b8b82, 0xa8a59c][id],
    roughness: wet ? 0.62 : 0.88,
    metalness: 0,
  });
  m.customProgramCacheKey = () => "pier" + mossy + (id === 3);
  m.onBeforeCompile = (s) => {
    s.vertexShader =
      "attribute vec2 runoff;varying vec2 drip;varying float level;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\ndrip=runoff;level=position.y;",
      );
    s.fragmentShader =
      "varying vec2 drip;varying float level;\n" +
      s.fragmentShader.replace(
        "#include <map_fragment>",
        `
      vec2 metres=vMapUv*5.;
      vec3 mean=max(textureLod(map,vec2(.5),12.).rgb,vec3(.02));
      vec3 fine=texture2D(map,vMapUv).rgb/mean,broad=texture2D(map,metres*vec2(.047,.019)+.3).rgb/mean;
      diffuseColor.rgb*=clamp(fine,.5,1.5)*mix(vec3(1.),broad,.75);
      vec2 px=max(fwidth(metres),vec2(.001));
      // Climbing forms leave a joint at every four metre lift, and each lift
      // cured to a slightly different grey.
      float lift=metres.y/4.,at=abs(fract(lift+.5)-.5)*4.;
      float drawn=fract(sin(floor(lift)*12.9898)*43758.5453);
      diffuseColor.rgb*=.9+.2*drawn;
      diffuseColor.rgb*=1.-.5*(1.-smoothstep(.03,.06+px.y,at))*(1.-smoothstep(.12,.7,px.y));
      vec2 tie=vec2(abs(fract(metres.x/1.6)-.5)*1.6,abs(abs(fract(lift)-.5)-.25)*4.);
      diffuseColor.rgb*=1.-.55*(1.-smoothstep(.05,.08,length(tie)))*(1.-smoothstep(.02,.08,px.x));
      // Rain carries soot down from the crosshead and thins out below it.
      float run=smoothstep(.85,1.25,texture2D(map,vec2(metres.x*.21,metres.y*.006)).g/mean.g);
      diffuseColor.rgb*=1.-(.2+.32*exp(-max(drip.x,0.)*.045))*run;
      float foot=smoothstep(26.,0.,level+22.+9.*broad.g);
      ${mossy ? "diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.058,.024)*fine,.75*foot+.2*run*broad.g);" : "diffuseColor.rgb*=1.-.25*foot;"}
    `,
      );
  };
  materials.set(id, m);
  return m;
}
