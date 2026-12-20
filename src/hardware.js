import * as T from "three";

// Keep all six broad faces planar. Stitch the existing 24 box vertices
// with a narrow bevel so highlights roll across the edges. No subdivision.
export function casting(w, h, d) {
  const geometry = new T.BoxGeometry(w, h, d);
  const { position: p, normal: n } = geometry.attributes;
  const bevel = Math.min(0.039, 0.24 * Math.min(w, h, d));
  const corners = Array.from({ length: 8 }, () => []);
  const indices = Array.from(geometry.index.array);
  for (let i = 0; i < p.count; i++) {
    const bits =
      (p.getX(i) > 0 ? 1 : 0) |
      (p.getY(i) > 0 ? 2 : 0) |
      (p.getZ(i) > 0 ? 4 : 0);
    for (let k = 0; k < 3; k++) {
      if (n.getComponent(i, k)) corners[bits][k] = i;
      else
        p.setComponent(
          i,
          k,
          p.getComponent(i, k) - ((bits >> k) & 1 ? bevel : -bevel),
        );
    }
  }
  for (let i = 0; i < 8; i++) {
    const [a, b, c] = corners[i];
    const positive = i === 1 || i === 2 || i === 4 || i === 7;
    if (positive) indices.push(a, b, c);
    else indices.push(a, c, b);
    for (let k = 0; k < 3; k++) {
      if (i & (1 << k)) continue;
      const j = i | (1 << k),
        u = (k + 1) % 3,
        v = (k + 2) % 3;
      const l = corners[i][u],
        r = corners[i][v],
        L = corners[j][u],
        R = corners[j][v];
      if (positive) indices.push(r, l, L, r, L, R);
      else indices.push(l, r, R, l, R, L);
    }
  }
  geometry.setIndex(indices);
  geometry.clearGroups();
  return geometry;
}

// Static parts share a vertex-colour batch. Use body-space coordinates
// for machining, with no extra textures or material splits per fitting.
export function hardwareMaterial(map) {
  const mat = new T.MeshStandardMaterial({
    vertexColors: true,
    map,
    metalness: 0.69,
    roughness: 0.31,
  });
  mat.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec3 fitting;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nfitting=position;",
      );
    s.fragmentShader =
      "varying vec3 fitting;\n" +
      s.fragmentShader
        .replace("#include <map_fragment>", "vec4 ink=texture2D(map,vMapUv);")
        .replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      diffuseColor.rgb=mix(diffuseColor.rgb,ink.rgb,ink.a*.94);
      float metalTone=dot(diffuseColor.rgb,vec3(.27,.62,.11));
      float anodized=smoothstep(.10,.42,abs(diffuseColor.r-diffuseColor.b));
      float bare=smoothstep(.018,.23,metalTone)*(1.-anodized);
      float reach=1.-smoothstep(7.,23.,length(vViewPosition));
      vec2 grain=vec2(fitting.z*96.+fitting.x*35.,fitting.y*173.+fitting.x*61.);
      float resolve=1.-smoothstep(.22,.66,length(fwidth(grain)));
      float tool=sin(grain.y*6.283+sin(grain.x*.61))*resolve;
      float dust=fract(52.982*fract(dot(floor(grain*vec2(.42,1.)),vec2(.06711,.00584))))-.5;
      float cut=reach*(.48*tool+.67*dust*resolve);
      diffuseColor.rgb*=1.+cut*.32+bare*.15;
      float rim=1.-abs(dot(normalize(vViewPosition),normalize(vNormal)));
      diffuseColor.rgb+=vec3(.043,.057,.069)*rim*rim*(1.-anodized);
    `,
        )
        .replace(
          "#include <roughnessmap_fragment>",
          `
      #include <roughnessmap_fragment>
      roughnessFactor=clamp(.43-.19*bare-.13*anodized+.14*cut,.16,.57);
    `,
        )
        .replace(
          "#include <metalnessmap_fragment>",
          `
      #include <metalnessmap_fragment>
      metalnessFactor=.51+.39*bare-.21*anodized;
    `,
        );
  };
  return mat;
}

// Closed, curved section with a blunt leading edge, thin trailing lip
// and a swept tip. Both faces share an identical chord at the endplate.
export function aerofoil(span, chord, thickness, angle) {
  const g = new T.BoxGeometry(2, 2, 1, 10, 1, 7);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      v = p.getZ(i) + 0.5;
    const rise = thickness * (0.083 + 1.42 * Math.sqrt(v) * (1 - v));
    p.setXYZ(
      i,
      x * span * 0.5,
      angle * (v - 0.5) +
        0.041 * x * x -
        0.022 * Math.sin(v * Math.PI) +
        p.getY(i) * rise,
      (v - 0.5) * chord + 0.068 * x * x * (1 - v),
    );
  }
  g.computeVertexNormals();
  return g;
}

// A single mipmapped sheet serves the whole player car. Transparent ink
// leaves the underlying paint in place, including across the rolled edge.
export function workshopSheet() {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d");
  const block = (x, y, w, h, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  };
  const text = (x, y, size, word, color) => {
    ctx.font = "italic 900 " + size + "px Arial, sans-serif";
    ctx.fillStyle = color;
    ctx.fillText(word, x, y);
  };
  const warm = "#fa6324",
    ivory = "#f3ece0";
  block(0, 12, 1024, 8, warm);
  block(0, 210, 1024, 5, ivory);
  text(184, 151, 96, "WRECKFANG", ivory);
  for (let j = 0; j < 5; j++)
    for (let i = 0; i < 5; i++)
      if ((i + j) % 2 === 0) {
        block(24 + 24 * i, 56 + j * 24, 24, 24, ivory);
        block(880 + 24 * i, 56 + j * 24, 24, 24, ivory);
      }
  block(0, 264, 490, 239, "#08111b83");
  block(22, 289, 13, 164, warm);
  text(61, 378, 77, "WF  //  27", ivory);
  text(65, 417, 24, "COMPOSITE   ARMOUR", ivory);
  for (let i = 0; i < 8; i++)
    block(334 + i * 14, 440, 9, 24, i % 3 === 0 ? warm : ivory);
  block(536, 280, 476, 195, "#0e151a");
  block(545, 290, 461, 57, warm);
  text(569, 332, 39, "CAUTION   /   HOT", "#080b12");
  for (let i = 0; i < 51; i++)
    block(569 + i * 8, 377, 1 + ((i * 7) % 6), 54, ivory);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function inkChart(g, region) {
  const { uv, normal } = g.attributes;
  for (let i = 0; i < uv.count; i++) {
    const side = Math.abs(normal.getX(i)) > 0.94;
    const top = normal.getY(i) > 0.88;
    const u = uv.getX(i),
      v = uv.getY(i);
    if (region === "wing" && top) uv.setXY(i, 0.02 + 0.96 * u, 0.54 + 0.46 * v);
    else if (region === "armor" && side) uv.setXY(i, 0.48 * u, 0.48 * v);
    else if (region === "warning" && top)
      uv.setXY(i, 0.52 + 0.48 * u, 0.48 * v);
    else uv.setXY(i, 0, 1);
  }
}
