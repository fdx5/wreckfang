// Project the actual suspension steel and trackside barriers onto the banked road.
// Run after changing a bridge, a course spline or the lighting direction.
import * as T from "three";
import { PNG } from "pngjs";
import { writeFileSync } from "node:fs";
import { Circuit } from "../src/race.js";
import { spans } from "../src/regions.js";
import { hasRail } from "../src/barrier.js";
import { viaduct } from "../src/bridge.js";
import { textures } from "../src/scenery.js";
import { sunlight } from "../src/range-layout.js";

textures.bridgeSteel = { map: null, normalMap: null };
const tiles = 8,
  width = 192,
  pad = 8,
  density = 6;
function bake(id) {
  const track = new Circuit(id);
  const sun = new T.Vector3(...sunlight[id]).normalize();
  const right = new T.Vector3(sun.z, 0, -sun.x).normalize();
  const up = new T.Vector3().crossVectors(sun, right);
  // Bin projected triangles into one-metre cells, then intersect sunlight
  // only at road texels. Stacked sections of track receive separate samples.
  const bins = new Map();
  const project = (p) => new T.Vector3(p.dot(right), p.dot(up), p.dot(sun));
  const key = (x, y) => x * 8192 + y;
  function triangle(a, b, c) {
    const u = b.clone().sub(a),
      v = c.clone().sub(a);
    const det = u.x * v.y - u.y * v.x;
    if (Math.abs(det) < 1e-8) return;
    const tri = { a, u, v, inv: 1 / det };
    const endX = Math.max(a.x, b.x, c.x),
      endY = Math.max(a.y, b.y, c.y);
    for (let x = Math.floor(Math.min(a.x, b.x, c.x)); x <= endX; x++)
      for (let y = Math.floor(Math.min(a.y, b.y, c.y)); y <= endY; y++) {
        const k = key(x, y);
        if (!bins.has(k)) bins.set(k, []);
        bins.get(k).push(tri);
      }
  }
  function covered(p) {
    const hits = bins.get(key(Math.floor(p.x), Math.floor(p.y)));
    if (!hits) return false;
    for (const { a, u, v, inv } of hits) {
      const x = p.x - a.x,
        y = p.y - a.y;
      const r = (x * v.y - y * v.x) * inv;
      if (r < 0 || r > 1) continue;
      const s = (u.x * y - u.y * x) * inv;
      if (s >= 0 && s + r <= 1 && a.z + r * u.z + s * v.z > p.z + 0.045)
        return true;
    }
    return false;
  }
  const group = new T.Group();
  for (const [a, b] of spans[id]) viaduct(group, track, a, b, 0xffffff);
  for (const { geometry: g } of group.children) {
    const pts = Array.from({ length: g.attributes.position.count }, (_, i) =>
      project(new T.Vector3().fromBufferAttribute(g.attributes.position, i)),
    );
    const idx = g.index.array;
    for (let i = 0; i < idx.length; i += 3)
      triangle(pts[idx[i]], pts[idx[i + 1]], pts[idx[i + 2]]);
  }
  function wall(i, j, x, h, k) {
    const a = project(track.roadside(i, x, h)),
      b = project(track.roadside(j, x, h));
    const c = project(track.roadside(j, x, k)),
      d = project(track.roadside(i, x, k));
    triangle(a, b, c);
    triangle(a, c, d);
  }
  for (let i = 0; i < track.length; i++) {
    if (track.at(i).gap) continue;
    const rail = hasRail(track, i);
    for (const side of [-1, 1]) {
      wall(
        i,
        i + 1,
        side * (rail ? 9.3 : 9.46),
        rail ? 0.29 : -0.13,
        rail ? 0.72 : 0.903,
      );
      if (rail && i % 3 === 0)
        wall(i - 0.07, i + 0.07, side * 9.46, -0.13, 0.86);
    }
  }
  const height = Math.ceil((track.length * density) / tiles);
  const png = new PNG({ width: width * tiles, height: height + 2 * pad });
  const p = new T.Vector3();
  for (let tile = 0; tile < tiles; tile++) {
    for (let j = -pad; j < height + pad; j++) {
      const light = new Uint8Array(width);
      for (const dy of [0.25, 0.75]) {
        const s = ((tile + (j + dy) / height) / tiles) * track.length;
        const start = project(track.point(s)),
          delta = project(track.roadside(s, 9.3))
            .sub(start)
            .multiplyScalar(1 / 9.3);
        if (track.at(s).cave) continue;
        for (let x = 0; x < width; x++)
          for (const dx of [0.25, 0.75]) {
            p.copy(start).addScaledVector(delta, (x + dx - width * 0.5) / 9);
            if (covered(p)) light[x]++;
          }
      }
      for (let x = 0; x < width; x++) {
        const pos = 4 * ((j + pad) * width * tiles + tile * width + x);
        png.data.fill(Math.round((light[x] * 255) / 4), pos, pos + 3);
        png.data[pos + 3] = 255;
      }
    }
  }
  const file = PNG.sync.write(png, { colorType: 0 });
  writeFileSync("src/sun-" + id + ".png", file);
  console.log(id, png.width, png.height, file.length);
}
for (const id of spans.keys()) bake(id);
